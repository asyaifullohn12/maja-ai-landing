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
    "Satu Tempat Sinkronisasi",
    "Data layanan, dokumen pendukung, dan status kelengkapan dikelola bersama tanpa saling kirim berkas.",
  ],
  [
    Gauge,
    "Posisi Maturity dan Celahnya Selalu Terlihat",
    "Pantau skor keseluruhan, skor tiap OPD, dan bagian yang masih kurang sebelum penilaian berjalan.",
  ],
  [
    Sparkles,
    "Bantuan AI untuk Perencanaan",
    "Menyintesis perencanaan Pemdi dan memetakan kebutuhan serta dokumen pendukungnya.",
  ],
  [
    BookOpen,
    "Literasi yang Terus Berjalan",
    "Agen khusus menjawab pertanyaan seputar Pemdi dan tata kelolanya untuk seluruh pemangku kepentingan.",
  ],
];
export const roles = [
  [
    Landmark,
    "Dinas Kominfo",
    "Lead Sector",
    "Lead Sector (Super Admin) yang mengelola platform dan mengoordinasi Pemdi provinsi.",
    [
      "Mengelola indikator, target nasional, dan rekomendasi prompt",
      "Menambah dan menghapus dokumen perencanaan dan dasar hukum",
      "Menambah dan menghapus bukti dukung serta menjalankan audit",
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
    "Perangkat Daerah",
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
    "Pelaksana Layanan",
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
    "Tujuh Domain Indikator",
    "Tata Kelola, Penyelenggara, Data, Keamanan Pemdi, Teknologi Pemdi, Keterpaduan, dan Kepuasan. Setiap domain punya bukti dukung dan audit.",
    ["Bukti Dukung", "Audit", "Pengaturan Indikator"],
  ],
  [
    Sparkles,
    "Super Agent AI dan Agen Indikator",
    "Super Agent AI per peran dan agen indikator menjawab berdasarkan dokumen daerah sendiri.",
    ["Super Agent AI", "Agent Indikator", "Riwayat Chat"],
  ],
  [
    ShieldCheck,
    "Hak Akses per Peran",
    "Empat peran dengan hak berbeda dalam satu sistem: Lead Sector, Pimpinan, Perangkat Daerah, dan Pelaksana Layanan.",
    ["Akun per OPD", "Pimpinan Hanya Baca", "Pengaturan per Peran"],
  ],
  [
    BookOpen,
    "Literasi Pemdi",
    "Agen khusus literasi yang menjelaskan konsep, regulasi, dan langkah peningkatan Pemdi secara berkelanjutan.",
    ["Agen Literasi", "Berbasis RPJMD"],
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
    "Bukti Dukung di Tujuh Domain Indikator",
    "Tambah",
    "Tambah",
    "Tambah",
    "Lihat",
  ],
  ["Audit di Tujuh Domain Indikator", "Pakai", "Pakai", "Pakai", "Lihat"],
];
export const agents = [
  [
    ScanText,
    "Agen Sintesis Perencanaan",
    "Merangkum dokumen perencanaan dan menyelaraskannya dengan tujuan Pemdi daerah.",
    "RPJMD, renstra, rencana kerja",
    "Ringkasan dan keselarasan perencanaan",
    "Sintesis",
    "Agen AI",
  ],
  [
    Files,
    "Agen Pemetaan Kebutuhan",
    "Menentukan kebutuhan dan dokumen pendukung yang harus tersedia dari tiap perencanaan.",
    "Hasil sintesis, daftar layanan",
    "Daftar kebutuhan dan dokumen per OPD",
    "Pemetaan",
    "Dalam Pengembangan",
    "Sedang dalam pengembangan dan akan tersedia pada rilis berikutnya.",
  ],
  [
    BookOpen,
    "Agen Literasi Pemdi",
    "Menjawab pertanyaan pengguna tentang Pemdi, tata kelola, dan langkah peningkatannya.",
    "Pertanyaan pengguna",
    "Jawaban dan panduan dengan rujukan dokumen",
    "Literasi",
    "Agen AI",
  ],
  [
    Target,
    "Agen Monitoring Gap",
    "Membandingkan kondisi saat ini dengan kebutuhan, lalu menunjukkan celah yang perlu ditutup.",
    "Progres layanan, dokumen terunggah",
    "Daftar gap dan prioritas tindak lanjut",
    "Monitoring",
    "Agen AI",
  ],
];
export const goals = [
  [
    "Menjadi pusat monitoring dan peningkatan kelengkapan Maturity Level Pemdi.",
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
    "Sumber",
    "Data dan Dokumen",
    [
      "RPJMD dan dokumen perencanaan",
      "Regulasi terkait Pemdi",
      "Data layanan digital",
      "Hasil asesmen",
    ],
  ],
  [
    "Pengelolaan",
    "Tata Kelola Data",
    ["Knowledge Management", "Hak Akses per Peran"],
  ],
  [
    "Inti Kecerdasan",
    "Agentic RAG + LLM",
    ["Pencarian dokumen sumber", "Empat agen khusus"],
  ],
  [
    "Hasil",
    "Dashboard per Peran",
    ["Kominfo", "OPD dan pelaksana layanan", "Eksekutif"],
  ],
];
