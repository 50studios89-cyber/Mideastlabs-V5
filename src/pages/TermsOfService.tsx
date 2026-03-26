import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTranslation } from "react-i18next";

const TermsOfService = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`min-h-screen flex flex-col bg-background ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className={`bg-gradient-to-r ${isRTL ? 'from-primary-deep to-primary' : 'from-primary to-primary-deep'} text-white py-20`}>
          <div className="container mx-auto px-4">
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>{t('termsOfService.title')}</h1>
            <p className={`text-lg text-white/90 ${isRTL ? 'text-right' : 'text-left'}`}>{t('termsOfService.lastUpdated')}</p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <ScrollArea className="h-auto">
              <div className={`prose prose-lg max-w-none ${isRTL ? 'text-right' : 'text-left'}`}>
                <h2 className="text-2xl font-bold text-foreground mb-4">{t('termsOfService.welcome.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('termsOfService.welcome.text1')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('termsOfService.welcome.text2')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('termsOfService.welcome.text3')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('termsOfService.cookies.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('termsOfService.cookies.text1')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('termsOfService.cookies.text2')}
                </p>
              </div>
            </ScrollArea>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;