import ScrollAnimation from "@/components/ScrollAnimation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, GraduationCap, TrendingUp, Phone, Mail, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import { usePublishedPageHeroImage, usePublishedJobs, usePublishedCareerSettings } from "@/contexts/SiteDataContext";
import { useTranslation } from "react-i18next";

const Career = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const { heroImage, isLoading: heroLoading } = usePublishedPageHeroImage('career');
  const { jobs, isLoading: jobsLoading } = usePublishedJobs();
  const { settings: careerSettings } = usePublishedCareerSettings();

  const benefits = [
    {
      title: t('career.benefits.professionalGrowth.title'),
      description: t('career.benefits.professionalGrowth.description'),
      icon: TrendingUp
    },
    {
      title: t('career.benefits.modernFacilities.title'),
      description: t('career.benefits.modernFacilities.description'),
      icon: Briefcase
    },
    {
      title: t('career.benefits.trainingPrograms.title'),
      description: t('career.benefits.trainingPrograms.description'),
      icon: GraduationCap
    },
    {
      title: t('career.benefits.teamEnvironment.title'),
      description: t('career.benefits.teamEnvironment.description'),
      icon: Users
    }
  ];

  const getApplyButtonUrl = () => {
    if (!careerSettings) return '#';
    const phoneClean = careerSettings.phone_number?.replace(/\D/g, '') || '';
    switch (careerSettings.apply_button_type) {
      case 'call':
        return `tel:+${phoneClean}`;
      case 'whatsapp':
        return `https://wa.me/${phoneClean}`;
      case 'email':
        return `mailto:${careerSettings.email || ''}`;
      default:
        return '#';
    }
  };

  const getApplyButtonIcon = () => {
    switch (careerSettings?.apply_button_type) {
      case 'call':
        return <Phone className="h-4 w-4" />;
      case 'whatsapp':
        return <MessageCircle className="h-4 w-4" />;
      case 'email':
        return <Mail className="h-4 w-4" />;
      default:
        return <Mail className="h-4 w-4" />;
    }
  };

  const getApplyButtonText = () => {
    if (!careerSettings) return isRTL ? 'قدم الآن' : 'Apply Now';
    return isRTL 
      ? (careerSettings.apply_button_text_ar || 'قدم الآن')
      : (careerSettings.apply_button_text_en || 'Apply Now');
  };

  return (
    <>
      <Header />
      <div className={`min-h-screen pt-20 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Hero Section */}
        <section className="relative py-20 text-white overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            {!heroLoading && heroImage && (
              <img 
                src={heroImage} 
                alt={t('career.hero.imageAlt')} 
                className="w-full h-full object-cover" 
                loading="eager" 
              />
            )}
            <div className="absolute inset-0 bg-blue-600/40"></div>
          </div>
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <ScrollAnimation>
              <div className="max-w-4xl mx-auto text-center">
                <Badge className="mb-6 bg-white/20 text-white hover:bg-white/30">
                  {t('career.hero.badge')}
                </Badge>
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
                  {t('career.hero.title')}
                </h1>
                <p className="text-xl text-white/90 leading-relaxed">
                  {t('career.hero.description')}
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* Job Listings Section */}
        {!jobsLoading && jobs.length > 0 && (
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4 lg:px-8">
              <ScrollAnimation>
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
                    {isRTL ? 'الوظائف المتاحة' : 'Open Positions'}
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    {isRTL ? 'انضم إلى فريقنا المتميز' : 'Join our exceptional team'}
                  </p>
                </div>
              </ScrollAnimation>

              <div className="grid gap-6 max-w-4xl mx-auto">
                {jobs.map((job, index) => (
                  <ScrollAnimation key={job.id} delay={0.1 * index}>
                    <Card className="p-6 shadow-elegant hover:shadow-glow transition-all duration-500">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                              <Briefcase className="w-5 h-5 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold text-primary">
                              {isRTL ? (job.title_ar || job.title_en) : job.title_en}
                            </h3>
                          </div>
                          {(isRTL ? job.requirements_ar : job.requirements_en) && (
                            <div className="text-muted-foreground whitespace-pre-line text-sm leading-relaxed">
                              {isRTL ? job.requirements_ar : job.requirements_en}
                            </div>
                          )}
                        </div>
                        <div className="md:flex-shrink-0">
                          <a
                            href={getApplyButtonUrl()}
                            target={careerSettings?.apply_button_type === 'whatsapp' ? '_blank' : undefined}
                            rel={careerSettings?.apply_button_type === 'whatsapp' ? 'noopener noreferrer' : undefined}
                          >
                            <Button className="w-full md:w-auto gap-2">
                              {getApplyButtonIcon()}
                              {getApplyButtonText()}
                            </Button>
                          </a>
                        </div>
                      </div>
                    </Card>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Why Work With Us */}
        <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
                  {t('career.whyWorkWithUs.title')}
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  {t('career.whyWorkWithUs.description')}
                </p>
              </div>
            </ScrollAnimation>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <ScrollAnimation key={index} delay={0.1 * index}>
                    <Card className="p-6 text-center shadow-elegant hover:shadow-glow transition-all duration-500 group">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-primary-glow transition-colors duration-300">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {benefit.description}
                      </p>
                    </Card>
                  </ScrollAnimation>
                );
              })}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary-glow text-white">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimation>
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                  {t('career.cta.title')}
                </h2>
                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  {t('career.cta.description')}
                </p>
                <a 
                  href="/about-us" 
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary transition-colors duration-300"
                >
                  {t('career.cta.learnMore')}
                </a>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </div>
      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </>
  );
};

export default Career;