# FEATURE INVENTORY — KerjaIndo HRIS

Tanggal Audit: 2026-12-29  
Arsitektur: Static Multi-Page HTML + Tailwind CSS + Vanilla JS + Supabase Auth & PostgreSQL (`rotapkdhufltekgqslnk`)  
Deployment: Vercel (`kerjaindo-hris.vercel.app`) & GitHub Pages (`kadekweb.github.io/HRIS`)

## 1. Halaman & Status Awal (Audit Phase 1)

| Halaman | File | Status Awal | Temuan / Masalah |
|---|---|---|---|
| Login Bersama | `login.html` | Aktif (Supabase Auth) | Perlu penyesuaian token desain `#155EEF` & validasi inline |
| Dasbor Admin | `dashboard.html` / `index.html` | Aktif | Tanggal statis `24 Des 2026`, KPI belum bisa diklik (drawer), Distribusi belum accordion, Tren belum ada Bulan Ini / Custom Range |
| Daftar Pekerja | `workers.html` | Aktif (HTML statis) | Belum terhubung ke data dinamis & aksi baris `•••` |
| Detail Pekerja | `worker-detail.html` | Aktif (HTML statis) | Perlu sinkronisasi dengan data pekerja terpilih |
| Status Kehadiran | `attendance-days.html` | Aktif (HTML statis) | Perlu sinkronisasi dengan data kehadiran & aksi baris |
| Lokasi & Geofence | `attendance-locations.html` | Aktif (Modal berfungsi) | Perlu validasi form & persistensi |
| Portal Karyawan | `employee.html` | Aktif (Supabase Auth) | Perlu tombol absensi interaktif (Masuk/Istirahat/Pulang), bottom nav <=5 menu, pengajuan cuti/izin/koreksi |
| Profil Saya | `profile.html` | Aktif (Supabase Auth) | Perlu penyesuaian token desain `#155EEF` |
| Pengaturan | `settings.html` | Aktif (Supabase Auth) | Perlu penyesuaian token desain `#155EEF` |
| 21 Sub-rute Sidebar (`#/...`) | `styles/sidebar.js` | Simulasi Hash View | **Bug**: URL hash tidak di-update (`refresh` kembali ke Dasbor), tombol `•••` & `+ Tambah Baru` hanya toast tanpa menu/form nyata |

## 2. Database & Autentikasi (Supabase)
- **Tabel**: `companies`, `profiles`, `employees`, `attendance_days`, `leave_requests`
- **RLS**: Aktif di semua tabel (`current_profile_role()`, `current_profile_company_id()`)
- **Akun Uji**:
  - Admin: `kadek@kerjaindo.co.id` (`role: admin`)
  - Karyawan: `budi@kerjaindo.co.id` (`role: employee`)
