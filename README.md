<div align="center">

<img src="public/logo.webp" alt="Reachly Logo" width="140" />

### Reachly

Platform Manajemen Kerja Sama Influencer/KOL & Campaign ROI Analytics

**[🔗 Coba demo langsung](https://reachly-mocha-ten.vercel.app)** — tanpa login, data fiktif, read-only

[![codecov](https://codecov.io/gh/mrizalbasri/reachly/graph/badge.svg)](https://codecov.io/gh/mrizalbasri/reachly)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue.svg)](https://www.typescriptlang.org/)
[![Framework](https://img.shields.io/badge/Framework-TanStack%20Start-FF4154.svg)](https://tanstack.com/start)
[![Styling](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-38BDF8.svg)](https://tailwindcss.com/)

</div>

---

## 📌 Ringkasan Produk

**Reachly** adalah web app terpadu untuk memusatkan seluruh siklus kerja sama dengan Key Opinion Leaders (KOL) / Influencer — dari riset pencarian kandidat, pelacakan status negosiasi via Kanban board, alokasi anggaran kampanye real-time, hingga analisis efisiensi ROI (CPM, CPE, CPV) secara otomatis.

---

## 📸 Tampilan

![Dasbor Reachly](.github/screenshots/dashboard.webp)

| Pipeline Kanban | Analisis ROI |
| --- | --- |
| ![Pipeline Kanban](.github/screenshots/pipeline.webp) | ![Analisis ROI](.github/screenshots/analytics.webp) |

---

## ✨ Fitur Utama

- **Direktori KOL Terpusat** — Pencarian & filter KOL berdasarkan Niche, Followers, Engagement Rate, dan Rate Card (IDR).
- **Pipeline Prospek (Kanban Board)** — Pelacakan alur negosiasi interaktif dari Prospek, Outreach, Nego, Deal, Posting hingga Selesai.
- **Manajemen Kampanye & Budget** — Pemantauan alokasi anggaran kampanye dan sisa dana secara real-time.
- **Analisis Performa & ROI** — Penghitungan otomatis metrik CPM, CPE, dan CPV beserta papan peringkat efisiensi KOL.
- **Ekspor Laporan Lanjutan** — Cetak dokumen PDF serta ekspor data ke Excel (.xlsx) dan CSV.

---

## 🏗️ Arsitektur Ringkas

```
┌─────────────────────────────────────────────────────────┐
│                    Browser Client                       │
│    TanStack Start (React 19) + Tailwind CSS v4          │
└────────────────────────────┬────────────────────────────┘
                             │ HTTPS / Server Functions
┌────────────────────────────▼────────────────────────────┐
│              TanStack Start Server Layer                │
│    - Business Logic & Zod Schema Validation             │
└────────────────────────────┬────────────────────────────┘
                             │ Drizzle ORM
┌────────────────────────────▼────────────────────────────┐
│                 PostgreSQL Database                     │
└─────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Teknologi |
| --- | --- |
| **Framework** | TanStack Start (React 19) |
| **Routing** | TanStack Router (Type-Safe) |
| **Styling** | Tailwind CSS v4 & Lucide Icons |
| **Database & ORM** | Drizzle ORM & PostgreSQL |
| **Testing & CI/CD** | Vitest & Codecov (GitHub Actions) |
