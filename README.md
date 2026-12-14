# Portofolio — Habib Ahmad Riziq, S.Tr.Kom

Website portofolio pribadi yang dibangun menggunakan **Next.js (App Router + TypeScript)**, **Tailwind CSS**, dan **shadcn/ui** berdasarkan spesifikasi pada [`plan.md`](./plan.md).

## Teknologi Utama

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + `next-themes` (Light/Dark Mode)
- **Komponen UI:** shadcn/ui (`@base-ui/react`) + `lucide-react`
- **Validasi Formulir:** `react-hook-form` + `zod`
- **Animasi:** `framer-motion`

## Fitur

- Profil & Biodata terstruktur (ringkasan publik & biodata CV)
- Tabulasi keahlian (*Frontend*, *Backend & Database*, *Tools & Workflow*)
- Katalog proyek dengan filter kategori & modal studi kasus
- Timeline pendidikan (`S.Tr.Kom`) & pengalaman
- Formulir kontak tervalidasi dengan API Route `/api/contact`
- Halaman CV siap cetak di `/cv` (`@media print`)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.
