# Web Portofolio — Kaffy

Website portofolio digital untuk tugas PPLG. Situs ini menampilkan profil, keahlian, pengalaman belajar, tiga proyek, dan informasi kontak. Halaman dibuat dengan HTML, CSS, dan JavaScript tanpa framework atau proses build.

## Membuka website

Cara tercepat: buka `index.html` di browser. Jika beberapa fitur browser membatasi file lokal, jalankan folder ini melalui ekstensi Live Server di Visual Studio Code, lalu buka alamat lokal yang ditampilkan.

## Isi repository

```text
index.html                         Isi dan struktur halaman
style.css                          Tata letak, warna, animasi, dan tampilan responsif
script.js                          Bahasa, tema, pencarian, filter, progres, dan interaksi
assets/kaffy-profile.jpg           Foto profil
assets/kaffy-icon.svg              Ikon tab browser
assets/website-agensi-screenshot.png Screenshot proyek Website Agensi Game
assets/website-ini.png             Screenshot portofolio Kaffy
assets/GDD Cocokkan Bentuk Final.html Game Bubu yang dapat dimainkan
assets/Cuplikan layar ...png       Aset gambar pendukung
```

Semua gambar dan ekspor game yang dipakai halaman disimpan di `assets/`. Jangan memindahkan atau mengganti nama berkas aset tanpa memperbarui alamat berkasnya di `index.html`.

## Fitur

- Bahasa Indonesia dan English, tema terang dan gelap.
- Pencarian serta filter proyek, penghitung karya, dan indikator progres halaman.
- Animasi saat bagian halaman terlihat dan pratinjau screenshot di halaman yang sama.
- Game Bubu tertanam di halaman. Tekan **Mulai game** untuk mulai; tekan **Berhenti** di bilah atas game untuk menghentikan sesi dan mengembalikan layar pembuka. Game tidak memutar suara sebelum dimulai.
- Formulir kontak membuka Gmail dengan alamat penerima dan isi pesan yang telah disiapkan.
- Bagian sertifikat menjelaskan bahwa sertifikat atau penghargaan belum tersedia.

## Mengubah isi website

1. Ubah teks, tautan, dan informasi proyek di `index.html`.
2. Ubah warna, jarak, dan tata letak di `style.css`.
3. Ubah perilaku fitur di `script.js`.
4. Ganti foto atau screenshot dengan berkas di `assets/`, lalu sesuaikan nilai `src` gambar di `index.html`.
5. Ganti ikon tab dengan memperbarui `assets/kaffy-icon.svg`.
6. Untuk mengganti game Bubu, letakkan ekspor HTML game baru di `assets/` dan ubah alamat `src` pada `iframe` di `index.html`.

Alamat Gmail penerima formulir berada di `script.js`. Perbarui alamat itu jika penerima berubah. Formulir menyiapkan pesan di Gmail; pengunjung tetap meninjau dan mengirim pesan dari akun mereka sendiri.

## Menerbitkan dengan GitHub Pages

1. Unggah semua berkas dan folder dalam repository ini ke cabang `main`; pertahankan `index.html` di folder utama.
2. Di halaman repository GitHub, buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**, cabang `main`, dan folder `/(root)`, lalu simpan.
4. Tunggu sampai GitHub Pages menampilkan alamat website pada bagian Pages.

## Catatan proyek

Konten dan arah proyek disusun untuk portofolio sekolah. Implementasi kode website dibuat dengan bantuan AI dan telah ditinjau serta disesuaikan bersama pemilik portofolio. Game Bubu adalah ekspor proyek Scratch melalui TurboWarp Packager; informasi lisensi packager tercantum di dalam berkas ekspornya.
