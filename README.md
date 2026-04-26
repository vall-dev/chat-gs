# Secure Spreadsheet Chat (Dark Terminal Edition)

Sistem pesan grup berbasis web yang menggunakan Google Sheets sebagai database pusat. Aplikasi ini dirancang dengan estetika terminal gelap, bebas dari elemen glow, dan menggunakan sistem upload pihak ketiga untuk penanganan media.

## Spesifikasi Teknis

- **Backend**: Google Apps Script (GAS) 
- **Database**: Google Sheets (Row-based storage)
- **Media Hosting**: Catbox.moe API (Direct upload integration)
- **UI Framework**: Vanilla CSS dengan skema warna Charcoal & Red
- **Iconography**: FontAwesome 6 (No native emojis)

## Integrasi Media

Aplikasi menggunakan endpoint API Catbox untuk menangani file gambar. File dikonversi menjadi Base64 di sisi klien, diproses melalui `UrlFetchApp` di sisi server, dan URL publik yang dihasilkan disimpan ke dalam baris Spreadsheet.

## Cara Konfigurasi

1. Siapkan Google Sheets dengan header pada baris pertama: `Timestamp`, `User`, `Message`, `FileUrl`, `Type`.
2. Masukkan kode `Code.gs` ke editor Apps Script.
3. Buat file `Index.html` dan tempelkan kode interface.
4. Deploy sebagai Web App dengan akses "Anyone".

## Fitur UI

- **Auto-Scroll**: Layar akan otomatis bergeser ke bawah jika pengguna berada di posisi pesan terbaru.
- **Visual Feedback**: Ikon lampiran akan berubah warna menjadi hijau jika gambar siap diunggah.
- **Adaptive Layout**: Desain dioptimalkan untuk perangkat mobile maupun desktop dalam frame terpusat.

## DEMO
---
<img src="image.png"></img>

---
