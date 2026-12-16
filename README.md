# AI MAJA · Governance Intelligence

Landing page berbahasa Indonesia berbasis Vue 3 dan Vite. Proyek ini memuat halaman publik, tiga pratinjau dashboard, dan aset lokal. Tombol Masuk dan Ajukan Akses mengarah ke halaman internal di domain yang sama.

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

## Dashboard Pimpinan

Buka `/login` dengan akun demo Pimpinan. API memeriksa sesi sebelum aplikasi memuat dashboard. Data contoh dan kode tampilan tersedia di repositori publik. Jangan gunakan data internal. Profil dan kata sandi tersimpan di server. Interaksi lain pada dashboard tetap berupa simulasi.

- `src/pimpinan/data.js` memuat data contoh dari Beranda Pimpinan, termasuk empat layanan dan 20 indikator. Skor kosong ditampilkan sebagai tanda pisah. Skor total mengikuti tabel sumber.
- Radar menampilkan indeks PEMDI dan tujuh domain. Pilih nama domain untuk melihat indikatornya. Grafik batang merangkum jumlah indikator per domain. Rincian skor per domain tidak tersedia pada tampilan sumber.
- Super Agent AI dan submenu indikator membuka ruang percakapan lokal. Pesan tidak dikirim atau disimpan. Log Out menghapus cookie sesi di browser ini.

## Halaman Pimpinan

Navigasi juga tersedia melalui URL langsung berikut. Gunakan konfigurasi fallback SPA ke `/index.html` saat menjalankan build di server statis.

- `/profil` menyimpan nama, jabatan, dan unit kerja melalui `PATCH /api/session`. Email, peran, dan wilayah tetap. Perubahan kata sandi memerlukan kata sandi lama dan minimal delapan karakter untuk kata sandi baru. Setelah berhasil, semua sesi lama ditolak pada pemeriksaan berikutnya. Masuk kembali di setiap perangkat.
- `/pengaturan` memuat lima bagian hanya-baca. Daftar indikator penilaian berbeda dengan daftar indikator monitoring. Datanya berada di `src/pimpinan/settingsData.js`.
- `/riwayat` memuat tampilan kosong untuk tujuh aspek, sesuai tampilan saat peninjauan. Tidak ada laporan yang diambil dari akun pengguna.
- `/literasi` berisi materi di `src/pimpinan/literacy.js`. Pratinjau dan unduhan PDF mengarah ke situs MAJA AI ketika dipilih dan memerlukan internet.

## Deployment

Deploy proyek lengkap melalui integrasi GitHub Vercel pada cabang main. Jalankan `npm ci` lalu `npm run build`. Folder dist saja tidak menyertakan fungsi Node.js `/api/session`.

Atur `MAJA_ACCOUNT` di .env.local dan sebagai variabel sensitif di Vercel Production. Formatnya `email:salt:hash:key`. Gunakan salt acak 16 byte dalam hex sebagai teks masukan scrypt Node (N=32768, r=8, p=1, maxmem=67108864), hasil 64 byte dalam hex dan kunci HMAC acak 32 byte dalam hex. Jika alamat akun berubah, perbarui juga sidik SHA-256 base64 alamat huruf kecil di src/AccountPage.vue. Gunakan HTTPS atau localhost. Rotasi kunci HMAC dan deploy ulang untuk mencabut seluruh sesi secara administratif. Tanpa konfigurasi ini login dinonaktifkan. Jangan gunakan prefiks VITE_ untuk rahasia.


### Penyimpanan akun tunggal

Hubungkan Vercel Blob privat hanya ke Production dengan `BLOB_READ_WRITE_TOKEN`. Server membaca `pimpinan/account.json` tanpa cache dan memeriksa ETag saat menulis. Lokal memakai `.env.maja-account.json` yang diabaikan Git. Jangan unggah file ini atau membagikan token. Kedua lingkungan terpisah.

Nilai awal berasal dari `MAJA_ACCOUNT` sampai penyimpanan pertama. Setelah itu file akun menyimpan profil, salt dan hash scrypt terbaru. Jangan menghapus file atau mengganti store dengan store kosong karena tindakan ini mengaktifkan kembali konfigurasi awal. Perubahan rutin dilakukan lewat halaman profil tanpa deploy.

## Halaman akun

- `/login` menerima satu akun demo. Cookie HttpOnly berlaku maksimal 8 jam atau 7 hari jika perangkat diingat. Pembatasan percobaan di Vercel berlaku lintas instans fungsi. Tidak terhubung ke layanan resmi.
- `/ajukan-akses` menjelaskan bahwa pendaftaran mandiri masih dalam pengembangan dan mengarahkan pengunjung untuk menghubungi Dinas Kominfo daerah.

## Mengubah konten

- src/content.js berisi tujuan CTA, navigasi, peran, hak akses, fitur, tujuan platform, dan agen AI.
- src/Hero.vue memuat panel pembuka dan ilustrasi maturity.
- src/Dashboard.vue memuat dataset contoh beserta interaksi tab.
- src/AccountPage.vue memuat kedua tampilan akun.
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
git add api server src public index.html package.json package-lock.json vite.config.js vercel.json
git commit -m "Update landing page"
git push origin main
```

Pantau hasil build melalui https://vercel.com/syain/maja-ai-landing. Perubahan file lokal akan tayang setelah didorong ke GitHub dan deployment berhasil.

## Batas percobaan masuk

Di Vercel, login dan verifikasi kata sandi lama berbagi batas enam percobaan per IP dalam 60 detik berjalan. Pengguna pada jaringan yang sama dapat berbagi batas. Respons 429 menyertakan Retry-After untuk batas ini. Verifikasi berhasil mereset penghitung jika belum ada penulisan baru. Jika ada konflik saat reset, catatan yang lama dibiarkan kedaluwarsa.

Server menggunakan Vercel Blob privat yang sama dengan penyimpanan akun, dengan folder terpisah di `auth-limits/v1/`. Setiap reservasi membaca tanpa cache dan menulis dengan kontrol versi ETag. Operasi ini menambah penggunaan Blob. Penanda IP menggunakan HMAC. Waktu yang kedaluwarsa dibuang saat berkas terkait ditulis lagi. Berkas yang tidak aktif dapat tetap tersimpan. Tidak ada IP mentah atau kata sandi dalam penghitung.

Jika reservasi gagal karena penyimpanan tidak tersedia, server mengembalikan 503. Tidak ada peralihan otomatis ke memori di Vercel. Pengembangan lokal menggunakan memori proses dan tidak menyentuh penyimpanan produksi.

Jalankan `node --test tests/login-limit.test.js` untuk menguji konkurensi dan masa berlaku menggunakan penyimpanan uji.
