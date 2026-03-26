import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FlaskConical, Send, Building2, TestTubes, MessageSquareText } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import contactLabImage from "@/assets/contact-lab-illustration.jpg";
import InquirySuccessModal from "@/components/InquirySuccessModal";

const inquirySchema = z.object({
  companyName: z.string().trim().min(1, {
    message: "Company name is required"
  }).max(100, {
    message: "Company name must be less than 100 characters"
  }),
  contactPerson: z.string().trim().max(100, {
    message: "Contact person must be less than 100 characters"
  }).optional().or(z.literal("")),
  contactNumber: z.string().trim().min(1, {
    message: "Contact number is required"
  }).max(20, {
    message: "Contact number must be less than 20 characters"
  }),
  email: z.string().trim().email({
    message: "Invalid email address"
  }).max(255, {
    message: "Email must be less than 255 characters"
  }),
  sampleMatrix: z.string().min(1, {
    message: "Sample matrix is required"
  }),
  analysisTypes: z.array(z.string()).optional(),
  numberOfSamples: z.string().optional().or(z.literal("")),
  urgencyLevel: z.string().optional().or(z.literal("")),
  additionalNotes: z.string().trim().max(1000, {
    message: "Notes must be less than 1000 characters"
  }).optional().or(z.literal(""))
});

type InquiryFormData = z.infer<typeof inquirySchema>;

