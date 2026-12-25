/* KerjaIndo HRIS — Smooth Grouped Dropdown Sidebar & Dynamic Route Views
 * 1. Mengubah kelompok menu sidebar menjadi dropdown/accordion dengan animasi halus.
 * 2. Memastikan seluruh link navbar & sub-navbar (#/...) menampilkan halaman yang sesuai.
 */
document.addEventListener('DOMContentLoaded', () => {
  const sidebarNav = document.querySelector('#sidebar nav');
  if (!sidebarNav) return;

  // Data ringkasan halaman untuk seluruh rute hash (#/...) agar tidak ada link kosong
  const routeData = {
    '#/organization': {
      title: 'Organisasi',
      subtitle: 'Kelola struktur perusahaan, divisi, departemen, cabang, dan jabatan.',
      kpis: [
        ['Unit / Departemen', '12', 'Aktif terdaftar', 'success'],
        ['Cabang & Lokasi', '5', 'Jakarta, Bandung, Surabaya', 'info'],
        ['Jabatan', '38', 'Struktur organisasi', 'neutral'],
        ['Pekerja Terpetakan', '248', '100% teralokasi', 'success'],
      ],
      headers: ['Kode', 'Nama Departemen', 'Kepala Unit', 'Jumlah Pekerja', 'Status'],
      rows: [
        ['ORG-01', 'Operasional', 'Hendra Wijaya', '86', 'Aktif'],
        ['ORG-02', 'Teknologi Informasi', 'Agus Pratama', '42', 'Aktif'],
        ['ORG-03', 'Sumber Daya Manusia', 'Rina Andriani', '18', 'Aktif'],
        ['ORG-04', 'Keuangan & Akuntansi', 'Dewi Lestari', '24', 'Aktif'],
      ],
    },
    '#/workers?tab=archive': {
      title: 'Arsip Pekerja',
      subtitle: 'Riwayat pekerja nonaktif, resign, dan kontrak selesai.',
      kpis: [
        ['Total Arsip', '34', 'Tahun berjalan', 'neutral'],
        ['Resign', '21', 'Dengan exit interview', 'warning'],
        ['Habis Kontrak', '11', 'PKWT selesai', 'info'],
        ['Diberhentikan', '2', 'Dokumen lengkap', 'error'],
      ],
      headers: ['ID', 'Nama Pekerja', 'Departemen', 'Tanggal Keluar', 'Alasan'],
      rows: [
        ['KI-00081', 'Rizky Maulana', 'Operasional', '12 Nov 2026', 'Resign'],
        ['KI-00074', 'Nadia Putri', 'Pemasaran', '31 Okt 2026', 'Habis Kontrak'],
        ['KI-00062', 'Fajar Nugroho', 'Logistik', '15 Sep 2026', 'Resign'],
      ],
    },
    '#/imports/portal': {
      title: 'Impor Portal',
      subtitle: 'Tarik dan sinkronkan data pekerja dari portal rekrutmen KerjaIndo.',
      kpis: [
        ['Siap Diimpor', '9', 'Kandidat diterima', 'info'],
        ['Berhasil Bulan Ini', '14', 'Telah jadi pekerja aktif', 'success'],
        ['Perlu Validasi', '2', 'NIK / email ganda', 'warning'],
        ['Gagal', '0', 'Tidak ada galat', 'neutral'],
      ],
      headers: ['ID Batch', 'Sumber', 'Jumlah Data', 'Tanggal', 'Status'],
      rows: [
        ['IMP-2026-12A', 'KerjaIndo Portal', '9 data', '24 Des 2026', 'Menunggu'],
        ['IMP-2026-12B', 'KerjaIndo Portal', '6 data', '15 Des 2026', 'Selesai'],
        ['IMP-2026-11C', 'CSV Upload', '8 data', '28 Nov 2026', 'Selesai'],
      ],
    },
    '#/contracts': {
      title: 'Kontrak PKWT',
      subtitle: 'Pantau masa berlaku kontrak kerja waktu tertentu dan perpanjangan.',
      kpis: [
        ['PKWT Aktif', '96', 'Seluruh cabang', 'success'],
        ['Berakhir ≤ 30 Hari', '14', 'Perlu tindak lanjut', 'warning'],
        ['Menunggu TTD', '5', 'Draft dikirim', 'info'],
        ['Lewat Masa Berlaku', '1', 'Segera perbarui', 'error'],
      ],
      headers: ['No. Kontrak', 'Nama Pekerja', 'Periode', 'Berakhir', 'Status'],
      rows: [
        ['PKWT/2026/014', 'Siti Rahmawati', '12 bln', '10 Jan 2027', 'Segera Berakhir'],
        ['PKWT/2026/022', 'Dimas Saputra', '6 bln', '28 Feb 2027', 'Aktif'],
        ['PKWT/2026/031', 'Ayu Lestari', '12 bln', '15 Agu 2027', 'Aktif'],
      ],
    },
    '#/attendance?tab=patterns': {
      title: 'Pola Kerja Tetap',
      subtitle: 'Atur jadwal hari kerja reguler dan jam masuk/pulang standar.',
      kpis: [
        ['Pola Aktif', '4', 'Digunakan perusahaan', 'success'],
        ['Pekerja Tetap', '152', 'Mengikuti pola standar', 'info'],
        ['Hari Kerja/Minggu', '5', 'Senin – Jumat', 'neutral'],
        ['Toleransi Terlambat', '15 mnt', 'Kebijakan default', 'warning'],
      ],
      headers: ['Kode Pola', 'Nama Pola', 'Hari Kerja', 'Jam Kerja', 'Status'],
      rows: [
        ['REG-01', 'Kantor Reguler (WFO)', 'Sen – Jum', '08:30 – 17:30', 'Aktif'],
        ['HYB-02', 'Hybrid Kantor', 'Sen – Jum', '09:00 – 18:00', 'Aktif'],
        ['OPS-03', 'Operasional 6 Hari', 'Sen – Sab', '08:00 – 16:00', 'Aktif'],
      ],
    },
    '#/attendance?tab=shifts': {
      title: 'Shift',
      subtitle: 'Master data jam kerja shift pagi, siang, malam, dan istirahat.',
      kpis: [
        ['Total Shift', '6', 'Aktif', 'success'],
        ['Shift Pagi', '92', 'Pekerja terjadwal', 'info'],
        ['Shift Siang', '48', 'Pekerja terjadwal', 'warning'],
        ['Shift Malam', '24', 'Pekerja terjadwal', 'neutral'],
      ],
      headers: ['Kode', 'Nama Shift', 'Jam Masuk', 'Jam Pulang', 'Istirahat'],
      rows: [
        ['SFT-P', 'Shift Pagi', '07:00', '15:00', '60 menit'],
        ['SFT-S', 'Shift Siang', '15:00', '23:00', '60 menit'],
        ['SFT-M', 'Shift Malam', '23:00', '07:00', '60 menit'],
      ],
    },
    '#/attendance?tab=rotations': {
      title: 'Pola Shift Berulang',
      subtitle: 'Konfigurasi siklus rotasi shift otomatis untuk tim operasional.',
      kpis: [
        ['Siklus Aktif', '3', '2-2-2 & 5-2', 'success'],
        ['Tim Terdaftar', '8', 'Gudang & Lapangan', 'info'],
        ['Otomasi Roster', 'Aktif', 'Generate bulanan', 'success'],
        ['Konflik Jadwal', '0', 'Aman', 'neutral'],
      ],
      headers: ['Kode', 'Nama Rotasi', 'Siklus', 'Jumlah Tim', 'Status'],
      rows: [
        ['ROT-01', 'Rotasi 3 Shift (2-2-2)', '6 hari', '4 tim', 'Aktif'],
        ['ROT-02', 'Rotasi Gudang (5-2)', '7 hari', '3 tim', 'Aktif'],
        ['ROT-03', 'Keamanan 24 Jam', '4 hari', '1 tim', 'Aktif'],
      ],
    },
    '#/attendance?tab=policies': {
      title: 'Kebijakan Absensi',
      subtitle: 'Aturan toleransi keterlambatan, lembur, selfie, dan validasi GPS.',
      kpis: [
        ['Kebijakan Aktif', '5', 'Berlaku global', 'success'],
        ['Wajib Selfie', 'Ya', 'Anti titip absen', 'info'],
        ['Wajib Geofence', 'Ya', 'Radius 100 m', 'info'],
        ['Batas Lembur/Bln', '40 jam', 'Sesuai regulasi', 'warning'],
      ],
      headers: ['Kebijakan', 'Ruang Lingkup', 'Toleransi', 'Validasi', 'Status'],
      rows: [
        ['Standar Kantor', 'Seluruh Staf HO', '15 menit', 'GPS + Selfie', 'Aktif'],
        ['Operasional Lapangan', 'Teknisi & Kurir', '30 menit', 'GPS Fleksibel', 'Aktif'],
        ['Remote / WFH', 'Tim TI & Produk', '15 menit', 'IP / Selfie', 'Aktif'],
      ],
    },
    '#/attendance?tab=formats': {
      title: 'Format & Pemetaan',
      subtitle: 'Pemetaan kolom mesin fingerprint/CSV ke sistem KerjaIndo.',
      kpis: [
        ['Template Tersimpan', '3', 'CSV & XLSX', 'info'],
        ['Mesin Terhubung', '4', 'Online', 'success'],
        ['Sinkron Terakhir', '10 mnt lalu', 'Otomatis', 'neutral'],
        ['Baris Belum Cocok', '2', 'Perlu mapping', 'warning'],
      ],
      headers: ['Nama Template', 'Tipe Mesin', 'Kolom Utama', 'Pembaruan', 'Status'],
      rows: [
        ['ZKTeco CSV v2', 'Fingerprint', 'PIN, Timestamp, State', '20 Des 2026', 'Aktif'],
        ['Solution X105', 'Face ID', 'ID, Tanggal, Masuk, Keluar', '14 Des 2026', 'Aktif'],
        ['Import Manual HR', 'Excel', 'NIK, Date, In, Out', '02 Des 2026', 'Aktif'],
      ],
    },
    '#/attendance?tab=import': {
      title: 'Impor Absensi',
      subtitle: 'Unggah log kehadiran harian dari file CSV/Excel atau mesin absensi.',
      kpis: [
        ['Log Diimpor (Bln Ini)', '4.920', 'Baris valid', 'success'],
        ['Menunggu Proses', '0', 'Antrian kosong', 'neutral'],
        ['Duplikat Dilewati', '18', 'Otomatis disaring', 'info'],
        ['Perlu Diperbaiki', '2', 'ID tidak ditemukan', 'warning'],
      ],
      headers: ['Batch', 'Nama File', 'Periode', 'Baris', 'Status'],
      rows: [
        ['ATT-1224', 'absensi-des-24.csv', '24 Des 2026', '248', 'Selesai'],
        ['ATT-1223', 'absensi-des-23.csv', '23 Des 2026', '246', 'Selesai'],
        ['ATT-1222', 'log-cabang-sby.xlsx', '22 Des 2026', '64', 'Perlu Tinjauan'],
      ],
    },
    '#/attendance?tab=roster': {
      title: 'Jadwal Kerja',
      subtitle: 'Kelola dan publikasikan roster kerja mingguan/bulanan setiap tim.',
      kpis: [
        ['Roster Desember', 'Terbit', '100% terisi', 'success'],
        ['Pergantian Shift', '4', 'Menunggu persetujuan', 'warning'],
        ['Total Penjadwalan', '248', 'Pekerja aktif', 'info'],
        ['Hari Libur Nasional', '2', 'Desember 2026', 'neutral'],
      ],
      headers: ['Tim / Departemen', 'Periode', 'Jumlah Pekerja', 'Pembaruan', 'Status'],
      rows: [
        ['Operasional Shift A', 'Desember 2026', '42', '24 Des 2026', 'Terbit'],
        ['Operasional Shift B', 'Desember 2026', '44', '24 Des 2026', 'Terbit'],
        ['Kantor Pusat (HO)', 'Desember 2026', '162', '01 Des 2026', 'Terbit'],
      ],
    },
    '#/attendance?tab=requests': {
      title: 'Permintaan & Pengecualian',
      subtitle: 'Tinjau koreksi absensi, izin terlambat, dan pengecualian geofence.',
      kpis: [
        ['Menunggu Tinjauan', '7', 'Perlu aksi HR', 'warning'],
        ['Disetujui (Bln Ini)', '29', 'Tercatat otomatis', 'success'],
        ['Ditolak', '3', 'Dengan catatan', 'error'],
        ['Rata-rata Respons', '3,2 jam', 'SLA < 24 jam', 'info'],
      ],
      headers: ['ID', 'Nama Pekerja', 'Jenis Permintaan', 'Tanggal', 'Status'],
      rows: [
        ['REQ-401', 'Budi Santoso', 'Koreksi Jam Pulang', '24 Des 2026', 'Menunggu'],
        ['REQ-402', 'Siti Rahmawati', 'Pengecualian Geofence', '24 Des 2026', 'Menunggu'],
        ['REQ-403', 'Hendra Wijaya', 'Izin Terlambat', '23 Des 2026', 'Disetujui'],
      ],
    },
    '#/attendance?tab=reports': {
      title: 'Laporan Absensi',
      subtitle: 'Ringkasan kehadiran, keterlambatan, dan lembur siap ekspor.',
      kpis: [
        ['Tingkat Kehadiran', '95,4%', 'Desember 2026', 'success'],
        ['Total Jam Lembur', '312 jam', 'Disetujui', 'info'],
        ['Total Keterlambatan', '41 kali', '-12% vs Nov', 'warning'],
        ['Tidak Hadir (Alpa)', '3 hari', 'Perlu konfirmasi', 'error'],
      ],
      headers: ['Laporan', 'Periode', 'Format', 'Terakhir Dibuat', 'Status'],
      rows: [
        ['Rekap Kehadiran Bulanan', 'Desember 2026', 'XLSX / PDF', '24 Des 2026', 'Siap Unduh'],
        ['Laporan Lembur & Shift', 'Desember 2026', 'CSV', '23 Des 2026', 'Siap Unduh'],
        ['Ringkasan Keterlambatan', 'November 2026', 'PDF', '01 Des 2026', 'Arsip'],
      ],
    },
    '#/leave': {
      title: 'Cuti & Izin',
      subtitle: 'Kelola pengajuan cuti tahunan, cuti sakit, dan saldo cuti pekerja.',
      kpis: [
        ['Pengajuan Baru', '5', 'Menunggu persetujuan', 'warning'],
        ['Sedang Cuti Hari Ini', '8', 'Pekerja aktif', 'info'],
        ['Disetujui Bulan Ini', '22', 'Terpotong dari saldo', 'success'],
        ['Sisa Rata-rata Saldo', '6,4 hari', 'Per pekerja', 'neutral'],
      ],
      headers: ['Pekerja', 'Jenis Cuti', 'Tanggal', 'Durasi', 'Status'],
      rows: [
        ['Agus Pratama', 'Cuti Tahunan', '26–27 Des 2026', '2 hari', 'Menunggu'],
        ['Dewi Lestari', 'Cuti Sakit', '24 Des 2026', '1 hari', 'Disetujui'],
        ['Rizky Fauzan', 'Cuti Bersama', '25 Des 2026', '1 hari', 'Disetujui'],
      ],
    },
    '#/travel': {
      title: 'Perjalanan Dinas',
      subtitle: 'Pengajuan surat tugas, estimasi biaya, dan realisasi perjalanan dinas.',
      kpis: [
        ['Dinas Berjalan', '3', 'Luar kota', 'info'],
        ['Menunggu Persetujuan', '2', 'Estimasi biaya', 'warning'],
        ['Selesai Bulan Ini', '11', 'Sudah reimbursement', 'success'],
        ['Total Anggaran', 'Rp 28,4 jt', 'Desember 2026', 'neutral'],
      ],
      headers: ['No. Tugas', 'Pekerja', 'Tujuan', 'Tanggal', 'Status'],
      rows: [
        ['SPPD-108', 'Hendra Wijaya', 'Surabaya', '23–26 Des 2026', 'Berjalan'],
        ['SPPD-109', 'Ayu Lestari', 'Bandung', '27–28 Des 2026', 'Menunggu'],
        ['SPPD-104', 'Dimas Saputra', 'Medan', '10–12 Des 2026', 'Selesai'],
      ],
    },
    '#/payroll': {
      title: 'Proses Penggajian',
      subtitle: 'Hitung gaji pokok, tunjangan, lembur, BPJS, dan PPh 21.',
      kpis: [
        ['Periode Aktif', 'Des 2026', 'Cut-off 25 Des', 'info'],
        ['Estimasi Total Payroll', 'Rp 1,42 M', '248 pekerja', 'success'],
        ['Status Perhitungan', 'Draft', 'Siap ditinjau', 'warning'],
        ['Anomali Data', '0', 'Semua valid', 'neutral'],
      ],
      headers: ['Periode', 'Pekerja', 'Total Bruto', 'Potongan', 'Status'],
      rows: [
        ['Desember 2026', '248', 'Rp 1.420.500.000', 'Rp 118.400.000', 'Draft'],
        ['November 2026', '245', 'Rp 1.398.200.000', 'Rp 115.900.000', 'Selesai'],
        ['Oktober 2026', '242', 'Rp 1.375.800.000', 'Rp 112.100.000', 'Selesai'],
      ],
    },
    '#/payroll?tab=components': {
      title: 'Komponen Gaji',
      subtitle: 'Atur komponen pendapatan, tunjangan tetap/tidak tetap, dan potongan.',
      kpis: [
        ['Total Komponen', '14', 'Aktif digunakan', 'success'],
        ['Pendapatan', '8', 'Gaji pokok & tunjangan', 'info'],
        ['Potongan', '6', 'BPJS, PPh 21, denda', 'warning'],
        ['Otomatis Pajak', '10', 'Terhitung PPh 21', 'neutral'],
      ],
      headers: ['Kode', 'Nama Komponen', 'Tipe', 'Kena Pajak', 'Status'],
      rows: [
        ['GAPOK', 'Gaji Pokok', 'Pendapatan', 'Ya', 'Aktif'],
        ['TJ-TRANS', 'Tunjangan Transport', 'Pendapatan', 'Ya', 'Aktif'],
        ['POT-BPJS', 'Iuran BPJS TK (JHT)', 'Potongan', 'Tidak', 'Aktif'],
      ],
    },
    '#/payroll?tab=slips': {
      title: 'Slip Gaji',
      subtitle: 'Distribusi dan unduh slip gaji elektronik untuk seluruh pekerja.',
      kpis: [
        ['Slip Terbit (Nov)', '245', '100% terkirim', 'success'],
        ['Sudah Diunduh', '219', '89,4% pekerja', 'info'],
        ['Menunggu Terbit', '248', 'Periode Des 2026', 'warning'],
        ['Gagal Kirim Email', '0', 'Semua terkirim', 'neutral'],
      ],
      headers: ['Periode', 'Nama Pekerja', 'Departemen', 'Gaji Bersih', 'Status'],
      rows: [
        ['Nov 2026', 'Budi Santoso', 'Operasional', 'Rp 6.250.000', 'Terkirim'],
        ['Nov 2026', 'Siti Rahmawati', 'SDM', 'Rp 7.800.000', 'Terkirim'],
        ['Nov 2026', 'Agus Pratama', 'TI', 'Rp 11.400.000', 'Terkirim'],
      ],
    },
    '#/compliance': {
      title: 'BPJS & PPh 21',
      subtitle: 'Pantau kepatuhan pelaporan BPJS Kesehatan, Ketenagakerjaan, dan PPh 21.',
      kpis: [
        ['Status BPJS TK', 'Lunas', 'Periode Nov 2026', 'success'],
        ['Status BPJS Kes', 'Lunas', 'Periode Nov 2026', 'success'],
        ['Estimasi PPh 21 Des', 'Rp 68,2 jt', 'Metode TER 2026', 'info'],
        ['Jatuh Tempo Lapor', '15 Jan', 'DJP Online', 'warning'],
      ],
      headers: ['Jenis Kepatuhan', 'Periode', 'Nominal', 'Jatuh Tempo', 'Status'],
      rows: [
        ['PPh 21 (e-Bupot)', 'Desember 2026', 'Rp 68.200.000', '15 Jan 2027', 'Menunggu'],
        ['BPJS Ketenagakerjaan', 'November 2026', 'Rp 34.500.000', '15 Des 2026', 'Lunas'],
        ['BPJS Kesehatan', 'November 2026', 'Rp 15.700.000', '10 Des 2026', 'Lunas'],
      ],
    },
    '#/reports': {
      title: 'Pusat Laporan',
      subtitle: 'Kumpulan laporan HRIS, absensi, kontrak, dan penggajian.',
      kpis: [
        ['Total Template', '12', 'Siap digunakan', 'info'],
        ['Diekspor Bulan Ini', '38', 'PDF / XLSX / CSV', 'success'],
        ['Laporan Terjadwal', '3', 'Kirim otomatis', 'neutral'],
        ['Menunggu Generate', '0', 'Semua selesai', 'neutral'],
      ],
      headers: ['Nama Laporan', 'Kategori', 'Format', 'Jadwal', 'Status'],
      rows: [
        ['Headcount & Turnover', 'SDM', 'PDF / XLSX', 'Bulanan', 'Siap Unduh'],
        ['Rekap Absensi Perusahaan', 'Absensi', 'CSV / XLSX', 'Mingguan', 'Siap Unduh'],
        ['Ringkasan Payroll & Pajak', 'Penggajian', 'PDF', 'Bulanan', 'Siap Unduh'],
      ],
    },
    '#/settings': {
      title: 'Pengaturan Perusahaan',
      subtitle: 'Profil perusahaan, zona waktu, hari libur, dan integrasi sistem.',
      kpis: [
        ['Profil Perusahaan', 'Lengkap', 'NPWP & alamat terisi', 'success'],
        ['Zona Waktu', 'WIB', 'Asia/Jakarta (UTC+7)', 'info'],
        ['Admin Aktif', '4', 'Hak akses penuh', 'neutral'],
        ['Integrasi API', '2', 'Portal & Mesin Absen', 'success'],
      ],
      headers: ['Pengaturan', 'Nilai Saat Ini', 'Kategori', 'Diubah', 'Status'],
      rows: [
        ['Nama Resmi', 'PT Nusantara Karya Mandiri', 'Umum', '01 Des 2026', 'Aktif'],
        ['Periode Cut-off Gaji', 'Tanggal 25', 'Payroll', '15 Nov 2026', 'Aktif'],
        ['Bahasa Antarmuka', 'Bahasa Indonesia', 'Preferensi', '01 Jan 2026', 'Aktif'],
      ],
    },
    '#/settings?tab=audit': {
      title: 'Log Aktivitas',
      subtitle: 'Jejak audit perubahan data, persetujuan, dan akses pengguna.',
      kpis: [
        ['Aktivitas Hari Ini', '42', 'Tercatat otomatis', 'info'],
        ['Perubahan Data', '11', 'Profil & jadwal', 'neutral'],
        ['Persetujuan HR', '6', 'Izin & lembur', 'success'],
        ['Percobaan Gagal', '0', 'Keamanan aman', 'success'],
      ],
      headers: ['Waktu', 'Pengguna', 'Aktivitas', 'Modul', 'Status'],
      rows: [
        ['24 Des 20:42', 'Rina Andriani', 'Memperbarui lokasi geofence', 'Absensi', 'Sukses'],
        ['24 Des 19:15', 'Hendra Wijaya', 'Menyetujui cuti Dewi Lestari', 'Cuti', 'Sukses'],
        ['24 Des 17:04', 'Sistem', 'Sinkronisasi log mesin ZKTeco', 'Impor', 'Sukses'],
      ],
    },
  };

  function badgeClassFor(text) {
    const t = String(text).toLowerCase();
    if (/(aktif|hadir|selesai|lunas|disetujui|terbit|terkirim|sukses|siap unduh|berjalan)/.test(t)) return 'ki-badge-success';
    if (/(menunggu|draft|perlu|segera|peringatan)/.test(t)) return 'ki-badge-warning';
    if (/(gagal|ditolak|lewat|error)/.test(t)) return 'ki-badge-error';
    if (/(cuti|info)/.test(t)) return 'ki-badge-info';
    return 'ki-badge-neutral';
  }

  function renderHashView(href, label) {
    const main = document.querySelector('main');
    if (!main) return;
    const data = routeData[href] || {
      title: label,
      subtitle: 'Kelola dan pantau data ' + label.toLowerCase() + ' perusahaan Anda.',
      kpis: [
        ['Total Data', '24', 'Aktif', 'info'],
        ['Status Sinkron', '100%', 'Terkini', 'success'],
        ['Perlu Tinjauan', '2', 'Menunggu aksi', 'warning'],
        ['Diperbarui', 'Hari ini', 'Otomatis', 'neutral'],
      ],
      headers: ['Kode', 'Nama', 'Keterangan', 'Pembaruan', 'Status'],
      rows: [
        ['KI-01', label + ' Utama', 'Data aktif perusahaan', '24 Des 2026', 'Aktif'],
        ['KI-02', label + ' Cabang', 'Data cabang operasional', '23 Des 2026', 'Aktif'],
      ],
    };

    const kpiHtml = data.kpis
      .map(
        ([kLabel, kVal, kSub, kTone]) => `
        <article class="ki-kpi-card">
          <div class="flex items-center justify-between text-label-md text-light-on-surface-variant">
            <span>${kLabel}</span>
          </div>
          <p class="mt-2 font-headline text-headline-lg text-light-on-surface tabular-nums">${kVal}</p>
          <div class="mt-2"><span class="ki-badge ki-badge-${kTone}">${kSub}</span></div>
        </article>`
      )
      .join('');

    const thHtml = data.headers.map((h) => `<th>${h}</th>`).join('') + '<th class="text-right">Aksi</th>';
    const trHtml = data.rows
      .map((row) => {
        const last = row[row.length - 1];
        const cells = row
          .map((cell, i) => {
            if (i === row.length - 1) return `<td><span class="ki-badge ${badgeClassFor(cell)}">${cell}</span></td>`;
            if (i === 0) return `<td class="font-mono text-mono-sm text-light-on-surface-variant">${cell}</td>`;
            if (i === 1) return `<td class="font-medium text-light-on-surface">${cell}</td>`;
            return `<td>${cell}</td>`;
          })
          .join('');
        return `<tr>${cells}<td class="text-right"><button type="button" class="px-2 py-1 rounded hover:bg-light-surface-container text-light-on-surface-variant" aria-label="Aksi baris">•••</button></td></tr>`;
      })
      .join('');

    main.innerHTML = `
      <div class="ki-view-enter flex flex-col gap-section">
        <div class="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <h1 class="font-headline text-headline-lg text-light-on-surface">${data.title}</h1>
            <p class="text-body-sm text-light-on-surface-variant mt-1">${data.subtitle}</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="inline-flex items-center gap-2 px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-label-md text-light-on-surface hover:bg-light-surface-container">Ekspor</button>
            <button type="button" class="inline-flex items-center gap-2 px-4 py-2 rounded bg-brand-navy text-white text-label-md hover:opacity-95">+ Tambah Baru</button>
          </div>
        </div>

        <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          ${kpiHtml}
        </section>

        <section class="ki-card overflow-hidden">
          <div class="p-gutter-md border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
            <input id="ki-route-search" type="text" placeholder="Cari data ${data.title.toLowerCase()}..." class="w-full max-w-xs px-3 py-1.5 text-body-sm rounded border border-light-outline-variant focus:border-brand-cyan focus:ring-0">
            <span id="ki-route-count" class="text-body-sm text-light-on-surface-variant">${data.rows.length} baris ditampilkan</span>
          </div>
          <div class="overflow-x-auto">
            <table class="ki-table">
              <thead><tr>${thHtml}</tr></thead>
              <tbody id="ki-route-tbody">${trHtml}</tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    const searchInput = document.getElementById('ki-route-search');
    const tbody = document.getElementById('ki-route-tbody');
    const countEl = document.getElementById('ki-route-count');
    if (searchInput && tbody && countEl) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        let visible = 0;
        Array.from(tbody.querySelectorAll('tr')).forEach((tr) => {
          const match = tr.textContent.toLowerCase().includes(q);
          tr.hidden = !match;
          if (match) visible += 1;
        });
        countEl.textContent = `${visible} baris ditampilkan`;
      });
    }

    const showToast = (msg) => {
      const toast = document.createElement('div');
      toast.textContent = msg;
      toast.className = 'fixed bottom-5 right-5 z-[100] px-4 py-2.5 rounded-md bg-brand-navy text-white text-body-sm shadow-lg ki-view-enter';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2400);
    };
    main.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const label = btn.textContent.trim();
        if (label === '•••') showToast(`Menu aksi baris dibuka untuk ${data.title}`);
        else if (label) showToast(`Aksi "${label}" pada halaman ${data.title}`);
      });
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setActiveLink(activeEl) {
    sidebarNav.querySelectorAll('a').forEach((a) => {
      a.removeAttribute('aria-current');
      a.classList.remove('bg-light-surface-container', 'text-light-primary', 'font-label', 'text-label-md');
      a.classList.add('text-light-on-surface-variant', 'font-body', 'text-body-sm');
    });
    activeEl.setAttribute('aria-current', 'page');
    activeEl.classList.remove('text-light-on-surface-variant', 'font-body', 'text-body-sm');
    activeEl.classList.add('bg-light-surface-container', 'text-light-primary', 'font-label', 'text-label-md');
  }

  // Aktifkan handler klik untuk seluruh link #/...
  sidebarNav.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (href.startsWith('#/')) {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        setActiveLink(a);
        const label = a.textContent.trim();
        renderHashView(href, label);
      });
    }
  });

  // Ubah kelompok menjadi dropdown/accordion animasi halus
  const groups = Array.from(sidebarNav.children).filter((el) => el.tagName === 'DIV');
  groups.forEach((group, idx) => {
    const labelSpan = group.querySelector(':scope > span');
    const links = Array.from(group.querySelectorAll(':scope > a'));
    if (!labelSpan || links.length === 0) return;

    if (labelSpan.textContent.trim().toLowerCase() === 'utama') return;

    const wrap = document.createElement('div');
    wrap.className = 'ki-sidebar-submenu-wrap';
    const inner = document.createElement('div');
    inner.className = 'ki-sidebar-submenu-inner';
    links.forEach((a) => inner.appendChild(a));
    wrap.appendChild(inner);

    const hasActive = links.some((a) => a.getAttribute('aria-current') === 'page');
    const startOpen = hasActive || idx === 1;
    if (startOpen) wrap.classList.add('is-open');

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className =
      'sidebar-section-label w-full flex items-center justify-between px-gutter-sm py-1.5 rounded text-left font-label text-label-sm text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface';
    toggleBtn.setAttribute('aria-expanded', startOpen ? 'true' : 'false');

    const titleText = document.createElement('span');
    titleText.className = 'truncate';
    titleText.textContent = labelSpan.textContent.trim();

    const chevron = document.createElement('span');
    chevron.className = 'ki-chevron inline-flex items-center justify-center shrink-0';
    chevron.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';
    chevron.style.transform = startOpen ? 'rotate(0deg)' : 'rotate(-90deg)';

    toggleBtn.appendChild(titleText);
    toggleBtn.appendChild(chevron);

    toggleBtn.addEventListener('click', () => {
      const willOpen = !wrap.classList.contains('is-open');
      // Hanya satu kelompok navbar yang boleh terbuka pada satu waktu
      if (willOpen) {
        sidebarNav.querySelectorAll('.ki-sidebar-submenu-wrap.is-open').forEach((otherWrap) => {
          if (otherWrap !== wrap) {
            otherWrap.classList.remove('is-open');
            const otherBtn = otherWrap.parentElement?.querySelector('button.sidebar-section-label');
            if (otherBtn) {
              otherBtn.setAttribute('aria-expanded', 'false');
              const otherChevron = otherBtn.querySelector('.ki-chevron');
              if (otherChevron) otherChevron.style.transform = 'rotate(-90deg)';
            }
          }
        });
      }
      wrap.classList.toggle('is-open', willOpen);
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
      chevron.style.transform = willOpen ? 'rotate(0deg)' : 'rotate(-90deg)';
    });

    labelSpan.replaceWith(toggleBtn);
    group.appendChild(wrap);
  });
});

/* =========================================================
 * Mobile Responsive Drawer & Smooth Workspace/Profile Menus
 * ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const header = document.querySelector('header');
  if (!sidebar || !header) return;

  // 1. Mobile sidebar backdrop + hamburger button
  const backdrop = document.createElement('div');
  backdrop.className = 'ki-mobile-backdrop';
  document.body.appendChild(backdrop);

  const mobileBtn = document.createElement('button');
  mobileBtn.type = 'button';
  mobileBtn.setAttribute('aria-label', 'Buka menu navigasi');
  mobileBtn.className =
    'ki-mobile-menu-btn items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container shrink-0 mr-2';
  mobileBtn.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';

  const closeMobileSidebar = () => {
    sidebar.classList.remove('is-mobile-open');
    backdrop.classList.remove('is-open');
  };

  mobileBtn.addEventListener('click', () => {
    const open = !sidebar.classList.contains('is-mobile-open');
    sidebar.classList.toggle('is-mobile-open', open);
    backdrop.classList.toggle('is-open', open);
  });
  backdrop.addEventListener('click', closeMobileSidebar);
  header.insertBefore(mobileBtn, header.firstChild);

  sidebar.querySelectorAll('nav a').forEach((a) => {
    a.addEventListener('click', () => {
      if (window.innerWidth < 1024) closeMobileSidebar();
    });
  });

  // 2. Smooth dropdown untuk pemilih perusahaan & menu akun profil
  const closeAllDropdowns = () => {
    document.querySelectorAll('.ki-dropdown-panel.is-open').forEach((p) => p.classList.remove('is-open'));
  };
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.ki-dropdown-anchor')) closeAllDropdowns();
  });

  // Cari tombol pemilih perusahaan di sisi kiri topbar
  const topbarButtons = Array.from(header.querySelectorAll('button'));
  const workspaceBtn = topbarButtons.find((b) => /PT |Perusahaan|Ruang Kerja|Nusantara|Karya/i.test(b.textContent));
  if (workspaceBtn) {
    workspaceBtn.parentElement?.classList.add('ki-dropdown-anchor', 'relative');
    const panel = document.createElement('div');
    panel.className = 'ki-dropdown-panel left-0';
    ['PT Nusantara Karya Mandiri', 'PT KerjaIndo Solusi Digital', 'PT Nusantara Logistik Tbk'].forEach((name, idx) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'ki-dropdown-item';
      item.innerHTML = `<span class="truncate">${name}</span>${idx === 0 ? '<span class="text-brand-cyan text-xs font-semibold">✓</span>' : ''}`;
      item.addEventListener('click', () => {
        const span = workspaceBtn.querySelector('span');
        if (span) span.textContent = name;
        closeAllDropdowns();
      });
      panel.appendChild(item);
    });
    workspaceBtn.parentElement?.appendChild(panel);
    workspaceBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !panel.classList.contains('is-open');
      closeAllDropdowns();
      panel.classList.toggle('is-open', willOpen);
    });
  }

  // Cari tombol menu akun profil di sisi kanan topbar
  const profileBtn = topbarButtons.find((b) => /HR|Admin|Assist|Rina|Akun/i.test(b.textContent) && b !== workspaceBtn);
  if (profileBtn) {
    profileBtn.parentElement?.classList.add('ki-dropdown-anchor', 'relative');
    const panel = document.createElement('div');
    panel.className = 'ki-dropdown-panel right-0';
    ['Profil Saya', 'Pengaturan Perusahaan', 'KerjaIndo Assist', 'Keluar'].forEach((label) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'ki-dropdown-item' + (label === 'Keluar' ? ' text-red-600' : '');
      item.textContent = label;
      item.addEventListener('click', () => closeAllDropdowns());
      panel.appendChild(item);
    });
    profileBtn.parentElement?.appendChild(panel);
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !panel.classList.contains('is-open');
      closeAllDropdowns();
      panel.classList.toggle('is-open', willOpen);
    });
  }
});
