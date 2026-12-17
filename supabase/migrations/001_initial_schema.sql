-- Supabase schema for Grand Gardenia CMS
-- Zero-budget: uses Supabase free tier
-- Row Level Security (RLS) enabled on all tables

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- booking_enquiries table
-- ============================================
create table if not exists public.booking_enquiries (
  id uuid primary key default uuid_generate_v4(),
  ref text unique not null default ('ENQ-' || to_char(now(), 'YYYYMMDD') || '-' || lpad(uuid_generate_v4()::text, 8, '0')),
  name text not null,
  email text not null,
  phone text,
  dates text,
  guests text,
  room_interest text,
  message text,
  status text not null default 'New Request' check (status in ('New Request', 'Pending Review', 'Confirmed', 'Rejected', 'Cancelled', 'Completed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Row Level Security for booking_enquiries
alter table public.booking_enquiries enable row level security;

-- Public can insert enquiries (no select)
create policy "Public can insert booking enquiries"
  on public.booking_enquiries
  for insert
  to anon
  with check (true);

-- Authenticated staff can read and update enquiries
create policy "Authenticated staff can manage booking enquiries"
  on public.booking_enquiries
  for all
  to authenticated
  using (true)
  with check (true);

-- ============================================
-- content_items table (CMS content management)
-- ============================================
create table if not exists public.content_items (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  content_type text not null default 'page' check (content_type in ('page', 'article', 'block')),
  body text,
  status text not null default 'Draft' check (status in ('Draft', 'Pending Review', 'Approved', 'Scheduled', 'Published', 'Unpublished', 'Returned')),
  seo_metadata jsonb default '{}',
  submitted_by text,
  submitted_at timestamptz,
  approved_by text,
  approved_at timestamptz,
  scheduled_for timestamptz,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.content_items enable row level security;

create policy "Public can read published content"
  on public.content_items
  for select
  to anon
  using (status = 'Published');

create policy "Authenticated staff can manage content"
  on public.content_items
  for all
  to authenticated
  using (true)
  with check (true);

-- ============================================
-- media_assets table
-- ============================================
create table if not exists public.media_assets (
  id uuid primary key default uuid_generate_v4(),
  file_name text not null,
  file_type text not null,
  file_size integer not null,
  storage_path text unique not null,
  alt_text text,
  caption text,
  uploaded_by text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.media_assets enable row level security;

create policy "Public can read media assets"
  on public.media_assets
  for select
  to anon
  using (true);

create policy "Authenticated staff can manage media"
  on public.media_assets
  for all
  to authenticated
  using (true)
  with check (true);

-- ============================================
-- audit_logs table
-- ============================================
create table if not exists public.audit_logs (
  id uuid primary key default uuid_generate_v4(),
  actor text,
  action text not null,
  target_type text,
  target_id text,
  details jsonb default '{}',
  created_at timestamptz default now()
);

alter table public.audit_logs enable row level security;

create policy "Authenticated staff can read audit logs"
  on public.audit_logs
  for select
  to authenticated
  using (true);

create policy "System can insert audit logs"
  on public.audit_logs
  for insert
  to authenticated
  with check (true);

-- ============================================
-- indexes
-- ============================================
create index if not exists idx_booking_enquiries_status on public.booking_enquiries(status);
create index if not exists idx_booking_enquiries_created_at on public.booking_enquiries(created_at);
create index if not exists idx_content_items_status on public.content_items(status);
create index if not exists idx_content_items_slug on public.content_items(slug);
create index if not exists idx_media_assets_file_type on public.media_assets(file_type);
create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at);

-- ============================================
-- Row Level Security notes
-- ============================================
-- All tables have RLS enabled.
-- Public (anon) role: read published content + media, insert booking enquiries only.
-- Authenticated role: full access to manage all tables.
-- Hiding UI controls is NOT authorization — server-side RLS enforces all access.