const Contact = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    formState: {
      errors,
      isSubmitting
    }
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      analysisTypes: [],
      sampleMatrix: "",
      urgencyLevel: "",
      numberOfSamples: "",
      additionalNotes: "",
      contactPerson: ""
    }
  });

  const selectedMatrix = watch("sampleMatrix");
  const isMatrixSelected = selectedMatrix && selectedMatrix.length > 0;

  const onSubmit = async (data: InquiryFormData) => {
    try {
      const response = await fetch("https://formspree.io/f/xbdryqrz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          analysisTypes: data.analysisTypes?.join(", ") || "",
        }),
      });

      if (response.ok) {
        reset();
        setShowSuccess(true);
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      toast.error(t("contact.form.error"));
    }
  };

  const analysisOptions = [
    { id: "chemical", label: t("contact.form.analysisOptions.chemical") },
    { id: "physical", label: t("contact.form.analysisOptions.physical") },
    { id: "microbiological", label: t("contact.form.analysisOptions.microbiological") },
  ];

  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      {/* Full Width Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img src={contactLabImage} alt="Laboratory Equipment Illustration" className="w-full h-full object-cover" />
        <div className={`absolute inset-0 ${isRTL ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-background/95 via-background/80 to-background/50`}></div>
      </div>

      {/* Content Overlay */}
      <div className="relative container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in">
          <div className={`inline-flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'} bg-accent/10 px-4 py-2 rounded-full mb-6 backdrop-blur-sm`}>
            <FlaskConical className="w-4 h-4 text-accent" />
            <span className="text-accent text-lg font-semibold">{t("contact.badge")}</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("contact.title")}
          </h2>
          
          <p className="text-lg text-muted-foreground">
            {t("contact.description")}
          </p>
        </div>

        {/* Inquiry Form */}
        <div className="max-w-3xl mx-auto animate-fade-in">
          <div className="card-gradient shadow-strong rounded-2xl p-8 lg:p-10 backdrop-blur-md bg-background/95 border border-border/50">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Section A: Company Information */}
              <div className="space-y-6">
                <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'} pb-3 border-b border-border/50`}>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
                    <Building2 className="w-4 h-4" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{t("contact.form.sections.companyInfo")}</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="companyName" className="text-foreground font-medium">
                      {t("contact.form.companyName")} *
                    </Label>
                    <Input 
                      id="companyName" 
                      type="text" 
                      placeholder={t("contact.form.companyNamePlaceholder")} 
                      {...register("companyName")} 
                      className={errors.companyName ? "border-destructive" : ""} 
                      dir={isRTL ? "rtl" : "ltr"} 
                    />
                    {errors.companyName && <p className="text-sm text-destructive">{errors.companyName.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactPerson" className="text-foreground font-medium">
                      {t("contact.form.contactPerson")}
                    </Label>
                    <Input 
                      id="contactPerson" 
                      type="text" 
                      placeholder={t("contact.form.contactPersonPlaceholder")} 
                      {...register("contactPerson")} 
                      dir={isRTL ? "rtl" : "ltr"} 
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactNumber" className="text-foreground font-medium">
                      {t("contact.form.contactNumber")} *
                    </Label>
                    <Input 
                      id="contactNumber" 
                      type="tel" 
                      placeholder={t("contact.form.contactNumberPlaceholder")} 
                      {...register("contactNumber")} 
                      className={errors.contactNumber ? "border-destructive" : ""} 
                      dir="ltr" 
                    />
                    {errors.contactNumber && <p className="text-sm text-destructive">{errors.contactNumber.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground font-medium">
                      {t("contact.form.email")} *
                    </Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder={t("contact.form.emailPlaceholder")} 
                      {...register("email")} 
                      className={errors.email ? "border-destructive" : ""} 
                      dir="ltr" 
                    />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                  </div>
                </div>
              </div>

              {/* Section B: Sample & Testing Details */}
              <div className="space-y-6">
                <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'} pb-3 border-b border-border/50`}>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
                    <TestTubes className="w-4 h-4" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{t("contact.form.sections.sampleDetails")}</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="sampleMatrix" className="text-foreground font-medium">
                      {t("contact.form.sampleMatrix")} *
                    </Label>
                    <Controller
                      name="sampleMatrix"
                      control={control}
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger className={errors.sampleMatrix ? "border-destructive" : ""}>
                            <SelectValue placeholder={t("contact.form.sampleMatrixPlaceholder")} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="water">{t("contact.form.matrixOptions.water")}</SelectItem>
                            <SelectItem value="soil">{t("contact.form.matrixOptions.soil")}</SelectItem>
                            <SelectItem value="chemical">{t("contact.form.matrixOptions.chemical")}</SelectItem>
                            <SelectItem value="food">{t("contact.form.matrixOptions.food")}</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.sampleMatrix && <p className="text-sm text-destructive">{errors.sampleMatrix.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="urgencyLevel" className="text-foreground font-medium">
                      {t("contact.form.urgencyLevel")}
                    </Label>
                    <Controller
                      name="urgencyLevel"
                      control={control}
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger>
                            <SelectValue placeholder={t("contact.form.urgencyPlaceholder")} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="routine">{t("contact.form.urgencyOptions.routine")}</SelectItem>
                            <SelectItem value="urgent">{t("contact.form.urgencyOptions.urgent")}</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-foreground font-medium">
                    {t("contact.form.analysisType")}
                  </Label>
                  <div className={`flex flex-wrap gap-4 ${!isMatrixSelected ? 'opacity-50' : ''}`}>
                    <Controller
                      name="analysisTypes"
                      control={control}
                      render={({ field }) => (
                        <>
                          {analysisOptions.map((option) => (
                            <div key={option.id} className={`flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}>
                              <Checkbox
                                id={option.id}
                                disabled={!isMatrixSelected}
                                checked={field.value?.includes(option.id)}
                                onCheckedChange={(checked) => {
                                  const currentValue = field.value || [];
                                  if (checked) {
                                    field.onChange([...currentValue, option.id]);
                                  } else {
                                    field.onChange(currentValue.filter((v) => v !== option.id));
                                  }
                                }}
                              />
                              <Label 
                                htmlFor={option.id} 
                                className={`text-sm font-normal cursor-pointer ${!isMatrixSelected ? 'cursor-not-allowed' : ''}`}
                              >
                                {option.label}
                              </Label>
                            </div>
                          ))}
                        </>
                      )}
                    />
                  </div>
                  {!isMatrixSelected && (
                    <p className="text-sm text-muted-foreground">{t("contact.form.selectMatrixFirst")}</p>
                  )}
                </div>

                <div className="space-y-2 max-w-xs">
                  <Label htmlFor="numberOfSamples" className="text-foreground font-medium">
                    {t("contact.form.numberOfSamples")}
                  </Label>
                  <Input 
                    id="numberOfSamples" 
                    type="number" 
                    min="1"
                    placeholder={t("contact.form.numberOfSamplesPlaceholder")} 
                    {...register("numberOfSamples")} 
                    dir="ltr" 
                  />
                </div>
              </div>

              {/* Section C: Additional Information */}
              <div className="space-y-6">
                <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'} pb-3 border-b border-border/50`}>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
                    <MessageSquareText className="w-4 h-4" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{t("contact.form.sections.additionalInfo")}</h3>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="additionalNotes" className="text-foreground font-medium">
                    {t("contact.form.additionalNotes")}
                  </Label>
                  <Textarea 
                    id="additionalNotes" 
                    placeholder={t("contact.form.additionalNotesPlaceholder")} 
                    rows={4} 
                    {...register("additionalNotes")} 
                    className={errors.additionalNotes ? "border-destructive" : ""} 
                    dir={isRTL ? "rtl" : "ltr"} 
                  />
                  {errors.additionalNotes && <p className="text-sm text-destructive">{errors.additionalNotes.message}</p>}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  type="submit" 
                  size="lg" 
                  disabled={isSubmitting} 
                  className={`w-full bg-primary hover:bg-primary-deep shadow-glow flex items-center justify-center ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  {isSubmitting ? t("contact.form.sending") : (
                    <>
                      <Send className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {t("contact.form.submit")}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <InquirySuccessModal open={showSuccess} onClose={() => setShowSuccess(false)} />
    </section>
  );
};

export default Contact;
