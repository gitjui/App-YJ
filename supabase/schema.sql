create table if not exists public.user_signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  gender text not null,
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  date_of_birth date not null,
  city text not null,
  work_area text,
  company text not null,
  job_title text not null,
  work_email text,
  linkedin_url text,
  years_experience text not null,
  career_goals text[] not null default '{}',
  relationship_goal text not null,
  about_me text,
  agree_terms boolean not null,
  source text not null default 'yourjodi.com'
);

create unique index if not exists user_signups_email_key on public.user_signups (email);

alter table public.user_signups enable row level security;

drop policy if exists "Allow public signup inserts" on public.user_signups;

create policy "Allow public signup inserts"
on public.user_signups
for insert
to anon, authenticated
with check (true);
