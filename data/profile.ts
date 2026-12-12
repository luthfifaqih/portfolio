/**
 * Semua isi website ada di berkas ini.
 * Ubah teks di sini, lalu jalankan `npm run build`.
 */

export type Project = {
  name: string;
  subtitle?: string;
  role: string;
  period: string;
  /** Masalah yang diselesaikan atau fungsi aplikasi. */
  purpose?: string;
  contribution: string;
  technologies: string[];
  link?: { href: string; label: string; kind: "live" | "code" };
  /** Proyek utama memakai kartu besar. */
  featured: boolean;
  /**
   * Screenshot opsional, rasio 16:9. Simpan berkasnya di `public/`,
   * lalu isi misalnya: { src: "/sitera.webp", alt: "Halaman depan SiTera" }.
   * Pastikan gambar tidak memuat data pribadi warga.
   */
  image?: { src: `/${string}`; alt: string };
};

export type Experience = {
  role: string;
  place: string;
  period: string;
  tasks: string[];
};

export const profile = {
  name: "Luthfi Nurfaqih",
  role: "Fullstack Developer",
  summary:
    "Junior Fullstack Programmer dan DevOps di Dinas Komunikasi dan Informatika Kabupaten Karawang, lulusan S1 Informatika. Sejak 2023 telah mengembangkan dan memperbaiki lebih dari 5 aplikasi, dari analisis sistem dan desain antarmuka hingga front-end dan back-end dengan PHP dan Laravel. Membangun SiTera sebagai developer tunggal serta mengembangkan SIMANIS; keduanya sudah live. Terbiasa melakukan deployment aplikasi dan memiliki latar belakang jaringan.",
  metaDescription:
    "Portofolio Luthfi Nurfaqih, Fullstack Developer di Karawang. Membangun SiTera sebagai developer tunggal dan mengembangkan SIMANIS dengan PHP dan Laravel.",
  photo: {
    src: "/developer.webp",
    width: 435,
    height: 574,
    alt: "Foto Luthfi Nurfaqih mengenakan jas hitam dan kemeja putih",
  },
  cv: {
    src: "/CV.pdf",
    fileName: "CV_Luthfi_Nurfaqih_Fullstack_Developer.pdf",
  },
  email: "luthfifaqih1122@gmail.com",
  linkedin: "https://www.linkedin.com/in/luthfi-nurfaqih-618238231/",
  github: "https://github.com/luthfifaqih",
} as const;

// \u200b: titik potong baris setelah garis miring agar muat di kartu sempit.
export const highlights = [
  { value: "5+", label: "aplikasi dikembangkan/\u200bdiperbaiki sejak 2023" },
  { value: "2", label: "aplikasi pemerintah sudah live" },
  { value: "S1", label: "Informatika, IPK 3,36/4,00" },
];

/** Pilihan dari daftar `skillGroups` untuk layar pertama dan panel ringkasan. */
export const mainSkills = ["PHP", "Laravel", "JavaScript", "MySQL", "REST API", "Bootstrap", "Linux", "Docker"];

export const projectFilters = ["Laravel", "Next.js", "CodeIgniter"];

/** Urutan menunjukkan prioritas: proyek pertama juga tampil di layar pertama. */
export const projects: Project[] = [
  {
    name: "SiTera",
    subtitle: "Aplikasi Layanan Tera/Tera Ulang Kab. Karawang",
    role: "Fullstack Developer (mandiri)",
    period: "Okt 2025 – Agu 2026",
    purpose: "Melayani pengajuan tera/tera ulang alat ukur, cek status, dan verifikasi dokumen secara daring.",
    contribution: "Membangun front-end dan back-end secara mandiri. Live sejak sekitar September 2026.",
    technologies: ["Laravel", "JavaScript", "Bootstrap", "MySQL", "REST API"],
    link: { href: "https://sitera.karawangkab.go.id", label: "Buka SiTera", kind: "live" },
    featured: true,
  },
  {
    name: "SIMANIS",
    subtitle: "Sistem Manajemen Kemitraan Perusahaan Pers",
    role: "Fullstack Web Developer",
    period: "Mei 2024 – Nov 2026",
    purpose: "Aplikasi Diskominfo Karawang untuk manajemen kemitraan perusahaan pers.",
    contribution:
      "Menganalisis kebutuhan, merancang alur, database, dan antarmuka, serta mengembangkan front-end dan back-end.",
    technologies: ["Laravel", "Bootstrap"],
    link: { href: "https://simanis.karawangkab.go.id", label: "Buka SIMANIS", kind: "live" },
    featured: true,
  },
  {
    name: "Pasar Sembako",
    subtitle: "Konsep Aplikasi Toko Online",
    role: "Proyek pribadi",
    period: "Nov – Des 2026",
    purpose: "Konsep toko sembako online.",
    contribution: "Menggagas konsep dan membuatnya bersama AI agent.",
    technologies: ["Next.js", "Laravel", "MySQL"],
    link: { href: "https://github.com/luthfifaqih/store-app-market", label: "Lihat kode Pasar Sembako", kind: "code" },
    featured: true,
  },
  {
    name: "Sistem Pakar Identifikasi Serangan Jaringan pada Server",
    role: "Fullstack Web Developer",
    period: "Apr – Mei 2023",
    contribution: "Merancang, mengembangkan, dan menguji aplikasi.",
    technologies: ["Laravel 9", "JavaScript", "Bootstrap"],
    featured: false,
  },
  {
    name: "Sistem Inventory Barang",
    role: "Fullstack Web Developer",
    period: "Okt – Des 2022",
    contribution: "Analisis, desain antarmuka, pengembangan, dan pengujian.",
    technologies: ["Laravel 9", "Bootstrap"],
    featured: false,
  },
  {
    name: "SIPEBU",
    subtitle: "Manajemen Data Kelompok Tani BPP Pebayuran, Bekasi",
    role: "System Analyst",
    period: "Apr – Jun 2022",
    contribution: "Menganalisis, merancang, mengembangkan, dan menguji aplikasi.",
    technologies: ["CodeIgniter", "Bootstrap"],
    featured: false,
  },
];

