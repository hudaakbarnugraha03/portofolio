/* ============================================================
   SEMUA ISI WEBSITE ADA DI FILE INI.
   Ubah teks di antara tanda kutip, simpan, lalu muat ulang halaman.
   - Bagian yang daftarnya dikosongkan ( [] ) otomatis hilang dari halaman dan menu.
   - Tautan yang dikosongkan ( "" ) otomatis tidak ditampilkan.
   ============================================================ */
const ISI = {
  // Tiap baris nama tampil sebagai satu baris besar di layar pertama.
  nama: ["Huda", "Akbar", "Nugraha"],

  // Dua gambar PNG/WebP transparan dengan ukuran dan posisi badan yang SAMA.
  potret: "assets/gambar/potret.webp", // foto biasa
  aura: "assets/gambar/aura.webp",     // versi yang muncul saat kursor lewat

  ringkas: [
    { ikon: "lokasi", teks: "Kota Anda, Indonesia" },
    { ikon: "studi", teks: "Jurusan dan kampus Anda" },
    { ikon: "kode", teks: "Web, desain, dan data" },
  ],

  saatIni: { judul: "Peran Anda sekarang", teks: "Nama kampus atau perusahaan" },

  tentang: {
    utama: "Tulis dua kalimat tentang siapa Anda, apa yang sedang Anda pelajari atau kerjakan, dan bidang yang paling Anda minati.",
    lanjutan: "Di paragraf kedua, ceritakan cara Anda bekerja: masalah seperti apa yang senang Anda pecahkan, dan apa yang orang dapatkan ketika bekerja bersama Anda.",
    fakta: [
      { label: "Pendidikan", isi: "Jurusan, nama kampus" },
      { label: "Domisili", isi: "Kota, provinsi" },
      { label: "Fokus", isi: "Web, desain, dan data" },
      { label: "Terbuka untuk", isi: "Magang, kerja lepas, kolaborasi" },
    ],
  },

  pencapaian: [
    {
      gambar: "assets/gambar/pencapaian-1.webp",
      lencana: "Sorotan",
      judul: "Pencapaian utama",
      acara: "Nama lomba atau program",
      teks: "Ceritakan apa yang Anda buat, siapa timnya, dan mengapa hasilnya penting. Tiga kalimat sudah cukup.",
      rincian: [
        { label: "Acara", isi: "Nama acara" },
        { label: "Tanggal", isi: "Bulan dan tahun" },
        { label: "Peran", isi: "Peran Anda" },
      ],
      tautan: "",
    },
  ],

  // ikon = nama file di assets/ikon tanpa .svg (boleh dikosongkan)
  keahlian: [
    {
      judul: "Tampilan web",
      teks: "Membangun antarmuka yang cepat, rapi, dan nyaman dipakai di layar mana pun.",
      alat: [
        { nama: "HTML", ikon: "html5" }, { nama: "CSS", ikon: "css" }, { nama: "JavaScript", ikon: "javascript" },
        { nama: "TypeScript", ikon: "typescript" }, { nama: "React", ikon: "react" }, { nama: "Next.js", ikon: "nextdotjs" },
        { nama: "Tailwind", ikon: "tailwindcss" },
      ],
    },
    {
      judul: "Server dan data",
      teks: "Merancang API dan basis data yang menopang aplikasi dari belakang layar.",
      alat: [
        { nama: "Node.js", ikon: "nodedotjs" }, { nama: "PHP", ikon: "php" }, { nama: "Laravel", ikon: "laravel" },
        { nama: "MySQL", ikon: "mysql" }, { nama: "PostgreSQL", ikon: "postgresql" }, { nama: "Python", ikon: "python" },
      ],
    },
    {
      judul: "Desain dan alat",
      teks: "Dari rancangan awal sampai situsnya tayang dan bisa diakses orang.",
      alat: [
        { nama: "Figma", ikon: "figma" }, { nama: "Git", ikon: "git" }, { nama: "GitHub", ikon: "github" },
        { nama: "Docker", ikon: "docker" }, { nama: "Vercel", ikon: "vercel" },
      ],
    },
  ],

  // Proyek paling atas dianggap yang terbaru.
  proyek: [
    {
      gambar: "assets/gambar/proyek-1.webp",
      jenis: "Aplikasi web", tahun: "2026",
      judul: "Proyek pertama",
      teks: "Satu kalimat tentang apa yang dilakukan proyek ini dan untuk siapa.",
      detail: "Jelaskan lebih panjang di sini: masalah awalnya, keputusan penting yang Anda ambil, dan hasil akhirnya.",
      teknologi: ["React", "Node.js", "PostgreSQL"],
      situs: "", kode: "",
    },
    {
      gambar: "assets/gambar/proyek-2.webp",
      jenis: "Situs web", tahun: "2026",
      judul: "Proyek kedua",
      teks: "Satu kalimat tentang apa yang dilakukan proyek ini dan untuk siapa.",
      detail: "Jelaskan lebih panjang di sini: masalah awalnya, keputusan penting yang Anda ambil, dan hasil akhirnya.",
      teknologi: ["HTML", "CSS", "JavaScript"],
      situs: "", kode: "",
    },
    {
      gambar: "assets/gambar/proyek-3.webp",
      jenis: "Desain UI/UX", tahun: "2025",
      judul: "Proyek ketiga",
      teks: "Satu kalimat tentang apa yang dilakukan proyek ini dan untuk siapa.",
      detail: "Jelaskan lebih panjang di sini: masalah awalnya, keputusan penting yang Anda ambil, dan hasil akhirnya.",
      teknologi: ["Figma"],
      situs: "", kode: "",
    },
    {
      gambar: "assets/gambar/proyek-4.webp",
      jenis: "Analisis data", tahun: "2025",
      judul: "Proyek keempat",
      teks: "Satu kalimat tentang apa yang dilakukan proyek ini dan untuk siapa.",
      detail: "Jelaskan lebih panjang di sini: masalah awalnya, keputusan penting yang Anda ambil, dan hasil akhirnya.",
      teknologi: ["Python"],
      situs: "", kode: "",
    },
  ],

  // Tidak punya usaha? Ganti menjadi  bisnis: [],
  bisnis: [
    {
      gambar: "assets/gambar/bisnis-1.webp",
      status: "Sedang dibangun",
      judul: "Nama usaha atau produk",
      acara: "Satu baris tentang apa yang dijual",
      teks: "Jelaskan siapa pelanggannya dan masalah apa yang diselesaikan produk ini untuk mereka.",
      poin: ["Keunggulan pertama", "Keunggulan kedua", "Keunggulan ketiga"],
      tautan: "",
    },
  ],

  kontak: {
    teks: "Punya proyek, lowongan, atau ide yang ingin dibahas? Hubungi saya lewat salah satu tautan ini.",
    tautan: [
      { nama: "GitHub", isi: "hudaakbarnugraha03", url: "https://github.com/hudaakbarnugraha03" },
      { nama: "Email", isi: "", url: "" },      // isi: "nama@contoh.com",  url: "mailto:nama@contoh.com"
      { nama: "LinkedIn", isi: "", url: "" },
      { nama: "Instagram", isi: "", url: "" },
    ],
  },

  // Hapus teks ini ( "" ) kalau semua isi sudah diganti.
  catatan: "Teks dan gambar di halaman ini masih contoh.",
};
