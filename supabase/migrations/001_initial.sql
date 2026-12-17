-- Ahladha Productions — Supabase / PostgreSQL schema
-- Migration: 001_initial.sql
-- Run this in the Supabase SQL Editor to set up the database.

-- Enable extensions
create extension if not exists pgcrypto;

-- ------------------------------------------------------------------
-- 1. profiles / admin_users
-- ------------------------------------------------------------------
create table public.admin_users (
  id uuid references auth.users not null primary key,
  email text unique not null,
  full_name text,
  avatar_url text,
  role public.user_role not null default 'staff',
  is_active boolean not null default true,
  last_sign_in_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------------
-- Role type
-- ------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'user_role') then
    create type public.user_role as enum ('super_admin', 'admin', 'staff');
  end if;
end
$$;

-- ------------------------------------------------------------------
-- 2. categories
-- ------------------------------------------------------------------
create table public.categories (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique not null,
  description text,
  cover_image_id uuid,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------------
-- 3. services
-- ------------------------------------------------------------------
create table public.services (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique not null,
  description text not null,
  short_description text,
  cover_image_id uuid,
  category_id uuid references public.categories(id) on delete set null,
  starting_price numeric,
  pricing_type public.pricing_type not null default 'packages',
  is_active boolean not null default true,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$
begin
  if not exists (select 1 from pg_type where typname = 'pricing_type') then
    create type public.pricing_type as enum ('fixed', 'starting_from', 'packages', 'custom_quotation');
  end if;
end
$$;

-- ------------------------------------------------------------------
-- 4. portfolio_projects
-- ------------------------------------------------------------------
create table public.portfolio_projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  description text,
  category_id uuid references public.categories(id) on delete set null,
  cover_image_id uuid,
  location text,
  shoot_date date,
  is_featured boolean not null default false,
  visibility public.project_visibility not null default 'draft',
  view_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$
begin
  if not exists (select 1 from pg_type where typname = 'project_visibility') then
    create type public.project_visibility as enum ('draft', 'published', 'archived');
  end if;
end
$$;

-- ------------------------------------------------------------------
-- 5. media_assets
-- ------------------------------------------------------------------
create table public.media_assets (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  filename text not null,
  file_path text not null,
  file_url text not null,
  thumbnail_url text,
  mime_type text not null,
  size_bytes bigint not null,
  width integer,
  height integer,
  duration_seconds integer,
  kind public.media_kind not null,
  alt_text text,
  caption text,
  sort_order integer not null default 0,
  project_id uuid references public.portfolio_projects(id) on delete set null,
  is_cover boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$
begin
  if not exists (select 1 from pg_type where typname = 'media_kind') then
    create type public.media_kind as enum ('image', 'video');
  end if;
end
$$;

-- ------------------------------------------------------------------
-- 6. pricing_packages
-- ------------------------------------------------------------------
create table public.pricing_packages (
  id uuid default gen_random_uuid() primary key,
  service_id uuid not null references public.services(id) on delete cascade,
  name text not null,
  slug text not null,
  description text,
  price numeric,
  pricing_type public.pricing_type not null default 'fixed',
  is_visible boolean not null default true,
  is_popular boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (service_id, slug)
);

-- ------------------------------------------------------------------
-- 7. package_features
-- ------------------------------------------------------------------
create table public.package_features (
  id uuid default gen_random_uuid() primary key,
  package_id uuid not null references public.pricing_packages(id) on delete cascade,
  label text not null,
  included boolean not null default true,
  sort_order integer not null default 0
);

-- ------------------------------------------------------------------
-- 8. enquiries
-- ------------------------------------------------------------------
create table public.enquiries (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  phone text not null,
  email text,
  shoot_type text,
  preferred_date date,
  event_location text,
  selected_package text,
  approximate_budget numeric,
  message text,
  privacy_consent boolean not null default false,
  status public.enquiry_status not null default 'new',
  admin_notes text,
  updated_by uuid references public.admin_users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$
begin
  if not exists (select 1 from pg_type where typname = 'enquiry_status') then
    create type public.enquiry_status as enum ('new', 'contacted', 'quoted', 'confirmed', 'completed', 'closed');
  end if;
end
$$;

-- ------------------------------------------------------------------
-- 9. testimonials
-- ------------------------------------------------------------------
create table public.testimonials (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text,
  content text not null,
  image_id uuid references public.media_assets(id) on delete set null,
  rating integer check (rating >= 1 and rating <= 5),
  is_approved boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------------
-- 10. faqs
-- ------------------------------------------------------------------
create table public.faqs (
  id uuid default gen_random_uuid() primary key,
  question text not null,
  answer text not null,
  category text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------------
-- 11. site_settings
-- ------------------------------------------------------------------
create table public.site_settings (
  id uuid default gen_random_uuid() primary key,
  key text unique not null,
  value text,
  value_type public.setting_value_type not null default 'text',
  "group" text,
  updated_at timestamptz not null default now()
);

do $$
begin
  if not exists (select 1 from pg_type where typname = 'setting_value_type') then
    create type public.setting_value_type as enum ('text', 'rich_text', 'number', 'boolean', 'image', 'url');
  end if;
end
$$;

-- ------------------------------------------------------------------
-- 12. audit_logs
-- ------------------------------------------------------------------
create table public.audit_logs (
  id uuid default gen_random_uuid() primary key,
  actor_id uuid references public.admin_users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb,
  ip_address text,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------------
-- Indexes
-- ------------------------------------------------------------------
create index idx_portfolio_projects_category on public.portfolio_projects(category_id);
create index idx_portfolio_projects_visibility on public.portfolio_projects(visibility);
create index idx_portfolio_projects_featured on public.portfolio_projects(is_featured);
create index idx_media_assets_project on public.media_assets(project_id);
create index idx_media_assets_kind on public.media_assets(kind);
create index idx_pricing_packages_service on public.pricing_packages(service_id);
create index idx_pricing_packages_visible on public.pricing_packages(is_visible);
create index idx_enquiries_status on public.enquiries(status);
create index idx_enquiries_created at on public.enquiries(created_at desc);
create index idx_faqs_published on public.faqs(is_published);
create index idx_site_settings_key on public.site_settings(key);

-- ------------------------------------------------------------------
-- Updated-at triggers
-- ------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

do $$
declare tbl text;
begin
  for tbl in (
    select tablename from pg_tables where schemaname = 'public'
  )
  loop
    execute format($f$
      create trigger %I_set_updated_at before update on public.%I
      for each row execute function public.set_updated_at();
    $f$, tbl, tbl);
  end loop;
end $$;

-- ------------------------------------------------------------------
-- Row Level Security
-- ------------------------------------------------------------------
alter table public.admin_users enable row level security;
alter table public.categories enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.media_assets enable row level security;
alter table public.pricing_packages enable row level security;
alter table public.package_features enable row level security;
alter table public.enquiries enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;
alter table public.site_settings enable row level security;
alter table public.audit_logs enable row level security;

-- Public read access for published content
create policy "Public can view active categories"
  on public.categories for select
  using (is_active = true);

create policy "Public can view active services"
  on public.services for select
  using (is_active = true);

create policy "Public can view published projects"
  on public.portfolio_projects for select
  using (visibility = 'published');

create policy "Public can view media assets"
  on public.media_assets for select
  using (true);

create policy "Public can view visible pricing packages"
  on public.pricing_packages for select
  using (is_visible = true);

create policy "Public can view package features"
  on public.package_features for select
  using (true);

create policy "Public can view approved testimonials"
  on public.testimonials for select
  using (is_approved = true);

create policy "Public can view published faqs"
  on public.faqs for select
  using (is_published = true);

create policy "Public can view site settings"
  on public.site_settings for select
  using (true);

-- Public can insert enquiries
create policy "Public can insert enquiries"
  on public.enquiries for insert
  with (check (true));

-- Admin full access (authenticated users with admin role)
create policy "Admin full access"
  on public.admin_users for all
  using (auth.uid() = id);

create policy "Admins manage all content"
  on public.categories for all
  using (auth.uid() is not null);

create policy "Admins manage all services"
  on public.services for all
  using (auth.uid() is not null);

create policy "Admins manage all projects"
  on public.portfolio_projects for all
  using (auth.uid() is not null);

create policy "Admins manage all media"
  on public.media_assets for all
  using (auth.uid() is not null);

create policy "Admins manage all pricing"
  on public.pricing_packages for all
  using (auth.uid() is not null);

create policy "Admins manage all package features"
  on public.package_features for all
  using (auth.uid() is not null);

create policy "Admins manage all enquiries"
  on public.enquiries for all
  using (auth.uid() is not null);

create policy "Admins manage all testimonials"
  on public.testimonials for all
  using (auth.uid() is not null);

create policy "Admins manage all faqs"
  on public.faqs for all
  using (auth.uid() is not null);

create policy "Admins manage all site settings"
  on public.site_settings for all
  using (auth.uid() is not null);

create policy "Admins manage all audit logs"
  on public.audit_logs for all
  using (auth.uid() is not null);

-- ------------------------------------------------------------------
-- Development seed data (placeholders — replace with real business data)
-- ------------------------------------------------------------------
insert into public.categories (name, slug, sort_order) values
  ('Wedding', 'wedding', 1),
  ('Pre-Wedding', 'pre-wedding', 2),
  ('Birthday', 'birthday', 3),
  ('Corporate', 'corporate', 4),
  ('Product', 'product', 5),
  ('Half-Saree', 'half-saree', 6),
  ('Maternity', 'maternity', 7),
  ('Traditional', 'traditional', 8),
  ('Candid', 'candid', 9),
  ('Drone', 'drone', 10)
on conflict (slug) do nothing;

insert into public.faqs (question, answer, category, sort_order) values
  ('How do I book a shoot?', 'Send an enquiry via the contact form or WhatsApp with your event type, date, location and budget. We’ll reply with availability and a quotation.', 'Booking', 1),
  ('Are the prices final?', 'Prices shown are starting prices in Indian Rupees (₹). The final investment depends on your event, location and duration.', 'Pricing', 2),
  ('Do you offer packages?', 'Yes. Each service has packages with listed inclusions, and custom quotations are available.', 'Packages', 3),
  ('How long does a shoot take?', 'It depends on the service. A wedding is full-day; a pre-wedding shoot is typically half a day.', 'General', 4),
  ('Do you travel outside your base city?', 'Yes, we travel across India. Travel and accommodation are quoted separately.', 'General', 5),
  ('When will I receive my photos?', 'Edited galleries are typically delivered within 3–6 weeks after the shoot.', 'Delivery', 6),
  ('Can I reschedule my booking?', 'Yes, contact us as early as possible to move to a new available date.', 'Booking', 7),
  ('Is drone coverage available?', 'Yes, subject to local permissions and weather conditions.', 'General', 8)
on conflict (id) do nothing;
