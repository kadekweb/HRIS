-- KerjaIndo HRIS — Skema Database & Row Level Security (Supabase / PostgreSQL)
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor.

create extension if not exists "pgcrypto";

-- 1. Perusahaan
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  timezone text not null default 'Asia/Makassar',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Profil Akun (terhubung ke auth.users Supabase)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  company_id uuid references public.companies(id),
  role text not null check (role in ('admin', 'employee')) default 'employee',
  full_name text not null,
  nik text unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. Data Karyawan
create table if not exists public.employees (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid unique references public.profiles(id) on delete set null,
  company_id uuid not null references public.companies(id),
  employee_code text not null,
  full_name text not null,
  department text,
  location_name text,
  work_schedule text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (company_id, employee_code)
);

-- 4. Absensi Harian
create table if not exists public.attendance_days (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  company_id uuid not null references public.companies(id),
  work_date date not null,
  check_in_at timestamptz,
  check_out_at timestamptz,
  status text not null check (status in (
    'hadir', 'terlambat', 'tidak_lengkap', 'istirahat',
    'cuti', 'izin', 'libur_terjadwal', 'belum_masuk'
  )) default 'belum_masuk',
  notes text,
  created_at timestamptz not null default now(),
  unique (employee_id, work_date)
);

-- 5. Pengajuan Cuti / Izin / Koreksi Absensi
create table if not exists public.leave_requests (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  company_id uuid not null references public.companies(id),
  request_type text not null check (request_type in ('cuti', 'izin', 'koreksi_absensi')),
  start_date date not null,
  end_date date not null,
  reason text,
  status text not null check (status in ('menunggu', 'disetujui', 'ditolak')) default 'menunggu',
  created_at timestamptz not null default now()
);

-- =========================================================
-- Helper Function untuk RLS
-- =========================================================
create or replace function public.current_profile_role()
returns text language sql stable security definer as $$
  select role from public.profiles where id = auth.uid() and is_active = true;
$$;

create or replace function public.current_profile_company_id()
returns uuid language sql stable security definer as $$
  select company_id from public.profiles where id = auth.uid() and is_active = true;
$$;

-- =========================================================
-- Aktifkan Row Level Security (RLS)
-- =========================================================
alter table public.companies enable row level security;
alter table public.profiles enable row level security;
alter table public.employees enable row level security;
alter table public.attendance_days enable row level security;
alter table public.leave_requests enable row level security;

-- Companies: user hanya melihat perusahaannya sendiri
create policy "company_read_own" on public.companies
  for select using (id = public.current_profile_company_id());

-- Profiles: user membaca profil sendiri; admin membaca semua profil di perusahaannya
create policy "profile_read_self_or_admin" on public.profiles
  for select using (
    id = auth.uid()
    or (public.current_profile_role() = 'admin' and company_id = public.current_profile_company_id())
  );

-- Employees: karyawan hanya membaca miliknya; admin kelola semua di perusahaannya
create policy "employees_read_self_or_admin" on public.employees
  for select using (
    profile_id = auth.uid()
    or (public.current_profile_role() = 'admin' and company_id = public.current_profile_company_id())
  );

create policy "employees_admin_write" on public.employees
  for all using (
    public.current_profile_role() = 'admin' and company_id = public.current_profile_company_id()
  ) with check (
    public.current_profile_role() = 'admin' and company_id = public.current_profile_company_id()
  );

-- Attendance: karyawan hanya membaca & absen miliknya; admin kelola semua di perusahaannya
create policy "attendance_read_self_or_admin" on public.attendance_days
  for select using (
    employee_id in (select id from public.employees where profile_id = auth.uid())
    or (public.current_profile_role() = 'admin' and company_id = public.current_profile_company_id())
  );

create policy "attendance_insert_own" on public.attendance_days
  for insert with check (
    employee_id in (select id from public.employees where profile_id = auth.uid())
  );

create policy "attendance_admin_write" on public.attendance_days
  for all using (
    public.current_profile_role() = 'admin' and company_id = public.current_profile_company_id()
  ) with check (
    public.current_profile_role() = 'admin' and company_id = public.current_profile_company_id()
  );

-- Leave Requests: karyawan hanya membaca & mengajukan miliknya; admin kelola semua
create policy "requests_read_self_or_admin" on public.leave_requests
  for select using (
    employee_id in (select id from public.employees where profile_id = auth.uid())
    or (public.current_profile_role() = 'admin' and company_id = public.current_profile_company_id())
  );

create policy "requests_insert_own" on public.leave_requests
  for insert with check (
    employee_id in (select id from public.employees where profile_id = auth.uid())
  );

create policy "requests_admin_update" on public.leave_requests
  for update using (
    public.current_profile_role() = 'admin' and company_id = public.current_profile_company_id()
  );
