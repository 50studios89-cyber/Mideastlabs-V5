-- Create storage bucket for site data
INSERT INTO storage.buckets (id, name, public)
VALUES ('site-data', 'site-data', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to site-data bucket
CREATE POLICY "Public can read site data"
ON storage.objects
FOR SELECT
USING (bucket_id = 'site-data');

-- Allow authenticated admins to upload/update site data
CREATE POLICY "Admins can manage site data"
ON storage.objects
FOR ALL
USING (bucket_id = 'site-data' AND has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (bucket_id = 'site-data' AND has_role(auth.uid(), 'admin'::app_role));