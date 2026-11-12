-- Run AFTER supabase/schema.sql in the existing Supabase project's SQL Editor.
-- Keep anonymous access INSERT-only; submissions are not publicly readable.
DROP POLICY IF EXISTS "Public can submit inquiries" ON public.lead_submissions;
CREATE POLICY "Public can submit inquiries" ON public.lead_submissions
FOR INSERT TO anon, authenticated
WITH CHECK (source = 'Kids Games ₹1250' AND consent_status = 'Opted in');

-- View leads in Supabase SQL Editor (administrator only):
-- SELECT name, whatsapp, email, created_at FROM public.lead_submissions
-- WHERE source = 'Kids Games ₹1250' AND consent_status = 'Opted in'
-- ORDER BY created_at DESC;
-- Do not expose this query through an unauthenticated API.