export const experiences: Experience[] = [
  {
    role: "Junior Fullstack Programmer & DevOps",
    place: "Dinas Komunikasi dan Informatika Kab. Karawang",
    period: "Jan 2026 – Sekarang",
    tasks: [
      "Menyelesaikan SiTera sebagai developer tunggal hingga live.",
      "Menyelesaikan fitur tambahan SIMANIS pada November 2026.",
      "Menangani perbaikan bug pada aplikasi tanda tangan elektronik Pemerintah Kabupaten Karawang.",
      "Melakukan deployment aplikasi ke server Linux menggunakan Docker dan Nginx/Apache.",
    ],
  },
  {
    role: "Tenaga Harian Lepas (Honorer)",
    place: "Dinas Komunikasi dan Informatika Kab. Karawang",
    period: "Mar 2022 – Des 2025",
    tasks: [
      "Sejak Mei 2023 mengembangkan dan memperbaiki aplikasi pemerintahan, termasuk SIMANIS dan SiTera.",
      "Menginstalasi aplikasi, mendampingi perangkat daerah (SKPD), dan memproses akun tanda tangan elektronik.",
      "Menginstalasi, memantau, dan menangani gangguan jaringan intra, serta memelihara ruang server.",
    ],
  },
  {
    role: "Telemarketing (Paruh Waktu)",
    place: "STMIK Horizon Karawang",
    period: "Apr – Jun 2021",
    tasks: ["Mempromosikan kampus kepada calon mahasiswa dan melaporkan hasil pendaftaran."],
  },
  {
    role: "Praktik Kerja Lapangan",
    place: "PT Advics Manufacturing Indonesia",
    period: "Okt – Des 2018",
    tasks: ["Menginput data pemasukan dan pengeluaran keuangan serta surat jalan."],
  },
];

export const skillGroups = [
  { name: "Front-end", skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "AJAX"] },
  { name: "Back-end & database", skills: ["PHP", "Laravel", "CodeIgniter", "REST API", "MySQL"] },
  { name: "Deployment", skills: ["Linux", "Docker", "Nginx/Apache"] },
  { name: "Analisis & desain", skills: ["Analisis sistem", "Alur sistem", "Wireframe", "Desain UI (Figma)"] },
  { name: "Jaringan", skills: ["Instalasi", "Pemantauan", "Troubleshooting", "Pemeliharaan ruang server"] },
  {
    name: "Perangkat kerja",
    skills: ["Git", "Visual Studio Code", "Navicat", "Microsoft Word", "Microsoft Excel"],
  },
];

export const education = {
  degree: "S1 Informatika",
  school: "Universitas Horizon Indonesia",
  gpa: "IPK 3,36/4,00",
  period: "2019 – 2023",
};

export const certificates = [
  { name: "Belajar Dasar Pemrograman Web – Dicoding", date: "Jan 2024" },
  { name: "Mini Bootcamp: Introduction to React JS", date: "Sep 2023" },
  { name: "UI Design: Wireframe to Visual Design", date: "Sep 2023" },
  { name: "Skill Up AWS Cloud Practitioner Essentials Day", date: "Apr 2022" },
  { name: "Sertifikat Kompetensi Level II, Teknik Komputer dan Jaringan", date: "Mei 2019" },
];
