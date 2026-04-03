
-- Add new columns to products table
ALTER TABLE products ADD COLUMN IF NOT EXISTS long_description text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS thumbnail text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS screenshots text[] DEFAULT '{}'::text[];
ALTER TABLE products ADD COLUMN IF NOT EXISTS product_type text DEFAULT 'paid';
ALTER TABLE products ADD COLUMN IF NOT EXISTS download_link text;

-- Create payment_methods table
CREATE TABLE IF NOT EXISTS payment_methods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  address text NOT NULL,
  icon_url text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;

-- Public can read active payment methods
CREATE POLICY "Payment methods are publicly readable" ON payment_methods
  FOR SELECT TO public USING (true);

-- Authenticated can manage payment methods
CREATE POLICY "Authenticated users can insert payment methods" ON payment_methods
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update payment methods" ON payment_methods
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Authenticated users can delete payment methods" ON payment_methods
  FOR DELETE TO authenticated USING (true);

-- Add new columns to orders table
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method_id uuid REFERENCES payment_methods(id);
ALTER TABLE orders ADD COLUMN IF NOT EXISTS transaction_id text;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS status text DEFAULT 'pending';
