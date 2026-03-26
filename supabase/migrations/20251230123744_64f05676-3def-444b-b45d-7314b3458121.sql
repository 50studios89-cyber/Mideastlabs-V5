-- Add show_in_footer column to services table
ALTER TABLE public.services 
ADD COLUMN show_in_footer boolean DEFAULT false;