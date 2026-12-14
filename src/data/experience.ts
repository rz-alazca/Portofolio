import type { ExperienceItem } from "@/types/portfolio";

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    type: "experience",
    title: "Full-Stack Web Developer (Proyek & Freelance)",
    organization: "Pengembangan Sistem Web Independen",
    location: "Purwokerto, Jawa Tengah",
    period: "2025 — Sekarang",
    description:
      "Merancang dan membangun aplikasi web berbasis Next.js, TypeScript, dan Tailwind CSS untuk kebutuhan digitalisasi bisnis serta sistem informasi.",
    highlights: [
      "Membangun antarmuka komponen modular menggunakan shadcn/ui dan standar aksesibilitas modern.",
      "Mengintegrasikan formulir tervalidasi Zod, API Route Handler, dan basis data relasional.",
      "Mengoptimalkan performa muat halaman serta metadata SEO untuk visibilitas web.",
    ],
    isSample: true,
  },
  {
    id: "exp-2",
    type: "experience",
    title: "Web Developer Intern (Contoh — Sesuaikan Data Aktual)",
    organization: "Mitra Industri / Instansi Teknologi",
    location: "Jawa Tengah",
    period: "2024 — 2025",
    description:
      "Terlibat dalam pengembangan modul frontend dashboard internal dan perbaikan kualitas antarmuka responsif.",
    highlights: [
      "Berkolaborasi menggunakan alur Git branch dan code review berkala.",
      "Menerjemahkan desain Figma menjadi halaman web responsif dengan Tailwind CSS.",
      "Membantu pengujian endpoint REST API serta dokumentasi komponen.",
    ],
    isSample: true,
  },
  {
    id: "edu-1",
    type: "education",
    title: "Sarjana Terapan Komputer (S.Tr.Kom)",
    organization: "Politeknik / Perguruan Tinggi Vokasi (Sesuaikan Nama Kampus)",
    location: "Purwokerto, Jawa Tengah",
    period: "2022 — 2026",
    description:
      "Menyelesaikan pendidikan tinggi vokasi terapan di bidang teknologi informasi dan rekayasa perangkat lunak.",
    highlights: [
      "Fokus pada pengembangan aplikasi web modern, basis data, dan rekayasa antarmuka.",
      "Menyusun proyek terapan akhir dengan arsitektur web full-stack berbasis TypeScript.",
      "Aktif dalam kegiatan praktikum serta kolaborasi tim pengembangan perangkat lunak.",
    ],
    isSample: true,
  },
];
