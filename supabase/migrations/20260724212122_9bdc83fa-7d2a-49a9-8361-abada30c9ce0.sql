CREATE TABLE public.photo_adjustments (
  product_id text PRIMARY KEY,
  zoom numeric NOT NULL DEFAULT 1,
  pos_x numeric NOT NULL DEFAULT 50,
  pos_y numeric NOT NULL DEFAULT 50,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.photo_adjustments TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.photo_adjustments TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.photo_adjustments TO authenticated;
GRANT ALL ON public.photo_adjustments TO service_role;
ALTER TABLE public.photo_adjustments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read photo adjustments" ON public.photo_adjustments FOR SELECT USING (true);
CREATE POLICY "Anyone can insert photo adjustments" ON public.photo_adjustments FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update photo adjustments" ON public.photo_adjustments FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Anyone can delete photo adjustments" ON public.photo_adjustments FOR DELETE USING (true);