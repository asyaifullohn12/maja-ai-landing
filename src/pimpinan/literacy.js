export const introduction = [
  ["Untuk apa?", "Memotret kondisi digital instansi dan menunjukkan bagian mana yang perlu dibenahi lebih dulu."],
  ["Siapa yang dinilai?", "Pemerintah daerah beserta OPD-nya, melalui tujuh aspek penilaian."],
  ["Hasilnya apa?", "Skor 0–5 per indikator, lalu dirangkum menjadi skor aspek dan indeks total."],
];

export const glossary = [
  ["Aspek", "Kelompok besar penilaian, misalnya Data atau Keamanan."],
  ["Indikator", "Butir yang dinilai di dalam satu aspek. Total ada 20 indikator."],
  ["Bobot", "Besar pengaruh sebuah aspek atau indikator terhadap indeks total."],
  ["Level", "Tingkat kematangan hasil penilaian indikator, dari 1 hingga 5."],
  ["Bukti dukung", "Dokumen atau data yang membuktikan klaim OPD, misalnya SK, SOP, atau tangkapan layar."],
  ["Gap", "Selisih antara skor saat ini dan target. Semakin besar, semakin perlu diprioritaskan."],
];

export const levels = [
  ["Kurang · Baru memulai", "Belum ada aturan atau praktik yang baku. Kegiatan berjalan sendiri-sendiri.", "0 – 1,99"],
  ["Cukup · Mulai terbentuk", "Sudah ada praktik dasar, tetapi belum konsisten dan belum terdokumentasi rapi.", "2,00 – 2,49"],
  ["Baik · Terdefinisi", "Aturan dan prosedur sudah resmi, didokumentasikan, dan dijalankan oleh unit terkait.", "2,50 – 3,49"],
  ["Matang · Terkelola", "Pelaksanaan dipantau dengan ukuran yang jelas, dievaluasi, dan terintegrasi lintas unit.", "3,50 – 4,49"],
  ["Unggul · Optimal", "Perbaikan berkelanjutan, inovatif, dan menjadi rujukan bagi instansi lain.", "4,50 – 5,00"],
];

export const steps = [
  "Kenali tujuh aspek dan 20 indikator penilaian.",
  "Kumpulkan bukti dukung sesuai indikator.",
  "Unggah dokumen ke MAJA AI dan minta analisis.",
  "Baca rekomendasi, lalu tindak lanjuti gap terbesar.",
];

export const guides = [
  {
    name: "Panduan Unggah Dokumen ke MAJA AI",
    description: "Langkah unggah bukti dukung, arti status berkas, tips, dan pemecahan masalah.",
    url: "https://majaai.co.id/panduan/panduan-unggah-dokumen-maja-ai.pdf?v=1",
  },
  {
    name: "Panduan Unggah Dokumen ke Aplikasi OPD Lainnya",
    description: "Cara menyiapkan, mengunggah, dan memverifikasi dokumen di aplikasi pemerintah daerah.",
    url: "https://majaai.co.id/panduan/panduan-unggah-dokumen-aplikasi-opd.pdf?v=1",
  },
];

export const templates = [
  ["Surat Keputusan Tim PEMDI", "Dasar pembentukan tim koordinasi", "1 · Tata Kelola"],
  ["SOP Layanan Digital", "Prosedur baku pengelolaan layanan", "1 · Tata Kelola"],
  ["Kebijakan Keamanan Informasi", "Aturan pengamanan aset informasi", "4 · Keamanan"],
  ["SOP Penanganan Insiden Siber", "Langkah saat terjadi insiden", "4 · Keamanan"],
  ["Form Survei Kepuasan Pengguna", "Mengukur kepuasan layanan", "7 · Kepuasan"],
  ["Katalog Data Instansi", "Daftar dan metadata data", "3 · Data"],
];

export const report = [
  ["Ringkasan", "Skor indikator, level, dan posisi terhadap target."],
  ["Temuan", "Dokumen yang sudah memenuhi dan yang belum ditemukan."],
  ["Gap", "Selisih terhadap level yang dituju beserta penyebabnya."],
  ["Rekomendasi", "Langkah perbaikan berurutan berdasarkan prioritas."],
];
export const questions = [
  ["Sebut indikatornya", "Apa saja bukti dukung untuk indikator Tata Kelola Data?"],
  ["Minta langkah konkret", "Buatkan langkah naik dari level 2 ke level 3."],
  ["Unggah dulu dokumennya", "Periksa SOP yang saya unggah, apakah sudah memenuhi kriteria?"],
  ["Minta draf", "Buatkan draf SK Tim PEMDI untuk OPD kami."],
];
export const reminders = [
  "Selalu periksa ulang angka, nama, dan nomor peraturan sebelum dipakai.",
  "Jangan mengunggah data pribadi yang tidak diperlukan.",
  "Hasil AI bersifat bantuan, bukan keputusan penilaian resmi.",
];
export const faqs = [
  ["Dokumen apa saja yang bisa diunggah?", "Dokumen resmi instansi seperti SK, SOP, kebijakan, laporan, dan dokumen perencanaan. Pastikan berkasnya terbaca (bukan hasil foto yang buram)."],
  ["Mengapa skor indikator saya rendah padahal sudah punya dokumen?", "Biasanya dokumen belum menjawab kriteria level yang dituju, belum ditandatangani/disahkan, atau tidak ditemukan karena belum diunggah. Cek bagian temuan pada laporan."],
  ["Apakah hasil analisis AI sudah final?", "Tidak. Hasil AI adalah bantuan awal untuk persiapan. Penilaian resmi tetap mengikuti verifikasi dan evaluasi oleh pihak berwenang."],
  ["Seberapa sering sebaiknya saya memperbarui dokumen?", "Setiap ada perubahan kebijakan atau praktik, dan minimal sebelum periode penilaian dimulai."],
  ["Dari indikator mana sebaiknya mulai?", "Mulai dari indikator dengan gap terbesar dan bobot tinggi. Dashboard Beranda menampilkan urutannya."],
];
