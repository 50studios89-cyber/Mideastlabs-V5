import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { SiteDataProvider } from "@/contexts/SiteDataContext";
import { useEffect } from "react";
import { updateDocumentDirection } from "@/i18n";
import i18n from "@/i18n";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Accreditation from "./pages/Accreditation";
import GalleryPage from "./pages/GalleryPage";
import Career from "./pages/Career";
import ContactPage from "./pages/ContactPage";
import CompanyProfile from "./pages/CompanyProfile";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

// Admin imports
import { AdminAuthProvider } from "./contexts/AdminAuthContext";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import ScrollToTopOnNavigate from "./components/ScrollToTopOnNavigate";
import AdminLayout from "./components/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import HeroBannersPage from "./pages/admin/HeroBannersPage";
import ServicesManagementPage from "./pages/admin/ServicesManagementPage";
import GalleryManagementPage from "./pages/admin/GalleryManagementPage";
import AccreditationsPage from "./pages/admin/AccreditationsPage";
import CompanyProfilePage from "./pages/admin/CompanyProfilePage";
import ContactSettingsPage from "./pages/admin/ContactSettingsPage";
import PagesHeroImagesPage from "./pages/admin/PagesHeroImagesPage";
import JobsManagementPage from "./pages/admin/JobsManagementPage";
const queryClient = new QueryClient();

// Component to handle RTL override for admin routes
const RtlRouteHandler = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  
  useEffect(() => {
    // Re-evaluate direction when route changes
    updateDocumentDirection(i18n.language || 'en');
  }, [location.pathname]);
  
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTopOnNavigate />
        <RtlRouteHandler>
          <Routes>
            {/* Public Routes - wrapped with SiteDataProvider */}
            <Route path="/" element={<SiteDataProvider><Index /></SiteDataProvider>} />
            <Route path="/about-us" element={<SiteDataProvider><AboutUs /></SiteDataProvider>} />
            <Route path="/services" element={<SiteDataProvider><Services /></SiteDataProvider>} />
            <Route path="/services/:serviceSlug" element={<SiteDataProvider><ServiceDetail /></SiteDataProvider>} />
            <Route path="/accreditation" element={<SiteDataProvider><Accreditation /></SiteDataProvider>} />
            <Route path="/gallery" element={<SiteDataProvider><GalleryPage /></SiteDataProvider>} />
            <Route path="/company-profile" element={<SiteDataProvider><CompanyProfile /></SiteDataProvider>} />
            <Route path="/career" element={<SiteDataProvider><Career /></SiteDataProvider>} />
            <Route path="/contact" element={<SiteDataProvider><ContactPage /></SiteDataProvider>} />
            <Route path="/privacy-policy" element={<SiteDataProvider><PrivacyPolicy /></SiteDataProvider>} />
            <Route path="/terms-of-service" element={<SiteDataProvider><TermsOfService /></SiteDataProvider>} />
            
            {/* Admin Routes - NO SiteDataProvider, use direct DB queries */}
            <Route path="/admin/login" element={
              <AdminAuthProvider>
                <AdminLogin />
              </AdminAuthProvider>
            } />
            <Route path="/admin/*" element={
              <AdminAuthProvider>
                <ProtectedRoute>
                  <AdminLayout>
                    <Routes>
                      <Route path="/" element={<AdminDashboard />} />
                      <Route path="/hero-banners" element={<HeroBannersPage />} />
                      <Route path="/pages-hero" element={<PagesHeroImagesPage />} />
                      <Route path="/services" element={<ServicesManagementPage />} />
                      <Route path="/gallery" element={<GalleryManagementPage />} />
                      <Route path="/accreditations" element={<AccreditationsPage />} />
                      <Route path="/company-profile" element={<CompanyProfilePage />} />
                      <Route path="/contact-settings" element={<ContactSettingsPage />} />
                      <Route path="/jobs" element={<JobsManagementPage />} />
                    </Routes>
                  </AdminLayout>
                </ProtectedRoute>
              </AdminAuthProvider>
            } />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </RtlRouteHandler>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
