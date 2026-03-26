import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { updateDocumentDirection } from '@/i18n';
import i18n from '@/i18n';

/**
 * Hook to ensure admin routes always use LTR direction
 * regardless of the selected language
 */
export const useAdminRtlOverride = () => {
  const location = useLocation();
  
  useEffect(() => {
    // Re-evaluate direction when route changes
    updateDocumentDirection(i18n.language || 'en');
  }, [location.pathname]);
};
