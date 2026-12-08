-- Run this SQL in Supabase SQL Editor.
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id)
);
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id) on delete set null,
  customer_name text not null,
  adults integer not null default 0,
  children integer not null default 0,
  vehicle_type text,
  vehicle_count integer not null default 1,
  service_date date,
  start_time time,
  duration_hours numeric,
  pickup text,
  dropoff text,
  note text,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id)
);
create table if not exists public.booking_stops (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  sort_order integer not null default 1,
  place_name text not null,
  map_url text
);
alter table public.customers enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_stops enable row level security;
-- Authenticated staff can collaborate on shared customer and booking data.
create policy "authenticated users can read customers" on public.customers for select to authenticated using (true);
create policy "authenticated users can add customers" on public.customers for insert to authenticated with check (auth.uid() = created_by);
create policy "authenticated users can update customers" on public.customers for update to authenticated using (true) with check (true);
create policy "authenticated users can read bookings" on public.bookings for select to authenticated using (true);
create policy "authenticated users can add bookings" on public.bookings for insert to authenticated with check (auth.uid() = created_by);
create policy "authenticated users can update bookings" on public.bookings for update to authenticated using (true) with check (true);
create policy "authenticated users can read stops" on public.booking_stops for select to authenticated using (true);
create policy "authenticated users can add stops" on public.booking_stops for insert to authenticated with check (true);
create policy "authenticated users can update stops" on public.booking_stops for update to authenticated using (true) with check (true);
create policy "authenticated users can delete stops" on public.booking_stops for delete to authenticated using (true);
