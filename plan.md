# Rencana Pengembangan Website Portofolio — Habib Ahmad Riziq, S.Tr.Kom

Dokumen ini merupakan cetak biru (*blueprint*) teknis dan desain untuk membangun website portofolio pribadi yang profesional, rapi, modern, dan terstruktur berdasarkan data pada [`data.md`](file:///c:/Portofolio/data.md).

---

## 1. Ringkasan Proyek

| Aspek | Detail |
| :--- | :--- |
| **Pemilik Portofolio** | Habib Ahmad Riziq, S.Tr.Kom |
| **Domisili** | Purwokerto, Jawa Tengah |
| **Tujuan Utama** | Menampilkan profil profesional, keahlian teknis, rekam jejak pendidikan/pengalaman, serta portofolio proyek kepada rekruter, klien, dan kolaborator. |
| **Tech Stack Inti** | Next.js (App Router + TypeScript), Tailwind CSS, shadcn/ui |
| **Target Kualitas** | Responsif (*mobile-first*), aksesibel (WCAG AA), ramah SEO, cepat (skor Lighthouse > 90), serta mudah diperbarui (*data-driven*). |

### Pemetaan Data dari `data.md` & Catatan Privasi
Data yang tersedia saat ini:
- **Nama Lengkap:** Habib Ahmad Riziq, S.Tr.Kom
- **Tempat, Tanggal Lahir:** Purwokerto, 15 Oktober 2005 (21 Tahun)
- **Jenis Kelamin:** Laki-laki
- **Status:** Belum Menikah
- **Agama:** Islam
- **Alamat:** Jl. Jenderal Sudirman No. 123, Purwokerto, Jawa Tengah
- **E-mail:** `[EMAIL_ADDRESS]` *(placeholder — wajib diganti dengan alamat email aktif sebelum rilis)*
- **No. Telepon:** 0812-3456-7890

> **Rekomendasi Praktik Terbaik (Privasi & Profesionalisme Web):**
> - **Tampilkan secara publik di halaman utama:** Nama lengkap beserta gelar (`Habib Ahmad Riziq, S.Tr.Kom`), kota/provinsi domisili (`Purwokerto, Jawa Tengah`), email profesional, dan nomor kontak/WhatsApp bisnis (opsional atau melalui tombol/form kontak).
> - **Simpan untuk dokumen CV/Resume atau bagian biodata ringkas (opsional):** Alamat jalan lengkap, tanggal lahir spesifik, status pernikahan, dan agama umumnya tidak perlu ditampilkan mencolok pada *Hero Section* portofolio web modern. Data tersebut tetap disiapkan di struktur data (`profile.ts`) agar dapat ditampilkan di bagian **Biodata Ringkas / Printable CV** jika diperlukan.

---

## 2. Arsitektur Teknologi (Tech Stack)

- **Framework:** **Next.js (App Router)** dengan **TypeScript**
  - Memanfaatkan React Server Components (RSC) untuk performa maksimal.
  - Menggunakan Next.js Metadata API (`metadata`, `opengraph-image`) untuk SEO yang optimal.
- **Styling:** **Tailwind CSS**
  - Menggunakan sistem utilitas dan CSS custom properties agar konsisten antara tema terang (*light mode*) dan gelap (*dark mode*).
- **UI Component Library:** **shadcn/ui**
  - Komponen berbasis Radix UI yang dapat dikustomisasi penuh dan aksesibel secara bawaan.
- **Manajemen Tema:** `next-themes` (mendukung *Light*, *Dark*, dan *System*).
- **Ikonografi:** `lucide-react` (konsisten, ringan, dan selaras dengan shadcn/ui).
- **Tipografi:** `next/font/google`
  - Font utama (Sans): `Plus Jakarta Sans` atau `Inter` untuk keterbacaan tinggi.
  - Font sekunder/teknis (Mono): `JetBrains Mono` untuk label teknis, *badge* stack, atau cuplikan kode.
- **Validasi Form:** `react-hook-form` + `zod` untuk validasi formulir kontak di sisi klien dan server.
- **Animasi Ringan:** `framer-motion` (transisi halus, *scroll-reveal* minimal, dan menghormati preferensi `prefers-reduced-motion`).

---

## 3. Sistem Desain & Identitas Visual

1. **Palet Warna (Minimalis Profesional):**
   - **Light Mode:** Latar belakang putih bersih/slate sangat terang (`#FFFFFF` / `#F8FAFC`), teks utama slate gelap (`#0F172A`), aksen utama biru/indigo profesional atau emerald gelap.
   - **Dark Mode:** Latar belakang slate/zinc pekat (`#09090B` / `#0F172A`), kartu dengan border halus (`1px` muted border), teks kontras tinggi untuk kenyamanan membaca.
2. **Hierarki & Tata Letak:**
   - Container utama maksimal `max-w-5xl` atau `max-w-6xl` agar jarak baca tetap nyaman di layar lebar.
   - Ritme vertikal teratur (`py-16 md:py-24` antar-section) dengan pemisah visual yang bersih.
   - Grid proyek 2 atau 3 kolom pada desktop, 1 kolom pada mobile.
3. **Prinsip UI:**
   - Hindari efek visual berlebihan; fokus pada kejelasan konten, kontras teks, dan *call-to-action* (CTA) yang tegas.

---

## 4. Struktur Halaman & Konten (Information Architecture)

Website dirancang sebagai **Single-Page Portfolio yang terstruktur** dengan navigasi *smooth-scroll*, ditambah rute pendukung (misalnya `/projects/[slug]` atau modal detail, serta `/cv` untuk pratinjau/cetak CV).

### A. Navbar (Sticky Header)
- **Kiri:** Monogram/Nama singkat (`Habib Riziq` atau badge `HAR`).
- **Tengah:** Tautan navigasi (`Tentang`, `Keahlian`, `Proyek`, `Pengalaman`, `Kontak`).
- **Kanan:** Tombol *Theme Toggle* (Light/Dark) dan CTA utama (`Hubungi Saya` / `Unduh CV`).
- **Mobile:** Menu drawer menggunakan komponen `Sheet` dari shadcn/ui.

### B. Hero Section
- **Status Badge:** Indikator ketersediaan kerja/proyek (mis. *"Terbuka untuk Peluang Kerja & Kolaborasi"*).
- **Headline:** **Habib Ahmad Riziq, S.Tr.Kom**
- **Sub-headline / Role:** Peran profesional (mis. *Software Engineer / Full-Stack Web Developer — Sarjana Terapan Komputer*).
- **Deskripsi Singkat:** 2–3 kalimat ringkas mengenai fokus keahlian dan domisili di Purwokerto, Jawa Tengah.
- **Action Buttons:**
  - Primer: `Lihat Proyek` (scroll ke bagian proyek).
  - Sekunder: `Hubungi Saya` atau `Unduh CV (PDF)`.

### C. About & Biodata Section (`#tentang`)
Terdiri dari dua kolom seimbang pada desktop:
- **Kolom Kiri (Narasi Profil):** Latar belakang singkat sebagai lulusan Sarjana Terapan Komputer (`S.Tr.Kom`), pendekatan dalam memecahkan masalah, serta minat teknologi.
- **Kolom Kanan (Kartu Ringkasan Profil / Biodata):**
  - Menggunakan `Card` shadcn/ui berisi informasi terstruktur dari `data.md`:
    - Nama: Habib Ahmad Riziq, S.Tr.Kom
    - Domisili: Purwokerto, Jawa Tengah
    - Usia / TTL: 21 Tahun (Purwokerto, 15 Oktober 2005) *(opsional ditampilkan atau ringkas)*
    - E-mail: `[EMAIL_ADDRESS]` *(placeholder)*
    - Telepon: 0812-3456-7890
  - Disertai tombol cepat untuk menyalin email/telepon (`Copy to Clipboard` dengan notifikasi toast).

### D. Skills & Tech Stack Section (`#keahlian`)
- Menggunakan `Tabs` dari shadcn/ui untuk mengelompokkan keahlian tanpa membuat halaman terlalu panjang:
  - **Frontend:** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, HTML/CSS.
  - **Backend & Database:** Node.js / Express / API Routes, PostgreSQL / MySQL / Prisma *(sesuaikan dengan keahlian aktual)*.
  - **Tools & Lainnya:** Git, GitHub, Figma, Docker, Vercel, VS Code.
- Ditampilkan dalam bentuk `Badge` atau kartu ringkas dengan ikon.

### E. Featured Projects Section (`#proyek`)
- Filter kategori sederhana (`Semua`, `Web App`, `UI/UX`, `API/Backend`).
- Setiap proyek menggunakan `Card` shadcn/ui berisi:
  - Gambar preview (`next/image` dengan rasio 16:9).
  - Judul proyek & ringkasan masalah/solusi (1–2 kalimat).
  - *Tech stack badges*.
  - Tautan `Live Demo`, `Source Code (GitHub)`, serta tombol `Detail` yang membuka `Dialog` (modal) studi kasus proyek.

### F. Experience & Education Section (`#pengalaman`)
- Menggunakan layout timeline vertical yang rapi (atau dua tab: `Pengalaman` & `Pendidikan`):
  - **Pendidikan:** Program Sarjana Terapan (`S.Tr.Kom`) — nama perguruan tinggi, tahun lulus, dan pencapaian/tugas akhir.
  - **Pengalaman Kerja / Magang / Organisasi:** Posisi, nama instansi, periode, dan poin kontribusi terukur.

### G. Contact Section (`#kontak`)
- **Informasi Kontak Langsung:**
  - Lokasi: Purwokerto, Jawa Tengah (Jl. Jenderal Sudirman No. 123 — tampilkan kota saja atau alamat lengkap sesuai preferensi).
  - E-mail: `[EMAIL_ADDRESS]` (dengan tautan `mailto:` setelah diisi).
  - Telepon / WhatsApp: `0812-3456-7890` (tautan cepat `tel:` atau `wa.me`).
- **Formulir Kontak:**
  - Field: Nama, Email, Subjek, Pesan.
  - Validasi menggunakan `zod` + komponen `Input`, `Textarea`, `Label`, `Button` shadcn/ui.
  - Handler API Route (`/api/contact`) atau integrasi layanan email (Resend / Formspree) dengan umpan balik `Sonner` toast.

### H. Footer
- Hak cipta dinamis (`© 2026 Habib Ahmad Riziq, S.Tr.Kom`).
- Tautan navigasi cepat dan ikon media sosial (GitHub, LinkedIn, Email).

---

## 5. Pemetaan Komponen shadcn/ui

| Bagian / Fitur | Komponen shadcn/ui yang Digunakan |
| :--- | :--- |
| **Navigasi Mobile** | `Sheet`, `Button` |
| **Hero & CTA** | `Button`, `Badge` |
| **Biodata & Proyek** | `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) |
| **Detail Proyek (Modal)** | `Dialog` (`DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`) |
| **Kategori Keahlian & Timeline** | `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`) |
| **Formulir Kontak** | `Input`, `Textarea`, `Label`, `Button`, `Form` (atau integrasi RHF) |
| **Pemisah & Aksesori** | `Separator`, `Tooltip`, `Avatar` (untuk foto profil) |
| **Notifikasi (Copy / Submit)** | `Sonner` (Toast) |

---

## 6. Struktur Direktori Proyek

```text
portofolio/
├── public/
│   ├── images/
│   │   ├── avatar.jpg              # Foto profil profesional
│   │   └── projects/               # Screenshot/thumbnail proyek
│   └── cv/
│       └── Habib-Ahmad-Riziq-CV.pdf
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts        # Endpoint pengiriman pesan kontak
│   │   ├── cv/
│   │   │   └── page.tsx            # Halaman pratinjau CV siap cetak (opsional)
│   │   ├── globals.css             # Konfigurasi Tailwind & variabel tema shadcn/ui
│   │   ├── layout.tsx              # Root layout, font, ThemeProvider, Toaster, SEO metadata
│   │   └── page.tsx                # Halaman utama portofolio
│   ├── components/
│   │   ├── ui/                     # Komponen bawaan shadcn/ui
│   │   ├── layout/
│   │   │   ├── navbar.tsx          # Header navigasi + mobile drawer
│   │   │   ├── footer.tsx          # Footer halaman
│   │   │   └── theme-toggle.tsx    # Pengubah tema Light/Dark
│   │   └── sections/
│   │       ├── hero-section.tsx
│   │       ├── about-section.tsx
│   │       ├── skills-section.tsx
│   │       ├── projects-section.tsx
│   │       ├── experience-section.tsx
│   │       └── contact-section.tsx
│   ├── data/
│   │   ├── profile.ts              # Data diri dari data.md & konfigurasi profil
│   │   ├── skills.ts               # Daftar keahlian & kategori
│   │   ├── projects.ts             # Daftar proyek portofolio
│   │   └── experience.ts           # Riwayat pendidikan & pengalaman
│   ├── lib/
│   │   ├── utils.ts                # Helper `cn()` bawaan shadcn/ui
│   │   └── validations.ts          # Skema Zod untuk form kontak
│   └── types/
│       └── portfolio.ts            # Definisi TypeScript interface (Profile, Project, Skill, dll.)
├── components.json                 # Konfigurasi shadcn/ui
├── next.config.ts                  # Konfigurasi Next.js
├── package.json
└── tsconfig.json
```

---

## 7. Rencana Implementasi Bertahap (Roadmap)

### Fase 1: Inisialisasi & Konfigurasi Dasar
1. Inisialisasi proyek Next.js dengan TypeScript, ESLint, Tailwind CSS, dan App Router (`src/` directory).
2. Inisialisasi `shadcn/ui` (`npx shadcn@latest init`) dan instal komponen inti (`button`, `card`, `badge`, `tabs`, `dialog`, `sheet`, `input`, `textarea`, `label`, `separator`, `tooltip`, `avatar`, `sonner`).
3. Instal paket pendukung: `lucide-react`, `next-themes`, `zod`, `react-hook-form`, `@hookform/resolvers`.
4. Konfigurasi font (`Plus Jakarta Sans` & `JetBrains Mono`) dan `ThemeProvider` di `src/app/layout.tsx`.

### Fase 2: Layer Data & Layout Shell
1. Buat tipe TypeScript di `src/types/portfolio.ts`.
2. Petakan seluruh data dari [`data.md`](file:///c:/Portofolio/data.md) ke `src/data/profile.ts` (pisahkan data publik dan data biodata CV, serta tandai `[EMAIL_ADDRESS]` sebagai placeholder konfigurasi).
3. Siapkan data awal untuk `skills.ts`, `projects.ts`, dan `experience.ts`.
4. Bangun `Navbar`, `ThemeToggle`, dan `Footer`.

### Fase 3: Pembangunan Section Utama
1. **Hero Section:** Implementasi tipografi tegas, status badge, ringkasan, dan tombol CTA.
2. **About & Biodata Section:** Narasi profil + kartu biodata terstruktur + tombol salin kontak.
3. **Skills Section:** Tabulasi kategori keahlian dengan ikon dan badge.
4. **Projects Section:** Grid kartu proyek dengan filter kategori dan modal detail (`Dialog`).
5. **Experience & Education Section:** Timeline rapi yang menonjolkan latar belakang `S.Tr.Kom`.
6. **Contact Section:** Kartu informasi kontak + formulir tervalidasi.

### Fase 4: Fungsionalitas Backend Ringan & Halaman CV
1. Buat Route Handler `src/app/api/contact/route.ts` untuk memvalidasi payload form dengan `zod` (siap dihubungkan ke Resend/Nodemailer).
2. *(Opsional)* Buat halaman `/cv` dengan layout CSS `@media print` agar biodata lengkap dari `data.md` dapat dicetak atau diekspor menjadi PDF dengan rapi.

### Fase 5: Optimasi Kualitas, SEO & Aksesibilitas
1. Lengkapi metadata SEO (`title`, `description`, `openGraph`, `robots.txt`, `sitemap.ts`).
2. Pastikan navigasi keyboard, `aria-label`, dan kontras warna memenuhi standar aksesibilitas.
3. Optimalkan aset gambar menggunakan `next/image` (format WebP/AVIF, ukuran proporsional).
4. Uji tampilan responsif di berbagai ukuran layar (mobile `375px`, tablet `768px`, desktop `1280px+`).
5. Jalankan `npm run lint` dan `npm run build` untuk memastikan nol error TypeScript maupun build.

### Fase 6: Persiapan Rilis & Deployment
1. Hubungkan repositori ke **Vercel** (platform optimal untuk Next.js).
2. Atur *Environment Variables* (seperti `RESEND_API_KEY` atau email tujuan jika memakai formulir aktif).
3. Verifikasi tautan, SSL, dan pengujian form kontak di environment produksi.

---

## 8. Checklist Data Tambahan yang Perlu Dilengkapi

Karena [`data.md`](file:///c:/Portofolio/data.md) baru berisi biodata dasar, siapkan data berikut sebelum atau saat tahap pengisian konten:
- [ ] **Alamat E-mail Aktif** untuk menggantikan `[EMAIL_ADDRESS]`.
- [ ] **Headline / Role Spesifik** (contoh: *Full-Stack Web Developer*, *Frontend Engineer*, *UI/UX Designer*, dll.).
- [ ] **Foto Profil Profesional** (rasio 1:1, latar belakang bersih).
- [ ] **Tautan Media Sosial & Profesional:** GitHub, LinkedIn, Instagram/X (jika relevan).
- [ ] **Detail Pendidikan:** Nama kampus/politeknik tempat meraih gelar `S.Tr.Kom`, tahun masuk–lulus, dan topik tugas akhir.
- [ ] **Daftar Proyek (Minimal 3–4 proyek unggulan):** Judul, deskripsi, teknologi yang dipakai, screenshot, link demo, dan link repository.
- [ ] **Daftar Keahlian (*Tech Stack*):** Bahasa pemrograman, framework, dan tools yang dikuasai.
- [ ] **Pengalaman Kerja / Magang / Sertifikasi** (jika ada) dan file **CV PDF** terbaru.
