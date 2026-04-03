-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS for contact_messages
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow public to insert messages
CREATE POLICY "Anyone can send messages" ON contact_messages FOR INSERT WITH CHECK (true);

-- Allow authenticated users (admin) to view messages
CREATE POLICY "Admins can view messages" ON contact_messages FOR SELECT USING (auth.role() = 'authenticated');

-- Add SMTP settings to site_settings
ALTER TABLE site_settings 
ADD COLUMN IF NOT EXISTS smtp_host text,
ADD COLUMN IF NOT EXISTS smtp_port integer,
ADD COLUMN IF NOT EXISTS smtp_user text,
ADD COLUMN IF NOT EXISTS smtp_pass text,
ADD COLUMN IF NOT EXISTS smtp_from_name text,
ADD COLUMN IF NOT EXISTS smtp_from_email text;
