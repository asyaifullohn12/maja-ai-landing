# Audit landing page AI MAJA

Audit pada 14 Desember 2026 mencakup halaman publik dari header sampai footer, stylesheet produksi, navigasi, dan contoh data yang ditampilkan situs. Sumber pembanding adalah [landing page resmi](https://majaai.co.id/).

| Area | Temuan pada halaman asal | Perubahan yang diterapkan |
| --- | --- | --- |
| Header dan hero | Judul utama hanya menyebut nama produk. Nilai bagi pemda dan dua tujuan CTA muncul dalam paragraf berikutnya. | Logo tetap di header. Judul langsung menyebut kematangan digital daerah, dengan tombol masuk dan contoh dashboard sesudah pengantar. Panel langit menampilkan dokumen, skor, dan agen. |
| Manfaat dan pengguna | Empat manfaat, empat peran, dan hak setiap peran perlu dibaca sebagai informasi berbeda. | Diagram menghubungkan pihak yang berbagi data. Kartu peran menjelaskan pekerjaan yang bisa dilakukan tiap pengguna. |
| Fitur dan hak akses | Tujuh baris hak akses dibagi ke lima kolom sehingga membutuhkan ruang lebar di ponsel. | Ringkasan modul tampil lebih dahulu. Matriks lengkap dapat dibuka dengan keyboard dan digeser secara lokal. Judul baris dan kolom serta legenda tersedia. |
| Tujuan dan kecerdasan AI | Hubungan antara tujuan, agen pendukung, masukan, dan hasil tersebar di beberapa blok. Satu agen masih dikembangkan. | Daftar tujuan mencantumkan modul pendukung. Kartu agen memakai urutan masukan lalu hasil. Status pengembangan ditempatkan di bagian atas kartu. |
| Ekosistem dan dashboard | Alur sumber hingga dashboard serta contoh untuk tiga peran merupakan konten inti. Dashboard menampilkan angka ilustrasi. | Empat tahap berurutan, pratinjau per peran, keterangan data contoh, bar berlabel angka, serta navigasi tab dengan panah, Home, dan End. |
| Akses dan footer | Pengguna lama dan OPD baru memiliki tujuan yang berbeda. Footer memuat identitas dua lembaga. | Tombol masuk dan ajukan akses menuju rute resmi. Identitas institusi tetap terlihat dengan tautan kembali ke atas. |

## Identitas dan interaksi

Logo PNG disalin dari situs resmi. Biru utama #0F55B5, biru pekat #0A3F94, warna teks #0A1F3D, dan biru langit #5DADE2 berasal dari token halaman asal. Panduan desain diterapkan pada panel langit melengkung, kartu solid berbingkai transparan, Figtree untuk judul, Inter untuk teks dan angka, serta grid tipis. Pada layar kecil, kartu maturity menjadi fokus hero. Animasi masuk, sorotan pointer, transisi, dan gulir halus menghormati prefers-reduced-motion.

## Verifikasi

- Production build Vite berhasil dan disajikan melalui HTTP lokal. Browser memuat judul, logo, sembilan section setelah hero, dan footer.
- Pada lebar viewport 320, 390, 768, 1024, dan 1440 px, lebar dokumen sesuai viewport dan judul yang tampil muat pada kolomnya.
- Salinan uji dengan judul hero lebih dari 100 karakter pada 320 px mempertahankan CTA di bawah judul tanpa overflow horizontal.
- Menu seluler dibuka dengan Enter, ditutup dengan Escape, dan memilih Dashboard memindahkan fokus ke section tujuan.
- Lima tautan navigasi desktop dan CTA contoh dashboard berhasil diaktifkan dengan keyboard. Semua anchor mengarah ke ID yang ada.
- Panah kanan mengaktifkan panel OPD, End mengaktifkan Eksekutif. Enter membuka matriks hak akses.

## Pembaruan 16 Desember 2026

Kedua CTA kini membuka halaman internal. Pengujian di Chromium mencakup tujuh lebar layar dari 320 hingga 1440 piksel, pemuatan ulang, navigasi melalui menu seluler, dan tautan kembali ke beranda. Halaman Masuk menerima isian akun contoh dan menampilkan pemberitahuan perbaikan tanpa mengirim kredensial. Ajukan Akses menjelaskan proses pendaftaran melalui Dinas Kominfo daerah.
