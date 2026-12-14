# AI MAJA · Governance Intelligence

Landing page berbahasa Indonesia berbasis Vue 3 dan Vite. Proyek ini memuat halaman publik, tiga pratinjau dashboard, dan aset lokal. Tautan masuk serta pengajuan akses menuju platform Maja AI.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru. Dari direktori yang memuat package.json, jalankan perintah berikut.

```sh
npm ci
npm run dev
```

Buka alamat lokal yang dicetak Vite. Untuk membuat dan melihat build produksi, jalankan perintah berikut.

```sh
npm run build
npm run preview
```

## Deployment

Unggah **isi dist/** ke direktori publik hosting statis. Untuk hosting yang membangun dari Git, gunakan perintah instalasi `npm ci`, perintah build `npm run build`, dan direktori keluaran `dist`. Konfigurasi base relatif mendukung hosting di root maupun subdirektori.

Untuk mengganti beranda pada domain majaai.co.id, arahkan rute halaman utama ke build ini dan pertahankan routing aplikasi yang melayani /login serta /ajukan-akses. Gunakan direktori aset terpisah jika server sudah menyajikan bundle aplikasi dari /assets/.

## Mengubah konten

- src/content.js berisi tujuan CTA, navigasi, peran, hak akses, fitur, tujuan platform, dan agen AI.
- src/Hero.vue memuat panel pembuka dan ilustrasi maturity.
- src/Dashboard.vue memuat dataset contoh beserta interaksi tab.
- src/App.vue menyusun navigasi dan urutan section.
- src/style.css mengatur palet, layout, breakpoint, fokus, serta reduced motion.

Logo berasal dari [aset resmi AI MAJA](https://majaai.co.id/login/maja-ai-logo.png). Foto latar langit disimpan lokal dari [Unsplash](https://images.unsplash.com/photo-1534088568595-a066f410bcda). Lisensi font dan ikon tersedia di public/licenses/. Ringkasan audit dan verifikasi ada di AUDIT.md.
