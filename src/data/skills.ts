import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    key: "frontend",
    label: "Frontend",
    summary:
      "Membangun antarmuka web yang responsif, aksesibel, dan terstruktur dengan standar modern.",
    items: [
      {
        name: "Next.js (App Router)",
        level: "Utama",
        description: "Server Components, Metadata API, routing dinamis, dan optimasi SEO.",
      },
      {
        name: "React & TypeScript",
        level: "Utama",
        description: "Pengembangan komponen reusable dengan type-safety yang ketat.",
      },
      {
        name: "Tailwind CSS",
        level: "Utama",
        description: "Sistem desain utility-first, dark mode, dan layout mobile-first.",
      },
      {
        name: "shadcn/ui",
        level: "Utama",
        description: "Komponen UI aksesibel yang dikustomisasi sesuai identitas produk.",
      },
      {
        name: "HTML5 & CSS3",
        level: "Mahir",
        description: "Semantik web, Flexbox, CSS Grid, dan standar aksesibilitas WCAG.",
      },
      {
        name: "Framer Motion",
        level: "Menengah",
        description: "Mikro-interaksi halus yang menghormati preferensi reduced-motion.",
      },
    ],
  },
  {
    key: "backend",
    label: "Backend & Database",
    summary:
      "Merancang API yang aman, validasi skema terstruktur, serta pengelolaan basis data relasional.",
    items: [
      {
        name: "Next.js Route Handlers",
        level: "Utama",
        description: "REST API endpoint ringan untuk formulir, autentikasi, dan integrasi layanan.",
      },
      {
        name: "Node.js & Express",
        level: "Mahir",
        description: "Pengembangan layanan backend modular dan middleware validasi.",
      },
      {
        name: "PostgreSQL & MySQL",
        level: "Mahir",
        description: "Perancangan skema relasional, query terindeks, dan integritas data.",
      },
      {
        name: "Prisma ORM",
        level: "Menengah",
        description: "Migrasi skema dan akses basis data dengan type-safety penuh.",
      },
      {
        name: "Zod & React Hook Form",
        level: "Utama",
        description: "Validasi payload konsisten di sisi klien maupun server.",
      },
      {
        name: "REST API Design",
        level: "Mahir",
        description: "Struktur endpoint terstandar, status HTTP tepat, dan penanganan error.",
      },
    ],
  },
  {
    key: "tools",
    label: "Tools & Workflow",
    summary:
      "Perangkat kolaborasi, version control, desain antarmuka, dan deployment produksi.",
    items: [
      {
        name: "Git & GitHub",
        level: "Utama",
        description: "Manajemen cabang, pull request, dan dokumentasi repositori rapi.",
      },
      {
        name: "Vercel",
        level: "Utama",
        description: "Deployment CI/CD otomatis untuk aplikasi Next.js dan preview branch.",
      },
      {
        name: "Figma",
        level: "Menengah",
        description: "Penerjemahan wireframe dan sistem desain ke komponen UI kode.",
      },
      {
        name: "Docker",
        level: "Menengah",
        description: "Kontainerisasi layanan lokal agar lingkungan pengembangan konsisten.",
      },
      {
        name: "ESLint & Prettier",
        level: "Utama",
        description: "Menjaga konsistensi gaya kode dan kualitas statis proyek.",
      },
      {
        name: "VS Code",
        level: "Utama",
        description: "Lingkungan kerja produktif dengan debugging dan ekstensi TypeScript.",
      },
    ],
  },
];
