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
  ["kecerdasan", "Agen AI"],
  ["dashboard", "Dasbor"],
];
export const login = "https://majaai.co.id/login";
export const access = "https://majaai.co.id/ajukan-akses";
export const benefits = [
  [
    Files,
    "Sinkronisasi Data",
    "Data layanan, dokumen pendukung, dan status kelengkapan dikelola bersama tanpa perlu saling mengirim berkas.",
  ],
  [
    Gauge,
    "Tingkat Kematangan dan Kesenjangan",
    "Pantau skor keseluruhan dan skor setiap OPD untuk menemukan bagian yang perlu diperbaiki sebelum penilaian dimulai.",
  ],
  [
    Sparkles,
    "Bantuan AI untuk Perencanaan",
    "AI merangkum rencana Pemdi serta memetakan kebutuhan dan dokumen pendukungnya.",
  ],
  [
    BookOpen,
    "Literasi Berkelanjutan",
    "Agen khusus menjawab pertanyaan seputar Pemdi dan tata kelolanya untuk seluruh pemangku kepentingan.",
  ],
];
export const roles = [
  [
    Landmark,
    "Dinas Kominfo",
    "Koordinator",
    "Dinas Kominfo mengelola platform sebagai administrator utama dan mengoordinasikan Pemdi di tingkat provinsi.",
    [
      "Mengelola indikator, target nasional, dan saran perintah untuk AI",
      "Menambah dan menghapus dokumen perencanaan serta dasar hukum",
      "Menambah dan menghapus bukti pendukung serta menjalankan audit",
    ],
  ],
  [
    UsersRound,
    "Eksekutif",
    "Pimpinan",
    "Peran ini ditujukan bagi sekretaris daerah, gubernur, bupati, atau wali kota.",
    [
      "Melihat ringkasan capaian Pemdi daerah",
      "Meninjau pengaturan dan riwayat laporan",
      "Membaca data tanpa mengubahnya",
    ],
  ],
  [
    Building2,
    "Organisasi Perangkat Daerah (OPD)",
    "Perangkat Daerah",
    "Setiap OPD memiliki akun dan dasbor sendiri.",
    [
      "Menambah dan menghapus bukti pendukung",
      "Menjalankan audit pada setiap domain",
      "Berdialog dengan Super Agent OPD",
    ],
  ],
  [
    Network,
    "Pengelola Layanan Digital",
    "Pelaksana Layanan",
    "Pengelola bertanggung jawab atas layanan digital di bawah OPD atau unit terkait.",
    [
      "Menambah dan menghapus bukti pendukung",
      "Menjalankan audit pada setiap domain",
      "Berdialog dengan Super Agent AI",
    ],
  ],
];
export const modules = [
  [
    Layers,
    "Tujuh Domain Indikator",
    "Tujuh domain mencakup tata kelola, penyelenggara, data, keamanan Pemdi, teknologi Pemdi, keterpaduan, dan kepuasan. Setiap domain memiliki bukti pendukung dan fitur audit.",
    ["Bukti Pendukung", "Audit", "Pengaturan Indikator"],
  ],
  [
    Sparkles,
    "Super Agent AI dan Agen Indikator",
    "Agen menggunakan dokumen daerah untuk menjawab pertanyaan sesuai dengan peran pengguna.",
    ["Super Agent AI", "Agen Indikator", "Riwayat Percakapan"],
  ],
  [
    ShieldCheck,
    "Hak Akses per Peran",
    "Koordinator, pimpinan, perangkat daerah, dan pelaksana layanan memiliki hak akses yang berbeda dalam satu sistem.",
    ["Akun per OPD", "Akses Baca Pimpinan", "Pengaturan per Peran"],
  ],
  [
    BookOpen,
    "Literasi Pemdi",
    "Agen literasi menjelaskan konsep, regulasi, dan langkah peningkatan Pemdi secara berkelanjutan.",
    ["Agen Literasi", "Berbasis RPJMD"],
  ],
];
export const permissions = [
  ["Beranda", "Lihat", "Lihat", "Lihat", "Lihat"],
  [
    "Pengaturan Indikator, Target Nasional, dan Saran Perintah untuk AI",
    "Kelola",
    "Lihat",
    "Lihat",
    "Lihat",
  ],
  [
    "Pengaturan Dokumen Perencanaan dan Dasar Hukum Indikator",
    "Tambah",
    "Lihat",
    "Lihat",
    "Lihat",
  ],
  ["Riwayat dan Kemampuan Subagen", "Lihat", "Lihat", "Lihat", "Lihat"],
  ["Agen Indikator dan Riwayat Percakapan", "Pakai", "Pakai", "Pakai", "Lihat"],
  [
    "Bukti Pendukung di Tujuh Domain Indikator",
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
    "RPJMD, rencana strategis, dan rencana kerja",
    "Ringkasan rencana dan hasil analisis keselarasan",
    "Sintesis",
    "Agen AI",
  ],
  [
    Files,
    "Agen Pemetaan Kebutuhan",
    "Mengidentifikasi kebutuhan dan dokumen pendukung untuk setiap rencana.",
    "Hasil sintesis dan daftar layanan",
    "Daftar kebutuhan dan dokumen per OPD",
    "Pemetaan",
    "Dalam Pengembangan",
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
    "Agen Pemantauan Kesenjangan",
    "Membandingkan kondisi saat ini dengan kebutuhan, lalu menunjukkan celah yang perlu ditutup.",
    "Kemajuan layanan dan dokumen yang telah diunggah",
    "Daftar kesenjangan dan prioritas tindak lanjut",
    "Pemantauan",
    "Agen AI",
  ],
];
export const goals = [
  [
    "Memantau tingkat kematangan Pemdi dan melengkapi bukti pendukungnya.",
    "Modul Intelligent Governance",
  ],
  [
    "Merangkum rencana Pemdi daerah.",
    "Agen Sintesis Perencanaan",
  ],
  [
    "Memetakan kebutuhan dan dokumen pendukung untuk pelaksanaan rencana Pemdi.",
    "Agen Pemetaan Kebutuhan",
  ],
  [
    "Meningkatkan literasi seluruh pemangku kepentingan Pemdi secara berkelanjutan.",
    "Agen Literasi Pemdi",
  ],
  [
    "Memantau kemajuan dan kesenjangan dalam pengembangan Pemdi.",
    "Agen Pemantauan Kesenjangan",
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
    ["Manajemen pengetahuan", "Hak akses per peran"],
  ],
  [
    "Inti Kecerdasan",
    "RAG Berbasis Agen dan LLM",
    ["Pencarian dokumen sumber", "Empat agen khusus"],
  ],
  [
    "Hasil",
    "Dasbor per Peran",
    ["Kominfo", "OPD dan pelaksana layanan", "Eksekutif"],
  ],
];
