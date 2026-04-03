
-- Pricing plans table
create table if not exists public.pricing_plans (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  price decimal not null default 0,
  features text[] default '{}',
  is_popular boolean default false,
  created_at timestamptz default now()
);

-- RLS
alter table public.pricing_plans enable row level security;

-- Policies
create policy "Pricing plans are publicly readable" on public.pricing_plans for select using (true);
create policy "Authenticated users can manage pricing plans" on public.pricing_plans for all to authenticated using (true) with check (true);

-- Insert initial data if empty
insert into public.pricing_plans (title, price, features, is_popular)
select 'Basic', 99, '{Custom UI Design, Responsive Layout, Basic SEO, 1 Month Support}', false
where not exists (select 1 from public.pricing_plans where title = 'Basic');

insert into public.pricing_plans (title, price, features, is_popular)
select 'Professional', 249, '{Advanced Backend Logic, Database Integration, Admin Dashboard, 3 Months Support}', true
where not exists (select 1 from public.pricing_plans where title = 'Professional');

insert into public.pricing_plans (title, price, features, is_popular)
select 'Enterprise', 499, '{Full Stack Application, E-commerce Features, Custom API Development, Lifetime Support}', false
where not exists (select 1 from public.pricing_plans where title = 'Enterprise');
