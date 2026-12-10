# Aplikasi Undangan Pernikahan Digital Islami (Islami Luxury Wedding)

Aplikasi web undangan pernikahan digital modern, elegan, responsif (*mobile-first*), dan ringan yang dirancang dengan konsep **Islami Luxury Wedding** (palet warna Sage Green, Cream, White, dan Gold).

## Struktur Folder Proyek

```text
wedding-invitation/
│
├── index.html                  # Halaman utama aplikasi undangan
├── config.js                   # Pusat konfigurasi seluruh data undangan
├── README.md                   # Panduan instalasi & penggunaan
│
├── assets/
│   ├── css/
│   │   └── style.css           # Stylesheet tema Islami Luxury & Bottom Nav
│   ├── js/
│   │   └── script.js           # Logika countdown, galeri, audio, RSVP, share
│   ├── img/
│   │   ├── cover.jpg           # Foto sampul & hero
│   │   ├── pria.jpg            # Foto mempelai pria
│   │   ├── wanita.jpg          # Foto mempelai wanita
│   │   ├── qris.jpg            # Gambar QRIS hadiah digital
│   │   └── gallery/            # Folder foto prewedding (galeri-1.jpg, dst.)
│   ├── music/
│   │   └── wedding.mp3         # File musik latar MP3
│   └── icons/
│       └── favicon.png         # Ikon tab browser
│
└── database/
    └── google-apps-script.js   # Kode backend Google Sheets untuk Buku Tamu
```

## Cara Instalasi & Penggunaan

### 1. Menjalankan Secara Lokal
1. Ekstrak file ZIP `wedding-invitation.zip`.
2. Klik dua kali file `index.html` atau buka menggunakan ekstensi **Live Server** di VS Code / XAMPP / Laragon.
3. Untuk menguji personalisasi nama tamu, tambahkan parameter `?to=Nama%20Tamu` di URL, contoh:
   `index.html?to=Bapak%20Ahmad%20%26%20Keluarga`

### 2. Mengubah Data Undangan (`config.js`)
Buka file `config.js` dan sesuaikan data berikut tanpa perlu menyentuh kode HTML:
- **Mempelai (`couple`)**: Nama lengkap, nama panggilan, urutan anak, nama orang tua, foto, dan akun Instagram.
- **Acara (`events`)**: Target waktu countdown (`YYYY-MM-DDTHH:mm:ss+07:00`), tanggal Masehi & Hijriah, lokasi Akad & Resepsi, alamat lengkap, serta link Google Maps.
- **Galeri & Video (`gallery`, `video`)**: Daftar foto prewedding dan pilihan video lokal (`.mp4`) atau YouTube (`youtubeId`).
- **Hadiah Digital (`weddingGift`)**: Nomor DANA, rekening Bank BRI, nama pemilik, gambar QRIS, alamat kado fisik, dan nomor WhatsApp konfirmasi.
- **Musik (`music`)**: Ganti file `assets/music/wedding.mp3` dengan lagu instrumen/nasyid pernikahan pilihan Anda.

### 3. Mengaktifkan Buku Tamu Online (Google Sheets)
Secara bawaan, fitur ucapan berjalan dalam **Mode Demo Lokal** (`localStorage`). Agar ucapan tamu tersimpan secara online dan dapat dilihat dari semua perangkat:
1. Buat Google Sheets baru di [sheets.new](https://sheets.new) dan beri nama tab sheet: **`Ucapan`**.
2. Isi header pada baris pertama: `A1: Timestamp`, `B1: Nama`, `C1: Kehadiran`, `D1: Ucapan`.
3. Buka **Ekstensi > Apps Script**, salin seluruh kode dari `database/google-apps-script.js`, lalu tempel dan simpan.
4. Klik **Deploy > New deployment > Web app**:
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**
5. Salin **Web App URL** yang dihasilkan dan tempelkan ke properti `guestbook.googleScriptUrl` di dalam file `config.js`.

### 4. Upload ke Hosting / GitHub Pages
Unggah seluruh isi folder `wedding-invitation/` ke `public_html` pada cPanel hosting biasa, Netlify, Vercel, atau GitHub Pages.
