# Kaffy — Portofolio Digital

Website portofolio untuk tugas PPLG yang menampilkan profil, kemampuan, proyek, perjalanan belajar, dan kontak.

- **Website:** [kaffy-portfolio-eosin.vercel.app](https://kaffy-portfolio-eosin.vercel.app/)
- **Repository:** [khzrld-cyber/Web-Portofolio](https://github.com/khzrld-cyber/Web-Portofolio)

## Teknologi

HTML, CSS, dan JavaScript murni. Website tidak memakai framework atau proses build.

## Mulai

Unduh atau clone repository, lalu buka `index.html` di browser. Jika browser membatasi fitur pada berkas lokal, buka folder ini menggunakan ekstensi Live Server di Visual Studio Code.

## Struktur berkas

```text
.
├── index.html
├── README.md
├── .gitignore
├── docs/
│   ├── penjelasan-berkas.md
│   └── rencana-website-portofolio.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── games/
    │   └── bubu-match-shapes.html
    ├── icons/
    │   └── kaffy-icon.svg
    └── images/
        ├── profile.jpg
        ├── portfolio-screenshot.png
        ├── website-agency.png
        └── reference/
            └── agency-website-capture.png
```

Penjelasan fungsi setiap berkas dan hubungan antarbagian tersedia di [`docs/penjelasan-berkas.md`](docs/penjelasan-berkas.md).

Dokumen perencanaan website yang terpisah dari Pitch Bible game Bubu ada di [`docs/rencana-website-portofolio.md`](docs/rencana-website-portofolio.md).

## Fitur

- Bahasa Indonesia dan English, serta tema terang dan gelap.
- Navigasi responsif, pencarian dan filter karya, penghitung proyek, serta indikator progres halaman.
- Animasi reveal dan pratinjau screenshot di dalam halaman.
- Game Scratch Bubu yang tertanam, dengan kontrol mulai dan berhenti.
- Formulir yang menyusun draf pesan Gmail untuk diperiksa dan dikirim oleh pengunjung.
- Bagian sertifikat yang menyatakan dengan jujur bahwa belum ada sertifikat atau penghargaan.

## Mengubah isi

- Isi halaman, tautan, dan gambar: `index.html`.
- Warna, tata letak, responsivitas, dan animasi: `css/style.css`.
- Perilaku tombol, bahasa, tema, pencarian, filter, progres, dan formulir: `js/script.js`.
- Foto, screenshot, ikon, dan game: folder `assets/`.

Pertahankan susunan folder dan perbarui alamat berkas di `index.html` jika memindahkan atau mengganti nama aset. Alamat Gmail penerima formulir dapat diperbarui di `js/script.js`.

## Penerbitan

Website online saat ini diterbitkan di Vercel dari unggahan folder langsung. Deployment ini belum terhubung otomatis ke GitHub. Setelah mengubah berkas di repository, unggah ulang folder proyek terbaru ke Vercel agar website online ikut diperbarui.

## Catatan

Konten dan arah proyek disusun untuk portofolio sekolah. Implementasi kode dibuat dengan bantuan AI; kebutuhan, isi, aset, masukan, dan tinjauan hasil disiapkan bersama pemilik portofolio. Game Bubu merupakan ekspor HTML dari proyek Scratch melalui TurboWarp Packager; informasi lisensinya tercantum di dalam berkas game.
