-- Add missing tables for the Vite + React app (pricing_packages, enquiries, audit_logs)
-- Run in Supabase SQL Editor: https://supabase.com/dashboard/project/brxjeuyxgqjmijvivaoj/sql/new

do $$
begin
  if not exists (select 1 from pg_type where typname = 'pricing_type') then
    create type public.pricing_type as enum ('fixed', 'starting_from', 'packages', 'custom_quotation');
  end if;
  if not exists (select 1 from pg_type where typname = 'enquiry_status') then
    create type public.enquiry_status as enum ('new', 'contacted', 'quoted', 'confirmed', 'completed', 'closed');
  end if;
end
$$;

create table if not exists public.pricing_packages (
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

create table if not exists public.enquiries (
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

create table if not exists public.audit_logs (
  id uuid default gen_random_uuid() primary key,
  actor_id uuid references public.admin_users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb,
  ip_address text,
  created_at timestamptz not null default now()
);

create index if not exists idx_pricing_packages_service on public.pricing_packages(service_id);
create index if not exists idx_pricing_packages_visible on public.pricing_packages(is_visible);
create index if not exists idx_enquiries_status on public.enquiries(status);
create index if not exists idx_enquiries_created_at on public.enquiries(created_at desc);

alter table public.pricing_packages enable row level security;
alter table public.enquiries enable row level security;
alter table public.audit_logs enable row level security;

drop policy if exists "Public can view visible pricing packages" on public.pricing_packages;
create policy "Public can view visible pricing packages"
  on public.pricing_packages for select
  using (is_visible = true);

drop policy if exists "Admins manage all pricing" on public.pricing_packages;
create policy "Admins manage all pricing"
  on public.pricing_packages for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public can insert enquiries" on public.enquiries;
create policy "Public can insert enquiries"
  on public.enquiries for insert
  with check (true);

drop policy if exists "Admins manage all enquiries" on public.enquiries;
create policy "Admins manage all enquiries"
  on public.enquiries for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admins manage all audit logs" on public.audit_logs;
create policy "Admins manage all audit logs"
  on public.audit_logs for all
  to authenticated
  using (true)
  with check (true);
