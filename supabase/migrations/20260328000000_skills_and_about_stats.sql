
-- Skills table
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  level int not null default 0,
  label text,
  created_at timestamptz default now()
);

-- About stats table
create table public.about_stats (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  created_at timestamptz default now()
);

-- RLS
alter table public.skills enable row level security;
alter table public.about_stats enable row level security;

-- Policies
create policy "Skills are publicly readable" on public.skills for select using (true);
create policy "Authenticated users can manage skills" on public.skills for all to authenticated using (true) with check (true);

create policy "About stats are publicly readable" on public.about_stats for select using (true);
create policy "Authenticated users can manage about stats" on public.about_stats for all to authenticated using (true) with check (true);

-- Insert initial data
insert into public.skills (name, level, label) values
('Django', 95, 'Expert'),
('Django REST API', 92, 'Expert'),
('HTML / CSS', 85, 'Advanced'),
('TailwindCSS', 82, 'Advanced'),
('React.js', 80, 'Advanced'),
('JavaScript', 78, 'Proficient');

insert into public.about_stats (label, value) values
('Years Experience', '3+'),
('Projects Completed', '20+'),
('Happy Clients', '15+'),
('Technologies', '10+');
