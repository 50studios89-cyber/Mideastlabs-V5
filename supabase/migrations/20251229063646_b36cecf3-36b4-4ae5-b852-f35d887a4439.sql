-- Create jobs table
CREATE TABLE public.jobs (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    title_en TEXT NOT NULL,
    title_ar TEXT,
    requirements_en TEXT,
    requirements_ar TEXT,
    is_active BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create career_settings table
CREATE TABLE public.career_settings (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    apply_button_type TEXT NOT NULL DEFAULT 'email',
    phone_number TEXT,
    email TEXT,
    apply_button_text_en TEXT DEFAULT 'Apply Now',
    apply_button_text_ar TEXT DEFAULT 'قدم الآن',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on jobs
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

-- Enable RLS on career_settings
ALTER TABLE public.career_settings ENABLE ROW LEVEL SECURITY;

-- RLS policies for jobs
CREATE POLICY "Admins can manage jobs"
ON public.jobs
FOR ALL
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can view active jobs"
ON public.jobs
FOR SELECT
USING (is_active = true);

-- RLS policies for career_settings
CREATE POLICY "Admins can manage career settings"
ON public.career_settings
FOR ALL
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can view career settings"
ON public.career_settings
FOR SELECT
USING (true);

-- Add trigger for jobs updated_at
CREATE TRIGGER update_jobs_updated_at
BEFORE UPDATE ON public.jobs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Add trigger for career_settings updated_at
CREATE TRIGGER update_career_settings_updated_at
BEFORE UPDATE ON public.career_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default career settings
INSERT INTO public.career_settings (apply_button_type, email, apply_button_text_en, apply_button_text_ar)
VALUES ('email', 'hr@example.com', 'Apply Now', 'قدم الآن');