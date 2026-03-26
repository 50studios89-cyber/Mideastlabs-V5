import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X, Award, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { usePublishedCertificates } from "@/contexts/SiteDataContext";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

const CertificateScroller = () => {
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const { certificates, isLoading } = usePublishedCertificates();
  const { i18n } = useTranslation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!certificates || certificates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <Award className="w-12 h-12 mb-4" />
        <p>No certificates available</p>
      </div>
    );
  }

  // Duplicate certificates for seamless loop
  const duplicatedCerts = [...certificates, ...certificates];

  const getTitle = (cert: typeof certificates[0]) => {
    return i18n.language === 'ar' && cert.title_ar ? cert.title_ar : cert.title_en;
  };

  const handlePrevCert = () => {
    if (selectedCertIndex !== null) {
      setSelectedCertIndex(selectedCertIndex === 0 ? certificates.length - 1 : selectedCertIndex - 1);
    }
  };

  const handleNextCert = () => {
    if (selectedCertIndex !== null) {
      setSelectedCertIndex(selectedCertIndex === certificates.length - 1 ? 0 : selectedCertIndex + 1);
    }
  };

  const selectedCert = selectedCertIndex !== null ? certificates[selectedCertIndex] : null;

  return (
    <>
      <div className="relative overflow-hidden py-8" dir="ltr">
        {/* Left fade gradient */}
        <div
          className="absolute top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none"
          style={{
            left: 0,
            right: "auto",
            background:
              "linear-gradient(90deg, hsl(var(--background)) 0%, transparent 100%)",
          }}
        />

        {/* Right fade gradient */}
        <div
          className="absolute top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none"
          style={{
            right: 0,
            left: "auto",
            background:
              "linear-gradient(270deg, hsl(var(--background)) 0%, transparent 100%)",
          }}
        />

        {/* Scrolling container */}
        <div
          className="flex w-max gap-6 md:gap-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{
            animation: `scroll 40s linear infinite`,
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {duplicatedCerts.map((cert, index) => {
            const title = getTitle(cert);
            const originalIndex = index % certificates.length;
            return (
              <div
                key={`${cert.id}-${index}`}
                onClick={() => setSelectedCertIndex(originalIndex)}
                className="flex-shrink-0 cursor-pointer group"
              >
                <div className="relative bg-white rounded-xl shadow-elegant overflow-hidden transition-all duration-300 group-hover:shadow-glow group-hover:scale-[1.02]">
                  <img
                    src={cert.image_url}
                    alt={title}
                    className="h-[280px] md:h-[350px] w-auto object-contain p-2"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-size preview modal with navigation */}
      <Dialog open={selectedCertIndex !== null} onOpenChange={() => setSelectedCertIndex(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-2 bg-white/95 backdrop-blur-sm" dir="ltr" hideCloseButton>
          <button
            onClick={() => setSelectedCertIndex(null)}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
          >
            <X className="w-5 h-5 text-primary" />
          </button>
          
          {selectedCert && (
            <div className="w-full h-full flex items-center justify-center p-4 relative" dir="ltr">
              {/* Previous button */}
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrevCert}
                className="absolute top-1/2 -translate-y-1/2 z-10 h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/90 shadow-lg hover:bg-primary/10 active:bg-primary/20 transition-colors group"
                style={{ left: '8px', right: 'auto' }}
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:text-primary group-active:text-primary transition-colors" />
              </Button>

              <img
                src={selectedCert.image_url}
                alt={getTitle(selectedCert)}
                className="max-w-[calc(100%-80px)] md:max-w-[calc(100%-120px)] max-h-[85vh] object-contain"
              />

              {/* Next button */}
              <Button
                variant="outline"
                size="icon"
                onClick={handleNextCert}
                className="absolute top-1/2 -translate-y-1/2 z-10 h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/90 shadow-lg hover:bg-primary/10 active:bg-primary/20 transition-colors group"
                style={{ right: '8px', left: 'auto' }}
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:text-primary group-active:text-primary transition-colors" />
              </Button>

              {/* Page indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-primary/10 px-3 py-1 rounded-full text-sm text-primary font-medium">
                {selectedCertIndex !== null ? selectedCertIndex + 1 : 0} / {certificates.length}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* CSS for scroll animation */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </>
  );
};

export default CertificateScroller;
