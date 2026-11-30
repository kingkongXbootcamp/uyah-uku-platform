-- UYAH-UKU starter schema. Review with a security-minded developer before production.
create extension if not exists pgcrypto;

create type publication_status as enum ('draft','review','published','archived');

create table public.locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  island text not null default 'Bali',
  latitude double precision,
  longitude double precision,
  description text,
  created_at timestamptz not null default now()
);

create table public.communities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  location_id uuid references public.locations(id),
  created_at timestamptz not null default now()
);

create table public.salt_makers (
  id uuid primary key default gen_random_uuid(),
  community_id uuid references public.communities(id),
  display_name text not null,
  biography text,
  family_history text,
  experience_years integer check (experience_years is null or experience_years >= 0),
  publication_status publication_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table public.stories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  summary text,
  body text,
  category text,
  language text not null default 'en',
  status publication_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.knowledge_entries (
  id uuid primary key default gen_random_uuid(),
  community_id uuid references public.communities(id),
  title text not null,
  local_term text,
  description text,
  technique text,
  source_type text,
  access_level text not null default 'community_review'
    check (access_level in ('public','community_review','restricted')),
  status publication_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table public.observations (
  id uuid primary key default gen_random_uuid(),
  location_id uuid references public.locations(id),
  observation_type text not null,
  observed_at timestamptz not null,
  value numeric,
  unit text,
  narrative text,
  source_type text not null default 'community_observation',
  verification_status text not null default 'unverified',
  created_at timestamptz not null default now()
);

create table public.consents (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null,
  subject_type text not null,
  purpose text not null,
  media_usage boolean not null default false,
  translation_usage boolean not null default false,
  public_access boolean not null default false,
  consent_status text not null check (consent_status in ('pending','granted','withdrawn','restricted')),
  recorded_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null,
  media_type text not null,
  caption text,
  creator text,
  rights_status text,
  consent_id uuid references public.consents(id),
  created_at timestamptz not null default now()
);

-- Enable RLS. Add role-specific policies before connecting any write-capable UI.
alter table public.locations enable row level security;
alter table public.communities enable row level security;
alter table public.salt_makers enable row level security;
alter table public.stories enable row level security;
alter table public.knowledge_entries enable row level security;
alter table public.observations enable row level security;
alter table public.consents enable row level security;
alter table public.media_assets enable row level security;

-- Public can read published stories only. Add equivalent reviewed policies
-- for other public content after deciding the project's editorial governance.
create policy "Public reads published stories"
on public.stories for select
using (status = 'published');

-- No public write policies are intentionally provided.
-- Keep consent and restricted knowledge inaccessible to anon/authenticated users
-- until explicit, reviewed policies are implemented.
