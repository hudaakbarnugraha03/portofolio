# Portofolio Huda Akbar Nugraha

Situs portofolio satu halaman, HTML + CSS + JavaScript biasa. Tidak perlu instalasi atau proses build: buka `index.html` di browser.

## Mengganti isi

Semua teks, tautan, dan daftar proyek ada di **`js/isi.js`**. Bagian dengan daftar kosong (`[]`) otomatis hilang dari halaman dan menu.

## Mengganti foto

Efek di layar pertama memakai dua gambar di `assets/gambar/`:

| File | Isi |
| --- | --- |
| `potret.webp` | Anda sebagai tokoh anime, setengah badan, latar belakang transparan |
| `aura.webp` | Tokoh yang sama dalam mode kekuatan, juga transparan dan tanpa api |

Ukuran dan posisi badan di kedua gambar harus sama persis supaya wajahnya bertemu saat kursor lewat. Ukuran yang disarankan 2000 × 1640 piksel. Sisakan ruang kosong di atas kepala dan di samping badan untuk aura.

Kalau ingin tokohnya mirip Anda, unggah foto Anda ke alat gambar AI, lalu minta dua gambar:

> Ubah foto ini menjadi karakter anime setengah badan, garis tegas, cel-shading, latar transparan.

> Karakter yang sama dengan pose, posisi, dan ukuran persis sama, dalam mode kekuatan: mata menyala, rambut berkibar, latar transparan.

Aura api hitam di sekelilingnya digambar dan digerakkan oleh `js/aura.js`, jadi tidak perlu ada di foto. Warnanya bisa diubah di baris `WARNA`, dan pangkal apinya mengikuti badan di titik `GARIS`. Kecepatannya di baris `TEMPO` (0.5 tenang, 1.5 liar).

Latar stadionnya gambar 3D: `langit.webp` (malam), `fokus.webp` (saat aura menyala), dan `kaca.webp` (pecahan kaca di depan). Ketiganya bergeser dengan jarak berbeda mengikuti kursor, diatur di bagian akhir `js/anime.js`. Nomor punggung 03 menyatu dengan gambar tokoh, jadi menggantinya berarti mengganti gambarnya.

Gambar proyek berukuran 1260 × 840 piksel.

Tulisan katakana di layar pertama dan di tiap judul diatur di `js/anime.js`.

## Efek anime

Ledakan, asap, sabetan, petir, dan tulisan seperti ドン! berasal dari [Sakuga VFX](https://sakuga-vfx.vercel.app), disimpan utuh di `vendor/sakuga-vfx/`. Kapan dan di mana efek itu muncul, termasuk warnanya, diatur di `js/efek.js`.

Efek otomatis mati untuk pengunjung yang menyalakan "kurangi gerakan" di perangkatnya.

## Versi patung

Folder `patung/` berisi versi pertama dengan patung krom 3D. Teksnya juga diambil dari `js/isi.js`, jadi sekali ubah, kedua versi ikut berubah. Gambarnya terpisah di `patung/assets/gambar/` dengan nama file yang sama.

Buka `patung/index.html`, atau alamat situs Anda ditambah `/patung/` setelah tayang.

## Menayangkan di GitHub Pages

Buka **Settings → Pages** di repo ini, pilih **Deploy from a branch**, lalu pilih branch dan folder `/ (root)`.

## Kredit

Gambar patung dan ularnya, tokoh anime, serta aura dibuat khusus untuk situs ini. Font Mona Sans, Saira Extra Condensed, Dela Gothic One, dan Zen Kaku Gothic New (SIL OFL 1.1). Logo alat dari [Simple Icons](https://simpleicons.org) (CC0). Efek dari [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) karya Justin Finkelman (MIT, lisensi di `vendor/sakuga-vfx/LICENSE`).
