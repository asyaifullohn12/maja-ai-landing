import { indicators, domains } from "./data";

// Pengaturan uses its own assessment codes, separate from the monitoring matrix.
export const aspects = Object.fromEntries(
  ["TKM", "PNY", "DAT", "KAM", "TEK", "KTL", "KPG"].map((key, i) =>
    [key, domains[i].name.replace(" Digital Pemerintah", "")])
);
export const assessment = [
  ["TKM-01", "Arsitektur PEMDI Pemerintah Daerah"],
  ["DAT-01", "Penerapan Satu Data Indonesia"],
  ["KAM-01", "Tata Kelola Keamanan Informasi"],
  ["TEK-01", "Pusat Data dan Komputasi Awan"],
  ["KTL-01", "Portal Layanan Publik Terpadu"],
  ["KPG-01", "Survei Kepuasan Pengguna Layanan Digital"],
  ["PNY-01", "Kelembagaan dan Tim Koordinasi SPBE"],
  ["TKM-02", "Peta Rencana SPBE Pemerintah Daerah"],
  ["KAM-02", "Perlindungan Data Pribadi"],
  ["KPG-02", "Tingkat Adopsi Layanan Digital"],
  ["TEK-02", "Jaringan Intra Pemerintah"],
  ["KTL-02", "Portal Layanan Administrasi Pemerintahan"],
  ["PNY-02", "Kompetensi Sumber Daya Manusia Digital"],
  ["DAT-02", "Interoperabilitas dan Wali Data"],
  ["TKM-03", "Manajemen Risiko dan Perubahan"],
  ["KAM-03", "Penanganan Insiden Siber"],
  ["DAT-03", "Kualitas dan Pemutakhiran Data"],
  ["PNY-03", "Anggaran dan Belanja Teknologi Informasi"],
  ["KPG-03", "Penanganan Aduan Layanan"],
  ["KTL-03", "Integrasi Layanan Lintas Instansi"],
].map(([code, name]) => ({
  code, name, aspect: aspects[code.slice(0, 3)], order: Number(code.slice(-2)),
  status: "Aktif", weight: 0, target: 2.5, min: 1, max: 5,
}));

const suggestions = {
  1: ["Dokumen apa saja yang dibutuhkan untuk level 1?"],
  8: ["Yang dimaksud data pribadi?"],
};
export const agents = [
  { name: "Super Agent AI (Pelaksana Layanan, Pimpinan)", prompts: ["Layanan paling bagus saya apa, ya?"] },
  { name: "Super Agent OPD (Perangkat Daerah)", prompts: ["Berapa level kematangan saya?"] },
  { name: "Super Agent Lead Sector (Admin)", prompts: ["Apa itu PEMDI?", "Berapa level kematangan saya?"] },
  ...indicators.map(item => ({ name: item.agent, prompts: suggestions[item.id] ?? [] })),
];
