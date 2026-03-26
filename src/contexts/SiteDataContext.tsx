import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Tables } from '@/integrations/supabase/types';

// Define types for jobs and career settings since they may not be in types.ts yet
export interface Job {
  id: string;
  title_en: string;
  title_ar: string | null;
  requirements_en: string | null;
  requirements_ar: string | null;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface CareerSettings {
  id: string;
  apply_button_type: string;
  phone_number: string | null;
  email: string | null;
  apply_button_text_en: string | null;
  apply_button_text_ar: string | null;
  updated_at: string;
}

export interface SiteData {
  heroBanners: Tables<'hero_banners'>[];
  services: Tables<'services'>[];
  galleryImages: Tables<'gallery_images'>[];
  certificates: Tables<'certificates'>[];
  contactSettings: Tables<'contact_settings'> | null;
  companySettings: Tables<'company_settings'> | null;
  pageHeroImages: Tables<'page_hero_images'>[];
  jobs: Job[];
  careerSettings: CareerSettings | null;
  publishedAt: string | null;
}

interface SiteDataContextType {
  siteData: SiteData | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

const defaultSiteData: SiteData = {
  heroBanners: [],
  services: [],
  galleryImages: [],
  certificates: [],
  contactSettings: null,
  companySettings: null,
  pageHeroImages: [],
  jobs: [],
  careerSettings: null,
  publishedAt: null
};

const SiteDataContext = createContext<SiteDataContextType>({
  siteData: null,
  isLoading: true,
  error: null,
  refetch: async () => {}
});

const SITE_DATA_URL = 'https://vwkiqwwmotfzescjrnrb.supabase.co/storage/v1/object/public/site-data/site-data.json';

export const SiteDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSiteData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Add cache busting to ensure fresh data
      const response = await fetch(`${SITE_DATA_URL}?t=${Date.now()}`);
      
      if (!response.ok) {
        // If the file doesn't exist yet (404), use default data
        if (response.status === 404) {
          console.warn('Site data not published yet, using empty defaults');
          setSiteData(defaultSiteData);
          return;
        }
        throw new Error(`Failed to fetch site data: ${response.status}`);
      }
      
      const data = await response.json();
      setSiteData(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load site data';
      console.error('Error fetching site data:', errorMessage);
      setError(errorMessage);
      // Fall back to empty data so the site can still render
      setSiteData(defaultSiteData);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSiteData();
  }, []);

  return (
    <SiteDataContext.Provider value={{ siteData, isLoading, error, refetch: fetchSiteData }}>
      {children}
    </SiteDataContext.Provider>
  );
};

export const useSiteData = () => {
  const context = useContext(SiteDataContext);
  if (!context) {
    throw new Error('useSiteData must be used within a SiteDataProvider');
  }
  return context;
};

// Convenience hooks for specific data sections
export const usePublishedHeroBanners = () => {
  const { siteData, isLoading, error } = useSiteData();
  return {
    banners: siteData?.heroBanners || [],
    isLoading,
    error
  };
};

export const usePublishedServices = () => {
  const { siteData, isLoading, error } = useSiteData();
  return {
    services: siteData?.services || [],
    isLoading,
    error
  };
};

export const usePublishedGalleryImages = (showOnHomepageOnly = false) => {
  const { siteData, isLoading, error } = useSiteData();
  let images = siteData?.galleryImages || [];
  
  if (showOnHomepageOnly) {
    images = images.filter(img => img.show_on_homepage);
  }
  
  return {
    images,
    isLoading,
    error
  };
};

export const usePublishedCertificates = () => {
  const { siteData, isLoading, error } = useSiteData();
  return {
    certificates: siteData?.certificates || [],
    isLoading,
    error
  };
};

export const usePublishedContactSettings = () => {
  const { siteData, isLoading, error } = useSiteData();
  return {
    data: siteData?.contactSettings,
    isLoading,
    error
  };
};

export const usePublishedCompanySettings = () => {
  const { siteData, isLoading, error } = useSiteData();
  return {
    data: siteData?.companySettings,
    isLoading,
    error
  };
};

export const usePublishedPageHeroImage = (pageSlug: string) => {
  const { siteData, isLoading, error } = useSiteData();
  const pageHeroImage = siteData?.pageHeroImages.find(p => p.page_slug === pageSlug);
  
  return {
    data: pageHeroImage,
    heroImage: pageHeroImage?.image_url || null,
    isLoading,
    error
  };
};

export const usePublishedServiceBySlug = (slug: string | undefined) => {
  const { siteData, isLoading, error } = useSiteData();
  const service = slug ? siteData?.services.find(s => s.slug === slug) : null;
  
  return {
    service,
    isLoading,
    error
  };
};

export const usePublishedRelatedServices = (slugs: string[] | null) => {
  const { siteData, isLoading } = useSiteData();
  
  if (!slugs || slugs.length === 0) {
    return { relatedServices: [], isLoading };
  }
  
  const relatedServices = (siteData?.services || [])
    .filter(s => slugs.includes(s.slug))
    .slice(0, 3);
  
  return {
    relatedServices,
    isLoading
  };
};

export const usePublishedJobs = () => {
  const { siteData, isLoading, error } = useSiteData();
  return {
    jobs: siteData?.jobs || [],
    isLoading,
    error
  };
};

export const usePublishedCareerSettings = () => {
  const { siteData, isLoading, error } = useSiteData();
  return {
    settings: siteData?.careerSettings,
    isLoading,
    error
  };
};

export const usePublishedFooterServices = () => {
  const { siteData, isLoading, error } = useSiteData();
  const footerServices = (siteData?.services || []).filter(s => s.show_in_footer);
  return {
    services: footerServices,
    isLoading,
    error
  };
};
