/* KerjaIndo HRIS — Unified Sidebar, Hash Routing, Row Action Menus & Form Modals */
document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const sidebarNav = document.querySelector('#sidebar nav');
  const header = document.querySelector('header');
  if (!sidebar || !sidebarNav) return;

  // =========================================================
  // 1. Mobile Sidebar Drawer (Close Icon + Scroll Lock + Focus)
  // =========================================================
  const backdrop = document.createElement('div');
  backdrop.className = 'ki-mobile-backdrop';
  document.body.appendChild(backdrop);

  const mobileBtn = document.createElement('button');
  mobileBtn.type = 'button';
  mobileBtn.setAttribute('aria-label', 'Buka menu navigasi');
  mobileBtn.className =
    'ki-mobile-menu-btn items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 shrink-0 mr-2';
  mobileBtn.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';

  const sidebarHeader = sidebar.querySelector('.sidebar-header');
  const mobileCloseBtn = document.createElement('button');
  mobileCloseBtn.type = 'button';
  mobileCloseBtn.setAttribute('aria-label', 'Tutup menu navigasi');
  mobileCloseBtn.className =
    'lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900';
  mobileCloseBtn.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
  if (sidebarHeader) sidebarHeader.appendChild(mobileCloseBtn);

  const openMobileSidebar = () => {
    sidebar.classList.add('is-mobile-open');
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    mobileCloseBtn.focus();
  };

  const closeMobileSidebar = () => {
    sidebar.classList.remove('is-mobile-open');
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    if (window.innerWidth < 1024) mobileBtn.focus();
  };

  mobileBtn.addEventListener('click', openMobileSidebar);
  mobileCloseBtn.addEventListener('click', closeMobileSidebar);
  backdrop.addEventListener('click', closeMobileSidebar);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('is-mobile-open')) {
      closeMobileSidebar();
    }
  });
  if (header) header.insertBefore(mobileBtn, header.firstChild);

  // =========================================================
  // 2. Route Data & State (Persisted in sessionStorage per tab)
  // =========================================================
  const routeData = {
    '#/organization': {
      title: 'Organisasi',
      subtitle: 'Kelola struktur perusahaan, divisi, departemen, cabang, dan jabatan.',
      kpis: [
        ['Unit / Departemen', '12', 'Aktif terdaftar', 'success'],
        ['Cabang & Lokasi', '5', 'Denpasar, Jakarta, Surabaya', 'info'],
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
      primaryAction: 'Arsipkan Pekerja',
      isArchive: true,
      kpis: [
        ['Total Arsip', '3', 'Data tersimpan', 'neutral'],
        ['Resign', '2', 'Dengan exit interview', 'warning'],
        ['Habis Kontrak', '1', 'PKWT selesai', 'info'],
        ['Diberhentikan', '0', 'Dokumen lengkap', 'error'],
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
        ['REQ-401', 'Raka Pratama', 'Koreksi Jam Pulang', '24 Des 2026', 'Menunggu'],
        ['REQ-402', 'Siti Rahmawati', 'Pengecualian Geofence', '24 Des 2026', 'Menunggu'],
        ['REQ-403', 'Hendra Wijaya', 'Izin Terlambat', '23 Des 2026', 'Disetujui'],
      ],
    },
  };

  function badgeClassFor(text) {
    const t = String(text).toLowerCase();
    if (/(aktif|hadir|selesai|lunas|disetujui|terbit|terkirim|sukses|siap unduh|berjalan)/.test(t)) return 'ki-badge-success';
    if (/(menunggu|draft|perlu|segera|peringatan|resign)/.test(t)) return 'ki-badge-warning';
    if (/(gagal|ditolak|lewat|error|diberhentikan)/.test(t)) return 'ki-badge-error';
    if (/(cuti|info|habis kontrak)/.test(t)) return 'ki-badge-info';
    return 'ki-badge-neutral';
  }

  function showToast(msg) {
    const toast = document.createElement('div');
    toast.textContent = msg;
    toast.className = 'fixed bottom-5 right-5 z-[100] px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm shadow-lg ki-view-enter';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }

  function renderHashView(href, label) {
    const main = document.querySelector('main');
    if (!main) return;

    const data = routeData[href] || {
      title: label,
      subtitle: 'Kelola dan pantau data ' + label.toLowerCase() + ' perusahaan Anda.',
      kpis: [
        ['Total Data', '2', 'Aktif', 'info'],
        ['Status Sinkron', '100%', 'Terkini', 'success'],
        ['Perlu Tinjauan', '0', 'Aman', 'neutral'],
        ['Diperbarui', 'Hari ini', 'Otomatis', 'neutral'],
      ],
      headers: ['Kode', 'Nama', 'Keterangan', 'Pembaruan', 'Status'],
      rows: [
        ['KI-01', label + ' Utama', 'Data aktif perusahaan', 'Hari ini', 'Aktif'],
        ['KI-02', label + ' Cabang', 'Data cabang operasional', 'Hari ini', 'Aktif'],
      ],
    };

    const actionLabel = data.primaryAction || '+ Tambah Baru';

    const draw = () => {
      // Reconcile Archive KPIs with actual rows length
      if (data.isArchive) {
        data.kpis[0][1] = String(data.rows.length);
        data.kpis[1][1] = String(data.rows.filter((r) => r[4] === 'Resign').length);
        data.kpis[2][1] = String(data.rows.filter((r) => r[4] === 'Habis Kontrak').length);
        data.kpis[3][1] = String(data.rows.filter((r) => r[4] === 'Diberhentikan').length);
      }

      const kpiHtml = data.kpis
        .map(
          ([kLabel, kVal, kSub, kTone]) => `
          <article class="ki-kpi-card">
            <div class="text-xs font-medium text-slate-500">${kLabel}</div>
            <p class="mt-2 font-headline text-2xl font-bold text-slate-900 tabular-nums">${kVal}</p>
            <div class="mt-2"><span class="ki-badge ki-badge-${kTone}">${kSub}</span></div>
          </article>`
        )
        .join('');

      const thHtml = data.headers.map((h) => `<th>${h}</th>`).join('') + '<th class="text-right">Aksi</th>';
      const trHtml = data.rows
        .map((row, idx) => {
          const cells = row
            .map((cell, i) => {
              if (i === row.length - 1) return `<td><span class="ki-badge ${badgeClassFor(cell)}">${cell}</span></td>`;
              if (i === 0) return `<td class="font-mono text-xs text-slate-500">${cell}</td>`;
              if (i === 1) return `<td class="font-semibold text-slate-900">${cell}</td>`;
              return `<td>${cell}</td>`;
            })
            .join('');
          const menuItems = data.isArchive
            ? `<button type="button" data-act="detail" data-idx="${idx}" class="w-full text-left px-3 py-1.5 text-xs hover:bg-slate-50 rounded-lg">Lihat Detail</button>
               <button type="button" data-act="history" data-idx="${idx}" class="w-full text-left px-3 py-1.5 text-xs hover:bg-slate-50 rounded-lg">Lihat Riwayat</button>
               <button type="button" data-act="docs" data-idx="${idx}" class="w-full text-left px-3 py-1.5 text-xs hover:bg-slate-50 rounded-lg">Lihat Dokumen</button>
               <button type="button" data-act="restore" data-idx="${idx}" class="w-full text-left px-3 py-1.5 text-xs text-emerald-700 font-semibold hover:bg-emerald-50 rounded-lg">Pulihkan Pekerja</button>`
            : `<button type="button" data-act="detail" data-idx="${idx}" class="w-full text-left px-3 py-1.5 text-xs hover:bg-slate-50 rounded-lg">Lihat Detail</button>
               <button type="button" data-act="delete" data-idx="${idx}" class="w-full text-left px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg">Hapus</button>`;

          return `<tr>${cells}
            <td class="text-right relative">
              <button type="button" data-row-menu="${idx}" aria-expanded="false" aria-label="Aksi baris ${row[1]}" class="px-2.5 py-1 rounded-lg hover:bg-slate-100 text-slate-600 font-bold">•••</button>
              <div data-menu-panel="${idx}" hidden class="absolute right-4 top-10 z-40 w-44 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 text-left">
                ${menuItems}
              </div>
            </td>
          </tr>`;
        })
        .join('');

      main.innerHTML = `
        <div class="ki-view-enter flex flex-col gap-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="font-headline text-2xl font-bold text-slate-900">${data.title}</h1>
              <p class="text-sm text-slate-500 mt-1">${data.subtitle}</p>
            </div>
            <div class="flex items-center gap-2">
              <button id="ki-export-btn" type="button" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50">Ekspor CSV</button>
              <button id="ki-add-btn" type="button" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#155EEF] hover:bg-[#004EEB] text-white text-sm font-semibold">${actionLabel}</button>
            </div>
          </div>

          <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${kpiHtml}</section>

          <section class="ki-card overflow-hidden">
            <div class="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <input id="ki-route-search" type="text" placeholder="Cari data ${data.title.toLowerCase()}..." class="w-full max-w-xs px-3.5 py-2 text-sm rounded-lg border border-slate-200 focus:border-[#155EEF] focus:ring-0">
              <span id="ki-route-count" class="text-xs text-slate-500">${data.rows.length} baris ditampilkan</span>
            </div>
            <div class="overflow-x-auto">
              <table class="ki-table">
                <thead><tr>${thHtml}</tr></thead>
                <tbody id="ki-route-tbody">${trHtml}</tbody>
              </table>
            </div>
          </section>
        </div>

        <!-- Modal Form Tambah / Arsipkan -->
        <div id="ki-action-modal" hidden class="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-md p-6 flex flex-col gap-4" role="dialog" aria-modal="true">
            <div class="flex items-center justify-between">
              <h3 class="font-headline text-lg font-bold text-slate-900">${actionLabel}</h3>
              <button id="ki-modal-close" type="button" aria-label="Tutup" class="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">✕</button>
            </div>
            <form id="ki-modal-form" class="flex flex-col gap-3">
              <div>
                <label class="text-xs font-semibold text-slate-600 block mb-1">${data.headers[0]}</label>
                <input id="ki-f-0" type="text" required placeholder="Contoh: KI-00199" class="w-full px-3 py-2 text-sm rounded-lg border border-slate-200">
              </div>
              <div>
                <label class="text-xs font-semibold text-slate-600 block mb-1">${data.headers[1]}</label>
                <input id="ki-f-1" type="text" required placeholder="Masukkan nama" class="w-full px-3 py-2 text-sm rounded-lg border border-slate-200">
              </div>
              <div>
                <label class="text-xs font-semibold text-slate-600 block mb-1">${data.headers[2]}</label>
                <input id="ki-f-2" type="text" required value="Operasional" class="w-full px-3 py-2 text-sm rounded-lg border border-slate-200">
              </div>
              <div>
                <label class="text-xs font-semibold text-slate-600 block mb-1">${data.headers[4]}</label>
                <input id="ki-f-4" type="text" required value="${data.isArchive ? 'Resign' : 'Aktif'}" class="w-full px-3 py-2 text-sm rounded-lg border border-slate-200">
              </div>
              <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button id="ki-modal-cancel" type="button" class="px-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 hover:bg-slate-50">Batal</button>
                <button type="submit" class="px-4 py-2 rounded-lg bg-[#155EEF] text-white text-sm font-semibold hover:bg-[#004EEB]">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      `;

      // Search filter
      const searchInput = document.getElementById('ki-route-search');
      const tbody = document.getElementById('ki-route-tbody');
      const countEl = document.getElementById('ki-route-count');
      searchInput?.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        let visible = 0;
        Array.from(tbody.querySelectorAll('tr')).forEach((tr) => {
          const match = tr.textContent.toLowerCase().includes(q);
          tr.hidden = !match;
          if (match) visible += 1;
        });
        countEl.textContent = `${visible} baris ditampilkan`;
      });

      // Row ••• menu toggles & actions
      const closeMenus = () => {
        main.querySelectorAll('[data-menu-panel]').forEach((p) => (p.hidden = true));
      };
      main.querySelectorAll('[data-row-menu]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = btn.dataset.rowMenu;
          const panel = main.querySelector(`[data-menu-panel="${idx}"]`);
          const willOpen = panel.hidden;
          closeMenus();
          panel.hidden = !willOpen;
        });
      });
      main.querySelectorAll('[data-act]').forEach((actBtn) => {
        actBtn.addEventListener('click', () => {
          const idx = Number(actBtn.dataset.idx);
          const act = actBtn.dataset.act;
          const row = data.rows[idx];
          closeMenus();
          if (act === 'restore') {
            data.rows.splice(idx, 1);
            draw();
            showToast(`${row[1]} berhasil dipulihkan ke daftar pekerja aktif.`);
          } else if (act === 'delete') {
            data.rows.splice(idx, 1);
            draw();
            showToast(`Data ${row[1]} dihapus.`);
          } else {
            const detailTitle = act === 'history' ? `Riwayat — ${row[1]}` : act === 'docs' ? `Dokumen — ${row[1]}` : `Detail — ${row[1]}`;
            const detailBody = act === 'history'
              ? `<p class="text-sm text-slate-600">Status keluar: <strong>${row[4]}</strong> pada <strong>${row[3]}</strong> (${row[2]}).</p>`
              : act === 'docs'
              ? `<div class="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-sm text-slate-500 text-center">Belum ada dokumen arsip terunggah untuk ${row[1]}.</div>`
              : `<div class="grid grid-cols-2 gap-3 text-sm"><div><span class="text-xs text-slate-400 block">ID</span><strong>${row[0]}</strong></div><div><span class="text-xs text-slate-400 block">Nama</span><strong>${row[1]}</strong></div><div><span class="text-xs text-slate-400 block">Departemen</span><strong>${row[2]}</strong></div><div><span class="text-xs text-slate-400 block">Tanggal</span><strong>${row[3]}</strong></div></div>`;
            const infoModal = document.createElement('div');
            infoModal.className = 'fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4';
            infoModal.innerHTML = `<div class="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-md p-6 flex flex-col gap-4" role="dialog" aria-modal="true"><div class="flex items-center justify-between"><h3 class="font-headline text-lg font-bold text-slate-900">${detailTitle}</h3><button type="button" class="ki-info-close p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">✕</button></div>${detailBody}<div class="flex justify-end"><button type="button" class="ki-info-close px-4 py-2 rounded-lg bg-[#155EEF] text-white text-sm font-semibold">Tutup</button></div></div>`;
            document.body.appendChild(infoModal);
            infoModal.querySelectorAll('.ki-info-close').forEach((b) => b.addEventListener('click', () => infoModal.remove()));
          }
        });
      });

      // Export CSV
      document.getElementById('ki-export-btn')?.addEventListener('click', () => {
        const csv = [data.headers.join(','), ...data.rows.map((r) => r.join(','))].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${data.title.toLowerCase().replace(/\s+/g, '-')}.csv`;
        a.click();
        showToast(`File CSV ${data.title} berhasil diunduh.`);
      });

      // Modal Form
      const modal = document.getElementById('ki-action-modal');
      document.getElementById('ki-add-btn')?.addEventListener('click', () => { modal.hidden = false; });
      document.getElementById('ki-modal-close')?.addEventListener('click', () => { modal.hidden = true; });
      document.getElementById('ki-modal-cancel')?.addEventListener('click', () => { modal.hidden = true; });
      document.getElementById('ki-modal-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const today = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());
        data.rows.unshift([
          document.getElementById('ki-f-0').value.trim(),
          document.getElementById('ki-f-1').value.trim(),
          document.getElementById('ki-f-2').value.trim(),
          today,
          document.getElementById('ki-f-4').value.trim(),
        ]);
        modal.hidden = true;
        draw();
        showToast(`${actionLabel} berhasil disimpan.`);
      });
    };

    draw();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setActiveLink(activeEl) {
    sidebarNav.querySelectorAll('a').forEach((a) => {
      a.removeAttribute('aria-current');
      a.classList.remove('bg-light-surface-container', 'text-light-primary', 'font-label', 'text-label-md');
      a.classList.add('text-slate-600');
    });
    activeEl.setAttribute('aria-current', 'page');
  }

  // Click handler for #/... links (updates URL hash so refresh & Back/Forward work!)
  sidebarNav.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    a.addEventListener('click', (e) => {
      if (window.innerWidth < 1024) closeMobileSidebar();
      if (href.startsWith('#/')) {
        e.preventDefault();
        if (window.location.hash !== href) window.location.hash = href;
        setActiveLink(a);
        renderHashView(href, a.textContent.trim());
      }
    });
  });

  // Accordion groups (only 1 open at a time)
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

    const hasActive = links.some((a) => a.getAttribute('href') === window.location.hash);
    const startOpen = hasActive;
    if (startOpen) wrap.classList.add('is-open');

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className =
      'sidebar-section-label w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400 hover:bg-slate-100 hover:text-slate-700';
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

  // Restore hash route on page load / refresh / Back-Forward
  const syncFromHash = () => {
    const h = window.location.hash;
    if (h && h.startsWith('#/')) {
      const match = sidebarNav.querySelector(`a[href="${h}"]`);
      if (match) {
        setActiveLink(match);
        renderHashView(h, match.textContent.trim());
      }
    }
  };
  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);

  // Smooth dropdown class for header menus
  if (header) {
    header.querySelectorAll('[id*="menu"], [id*="dropdown"], [role="menu"]').forEach((menu) => {
      menu.classList.add('ki-native-dropdown');
    });
  }
});
