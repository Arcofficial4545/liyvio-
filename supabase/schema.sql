-- Liyvio marketing site: form submissions.
-- Run in the Supabase SQL editor. The site inserts with the anon key; RLS allows INSERT only.
-- Nobody can read these tables with the anon key. Read them in the dashboard or with the service role.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) <= 254),
  source text not null default 'unknown' check (char_length(source) <= 64),
  locale text not null default 'en' check (locale in ('en', 'ur', 'ar')),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  organisation text not null check (char_length(organisation) between 2 and 160),
  website_type text not null check (website_type in ('saas', 'store', 'university', 'other')),
  language text not null check (language in ('en', 'ur', 'ar')),
  message text not null check (char_length(message) between 10 and 4000),
  consent boolean not null check (consent),
  locale text not null default 'en' check (locale in ('en', 'ur', 'ar')),
  created_at timestamptz not null default now()
);

create table if not exists public.study_participants (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  background text not null check (background in ('student', 'business', 'educator', 'developer', 'other')),
  language text not null check (language in ('en', 'ur', 'ar')),
  consent boolean not null check (consent),
  locale text not null default 'en' check (locale in ('en', 'ur', 'ar')),
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;
alter table public.contact_requests enable row level security;
alter table public.study_participants enable row level security;

-- Insert-only for anonymous visitors. No select, update or delete policies exist, so those are denied.
drop policy if exists "anon can join waitlist" on public.waitlist;
create policy "anon can join waitlist" on public.waitlist for insert to anon with check (true);

drop policy if exists "anon can send contact request" on public.contact_requests;
create policy "anon can send contact request" on public.contact_requests for insert to anon with check (consent);

drop policy if exists "anon can sign up for study" on public.study_participants;
create policy "anon can sign up for study" on public.study_participants for insert to anon with check (consent);
