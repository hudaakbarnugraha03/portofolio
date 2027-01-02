/* Efek potret: jejak kursor membuka gambar kedua, tombol menukar keduanya.
   Memakai canvas 2D saja, jadi tetap jalan walau index.html dibuka langsung dari folder. */
{
  const panggung = document.querySelector(".panggung");
  const kanvas = document.querySelector("#kanvas");
  const bayang = [...document.querySelectorAll(".bayang")];
  const tukar = document.querySelector("#tukar");
  const tenang = matchMedia("(prefers-reduced-motion: reduce)");

  const GAYA = window.GAYA_POTRET || {};       // versi anime mengisi ini di js/anime.js
  const PIJAR = GAYA.pijar || "#a9e2ff";       // warna garis tepi dan sisa pijar
  const UMUR = 950;          // lama jejak bertahan (ms)
  const JARI = 0.082;        // jari-jari sapuan, relatif terhadap tinggi gambar
  const LAMA_TUKAR = 1100;   // lama animasi tombol (ms)

  const buat = () => { const c = document.createElement("canvas"); return [c, c.getContext("2d")]; };
  const ctx = kanvas.getContext("2d");
  const [lapisan, cl] = buat();   // gambar kedua yang sudah dipotong bentuk jejak
  const [tepi, ct] = buat();      // garis tepi
  const [bara, cb] = buat();      // titik cahaya lembut
  bara.width = bara.height = 128;
  const g = cb.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, PIJAR); g.addColorStop(0.45, PIJAR + "99"); g.addColorStop(1, PIJAR + "00");
  cb.fillStyle = g; cb.fillRect(0, 0, 128, 128);

  let gambar = [], aktif = 0, W = 0, H = 0, S = 1;
  let titik = [], ujung = null, sasaran = null, terakhir = 0, mulaiTukar = 0, putar = 0, demo = 0;

  // Benih untuk animasi tukar: gumpalan yang tumbuh dari tempat berbeda.
  const benih = Array.from({ length: 22 }, (_, i) => {
    const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 22);
    return { x: 0.5 + Math.cos(a) * r * 0.56, y: 0.52 + Math.sin(a) * r * 0.56, tunda: ((i * 7) % 11) / 11 * 0.42 };
  });

  const muat = (src) => new Promise((ok, gagal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = gagal; i.src = src; });

  const lebar = (i) => i.naturalWidth || i.width, tinggi = (i) => i.naturalHeight || i.height;

  // Kotak "contain" menempel ke bawah, supaya foto dengan rasio lain tetap pas.
  const taruh = (c, img, polos) => {
    if (img === gambar[1] && hidup && !polos) img = hidup;
    const s = Math.min(W / lebar(img), H / tinggi(img)), w = lebar(img) * s, h = tinggi(img) * s;
    c.drawImage(img, (W - w) / 2, H - h, w, h);
  };

  // Aura bergerak (js/aura.js): api belakang + tokoh + api depan disusun ulang di setiap bingkai layar.
  const AURA = window.AuraHitam;
  let hidup = null, ch = null, detikAura = 2, waktuAura = 0, tampak = true, mutu = 1, rata = 16, hitung = 0;
  const ukurAura = () => { hidup.width = Math.round(W * mutu); hidup.height = Math.round(H * mutu); susunAura(); };
  function susunAura() {
    const s = hidup.width / AURA.LEBAR;
    ch.setTransform(1, 0, 0, 1, 0, 0); ch.clearRect(0, 0, hidup.width, hidup.height);
    const api = (depan) => { ch.setTransform(s, 0, 0, s, -AURA.X0 * s, -AURA.Y0 * s); AURA.lukis(ch, detikAura, depan); ch.setTransform(1, 0, 0, 1, 0, 0); };
    api(false); ch.drawImage(gambar[1], 0, 0, hidup.width, hidup.height); api(true);
  }
  function detak(kini) {
    requestAnimationFrame(detak);
    if (!tampak || document.hidden || (!aktif && !titik.length && !mulaiTukar)) { waktuAura = 0; return; }
    const jeda = waktuAura ? kini - waktuAura : 16; waktuAura = kini;
    detikAura += Math.min(50, jeda) / 1000;
    // Perangkat yang kewalahan mendapat gambar aura sedikit lebih kecil, supaya geraknya tetap mulus.
    rata += (Math.min(60, jeda) - rata) * 0.06;
    if (++hitung > 45 && rata > 22 && W * mutu > 620) { mutu *= 0.8; hitung = 0; rata = 16; ukurAura(); } else susunAura();
    if (!putar) lukis(kini);
  }

  function ukur() {
    const k = panggung.getBoundingClientRect();
    if (!k.width) return;
    S = Math.min(devicePixelRatio || 1, 2, 1800 / k.width);
    W = Math.round(k.width * S); H = Math.round(k.height * S);
    for (const c of [kanvas, lapisan, tepi]) { c.width = W; c.height = H; }
    if (AURA) { if (!hidup) [hidup, ch] = buat(); ukurAura(); }
    // Bayangan di dinding cukup digambar sekali per ukuran.
    bayang.forEach((c, i) => {
      c.width = W; c.height = H;
      const b = c.getContext("2d");
      b.shadowColor = GAYA.bayangan || "rgba(20,26,74,.34)"; b.shadowBlur = H * (GAYA.kabur ?? 0.045); b.shadowOffsetX = H * 0.026 + W * 2; b.shadowOffsetY = H * 0.018;
      b.translate(-W * 2, 0); // gambarnya di luar kanvas, hanya bayangannya yang jatuh di sini
      taruh(b, gambar[i], true); // tanpa api, karena apinya bergerak
    });
    lukis(performance.now());
  }

  // Satu bentuk = gabungan lingkaran + badan di antara dua titik berurutan.
  function bentuk(c, daftar, gumpal, tambah) {
    const bulat = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
    for (const b of gumpal) if (b.r > 0) bulat(b.x, b.y, b.r + tambah);
    let p = null;
    for (const q of daftar) {
      if (q.r <= 0.5) { p = null; continue; }
      const r = q.r + tambah;
      bulat(q.x, q.y, r);
      if (p && !q.putus) {
        const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, rp = p.r + tambah;
        c.beginPath();
        c.moveTo(p.x + nx * rp, p.y + ny * rp); c.lineTo(q.x + nx * r, q.y + ny * r);
        c.lineTo(q.x - nx * r, q.y - ny * r); c.lineTo(p.x - nx * rp, p.y - ny * rp);
        c.fill();
      }
      p = q;
    }
  }

  function lukis(kini) {
    const dasar = gambar[aktif], lain = gambar[1 - aktif];
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);
    taruh(ctx, dasar);

    const R = H * JARI;
    for (const q of titik) {
      const u = (kini - q.t) / UMUR;
      q.u = u;
      q.r = u >= 1 ? 0 : R * q.k * Math.min(1, 0.55 + u * 5) * Math.pow(1 - u, 0.55);
    }
    const maju = mulaiTukar ? Math.min(1, (kini - mulaiTukar) / LAMA_TUKAR) : 0;
    const gumpal = mulaiTukar ? benih.map((b) => {
      const u = Math.max(0, Math.min(1, (maju - b.tunda) / 0.58));
      return { x: b.x * W, y: b.y * H, r: u * u * (3 - 2 * u) * H * 0.36, u };
    }) : [];
    if (!titik.length && !gumpal.length) return;

    // 1. gambar kedua, dipotong bentuk jejak
    cl.globalCompositeOperation = "source-over"; cl.clearRect(0, 0, W, H);
    cl.fillStyle = "#000"; bentuk(cl, titik, gumpal, 0);
    cl.globalCompositeOperation = "source-in"; taruh(cl, lain);
    // 2. lubangi gambar dasar, lalu isi
    ctx.globalCompositeOperation = "destination-out"; bentuk(ctx, titik, gumpal, 0);
    ctx.globalCompositeOperation = "source-over"; ctx.drawImage(lapisan, 0, 0);
    // 3. garis tepi = bentuk yang lebih besar dikurangi bentuk asli; hanya terlihat di atas gambar
    const tebal = Math.max(1.6 * S, H * 0.0032) * (GAYA.tebal || 1);
    ct.globalCompositeOperation = "source-over"; ct.clearRect(0, 0, W, H);
    if (GAYA.datar) { ct.fillStyle = GAYA.tinta; bentuk(ct, titik, gumpal, tebal * 2.1); }  // dua warna datar, tanpa blur
    ct.fillStyle = PIJAR; bentuk(ct, titik, gumpal, tebal);
    ct.globalCompositeOperation = "destination-out"; bentuk(ct, titik, gumpal, 0);
    ctx.globalCompositeOperation = "source-atop";
    if (!GAYA.datar) { ctx.shadowColor = PIJAR; ctx.shadowBlur = tebal * 5; }
    ctx.drawImage(tepi, 0, 0); ctx.shadowBlur = 0; ctx.shadowColor = "transparent";
    // 4. sisa pijar di ekor yang memudar
    const cahaya = (x, y, r, a) => { ctx.globalAlpha = a; ctx.drawImage(bara, x - r, y - r, r * 2, r * 2); };
    if (!GAYA.datar) titik.forEach((q, i) => { if (i % 3 === 0 && q.u > 0.5 && q.u < 1) cahaya(q.x, q.y, R * 1.05, Math.sin((q.u - 0.5) * 2 * Math.PI) * 0.34); });
    if (!GAYA.datar) gumpal.forEach((b, i) => { if (i % 2 === 0 && b.u > 0 && b.u < 1) cahaya(b.x, b.y, b.r * 0.9, Math.sin(b.u * Math.PI) * 0.6); });
    ctx.globalAlpha = 1;

    if (maju === 1) {
      aktif = 1 - aktif; mulaiTukar = 0; titik = [];
      lukis(kini);
    }
  }

  function gerak(kini) {
    const dt = Math.min(50, kini - terakhir || 16); terakhir = kini;
    if (demo) {
      // Sapuan pembuka, supaya pengunjung tahu potretnya bisa digosok.
      const u = (kini - demo) / 2300;
      if (u >= 1) { demo = 0; sasaran = ujung = null; }
      else if (u >= 0) sasaran = { x: W * (0.5 + 0.30 * Math.sin(u * 9.2 - 1.6)), y: H * (0.17 + 0.62 * u) };
    }
    if (sasaran) {
      if (!ujung) { ujung = { ...sasaran }; ujung.baru = true; }
      const a = 1 - Math.pow(0.70, dt / 16), dx = (sasaran.x - ujung.x) * a, dy = (sasaran.y - ujung.y) * a, d = Math.hypot(dx, dy);
      if (d > 0.6 * S) {
        const n = Math.ceil(d / (H * 0.012));
        for (let i = 1; i <= n; i++) {
          titik.push({ x: ujung.x + dx * i / n, y: ujung.y + dy * i / n, t: kini - dt * (1 - i / n), k: Math.min(1, 0.45 + d / (H * 0.02)), putus: ujung.baru });
          ujung.baru = false;
        }
        ujung.x += dx; ujung.y += dy;
        if (GAYA.saatGosok) {
          const k = panggung.getBoundingClientRect();
          GAYA.saatGosok({ x: k.left + scrollX + ujung.x / S, y: k.top + scrollY + ujung.y / S, dx: dx / S, dy: dy / S, fx: ujung.x / W, fy: ujung.y / H });
        }
      }
    }
    titik = titik.filter((q) => kini - q.t < UMUR);
    lukis(kini);
    putar = titik.length || mulaiTukar || demo ? requestAnimationFrame(gerak) : 0;
  }
  const jalan = () => { if (!putar) { terakhir = performance.now(); putar = requestAnimationFrame(gerak); } };

  function tekan() {
    if (mulaiTukar) return;
    demo = 0; sasaran = null;
    const ya = aktif === 0;
    tukar.setAttribute("aria-pressed", ya);
    const tunda = (!tenang.matches && ya && GAYA.tunda) || 0;  // jeda ancang-ancang sebelum berubah
    setTimeout(() => {
      document.documentElement.toggleAttribute("data-aura", ya);
      bayang.forEach((c, i) => c.classList.toggle("nyala", i === (ya ? 1 : 0)));
    }, tunda);
    GAYA.saatTukar?.(ya);
    tukar.querySelector("b").textContent = ya ? "Tampilkan potret" : "Tampilkan aura";
    if (tenang.matches) { aktif = 1 - aktif; titik = []; lukis(performance.now()); return; }
    mulaiTukar = performance.now() + tunda; jalan();
  }

  Promise.all([muat(ISI.potret), muat(ISI.aura)]).then((hasil) => {
    gambar = hasil;
    panggung.style.setProperty("--rasio", hasil[0].naturalWidth / hasil[0].naturalHeight);
    ukur();
    panggung.classList.add("siap");
    bayang[0].classList.add("nyala");
    if (AURA && !tenang.matches) {
      new IntersectionObserver(([d]) => { tampak = d.isIntersecting; }).observe(panggung);
      requestAnimationFrame(detak);
    }
    const pengamat = new ResizeObserver(() => { titik = []; ujung = null; ukur(); });
    pengamat.observe(panggung);

    const hero = document.querySelector(".hero");
    hero.addEventListener("pointermove", (ev) => {
      const k = panggung.getBoundingClientRect();
      demo = 0;
      sasaran = { x: (ev.clientX - k.left) * S, y: (ev.clientY - k.top) * S };
      jalan();
    });
    const lepas = () => { if (!demo) { sasaran = null; ujung = null; } };
    hero.addEventListener("pointerleave", lepas);
    hero.addEventListener("pointercancel", lepas);
    hero.addEventListener("pointerup", (ev) => { if (ev.pointerType !== "mouse") lepas(); });
    tukar.addEventListener("click", tekan);
    if (!tenang.matches) { demo = performance.now() + 700; jalan(); }
  }).catch(() => { tukar.hidden = true; });

  // Tampil lebih dulu selagi kedua gambar dimuat, dan tetap ada kalau canvas gagal.
  document.querySelector("#potret").src = ISI.potret;
}
