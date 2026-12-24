---
name: "KerjaIndo HRIS — Portal Perusahaan"
description: "Modern, clean, and high-clarity enterprise HRIS design system inspired by Linear and Rippling, built on crisp neo-grotesque typography, light neutral surfaces, professional blue/indigo accents, and soft semantic status badges."
---

## Overview

KerjaIndo HRIS — Portal Perusahaan is an enterprise human resource, attendance, and payroll operations platform designed for Indonesian corporate HR and Finance teams. The interface balances high information density with generous breathing room so operators can scan workforce statuses, audit attendance anomalies, and execute payroll runs with zero ambiguity.

The design language is **Corporate / Modern** with **Minimalist** discipline: sharp sans-serif typography, airy light-neutral surfaces, a confident professional blue/indigo primary accent derived from the KerjaIndo brand mark, soft semantic status badges, consistent rounded corners, and strict WCAG AA contrast.

## Colors

The palette is inspired by Stripe, Linear, and Mercury: a calm, airy `#F8FAFC` canvas, crisp `#FFFFFF` elevated surfaces with `#E2E8F0` hairline borders, `#0F172A` primary slate text, `#64748B` secondary slate text, and a restrained `#1E3A5F` / `#2563EB` navy-indigo accent.

- **Primary & Primary Container:** `#1E3A5F` deep navy for primary actions and active navigation indicators, paired with `#2563EB` for focus rings and interactive links.
- **Neutral Surfaces:** Pure white (`surface-container-lowest`: `#FFFFFF`) cards, tables, and sidebar sit on a soft slate canvas (`surface`: `#F8FAFC`), separated by crisp `#E2E8F0` hairline borders (`outline-variant`) without heavy shadows.
- **Semantic Status Tokens:** Soft pastel pill badges with dark high-contrast text: Green (Aktif/Disetujui/Hadir/Berhasil), Amber (Menunggu/Segera Berakhir/Belum Lengkap/Draf), Red (Ditolak/Terlambat/Blokir/Aksi Destruktif), and Neutral Gray (Diarsipkan/Dicabut/Dibatalkan).

