DROP POLICY IF EXISTS "Anyone can insert photo adjustments" ON public.photo_adjustments;
DROP POLICY IF EXISTS "Anyone can update photo adjustments" ON public.photo_adjustments;
DROP POLICY IF EXISTS "Anyone can delete photo adjustments" ON public.photo_adjustments;

REVOKE INSERT, UPDATE, DELETE ON public.photo_adjustments FROM anon, authenticated;
GRANT SELECT ON public.photo_adjustments TO anon, authenticated;
GRANT ALL ON public.photo_adjustments TO service_role;