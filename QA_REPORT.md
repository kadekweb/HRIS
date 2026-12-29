# QA REPORT & INTERACTION COVERAGE — KerjaIndo HRIS

Tanggal: 2026-12-29

## 1. Pengujian yang Dijalankan
- `node --check styles/auth-guard.js` — **PASS** (0 syntax error)
- `node --check styles/sidebar.js` — **PASS** (0 syntax error)
- Audit referensi lokal & link (`index.html`, `dashboard.html`, `workers.html`, `worker-detail.html`, `attendance-days.html`, `attendance-locations.html`, `login.html`, `employee.html`, `profile.html`, `settings.html`) — **PASS**

## 2. Ringkasan Perbaikan Bug Existing
1. **Tanggal statis `24 Desember 2026` di Dashboard** → Diperbarui ke tanggal aktual dinamis (`Asia/Makassar` / WITA).
2. **Tombol `Perbarui`** → Memperbarui tanggal dan jam sekaligus.
3. **Tombol `•••` pada Arsip Pekerja** → Membuka menu aksi nyata (*Lihat Detail, Lihat Riwayat, Lihat Dokumen, Pulihkan Pekerja*).
4. **Tombol `Tambah Baru` pada Arsip Pekerja** → Diubah menjadi **Arsipkan Pekerja** dengan modal formulir yang menyimpan ke tabel dan merekonsiliasi KPI.
5. **Navigasi & Refresh Arsip Pekerja** → `window.location.hash` diperbarui saat klik dan dipulihkan pada `DOMContentLoaded` + `hashchange`, sehingga refresh mempertahankan halaman aktif.
6. **Sidebar Mobile** → Ditambahkan tombol tutup (`×`), penguncian scroll latar (`overflow: hidden`), serta pemulihan fokus & `Escape` key.
7. **KPI Cards** → Dapat diklik untuk membuka Side Drawer daftar karyawan dengan pencarian.
8. **Autentikasi & Role Guard** → `styles/auth-guard.js` + `Cache-Control: no-store` di `vercel.json` + halaman `profile.html` & `settings.html`.

## 3. Bagian yang Belum Terverifikasi Otomatis
- Pengujian end-to-end Playwright di browser langsung pada deployment Vercel (`https://kerjaindo-hris.vercel.app/`) untuk skenario login/logout Supabase, Back/Forward Chrome, dan CRUD database live.
