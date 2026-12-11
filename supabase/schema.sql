-- ============================================================================
-- Livetha Sree Portfolio — Supabase Schema, Public Read RLS, and Storage Setup
-- Admin writes are performed server-side via SUPABASE_SERVICE_ROLE_KEY.
-- Run this script once in the Supabase SQL Editor.
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Shared updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Projects table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  filter_group text not null default 'Analytics',
  short_description text not null default '',
  detailed_description text not null default '',
  sections jsonb not null default '[]'::jsonb,
  technologies text[] not null default '{}',
  image_url text,
  github_url text,
  demo_url text,
  featured boolean not null default false,
  published boolean not null default false,
  verified boolean not null default true,
  status text not null default 'Completed',
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

alter table public.projects enable row level security;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select
  using (published = true);

-- 3. Skills table
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  icon text not null default 'Circle',
  proficiency_label text,
  visible boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (name, category)
);

drop trigger if exists skills_set_updated_at on public.skills;
create trigger skills_set_updated_at
  before update on public.skills
  for each row execute function public.set_updated_at();

alter table public.skills enable row level security;

drop policy if exists "Public can read visible skills" on public.skills;
create policy "Public can read visible skills"
  on public.skills for select
  using (visible = true);

-- 4. Profile table (single row id = 1)
create table if not exists public.profile (
  id integer primary key default 1 check (id = 1),
  name text not null,
  monogram text not null default 'LS',
  headline text not null,
  subtitle text not null,
  hero_description text not null,
  photo_url text,
  github_url text,
  linkedin_url text,
  email text,
  updated_at timestamptz not null default now()
);

drop trigger if exists profile_set_updated_at on public.profile;
create trigger profile_set_updated_at
  before update on public.profile
  for each row execute function public.set_updated_at();

alter table public.profile enable row level security;

drop policy if exists "Public can read profile" on public.profile;
create policy "Public can read profile"
  on public.profile for select
  using (id = 1);

-- 5. Storage bucket for project thumbnails and profile photo
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');
