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

## Situs live dan pembaruan berkala

Situs publik tersedia di https://maja-ai-landing.vercel.app/.
Kode sumber tersedia di [repositori publik MAJA AI](https://github.com/asyaifullohn12/maja-ai-landing).
Vercel membangun branch main menggunakan npm ci dan npm run build.

Jika memiliki akses tulis, buka file di GitHub, pilih Edit, lalu commit ke main. Vercel akan menjalankan deployment otomatis.

Untuk pembaruan dari laptop, gunakan folder Desktop/maja-ai. Autentikasikan Git dengan akun GitHub yang memiliki akses tulis ke repositori menggunakan credential manager atau GitHub Desktop, kemudian jalankan perintah berikut dari folder proyek.

```sh
git pull --ff-only
npm run dev
```

Setelah mengedit dan memeriksa hasil lokal, publikasikan pembaruan dengan perintah berikut.

```sh
npm run build
git add src public index.html package.json package-lock.json vite.config.js vercel.json
git commit -m "Update landing page"
git push origin main
```

Pantau hasil build melalui https://vercel.com/syain/maja-ai-landing. Perubahan file lokal akan tayang setelah didorong ke GitHub dan deployment berhasil.