```yaml
colors:
  brand-navy: "#1E3A5F"
  brand-cyan: "#0284C7"
  success: "#059669"
  on-success: "#1C1C1C"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  warning: "#D97706"
  on-warning: "#2A2A2A"
  warning-container: "#FFFBEB"
  on-warning-container: "#92400E"
  info: "#2563EB"
  on-info: "#FFFFFF"
  info-container: "#EFF6FF"
  on-info-container: "#1E40AF"
  neutral-badge: "#F1F5F9"
  on-neutral-badge: "#334155"
  light:
    primary: "#1E3A5F"
    on-primary: "#FFFFFF"
    primary-container: "#2563EB"
    on-primary-container: "#FFFFFF"
    secondary: "#475569"
    on-secondary: "#FFFFFF"
    secondary-container: "#E2E8F0"
    on-secondary-container: "#1E293B"
    tertiary: "#0F766E"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#CCFBF1"
    on-tertiary-container: "#115E59"
    error: "#DC2626"
    on-error: "#FFFFFF"
    error-container: "#FEF2F2"
    on-error-container: "#991B1B"
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#F8FAFC"
    surface-dim: "#E2E8F0"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8FAFC"
    surface-container: "#F1F5F9"
    surface-container-high: "#E2E8F0"
    surface-container-highest: "#CBD5E1"
    on-surface: "#0F172A"
    surface-variant: "#F1F5F9"
    on-surface-variant: "#627188"
    outline: "#94A3B8"
    outline-variant: "#E2E8F0"
    inverse-surface: "#0F172A"
    inverse-on-surface: "#F8FAFC"
    inverse-primary: "#93C5FD"
    shadow: "#0F172A"
    scrim: "#0F172A"
  dark:
    primary: "#93C5FD"
    on-primary: "#0F172A"
    primary-container: "#2563EB"
    on-primary-container: "#EFF6FF"
    secondary: "#CBD5E1"
    on-secondary: "#0F172A"
    secondary-container: "#334155"
    on-secondary-container: "#F1F5F9"
    tertiary: "#5EEAD4"
    on-tertiary: "#0F172A"
    tertiary-container: "#115E59"
    on-tertiary-container: "#CCFBF1"
    error: "#FCA5A5"
    on-error: "#450A0A"
    error-container: "#991B1B"
    on-error-container: "#FEF2F2"
    background: "#0F172A"
    on-background: "#F8FAFC"
    surface: "#0F172A"
    surface-dim: "#020617"
    surface-bright: "#1E293B"
    surface-container-lowest: "#0B1120"
    surface-container-low: "#1E293B"
    surface-container: "#1E293B"
    surface-container-high: "#334155"
    surface-container-highest: "#475569"
    on-surface: "#F8FAFC"
    surface-variant: "#334155"
    on-surface-variant: "#9FACBF"
    outline: "#64748B"
    outline-variant: "#334155"
    inverse-surface: "#F8FAFC"
    inverse-on-surface: "#0F172A"
    inverse-primary: "#1E3A5F"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A refined sans-serif + monospace hierarchy built on **Plus Jakarta Sans** for headings and KPIs, **Inter** for UI controls, body copy, and dense data tables, and **JetBrains Mono** for employee codes, coordinates, and timestamps. All metrics, working hours, nominal values, and table figures enforce `tabular-nums`.

Icons: Lucide

```yaml
typography:
  display-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a persistent **App Shell** built for 1440px desktop viewports with responsive collapse below `lg`: a slim collapsible left sidebar (`256px` expanded, `68px` collapsed), a `60px` single-row global topbar with workspace selector and account menu, and a generous main content area (`max-w-[1440px]`) on a strict `4px` / `8px` spacing scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 24px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal layering** and **crisp `#E2E8F0` hairline outlines** (`1px solid outline-variant`) rather than drop shadows. Primary cards sit on `surface-container-lowest` (`#FFFFFF`) over `surface` (`#F8FAFC`). Interactive modals, slide-over drawers, and popovers use a `1px` border with a subtle diffused shadow. Never use glassmorphism or heavy drop shadows.

## Shapes

Consistent, restrained corner radii create a structured, modern SaaS feel: `6px`–`8px` for inputs, buttons, and table action menus; `12px` for KPI cards, data panels, and modals; and `9999px` (pill) for semantic status badges and avatar frames.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel immediate and crisp. State changes (button hover, tab switch, row highlight) resolve in `120ms`, while modals and collapsible drawers decelerate smoothly over `200ms`. Motion honors `prefers-reduced-motion` and animates only `opacity`, `transform`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Profesional, lugas, dan informatif dalam Bahasa Indonesia baku yang modern. Hindari kalimat bertele-tele atau jargon pemasaran.
- **Capitalisation:** Sentence case untuk judul halaman, label form, menu sidebar, dan tombol aksi ("Tambah pekerja", "Periksa kesiapan", "Ekspor CSV"). Uppercase hanya untuk header kolom tabel (`PEKERJA`, `STATUS`, `PENEMPATAN`, `AKSI`) dan label badge status (`AKTIF`, `BELUM LENGKAP`, `MENUNGGU ARSIP`).
- **Terminology:** Gunakan istilah konsisten: "Ruang kerja" (bukan workspace), "Pekerja" (untuk daftar/operasional) dan "Karyawan aktif" (untuk KPI ringkasan), "Unit" & "Posisi", "Periode payroll".
- **Button and action labels:** Selalu gunakan frasa kata kerja yang jelas ("Simpan pekerja", "Tugaskan pola kerja", "Unduh rekap Excel").
- **Numbers & dates:** Gunakan format angka Indonesia (`1.248`, `Rp 14.500.000`) dan tanggal ringkas (`24 Des 2026`, `08:02 WIB`) dengan `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
