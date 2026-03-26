import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    console.log('Starting site data generation...');

    // Fetch all site data in parallel
    const [
      heroBannersResult,
      servicesResult,
      galleryImagesResult,
      certificatesResult,
      contactSettingsResult,
      companySettingsResult,
      pageHeroImagesResult,
      jobsResult,
      careerSettingsResult
    ] = await Promise.all([
      supabase.from('hero_banners').select('*').eq('is_active', true).order('display_order', { ascending: true }),
      supabase.from('services').select('*').eq('is_active', true).order('display_order', { ascending: true }),
      supabase.from('gallery_images').select('*').eq('is_active', true).order('display_order', { ascending: true }),
      supabase.from('certificates').select('*').eq('is_active', true).order('display_order', { ascending: true }),
      supabase.from('contact_settings').select('*').limit(1).maybeSingle(),
      supabase.from('company_settings').select('*').limit(1).maybeSingle(),
      supabase.from('page_hero_images').select('*').order('page_name_en'),
      supabase.from('jobs').select('*').eq('is_active', true).order('display_order', { ascending: true }),
      supabase.from('career_settings').select('*').limit(1).maybeSingle()
    ]);

    // Check for errors
    if (heroBannersResult.error) {
      console.error('Error fetching hero banners:', heroBannersResult.error);
      throw new Error(`Failed to fetch hero banners: ${heroBannersResult.error.message}`);
    }
    if (servicesResult.error) {
      console.error('Error fetching services:', servicesResult.error);
      throw new Error(`Failed to fetch services: ${servicesResult.error.message}`);
    }
    if (galleryImagesResult.error) {
      console.error('Error fetching gallery images:', galleryImagesResult.error);
      throw new Error(`Failed to fetch gallery images: ${galleryImagesResult.error.message}`);
    }
    if (certificatesResult.error) {
      console.error('Error fetching certificates:', certificatesResult.error);
      throw new Error(`Failed to fetch certificates: ${certificatesResult.error.message}`);
    }
    if (contactSettingsResult.error) {
      console.error('Error fetching contact settings:', contactSettingsResult.error);
      throw new Error(`Failed to fetch contact settings: ${contactSettingsResult.error.message}`);
    }
    if (companySettingsResult.error) {
      console.error('Error fetching company settings:', companySettingsResult.error);
      throw new Error(`Failed to fetch company settings: ${companySettingsResult.error.message}`);
    }
    if (pageHeroImagesResult.error) {
      console.error('Error fetching page hero images:', pageHeroImagesResult.error);
      throw new Error(`Failed to fetch page hero images: ${pageHeroImagesResult.error.message}`);
    }
    if (jobsResult.error) {
      console.error('Error fetching jobs:', jobsResult.error);
      throw new Error(`Failed to fetch jobs: ${jobsResult.error.message}`);
    }
    if (careerSettingsResult.error) {
      console.error('Error fetching career settings:', careerSettingsResult.error);
      throw new Error(`Failed to fetch career settings: ${careerSettingsResult.error.message}`);
    }

    // Combine all data into a single JSON object
    const siteData = {
      heroBanners: heroBannersResult.data || [],
      services: servicesResult.data || [],
      galleryImages: galleryImagesResult.data || [],
      certificates: certificatesResult.data || [],
      contactSettings: contactSettingsResult.data ? {
        ...contactSettingsResult.data,
        whatsapp_number: contactSettingsResult.data.whatsapp_number || null
      } : null,
      companySettings: companySettingsResult.data || null,
      pageHeroImages: pageHeroImagesResult.data || [],
      jobs: jobsResult.data || [],
      careerSettings: careerSettingsResult.data || null,
      publishedAt: new Date().toISOString()
    };

    console.log(`Site data compiled:
      - ${siteData.heroBanners.length} hero banners
      - ${siteData.services.length} services
      - ${siteData.galleryImages.length} gallery images
      - ${siteData.certificates.length} certificates
      - ${siteData.pageHeroImages.length} page hero images
      - ${siteData.jobs.length} jobs
    `);

    // Upload to Supabase Storage
    const jsonContent = JSON.stringify(siteData);
    const { error: uploadError } = await supabase.storage
      .from('site-data')
      .upload('site-data.json', jsonContent, {
        contentType: 'application/json',
        upsert: true
      });

    if (uploadError) {
      console.error('Error uploading to storage:', uploadError);
      return new Response(
        JSON.stringify({ error: 'Failed to upload site data', details: uploadError.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get the public URL
    const { data: urlData } = supabase.storage
      .from('site-data')
      .getPublicUrl('site-data.json');

    console.log('Site data successfully published to:', urlData.publicUrl);

    return new Response(
      JSON.stringify({ 
        success: true, 
        url: urlData.publicUrl,
        publishedAt: siteData.publishedAt,
        stats: {
          heroBanners: siteData.heroBanners.length,
          services: siteData.services.length,
          galleryImages: siteData.galleryImages.length,
          certificates: siteData.certificates.length,
          pageHeroImages: siteData.pageHeroImages.length,
          jobs: siteData.jobs.length
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Unknown error';
    console.error('Error in publish-site-data function:', errorMessage);
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
