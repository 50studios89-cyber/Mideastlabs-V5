import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTranslation } from "react-i18next";

const PrivacyPolicy = () => {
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
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>{t('privacyPolicy.title')}</h1>
            <p className={`text-lg text-white/90 ${isRTL ? 'text-right' : 'text-left'}`}>{t('privacyPolicy.lastUpdated')}</p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <ScrollArea className="h-auto">
              <div className={`prose prose-lg max-w-none ${isRTL ? 'text-right' : 'text-left'}`}>
                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.intro1')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.intro2')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.intro3')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.consent.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.consent.text')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.informationCollect.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.informationCollect.text1')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.informationCollect.text2')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.informationCollect.text3')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.howWeUse.title')}</h2>
                <p className="text-muted-foreground mb-4">{t('privacyPolicy.howWeUse.intro')}</p>
                <ul className={`list-disc ${isRTL ? 'pr-6' : 'pl-6'} text-muted-foreground mb-6 space-y-2`}>
                  <li>{t('privacyPolicy.howWeUse.items.provide')}</li>
                  <li>{t('privacyPolicy.howWeUse.items.improve')}</li>
                  <li>{t('privacyPolicy.howWeUse.items.understand')}</li>
                  <li>{t('privacyPolicy.howWeUse.items.develop')}</li>
                  <li>{t('privacyPolicy.howWeUse.items.communicate')}</li>
                  <li>{t('privacyPolicy.howWeUse.items.sendEmails')}</li>
                  <li>{t('privacyPolicy.howWeUse.items.preventFraud')}</li>
                </ul>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.logFiles.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.logFiles.text')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.advertisingPartners.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.advertisingPartners.text1')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.advertisingPartners.text2')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.advertisingPartners.text3')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.thirdParty.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.thirdParty.text1')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.thirdParty.text2')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.ccpa.title')}</h2>
                <p className="text-muted-foreground mb-4">{t('privacyPolicy.ccpa.intro')}</p>
                <ul className={`list-disc ${isRTL ? 'pr-6' : 'pl-6'} text-muted-foreground mb-6 space-y-2`}>
                  <li>{t('privacyPolicy.ccpa.items.request1')}</li>
                  <li>{t('privacyPolicy.ccpa.items.request2')}</li>
                  <li>{t('privacyPolicy.ccpa.items.request3')}</li>
                </ul>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.ccpa.outro')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.gdpr.title')}</h2>
                <p className="text-muted-foreground mb-4">
                  {t('privacyPolicy.gdpr.intro')}
                </p>
                <ul className={`list-disc ${isRTL ? 'pr-6' : 'pl-6'} text-muted-foreground mb-6 space-y-2`}>
                  <li><strong>{t('privacyPolicy.gdpr.items.access')}</strong></li>
                  <li><strong>{t('privacyPolicy.gdpr.items.rectification')}</strong></li>
                  <li><strong>{t('privacyPolicy.gdpr.items.erasure')}</strong></li>
                  <li><strong>{t('privacyPolicy.gdpr.items.restrict')}</strong></li>
                  <li><strong>{t('privacyPolicy.gdpr.items.object')}</strong></li>
                  <li><strong>{t('privacyPolicy.gdpr.items.portability')}</strong></li>
                </ul>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.gdpr.outro')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.children.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.children.text1')}
                </p>

                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.children.text2')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.changes.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.changes.text')}
                </p>

                <h2 className="text-2xl font-bold text-foreground mb-4">{t('privacyPolicy.contactUs.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('privacyPolicy.contactUs.text')}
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

export default PrivacyPolicy;