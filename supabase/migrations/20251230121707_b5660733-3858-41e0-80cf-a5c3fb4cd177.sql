-- Add whatsapp_number column to contact_settings
ALTER TABLE public.contact_settings 
ADD COLUMN whatsapp_number text;