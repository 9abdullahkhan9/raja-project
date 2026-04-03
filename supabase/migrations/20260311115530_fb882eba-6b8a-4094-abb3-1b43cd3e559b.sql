
-- Products
create table public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  price decimal not null default 0,
  category text,
  demo_url text,
  images text[] default '{}',
  created_at timestamptz default now()
);

-- Projects
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  tech_tags text[] default '{}',
  demo_url text,
  github_url text,
  thumbnail text,
  created_at timestamptz default now()
);

-- Orders
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  notes text,
  items jsonb not null default '[]',
  total decimal not null default 0,
  created_at timestamptz default now()
);

-- Site Settings (single row)
create table public.site_settings (
  id int primary key default 1,
  site_title text default 'Developer Portfolio',
  hero_name text default 'Developer',
  hero_tagline text default 'Full-Stack Developer',
  hero_cta_primary text default 'View Projects',
  hero_cta_secondary text default 'Hire Me',
  logo_url text,
  github_url text,
  linkedin_url text,
  twitter_url text,
  email text
);

-- Insert default settings row
insert into public.site_settings (id) values (1);

-- RLS
alter table public.products enable row level security;
alter table public.projects enable row level security;
alter table public.orders enable row level security;
alter table public.site_settings enable row level security;

-- Products: public read, admin write
create policy "Products are publicly readable" on public.products for select using (true);
create policy "Authenticated users can insert products" on public.products for insert to authenticated with check (true);
create policy "Authenticated users can update products" on public.products for update to authenticated using (true) with check (true);
create policy "Authenticated users can delete products" on public.products for delete to authenticated using (true);

-- Projects: public read, admin write
create policy "Projects are publicly readable" on public.projects for select using (true);
create policy "Authenticated users can insert projects" on public.projects for insert to authenticated with check (true);
create policy "Authenticated users can update projects" on public.projects for update to authenticated using (true) with check (true);
create policy "Authenticated users can delete projects" on public.projects for delete to authenticated using (true);

-- Orders: public insert, admin read
create policy "Anyone can create orders" on public.orders for insert with check (true);
create policy "Authenticated users can view orders" on public.orders for select to authenticated using (true);

-- Site Settings: public read, admin write
create policy "Site settings are publicly readable" on public.site_settings for select using (true);
create policy "Authenticated users can update settings" on public.site_settings for update to authenticated using (true) with check (true);

-- Storage buckets
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
insert into storage.buckets (id, name, public) values ('site-assets', 'site-assets', true);
insert into storage.buckets (id, name, public) values ('project-images', 'project-images', true);

-- Storage policies
create policy "Public read product images" on storage.objects for select using (bucket_id = 'product-images');
create policy "Auth upload product images" on storage.objects for insert to authenticated with check (bucket_id = 'product-images');
create policy "Auth delete product images" on storage.objects for delete to authenticated using (bucket_id = 'product-images');

create policy "Public read site assets" on storage.objects for select using (bucket_id = 'site-assets');
create policy "Auth upload site assets" on storage.objects for insert to authenticated with check (bucket_id = 'site-assets');
create policy "Auth delete site assets" on storage.objects for delete to authenticated using (bucket_id = 'site-assets');

create policy "Public read project images" on storage.objects for select using (bucket_id = 'project-images');
create policy "Auth upload project images" on storage.objects for insert to authenticated with check (bucket_id = 'project-images');
create policy "Auth delete project images" on storage.objects for delete to authenticated using (bucket_id = 'project-images');
