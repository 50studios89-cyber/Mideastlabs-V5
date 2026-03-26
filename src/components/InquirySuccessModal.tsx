import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

interface InquirySuccessModalProps {
  open: boolean;
  onClose: () => void;
}

const InquirySuccessModal = ({ open, onClose }: InquirySuccessModalProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className="relative z-10 w-full max-w-md mx-4 rounded-2xl bg-background border border-border/50 shadow-2xl p-8 text-center animate-scale-in"
        dir={isRTL ? "rtl" : "ltr"}
      >
        {/* Animated Checkmark */}
        <div className="flex justify-center mb-6">
          <div className="relative w-32 h-32">
            {/* Circle background */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="3"
                strokeDasharray="283"
                strokeDashoffset="283"
                className="animate-[circle-draw_0.6s_ease-out_forwards]"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="hsl(var(--primary) / 0.1)"
                opacity="0"
                className="animate-[fade-fill_0.3s_0.4s_ease-out_forwards]"
              />
              <path
                d="M30 52 L44 66 L70 38"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="60"
                strokeDashoffset="60"
                className="animate-[check-draw_0.4s_0.5s_ease-out_forwards]"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-foreground mb-3">
          {t("contact.form.successModal.title")}
        </h3>

        {/* Message */}
        <p className="text-muted-foreground leading-relaxed mb-8">
          {t("contact.form.successModal.message")}
        </p>

        {/* Close Button */}
        <Button
          onClick={onClose}
          size="lg"
          className="w-full bg-primary hover:bg-primary/90"
        >
          {t("contact.form.successModal.close")}
        </Button>
      </div>

      <style>{`
        @keyframes circle-draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes check-draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes fade-fill {
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default InquirySuccessModal;
