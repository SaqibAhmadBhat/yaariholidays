-- Yaari Holidays Production PostgreSQL Schema & Row Level Security
-- Compatible with Supabase PostgreSQL

create extension if not exists "pgcrypto";

-- 1. Staff & Role-Based Permissions
create table if not exists public.staff_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null check (role in ('owner', 'sales_manager', 'staff', 'content_editor')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create or replace function public.get_staff_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.staff_profiles
  where id = auth.uid() and active = true
  limit 1;
$$;

-- 2. Business Settings (Owner-editable without code changes)
create table if not exists public.business_settings (
  id int primary key default 1 check (id = 1),
  company_name text not null default 'Yaari Holidays',
  founder_name text not null default 'Mr. Ashiq Hussain',
  sales_manager_name text not null default 'Mr. Ruhaan Nazir Bhat',
  primary_phone text not null default '+91 9797525630',
  secondary_phones text[] not null default array['+91 8899336617', '+91 9149472642'],
  landline text not null default '+91 1951 457824',
  address text not null default 'Near International Airport, Humhama, Srinagar, Jammu and Kashmir – 190021, India',
  latitude double precision not null default 34.032953,
  longitude double precision not null default 74.741196,
  verified_email text,
  confirmed_whatsapp text,
  registration_number text,
  business_hours text,
  updated_at timestamptz not null default now()
);

-- 3. Destinations
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  region text not null,
  district text not null,
  tagline text not null,
  summary text not null,
  introduction text not null,
  altitude_meters int not null,
  distance_km int not null,
  drive_duration_text text not null,
  lat double precision not null,
  lng double precision not null,
  image_url text not null,
  best_time text not null,
  permits_and_access text not null,
  accessibility_notes text not null,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 4. Tour Packages
create table if not exists public.tour_packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null,
  category text not null,
  categories text[] not null default '{}',
  days int not null check (days > 0),
  nights int not null check (nights >= 0),
  route_stops text[] not null default '{}',
  overview text not null,
  itinerary_json jsonb not null default '[]'::jsonb,
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 5. Hotels & Vehicles Inventory
create table if not exists public.hotels (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  destination_slug text not null,
  category text not null,
  has_central_heating boolean not null default false,
  contact_notes text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  model_name text not null,
  vehicle_type text not null,
  seating_capacity int not null check (seating_capacity > 0),
  winter_4x4_capable boolean not null default false,
  driver_notes text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 6. Customer Enquiries & CRM Pipeline
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  customer_name text not null,
  mobile_number text not null,
  email text,
  travel_dates text not null,
  travellers_count text not null,
  selected_package text,
  preferred_destinations text,
  budget text,
  hotel_preference text,
  special_requirements text,
  source_page text not null default 'website',
  stage text not null default 'New' check (stage in ('New', 'Contacted', 'Quotation Sent', 'Follow-up', 'Confirmed', 'Completed', 'Cancelled')),
  assigned_staff_id uuid references public.staff_profiles(id) on delete set null,
  follow_up_at timestamptz,
  internal_notes text,
  submission_fingerprint text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_stage on public.enquiries(stage);
create index if not exists idx_enquiries_created_at on public.enquiries(created_at desc);
create index if not exists idx_enquiries_fingerprint on public.enquiries(submission_fingerprint, created_at desc);

-- 7. Quotations & Bookings
create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(),
  quote_number text not null unique,
  enquiry_id uuid references public.enquiries(id) on delete set null,
  customer_name text not null,
  package_title text not null,
  total_amount_inr numeric(12, 2),
  valid_until date,
  inclusions_summary text not null,
  cancellation_terms text not null,
  status text not null default 'Draft' check (status in ('Draft', 'Sent', 'Accepted', 'Expired')),
  created_by uuid references public.staff_profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_ref text not null unique,
  enquiry_id uuid references public.enquiries(id) on delete set null,
  quotation_id uuid references public.quotations(id) on delete set null,
  customer_name text not null,
  travel_start_date date not null,
  travel_end_date date not null,
  hotel_id uuid references public.hotels(id) on delete set null,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  status text not null default 'Confirmed' check (status in ('Confirmed', 'In Progress', 'Completed', 'Cancelled')),
  notes text,
  created_at timestamptz not null default now()
);

-- 8. Content: Journal, Gallery, Verified Reviews, SEO Metadata
create table if not exists public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  excerpt text not null,
  sections_json jsonb not null default '[]'::jsonb,
  cover_image text not null,
  author_name text not null default 'Yaari Holidays Srinagar Desk',
  published boolean not null default true,
  reviewed_at date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  destination_slug text,
  image_url text not null,
  alt_text text not null,
  license text,
  attribution text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  reviewer_name text not null,
  origin_city text,
  travel_month text,
  comment text not null,
  source text not null default 'Google Maps / Direct',
  verified boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.seo_metadata (
  id uuid primary key default gen_random_uuid(),
  route_path text not null unique,
  seo_title text not null,
  meta_description text not null,
  canonical_url text,
  updated_at timestamptz not null default now()
);

-- 9. Administrative Audit Logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  actor_email text,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- =====================================================================
-- ENABLE ROW LEVEL SECURITY ON EVERY TABLE
-- =====================================================================
alter table public.staff_profiles enable row level security;
alter table public.business_settings enable row level security;
alter table public.destinations enable row level security;
alter table public.tour_packages enable row level security;
alter table public.hotels enable row level security;
alter table public.vehicles enable row level security;
alter table public.enquiries enable row level security;
alter table public.quotations enable row level security;
alter table public.bookings enable row level security;
alter table public.journal_posts enable row level security;
alter table public.gallery_items enable row level security;
alter table public.reviews enable row level security;
alter table public.seo_metadata enable row level security;
alter table public.audit_logs enable row level security;

-- Public Read Policies (Strictly non-PII published content)
create policy "Public read business settings" on public.business_settings
  for select using (true);

create policy "Public read published destinations" on public.destinations
  for select using (published = true);

create policy "Public read published packages" on public.tour_packages
  for select using (published = true);

create policy "Public read published journal" on public.journal_posts
  for select using (published = true);

create policy "Public read published gallery" on public.gallery_items
  for select using (published = true);

create policy "Public read verified published reviews" on public.reviews
  for select using (verified = true and published = true);

create policy "Public read seo metadata" on public.seo_metadata
  for select using (true);

-- Staff Profile Policies
create policy "Staff view own profile or owner views all" on public.staff_profiles
  for select using (auth.uid() = id or public.get_staff_role() = 'owner');

create policy "Owner manages staff profiles" on public.staff_profiles
  for all using (public.get_staff_role() = 'owner')
  with check (public.get_staff_role() = 'owner');

-- Business Settings Management (Owner only)
create policy "Owner updates business settings" on public.business_settings
  for all using (public.get_staff_role() = 'owner')
  with check (public.get_staff_role() = 'owner');

-- CRM Policies (Owner, Sales Manager, Staff)
create policy "Sales team manages enquiries" on public.enquiries
  for all using (public.get_staff_role() in ('owner', 'sales_manager', 'staff'))
  with check (public.get_staff_role() in ('owner', 'sales_manager', 'staff'));

create policy "Sales team manages quotations" on public.quotations
  for all using (public.get_staff_role() in ('owner', 'sales_manager', 'staff'))
  with check (public.get_staff_role() in ('owner', 'sales_manager', 'staff'));

create policy "Sales team manages bookings" on public.bookings
  for all using (public.get_staff_role() in ('owner', 'sales_manager', 'staff'))
  with check (public.get_staff_role() in ('owner', 'sales_manager', 'staff'));

create policy "Operations manages hotels" on public.hotels
  for all using (public.get_staff_role() in ('owner', 'sales_manager', 'staff'))
  with check (public.get_staff_role() in ('owner', 'sales_manager', 'staff'));

create policy "Operations manages vehicles" on public.vehicles
  for all using (public.get_staff_role() in ('owner', 'sales_manager', 'staff'))
  with check (public.get_staff_role() in ('owner', 'sales_manager', 'staff'));

-- Content Management Policies (Owner, Sales Manager, Content Editor)
create policy "Editors manage destinations" on public.destinations
  for all using (public.get_staff_role() in ('owner', 'sales_manager', 'content_editor'))
  with check (public.get_staff_role() in ('owner', 'sales_manager', 'content_editor'));

create policy "Editors manage packages" on public.tour_packages
  for all using (public.get_staff_role() in ('owner', 'sales_manager', 'content_editor'))
  with check (public.get_staff_role() in ('owner', 'sales_manager', 'content_editor'));

create policy "Editors manage journal posts" on public.journal_posts
  for all using (public.get_staff_role() in ('owner', 'content_editor'))
  with check (public.get_staff_role() in ('owner', 'content_editor'));

create policy "Editors manage gallery" on public.gallery_items
  for all using (public.get_staff_role() in ('owner', 'content_editor'))
  with check (public.get_staff_role() in ('owner', 'content_editor'));

create policy "Managers moderate reviews" on public.reviews
  for all using (public.get_staff_role() in ('owner', 'sales_manager'))
  with check (public.get_staff_role() in ('owner', 'sales_manager'));

create policy "Editors manage seo metadata" on public.seo_metadata
  for all using (public.get_staff_role() in ('owner', 'content_editor'))
  with check (public.get_staff_role() in ('owner', 'content_editor'));

-- Audit Logs (Owner & Sales Manager read; authenticated staff insert)
create policy "Managers read audit logs" on public.audit_logs
  for select using (public.get_staff_role() in ('owner', 'sales_manager'));

create policy "Staff write audit logs" on public.audit_logs
  for insert with check (public.get_staff_role() in ('owner', 'sales_manager', 'staff', 'content_editor'));
