-- Run once in Supabase: SQL Editor > New query > paste > Run
create table if not exists public.patients (
  id bigint generated always as identity primary key,
  ref text unique not null,
  name text not null,
  age int,
  gender text,
  phone text,
  visit_type text,
  department text,
  preferred_date date,
  details text,
  priority text default 'Normal',
  status text default 'Pending',
  created_at timestamptz default now()
);
alter table public.patients enable row level security;
-- Anyone (a patient) may register, but cannot read other registrations
create policy "public can register" on public.patients for insert to anon with check (true);
-- Only signed-in staff can read and update
create policy "staff read" on public.patients for select to authenticated using (true);
create policy "staff update" on public.patients for update to authenticated using (true);
-- Then create a staff user: Authentication > Users > Add user (email + password)
