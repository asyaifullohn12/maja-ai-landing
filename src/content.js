import {
  Files,
  Gauge,
  BookOpen,
  Sparkles,
  Landmark,
  Building2,
  UsersRound,
  Network,
  Layers,
  ShieldCheck,
  ScanText,
  Target,
} from "lucide-vue-next";
export const nav = [
  ["manfaat", "Manfaat"],
  ["pengguna", "Pengguna"],
  ["fitur", "Fitur"],
  ["kecerdasan", "Kecerdasan AI"],
  ["dashboard", "Dashboard"],
];
export const login = "https://majaai.co.id/login";
export const access = "https://majaai.co.id/ajukan-akses";
export const benefits = [
  [
    Files,
    "Satu tempat sinkronisasi",
    "Data layanan, dokumen pendukung, dan status kelengkapan dikelola bersama tanpa saling kirim berkas.",
  ],
  [
    Gauge,
    "Posisi maturity dan celahnya selalu terlihat",
    "Pantau skor keseluruhan, skor tiap OPD, dan bagian yang masih kurang sebelum penilaian berjalan.",
  ],
  [
    Sparkles,
    "Bantuan AI untuk perencanaan",
    "Menyintesis perencanaan Pemdi dan memetakan kebutuhan serta dokumen pendukungnya.",
  ],
  [
    BookOpen,
    "Literasi yang terus berjalan",
    "Agen khusus menjawab pertanyaan seputar Pemdi dan tata kelolanya untuk seluruh pemangku kepentingan.",
  ],
];
export const roles = [
  [
    Landmark,
    "Dinas Kominfo",
    "Lead sector",
    "Lead Sector (Super Admin) yang mengelola platform dan mengoordinasi Pemdi provinsi.",
    [
      "Mengelola indikator, target nasional, dan rekomendasi prompt",
      "Menambah dan menghapus dokumen perencanaan dan dasar hukum",
      "Menambah dan menghapus bukti dukung, serta menjalankan audit",
    ],
  ],
  [
    UsersRound,
    "Eksekutif",
    "Pimpinan",
    "Sekda, Gubernur, Bupati, atau Wali Kota.",
    [
      "Ringkasan posisi Pemdi daerah",
      "Membaca pengaturan dan riwayat laporan",
      "Hanya membaca, tidak mengubah data",
    ],
  ],
  [
    Building2,
    "Perangkat Daerah (OPD)",
    "Perangkat daerah",
    "Setiap OPD memiliki akun dan dashboard sendiri.",
    [
      "Menambah dan menghapus bukti dukung",
      "Menjalankan audit pada setiap domain",
      "Berbicara dengan Super Agent OPD",
    ],
  ],
  [
    Network,
    "Pelaksana Layanan",
    "Pelaksana layanan",
    "Pengelola layanan digital di bawah OPD atau unit terkait.",
    [
      "Menambah dan menghapus bukti dukung",
      "Menjalankan audit pada setiap domain",
      "Berbicara dengan Super Agent AI",
    ],
  ],
];
export const modules = [
  [
    Layers,
    "Tujuh domain indikator",
    "Tata Kelola, Penyelenggara, Data, Keamanan PEMDI, Teknologi PEMDI, Keterpaduan, dan Kepuasan. Setiap domain punya bukti dukung dan audit.",
    ["Bukti dukung", "Audit", "Pengaturan indikator"],
  ],
  [
    Sparkles,
    "Super Agent AI dan agen indikator",
    "Super Agent AI per peran dan agen indikator menjawab berdasarkan dokumen daerah sendiri.",
    ["Super Agent AI", "Agent Indikator", "Riwayat Chat"],
  ],
  [
    ShieldCheck,
    "Hak akses per peran",
    "Empat peran dengan hak berbeda dalam satu sistem: Lead Sector, Pimpinan, Perangkat Daerah, dan Pelaksana Layanan.",
    ["Akun per OPD", "Pimpinan hanya baca", "Pengaturan per peran"],
  ],
  [
    BookOpen,
    "Literasi Pemdi",
    "Agen khusus literasi yang menjelaskan konsep, regulasi, dan langkah peningkatan Pemdi secara berkelanjutan.",
    ["Agen literasi", "Berbasis RPJMD"],
  ],
];
export const permissions = [
  ["Beranda", "Lihat", "Lihat", "Lihat", "Lihat"],
  [
    "Pengaturan: Edit Indikator, Target Nasional, Rekomendasi Prompt",
    "Kelola",
    "Lihat",
    "Lihat",
    "Lihat",
  ],
  [
    "Pengaturan: Dokumen Perencanaan, Dasar Hukum Indikator",
    "Tambah",
    "Lihat",
    "Lihat",
    "Lihat",
  ],
  ["Riwayat dan Sub Agent Skill", "Lihat", "Lihat", "Lihat", "Lihat"],
  ["Agent Indikator dan Riwayat Chat", "Pakai", "Pakai", "Pakai", "Lihat"],
  [
    "Bukti dukung di tujuh domain indikator",
    "Tambah",
    "Tambah",
    "Tambah",
    "Lihat",
  ],
  ["Audit di tujuh domain indikator", "Pakai", "Pakai", "Pakai", "Lihat"],
];
export const agents = [
  [
    ScanText,
    "Agen Sintesis Perencanaan",
    "Merangkum dokumen perencanaan dan menyelaraskannya dengan tujuan Pemdi daerah.",
    "RPJMD, renstra, rencana kerja",
    "Ringkasan dan keselarasan perencanaan",
    "SINTESIS",
    "AGEN AI",
  ],
  [
    Files,
    "Agen Pemetaan Kebutuhan",
    "Menentukan kebutuhan dan dokumen pendukung yang harus tersedia dari tiap perencanaan.",
    "Hasil sintesis, daftar layanan",
    "Daftar kebutuhan dan dokumen per OPD",
    "PEMETAAN",
    "DALAM PENGEMBANGAN",
  ],
  [
    BookOpen,
    "Agen Literasi Pemdi",
    "Menjawab pertanyaan pengguna tentang Pemdi, tata kelola, dan langkah peningkatannya.",
    "Pertanyaan pengguna",
    "Jawaban dan panduan dengan rujukan dokumen",
    "LITERASI",
    "AGEN AI",
  ],
  [
    Target,
    "Agen Monitoring Gap",
    "Membandingkan kondisi saat ini dengan kebutuhan, lalu menunjukkan celah yang perlu ditutup.",
    "Progres layanan, dokumen terunggah",
    "Daftar gap dan prioritas tindak next",
    "MONITORING",
    "AGEN AI",
  ],
];
export const goals = [
  [
    "Menjadi pusat monitoring dan peningkatan kelengkapan maturity level Pemdi.",
    "Modul Intelligent Governance",
  ],
  [
    "Membantu menyintesis perencanaan Pemdi daerah.",
    "Agen Sintesis Perencanaan",
  ],
  [
    "Memetakan kebutuhan dan dokumen pendukung dari perencanaan Pemdi.",
    "Agen Pemetaan Kebutuhan",
  ],
  [
    "Menjadi pusat literasi berkelanjutan bagi seluruh pemangku kepentingan Pemdi.",
    "Agen Literasi Pemdi",
  ],
  [
    "Memantau progres dan celah (gap) pengembangan Pemdi.",
    "Agen Monitoring Gap",
  ],
];

export const ecosystem = [
  [
    "SUMBER",
    "Data dan dokumen",
    [
      "RPJMD dan dokumen perencanaan",
      "Regulasi terkait Pemdi",
      "Data layanan digital",
      "Hasil asesmen",
    ],
  ],
  [
    "PENGELOLAAN",
    "Tata kelola data",
    ["Knowledge management", "Hak akses per peran"],
  ],
  [
    "INTI KECERDASAN",
    "Agentic RAG + LLM",
    ["Pencarian dokumen sumber", "Empat agen khusus"],
  ],
  [
    "HASIL",
    "Dashboard per peran",
    ["Kominfo", "OPD dan pelaksana layanan", "Eksekutif"],
  ],
];
