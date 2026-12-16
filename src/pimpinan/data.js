import {
  Scale, Users, Database, ShieldCheck, Cpu, Workflow, Smile,
  LayoutDashboard, Settings2, History, BookOpen,
} from "lucide-vue-next";

export const navigation = [
  ["Beranda", LayoutDashboard, "/dashboard"], ["Pengaturan", Settings2, "/pengaturan"],
  ["Riwayat", History, "/riwayat"], ["Literasi Digital", BookOpen, "/literasi"],
];

export const domains = [
  ["Tata Kelola dan Manajemen", Scale, [
    "Tingkat Kematangan Tata Kelola Pemdi",
    "Tingkat Kematangan Manajemen Layanan Digital Pemerintah",
  ]],
  ["Penyelenggara", Users, [
    "Tingkat Kematangan Sumber Daya Manusia Pemdi",
    "Tingkat Kematangan Kolaborasi Pemdi",
  ]],
  ["Data", Database, [
    "Tingkat Kematangan Tata Kelola Data",
    "Tingkat Kematangan Penyelenggaraan Informasi Geospasial",
    "Tingkat Kematangan Pembangunan Statistik",
    "Tingkat Kematangan Pelindungan Data Pribadi",
  ]],
  ["Keamanan Pemdi", ShieldCheck, [
    "Tingkat Kematangan Pelaksanaan Audit Keamanan Pemdi dan Teknologi Pemdi",
    "Tingkat Kematangan Keamanan Pemdi",
    "Tingkat Kematangan Penerapan Kriptografi untuk Keamanan Data",
    "Tingkat Kematangan Kapabilitas Penanganan Insiden Siber",
  ]],
  ["Teknologi Pemdi", Cpu, [
    "Tingkat Kematangan Aplikasi Pemdi",
    "Tingkat Kematangan Infrastruktur Pemdi",
  ]],
  ["Keterpaduan Layanan Digital Pemerintah", Workflow, [
    "Keterpaduan Proses Bisnis Pemdi Lintas Unit dan Instansi",
    "Integrasi Aplikasi",
    "Portal Layanan Digital Pemerintah",
    "Interoperabilitas Data",
  ]],
  ["Kepuasan Pengguna Layanan Digital Pemerintah", Smile, [
    "Fasilitas Dukungan Pengguna Layanan Digital Pemerintah",
    "Tingkat Pengelolaan Kepuasan Pengguna Layanan Digital Pemerintah",
  ]],
].map(([name, icon, labels]) => ({name, icon, labels}));

// The agent menu uses shorter names than the monitoring table.
const agentNames = [
  "Tata Kelola Pemerintah Digital",
  "Manajemen Layanan Digital Pemerintah",
  "Sumber Daya Manusia Pemdi",
  "Kolaborasi Pemerintah Digital",
  "Tata Kelola Data (Indeks SDI)",
  "Penyelenggaraan Informasi Geospasial (JIG)",
  "Pembangunan Statistik (IPS)",
  "Pelindungan Data Pribadi (PDP)",
  "Audit Keamanan Pemdi & Teknologi Pemdi",
  "Keamanan Pemerintah Digital",
  "Penerapan Kriptografi",
  "Kapabilitas Penanganan Insiden Siber",
  "Aplikasi Pemerintah Digital",
  "Infrastruktur Pemerintah Digital",
  "Keterpaduan Proses Bisnis Lintas Unit & Instansi",
  "Integrasi Aplikasi",
  "Portal Layanan Digital Pemerintah",
  "Interoperabilitas Data",
  "Fasilitas Dukungan Pengguna Layanan Digital",
  "Tingkat Pengelolaan Kepuasan Pengguna",
];

export const indicators = domains.flatMap(d => d.labels.map(name => ({ name, domain:d.name })))
  .map((item,i) => ({...item,id:i+1,agent:agentNames[i]}));

const education = "Dinas Pendidikan";
const population = "Dinas Kependudukan dan Pencatatan Sipil";
// Empty scores in the source matrix are unknown, never zero. Totals come from the snapshot.
export const services = [
  {id:1, name:"Pelaksana Layanan Contoh", opd:education, scores:{1:"1,25",5:"1,00"}, total:"0,11"},
  {id:2, name:"pengembangan_aplikasi", opd:education, scores:{}, total:null},
  {id:3, name:"PPID", opd:education, scores:{1:"1,25"}, total:"0,06"},
  {id:4, name:"Pelaksana Layanan Dukcapil", opd:population, scores:{}, total:null},
];
export const auditDate = "10 Des 2026";
export const summary = [
  {label:"Indeks PEMDI", value:"0,09", note:"Kurang", detail:"Indeks PEMDI Kabupaten Malang", meta:"Audit " + auditDate},
  {label:"Target Nasional", value:"3,00", note:"Belum tercapai", detail:'Minimal predikat “Baik”', meta:"Selisih 2,91 dari indeks PEMDI"},
  {label:"Dokumen Lengkap", value:"1", suffix:" / 20", note:"19 indikator masih kurang berkas", detail:"1 dari 20 indikator lengkap", meta:"19 indikator masih kurang berkas"},
  {label:"Audit Terakhir", value:auditDate, note:"1 indikator perlu audit ulang", detail:"Dokumen berubah", meta:"1 indikator perlu audit ulang"},
];
