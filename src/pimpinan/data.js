import {
  Scale, Users, Database, ShieldCheck, Cpu, Network, MessageSquareHeart,
  House, Settings, History, BookOpenText,
} from "lucide-vue-next";

export const navigation = [
  ["Beranda", House, "/dashboard"], ["Pengaturan", Settings, "/pengaturan"],
  ["Riwayat", History, "/riwayat"], ["Literasi Digital", BookOpenText, "/literasi"],
];

export const domains = [
  ["Tata Kelola dan Manajemen", Scale, [
    "Tingkat Kematangan Tata Kelola PEMDI",
    "Tingkat Kematangan Manajemen Layanan Digital Pemerintah",
  ]],
  ["Penyelenggara", Users, [
    "Tingkat Kematangan Sumber Daya Manusia PEMDI",
    "Tingkat Kematangan Kolaborasi PEMDI",
  ]],
  ["Data", Database, [
    "Tingkat Kematangan Tata Kelola Data",
    "Tingkat Kematangan Penyelenggaraan Informasi Geospasial",
    "Tingkat Kematangan Pembangunan Statistik",
    "Tingkat Kematangan Pelindungan Data Pribadi",
  ]],
  ["Keamanan PEMDI", ShieldCheck, [
    "Tingkat Kematangan Pelaksanaan Audit Keamanan PEMDI dan Teknologi PEMDI",
    "Tingkat Kematangan Keamanan PEMDI",
    "Tingkat Kematangan Penerapan Kriptografi untuk Keamanan Data",
    "Tingkat Kematangan Kapabilitas Penanganan Insiden Siber",
  ]],
  ["Teknologi PEMDI", Cpu, [
    "Tingkat Kematangan Aplikasi PEMDI",
    "Tingkat Kematangan Infrastruktur PEMDI",
  ]],
  ["Keterpaduan Layanan Digital Pemerintah", Network, [
    "Keterpaduan Proses Bisnis PEMDI Lintas Unit dan Instansi",
    "Integrasi Aplikasi",
    "Portal Layanan Digital Pemerintah",
    "Interoperabilitas Data",
  ]],
  ["Kepuasan Pengguna Layanan Digital Pemerintah", MessageSquareHeart, [
    "Fasilitas Dukungan Pengguna Layanan Digital Pemerintah",
    "Tingkat Pengelolaan Kepuasan Pengguna Layanan Digital Pemerintah",
  ]],
].map(([name, icon, labels]) => ({name, icon, labels}));

// The agent menu uses shorter names than the monitoring table.
const agentNames = [
  "Tata Kelola Pemerintah Digital",
  "Manajemen Layanan Digital Pemerintah",
  "Sumber Daya Manusia PEMDI",
  "Kolaborasi Pemerintah Digital",
  "Tata Kelola Data (Indeks SDI)",
  "Penyelenggaraan Informasi Geospasial (JIG)",
  "Pembangunan Statistik (IPS)",
  "Pelindungan Data Pribadi (PDP)",
  "Audit Keamanan PEMDI & Teknologi PEMDI",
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
  {id:1, name:"Pelaksana Layanan Contoh", opd:education, scores:{1:"1,25",5:"1,00"}, total:"0,11",
    previousDate:"23 Nov 2026", change:"0,00", follow:"Cek daftar perhatian; bila stuck, pendampingan.",
    audit:[
      {date:"2026-11-01",month:"Nov 2026",score:"0,11",trend:"Awal pemantauan",count:9},
      {date:"2026-12-01",month:"Des 2026",score:"0,11",trend:"Datar",count:1},
    ]},
  {id:2, name:"pengembangan_aplikasi", opd:education, scores:{}, total:null},
  {id:3, name:"PPID", opd:education, scores:{1:"1,25"}, total:"0,06", follow:"—",
    audit:[{date:"2026-11-01",month:"Nov 2026",score:"0,06",trend:"Awal pemantauan",count:2}]},
  {id:4, name:"Pelaksana Layanan Dukcapil", opd:population, scores:{}, total:null},
];
export const auditDate = "10 Des 2026";
export const summary = [
  {label:"Indeks PEMDI", value:"0,09", note:"Kurang", detail:"Indeks PEMDI Kabupaten Malang", meta:"Audit " + auditDate},
  {label:"Target Nasional", value:"3,00", note:"Belum tercapai", detail:'Minimal predikat “Baik”', meta:"Selisih 2,91 dari indeks PEMDI"},
  {label:"Dokumen Lengkap", value:"1", suffix:" / 20", note:"19 indikator masih kurang berkas", detail:"1 dari 20 indikator lengkap", meta:"19 indikator masih kurang berkas"},
  {label:"Audit Terakhir", value:auditDate, note:"1 indikator perlu audit ulang", detail:"Dokumen berubah", meta:"1 indikator perlu audit ulang"},
];
