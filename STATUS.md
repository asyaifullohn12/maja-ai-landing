# Halaman status AI MAJA

Untuk melihat contoh tanpa mengganggu pengunjung, buka salah satu alamat berikut di situs yang sudah dijalankan.

- `/status.html?state=maintenance` untuk pemeliharaan
- `/status.html?state=error` untuk gangguan layanan
- `/status.html?state=offline` untuk koneksi terputus
- `/status.html?state=404` untuk halaman yang tidak ditemukan

## Pemeliharaan terjadwal

Atur variabel lingkungan `MAJA_MAINTENANCE` ke `1` saat build dan deploy ulang. Untuk membuka kembali situs, hapus variabel itu atau ubah menjadi `0`, lalu deploy ulang. Di komputer lokal, gunakan `MAJA_MAINTENANCE=1 npm run build` lalu `npm run preview`. Jalankan kembali `npm run build` untuk memulihkan versi normal.

Mode ini mengganti tampilan web untuk navigasi baru. API dan tab yang sudah terbuka tetap berjalan. Halaman pemeliharaan statis memakai status HTTP 200.

## Gangguan jaringan

Saat situs produksi berhasil dibuka melalui HTTPS atau localhost, service worker menyimpan halaman status dan logo. Jika navigasi berikutnya gagal, melebihi 20 detik sebelum menerima respons, atau menerima galat 5xx, browser dapat menampilkan halaman cadangan. Kunjungan pertama saat server sudah mati atau browser tanpa penyimpanan lokal dapat menampilkan pesan bawaan browser.

Untuk menguji, buka beranda dengan koneksi aktif, tunggu service worker siap, lalu aktifkan mode offline di alat pengembang dan muat ulang. Pulihkan koneksi dan pilih **Coba lagi**. Saat mengubah halaman cadangan, perbarui versi cache di `public/status-worker.js` agar browser memasang ulang aset.
