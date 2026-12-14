import type { ProjectItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    id: "proj-1",
    slug: "simakademik-terpadu",
    title: "Sistem Informasi Manajemen Akademik",
    category: "Web App",
    year: "2026",
    summary:
      "Portal manajemen KRS, jadwal kuliah, dan pemantauan transkrip nilai berbasis Next.js dengan antarmuka responsif.",
    problem:
      "Mahasiswa dan admin program studi kesulitan melacak pengisian KRS serta rekap nilai secara real-time karena alur manual yang terpisah.",
    solution:
      "Merancang dashboard terpadu dengan role-based access control, tabel interaktif, validasi skema Zod, serta ekspor laporan siap cetak.",
    impact: [
      "Mempercepat proses validasi KRS dan rekapitulasi nilai akademik.",
      "Antarmuka responsif yang nyaman diakses melalui desktop maupun ponsel.",
      "Struktur data tervalidasi untuk meminimalkan kesalahan input jadwal.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "PostgreSQL"],
    image: "/images/projects/project-academic.svg",
    demoUrl: "https://example.com/demo-akademik",
    repoUrl: "https://github.com",
    featured: true,
    isSample: true,
  },
  {
    id: "proj-2",
    slug: "umkm-banyumas-storefront",
    title: "Katalog & Kasir Digital UMKM Banyumas",
    category: "UI/UX",
    year: "2025",
    summary:
      "Desain dan implementasi etalase produk UMKM lokal Purwokerto lengkap dengan keranjang belanja dan ringkasan pesanan WhatsApp.",
    problem:
      "Pelaku UMKM lokal membutuhkan halaman katalog yang ringan, mudah dibagikan, dan tidak membebani biaya operasional bulanan.",
    solution:
      "Membangun storefront statis-dinamis yang cepat dimuat dengan filter kategori produk, pencarian instan, serta integrasi checkout ke WhatsApp.",
    impact: [
      "Waktu muat halaman sangat cepat dengan skor performa tinggi.",
      "Alur pemesanan ringkas hanya dalam tiga langkah dari katalog ke WhatsApp.",
      "Desain sistem konsisten dengan dukungan mode terang dan gelap.",
    ],
    techStack: ["Next.js", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
    image: "/images/projects/project-umkm.svg",
    demoUrl: "https://example.com/demo-umkm",
    repoUrl: "https://github.com",
    featured: true,
    isSample: true,
  },
  {
    id: "proj-3",
    slug: "service-desk-api",
    title: "REST API & Dashboard Tiket Layanan IT",
    category: "API/Backend",
    year: "2025",
    summary:
      "Layanan pelaporan gangguan teknis internal dengan pelacakan status tiket, prioritas SLA, dan dokumentasi endpoint terstandar.",
    problem:
      "Permintaan dukungan teknis melalui pesan acak membuat tim IT sulit mengukur prioritas dan riwayat penyelesaian masalah.",
    solution:
      "Mengembangkan backend API tervalidasi dengan Prisma dan PostgreSQL, dipadukan dengan papan status tiket real-time untuk tim support.",
    impact: [
      "Setiap laporan tercatat otomatis lengkap dengan riwayat perubahan status.",
      "Validasi payload ketat mencegah data tiket tidak lengkap masuk ke sistem.",
      "Memudahkan evaluasi waktu respons bulanan melalui ringkasan metrik.",
    ],
    techStack: ["TypeScript", "Node.js", "Prisma", "PostgreSQL", "Zod"],
    image: "/images/projects/project-api.svg",
    demoUrl: "https://example.com/demo-servicedesk",
    repoUrl: "https://github.com",
    featured: true,
    isSample: true,
  },
  {
    id: "proj-4",
    slug: "portfolio-design-system",
    title: "Personal Brand & Printable CV Engine",
    category: "Web App",
    year: "2026",
    summary:
      "Arsitektur portofolio pribadi berbasis konfigurasi tunggal yang sekaligus menghasilkan tampilan CV siap cetak (@media print).",
    problem:
      "Menjaga konsistensi data antara website portofolio dan dokumen CV PDF sering memakan waktu karena harus memperbarui dua tempat berbeda.",
    solution:
      "Menyatukan sumber data profil pada layer TypeScript terpusat yang merender halaman portofolio interaktif sekaligus rute /cv ramah cetak.",
    impact: [
      "Satu kali pembaruan data otomatis sinkron di web dan versi cetak CV.",
      "Mendukung tema gelap/terang serta validasi formulir kontak terintegrasi.",
      "Siap di-deploy ke Vercel dengan konfigurasi SEO dan OpenGraph bawaan.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    image: "/images/projects/project-cv.svg",
    repoUrl: "https://github.com",
    featured: false,
    isSample: true,
  },
];
