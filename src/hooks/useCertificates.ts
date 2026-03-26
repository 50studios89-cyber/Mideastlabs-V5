import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Certificate {
  id: string;
  image_url: string;
  title_en: string;
  title_ar: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// For admin use - fetches directly from database
export const useCertificates = () => {
  return useQuery({
    queryKey: ["certificates"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true });

      if (error) throw error;
      return data as Certificate[];
    },
  });
};

// For admin use - fetches all certificates directly from database
export const useAllCertificates = () => {
  return useQuery({
    queryKey: ["certificates", "all"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .order("display_order", { ascending: true });

      if (error) throw error;
      return data as Certificate[];
    },
  });
};

// Re-export the published hook for convenience
export { usePublishedCertificates } from "@/contexts/SiteDataContext";
