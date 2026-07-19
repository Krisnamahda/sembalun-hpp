# Kalkulator HPP - UMKM Sembalun

Aplikasi web untuk menghitung Harga Pokok Produksi (HPP) dan harga jual bagi pelaku UMKM.

## Cara Menjalankan

1. Pastikan Node.js (versi 18 ke atas) sudah terpasang.
2. Buka folder ini di terminal, lalu install dependensi (WAJIB, sekali saja di tiap komputer/server baru):
   ```
   npm install
   ```
3. Jalankan server:
   ```
   npm start
   ```
4. Buka `http://localhost:3000` di browser.

Kalau muncul tulisan "Kalkulator HPP UMKM Sembalun berjalan di port 3000" di terminal, berarti sudah berhasil.

## Catatan Teknis

- Data perhitungan disimpan di `data/calculations.json` (dibuat otomatis saat aplikasi pertama kali berjalan). Tidak perlu database eksternal (MySQL, dsb).
- Setiap pengunjung website otomatis dapat "tanda pengenal" tersendiri lewat cookie (tanpa perlu login/daftar). Riwayat dan detail perhitungan hanya bisa dilihat oleh pemiliknya sendiri — riwayat antar pengguna tidak akan tercampur.
- File PDF hasil export dibuat sementara di `public/downloads/` lalu otomatis dihapus setelah diunduh.
- Untuk deploy ke hosting (Railway, Render, VPS, dsb.), upload seluruh folder ini (folder `node_modules` TIDAK perlu diikutkan), lalu jalankan `npm install && npm start` di server tersebut.
