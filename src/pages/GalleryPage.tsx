import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import ScrollAnimation from "@/components/ScrollAnimation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ZoomIn, Loader2, ImageIcon } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import { usePublishedPageHeroImage, usePublishedGalleryImages } from "@/contexts/SiteDataContext";
const GalleryPage = () => {
  const {
    t,
    i18n
  } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const {
    images,
    isLoading
  } = usePublishedGalleryImages();
  const {
    heroImage,
    isLoading: heroLoading
  } = usePublishedPageHeroImage('gallery');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Extract unique categories from images
  const categories = useMemo(() => {
    const categorySet = new Set<string>();
    images.forEach(image => {
      const category = isRTL ? image.category_ar : image.category_en;
      if (category && category.trim()) {
        categorySet.add(category.trim());
      }
    });
    return Array.from(categorySet).sort();
  }, [images, isRTL]);

  // Filter images by selected category
  const filteredImages = useMemo(() => {
    if (!selectedCategory) return images;
    return images.filter(image => {
      const category = isRTL ? image.category_ar : image.category_en;
      return category?.trim() === selectedCategory;
    });
  }, [images, selectedCategory, isRTL]);
  return <>
      <Header />
      <div className="min-h-screen pt-20" dir={isRTL ? 'rtl' : 'ltr'}>
        <section className="relative py-20 text-white overflow-hidden">
          <div className="absolute inset-0 z-0">
            {!heroLoading && heroImage && <img src={heroImage} alt="Laboratory Gallery" className="w-full h-full object-cover object-center md:object-bottom" />}
            <div className="absolute inset-0 bg-blue-600/40"></div>
          </div>
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <ScrollAnimation>
              <div className="max-w-4xl mx-auto text-center">
                <Badge className="mb-6 bg-white/20 text-white hover:bg-white/30 border-white/30">
                  {t("gallery.hero.badge")}
                </Badge>
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
                  {t("gallery.hero.title")}
                </h1>
                <p className="text-xl text-white/90 leading-relaxed">
                  {t("gallery.hero.description")}
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* Category Filter */}
        {!isLoading && categories.length > 0 && <section className="py-6 bg-background border-b border-border/50">
            <div className="container mx-auto px-4 lg:px-8">
              <div className="flex-wrap gap-2 flex items-start justify-start">
                <button onClick={() => setSelectedCategory(null)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === null ? 'bg-primary text-primary-foreground shadow-md' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
                  {t("gallery.allCategories")}
                </button>
                {categories.map(category => <button key={category} onClick={() => setSelectedCategory(category)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === category ? 'bg-primary text-primary-foreground shadow-md' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
                    {category}
                  </button>)}
              </div>
            </div>
          </section>}

        <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            {isLoading ? <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div> : filteredImages.length === 0 ? <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                <ImageIcon className="h-16 w-16 mb-4" />
                <p className="text-lg">{images.length === 0 ? "No gallery images available." : "No images in this category."}</p>
              </div> : <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredImages.map((image, index) => {
              const title = isRTL && image.title_ar ? image.title_ar : image.title_en || '';
              return <ScrollAnimation key={image.id} delay={0.05 * (index % 12)}>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Card className="overflow-hidden shadow-elegant hover:shadow-glow transition-all duration-500 group cursor-pointer border-0">
                            <div className="relative overflow-hidden aspect-square">
                              <img src={image.image_url} alt={title || `Gallery image ${index + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <ZoomIn className="w-8 h-8 text-white" />
                              </div>
                            </div>
                          </Card>
                        </DialogTrigger>
                        <DialogContent className="max-w-5xl p-0 bg-transparent border-0">
                          <img src={image.image_url} alt={title || `Gallery image ${index + 1}`} className="w-full h-auto rounded-lg" />
                        </DialogContent>
                      </Dialog>
                    </ScrollAnimation>;
            })}
              </div>}
          </div>
        </section>
      </div>
      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </>;
};
export default GalleryPage;