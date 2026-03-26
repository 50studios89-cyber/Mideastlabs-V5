import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

interface PublishResult {
  success: boolean;
  url?: string;
  publishedAt?: string;
  stats?: {
    heroBanners: number;
    services: number;
    galleryImages: number;
    certificates: number;
    pageHeroImages: number;
  };
  error?: string;
}

export const usePublishSite = () => {
  const [isPublishing, setIsPublishing] = useState(false);

  const publish = async (): Promise<PublishResult> => {
    setIsPublishing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke<PublishResult>('publish-site-data');
      
      if (error) {
        console.error('Error publishing site:', error);
        toast({
          title: 'Publish Failed',
          description: error.message || 'Failed to publish site data',
          variant: 'destructive'
        });
        return { success: false, error: error.message };
      }

      if (data?.success) {
        toast({
          title: 'Site Published',
          description: `Successfully published ${data.stats?.services || 0} services, ${data.stats?.galleryImages || 0} gallery images, and more.`,
        });
        return data;
      } else {
        const errorMsg = data?.error || 'Unknown error during publish';
        toast({
          title: 'Publish Failed',
          description: errorMsg,
          variant: 'destructive'
        });
        return { success: false, error: errorMsg };
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to publish site';
      console.error('Publish error:', errorMessage);
      toast({
        title: 'Publish Failed',
        description: errorMessage,
        variant: 'destructive'
      });
      return { success: false, error: errorMessage };
    } finally {
      setIsPublishing(false);
    }
  };

  return { publish, isPublishing };
};
