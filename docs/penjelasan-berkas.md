# Penjelasan Berkas Website Kaffy

Panduan ini menjelaskan fungsi setiap berkas utama di repository dan hubungan antarberkasnya.

## Gambaran cara kerja

`index.html` adalah halaman yang dibuka browser. Dari sana, browser memuat `css/style.css` untuk tampilannya dan `js/script.js` untuk interaksinya. HTML juga memanggil foto, ikon, screenshot, serta game dari folder `assets/`.

```text
index.html
├── css/style.css                  tampilan dan tata letak
├── js/script.js                   fitur interaktif
└── assets/
    ├── games/bubu-match-shapes.html
    ├── icons/kaffy-icon.svg
    └── images/                    foto dan screenshot
```

## Berkas utama

| Berkas | Fungsinya | Kapan diedit |
| --- | --- | --- |
| `index.html` | Menyusun bagian halaman, teks, tautan, tombol, formulir, dan lokasi aset. | Saat mengganti isi, menambah bagian, atau memperbarui alamat gambar dan game. |
| `css/style.css` | Mengatur warna, huruf, jarak, tata letak, animasi, tema gelap, dan tampilan ponsel. | Saat mengubah tampilan atau responsivitas. |
| `js/script.js` | Mengendalikan menu, pilihan bahasa dan tema, pencarian, filter, hitungan proyek, progres gulir, formulir Gmail, pratinjau screenshot, serta tombol berhenti game. | Saat mengubah cara kerja fitur. |
| `README.md` | Ringkasan proyek, cara mulai, susunan folder, fitur, dan penerbitan. | Saat menambah petunjuk singkat atau memperbarui informasi proyek. |
| `.gitignore` | Mencegah file sistem, pengaturan editor, dan file hasil proses lokal tertentu ikut masuk ke Git. | Biasanya tidak perlu diubah untuk mengedit isi website. |

## Isi folder `assets/`

| Lokasi | Isi dan penggunaan |
| --- | --- |
| `assets/images/profile.jpg` | Foto profil pada bagian Tentang. |
| `assets/images/website-agency.png` | Screenshot proyek Website Agensi Game. |
| `assets/images/portfolio-screenshot.png` | Screenshot website portofolio, termasuk pratinjau di dalam halaman. |
| `assets/images/reference/agency-website-capture.png` | Screenshot referensi tambahan. File ini disimpan sebagai bahan pendukung dan tidak ditampilkan langsung di halaman. |
| `assets/icons/kaffy-icon.svg` | Ikon kecil yang tampil pada tab browser. |
| `assets/games/bubu-match-shapes.html` | Ekspor HTML game Scratch Bubu yang dimuat di halaman melalui `iframe`. |

## Hubungan fitur dengan berkas

- Isi proyek, kartu, tombol, dan bagian halaman ditulis di `index.html`.
- Tampilan tombol dan kartu diatur di `css/style.css`.
- JavaScript mencari elemen HTML menggunakan `id` atau `class`, lalu merespons klik atau pengetikan pengunjung.
- Game dimuat oleh `iframe` di `index.html`. Tombol Berhenti memuat ulang `iframe` supaya game kembali ke layar awal.
- Formulir di `index.html` dan fungsi di `js/script.js` bekerja bersama untuk membuka draf Gmail. Pengunjung tetap meninjau dan mengirim draf tersebut sendiri.

## Panduan saat mengganti aset

1. Letakkan file baru di folder yang sesuai, misalnya foto di `assets/images/` atau ikon di `assets/icons/`.
2. Perbarui alamat file pada `src` atau `href` di `index.html`.
3. Pertahankan nama folder dan alamat relatif agar gambar, ikon, dan game tetap bisa ditemukan.
4. Untuk mengganti Bubu, simpan ekspor game baru di `assets/games/`, lalu perbarui alamat `src` pada elemen `iframe`.

Alamat penerima formulir Gmail diatur di `js/script.js`. Pastikan alamat itu benar sebelum mengubahnya.

## Catatan deployment

Website online diterbitkan di Vercel dari unggahan folder langsung. Repository GitHub belum tersambung otomatis ke project Vercel. Setelah mengubah kode di GitHub, folder proyek terbaru perlu diunggah lagi ke project Vercel agar versi online ikut berubah.

## Kalimat singkat untuk presentasi

“`index.html` menyusun halaman, `css/style.css` mengatur tampilannya, `js/script.js` mengatur fitur interaktif, dan folder `assets` menyimpan gambar, ikon, serta game. README berisi petunjuk proyek, sedangkan `.gitignore` menjaga file lokal yang tidak perlu agar tidak ikut tersimpan di Git.”
