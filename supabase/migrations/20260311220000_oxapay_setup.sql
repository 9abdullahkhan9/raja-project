ALTER TABLE public.site_settings DROP COLUMN IF EXISTS evm_wallet_address;
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS oxapay_api_key text;

UPDATE public.payment_methods SET is_active = false;
INSERT INTO public.payment_methods (name, address, is_active) 
VALUES ('Cryptocurrency', 'OxaPay API', true);
