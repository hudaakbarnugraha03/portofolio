/* Menghubungkan efek Sakuga VFX (vendor/sakuga-vfx, MIT, github.com/finktheartist/sakuga-vfx)
   ke halaman ini. Bentuk, gerak, dan huruf efeknya asli dari sana; di sini hanya kapan dan di mana. */
{
  const fx = window.SakugaFX, { P, Spring, at, later, rnd, sfx, hollow } = fx;
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const tenang = matchMedia("(prefers-reduced-motion: reduce)");
  const akar = document.documentElement, panggung = $(".panggung");

  // Warna efek mengikuti warna situs.
  const INK = "#05070f", LISTRIK = "#0b4dff", NEON = "#39d5ff", VOLT = "#d8ff36";
  Object.assign(P, { shade: "#8fd6ff", shadeDeep: "#2f7bff", line: INK, accent: VOLT, ink: INK, sfx: ["#ffffff", LISTRIK] });
  const volt = { col: VOLT, edge: INK };

  // Kanvas kedua di belakang tokoh, untuk ledakan yang muncul dari balik badan.
  const belakang = fx.Base.prototype.backLayer.call({ root: $(".hero") });
  belakang.c.className = "fx-belakang";

  // Pegas yang menggerakkan elemen biasa: jatuh, gepeng, memantul.
  const aktif = new Set();
  function pegas(el, { y = 0, x = 0, sx = 1, sy = 1, r = 0, dasar = "" }) {
    if (tenang.matches) return;
    const s = { x: new Spring(x, 420, 20), y: new Spring(y, 420, 20), sx: new Spring(sx, 440, 14), sy: new Spring(sy, 440, 14), r: new Spring(r, 300, 12) };
    s.x.to = s.y.to = s.r.to = 0; s.sx.to = s.sy.to = 1;
    for (const a of aktif) if (a.el === el) aktif.delete(a);
    const a = { el, s }; aktif.add(a);
    const langkah = () => {
      if (!aktif.has(a)) return;
      const kini = performance.now(), dt = Math.min(0.034, (kini - (a.t || kini - 16)) / 1000); a.t = kini;
      for (const q of Object.values(s)) q.step(dt);
      const diam = Object.values(s).every((q) => Math.abs(q.x - q.to) < 0.004 && Math.abs(q.v) < 0.05);
      el.style.transform = diam ? "" : `translate(${s.x.x}px,${s.y.x}px) rotate(${s.r.x}deg) scale(${s.sx.x},${s.sy.x}) ${dasar}`;
      if (diam) aktif.delete(a); else requestAnimationFrame(langkah);
    };
    langkah();
    return s;
  }

  // Hantaman ke lantai: awan menggulung ke kiri dan kanan.
  function debu(x, y, lebar, besar) {
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
      const q = i / 4;
      fx.puff(x + s * lebar * (0.25 + q * 0.75), y - rnd(0, besar * 0.5), { size: besar * (1.05 - q * 0.45) * rnd(0.85, 1.15), n: 6, vx: s * (50 + q * 130), vy: -rnd(20, 90) * (1 - q * 0.5), life: rnd(0.7, 1.05) });
    }
    fx.ring(x, y, { rx: lebar, ry: besar * 0.6, life: 0.4, w: 7, col: "#ffffff", stroke: INK });
  }

  // Garis kejut dari tepi layar. Versi bawaan Sakuga berwarna tinta dan hilang di latar gelap, jadi di sini terang.
  function garisKejut(x, y, r) {
    const jauh = Math.hypot(innerWidth, innerHeight), garis = Array.from({ length: 46 }, (_, i) => ({ a: (i + rnd(0.8)) / 46 * 6.283, m: rnd(1, 1.7), w: rnd(0.005, 0.02), c: i % 4 ? "#ffffff" : NEON }));
    fx.add(0.42, (k) => {
      const g = fx.g, sisa = 1 - k * k;
      for (const q of garis) {
        const d = r * q.m * (1 + k * 1.1), w = q.w * sisa;
        g.beginPath(); g.moveTo(x + Math.cos(q.a) * d, y + Math.sin(q.a) * d);
        g.lineTo(x + Math.cos(q.a - w) * jauh, y + Math.sin(q.a - w) * jauh); g.lineTo(x + Math.cos(q.a + w) * jauh, y + Math.sin(q.a + w) * jauh);
        g.fillStyle = q.c; g.fill();
      }
    });
  }

  /* ---------- potret ---------- */
  let jarak = 0, kataBerikut = 0, sisi = 1, nomor = 0;
  const KATA = ["supa", "shakin", "byun", "shun", "bachi"];

  function gosok({ x, y, dx, dy, fx: u, fy: v }) {
    if (u < 0.1 || u > 0.92 || v < 0.05) return;
    const cepat = Math.hypot(dx, dy), arah = Math.atan2(dy, dx);
    jarak += cepat;
    if (cepat < 5 || jarak < 78) return;
    jarak = 0; sisi = -sisi; nomor++;
    const nx = -Math.sin(arah) * sisi, ny = Math.cos(arah) * sisi, besar = Math.min(1, cepat / 34);
    fx.slash(x + nx * 34, y + ny * 34, { len: 90 + besar * 90, ang: arah, thick: 11 + besar * 9, flip: sisi, life: 0.36 });
    if (nomor % 2) fx.shards(x, y, { n: 4, speed: 150 + besar * 150, size: 6, life: 0.6, dir: arah, arc: 1.7 });
    if (nomor % 3 === 0) fx.windRibbon(x - Math.cos(arah) * 60, y - Math.sin(arah) * 60, { len: 150, ang: arah, curl: sisi, thick: 10 });
    if (besar > 0.55 && fx.now > kataBerikut) {
      kataBerikut = fx.now + 1.3;
      sfx(KATA[nomor % KATA.length], x + nx * 110, y + ny * 90 - 30, { size: 130, rot: -0.14, life: 0.8, ...volt });
      fx.impactFlash(x, y, { r: 74 });
    }
  }

  let ke = 0;
  function tukar(ya) {
    const giliran = ++ke, nanti = (ms, f) => later(ms, () => giliran === ke && f());
    const t = at($("#tukar")), c = at(panggung, 0.5, 0.452), k = at(panggung, 0.5, 0.96), b = Math.max(0.55, Math.min(1.25, c.h / 828));
    fx.burst(t.x, t.y, { r: 70, spikes: 15, life: 0.36 });
    pegas($("#tukar"), { sx: 1.16, sy: 0.62, r: -3 });
        if (!ya) {
      sfx("shururu", c.x - 190 * b, c.y - 60, { size: 190 * b, ...hollow() });
      for (const s of [-1, 1]) fx.windRibbon(c.x + s * 70, c.y + 120 * b, { len: 230 * b, ang: s > 0 ? -0.5 : Math.PI + 0.5, curl: s, thick: 15, life: 0.7 });
      for (let i = 0; i < 6; i++) fx.puff(c.x + (i % 2 ? 1 : -1) * rnd(130, 260) * b, c.y + rnd(-60, 260) * b, { size: rnd(16, 30) * b, vy: -50, life: rnd(0.7, 1.1) });
      later(260, () => fx.smokeRingWisp(c.x, c.y - 190 * b, { r: 46 * b }));
      return;
    }
    // Bola ditendang dari tombol ke arah layar, membesar sampai menghantam.
    fx.add(GAYA_POTRET.tunda / 1000, (k) => {
      const g = fx.g, x = fx.lerp(t.x, c.x, k), y = fx.lerp(t.y, c.y, k) - Math.sin(k * Math.PI) * 130 * b, r = fx.lerp(16, 104, k * k) * b;
      for (let i = 1; i <= 7; i++) { const q = Math.max(0, k - i * 0.055); g.fillStyle = i % 2 ? NEON : "#ffffff"; g.beginPath(); g.arc(fx.lerp(t.x, c.x, q), fx.lerp(t.y, c.y, q) - Math.sin(q * Math.PI) * 130 * b, r * (0.8 - i * 0.1), 0, 7); g.fill(); }
      AuraHitam.bola(g, x, y, r, k * 7);
    });
    // Ancang-ancang: udara tersedot, kerikil terangkat.
    sfx("gogo", c.x - 260 * b, c.y + 40, { size: 170 * b, life: 0.6, ...volt });
    for (const d of [0, 110, 220]) nanti(d, () => fx.suctionLines(c.x, c.y + 60 * b, 230 * b, 210 * b, { n: 22, len: 110 * b, life: 0.26 }));
    for (let i = 0; i < 9; i++) nanti(i * 30, () => fx.pebble(c.x + rnd(-330, 330) * b, k.y - rnd(0, 120), { size: rnd(8, 17) * b, vy: -rnd(70, 150), life: rnd(0.8, 1.3) }));
    // Hantaman.
    nanti(GAYA_POTRET.tunda, () => {
      fx.inkBurst(c.x, c.y, { r: 330 * b, spikes: 20, life: 0.5, doubleLayer: true, layer: belakang });
      fx.impactRays(c.x, c.y, { innerR: 190 * b, outerR: 560 * b, life: 0.55, layer: belakang });
      garisKejut(c.x, c.y, 330 * b);
      fx.yutaponCubes(c.x, c.y + 80 * b, { n: 16, speed: 430 * b, size: 20 * b, life: 1.1, spread: 90 * b });
      debu(k.x, k.y - 10, 330 * b, 46 * b);
      sfx("zubaan", c.x + 20, c.y - 215 * b, { size: 430 * b, rot: -0.1, life: 1.15, ...volt });
      pegas($(".jepang"), { sx: 1.5, sy: 0.6, r: 8 });
      pegas($(".hero h1"), { x: -26, r: -2, dasar: "skewX(-10deg)" });
    });
    // Petir menyambar di sekitar badan.
    for (const [d, x0, y0, x1, y1] of [[180, -330, -210, -190, 150], [280, 340, -170, 210, 190], [430, -260, 60, -380, 280], [520, 250, 30, 390, 260]])
      nanti(GAYA_POTRET.tunda + d, () => fx.animeBolt(c.x + x0 * b, c.y + y0 * b, c.x + x1 * b, c.y + y1 * b, { width: 17 * b, life: 0.36 }));
    nanti(GAYA_POTRET.tunda + 420, () => fx.auraSwirl(k.x, k.y - 20, 330 * b, { life: 0.9, layer: belakang }));
    // Mata berkilat setelah wujudnya utuh.
    nanti(GAYA_POTRET.tunda + 1020, () => {
      for (const [u, v] of [[0.427, 0.413], [0.508, 0.424]]) { const m = at(panggung, u, v); fx.starNova(m.x, m.y, { r: 62 * b, life: 0.42 }); }
      const m = at(panggung, 0.68, 0.3); sfx("kiraan", m.x, m.y, { size: 210 * b, life: 0.9, ...volt });
    });
  }

  window.GAYA_POTRET = { pijar: "#ffffff", tinta: INK, datar: true, tebal: 1.5, bayangan: "rgba(13,17,56,.55)", kabur: 0, tunda: 340, saatGosok: gosok, saatTukar: tukar };

  /* ---------- tombol: <sakuga-button> asli ---------- */
  const jadikan = (b) => {
    const s = document.createElement("sakuga-button");
    Object.assign(s.dataset, b.dataset); s.textContent = b.textContent;
    b.replaceWith(s);
  };
  $$(".kartu button.tombol").forEach(jadikan);

  // Tautan bergaya tombol dan baris kontak tetap <a>, diberi reaksi yang sama.
  document.addEventListener("pointerdown", (ev) => {
    const a = ev.target.closest("a.tombol, .kontak ul a, dialog .tombol");
    if (!a) return;
    const c = at(a); pegas(a, { sx: 1.06, sy: 0.72, dasar: a.matches(".tombol") ? "skewX(-10deg)" : "" });
    fx.burst(ev.pageX, ev.pageY, { r: 52 }); fx.shards(ev.pageX, ev.pageY, { n: 7, speed: 220, size: 7, arc: 6.28 });
    sfx("kachi", c.x + c.w / 2 - 20, c.y - c.h / 2 - 22, { size: 96, ...volt });
  });

  /* ---------- jendela detail: jatuh dari atas seperti Ground-Slam Dialog ---------- */
  const dialog = $("#detail");
  window.GAYA_HALAMAN = { get tunda() { return tenang.matches ? 0 : 300; } };
  // Dialog ada di lapisan teratas browser, jadi kanvas efek ikut dinaikkan selama ia terbuka.
  const naik = (ya) => {
    const c = $("canvas.sakuga-fx"); if (!c?.showPopover) return;
    if (ya) { c.popover = "manual"; c.showPopover(); } else if (c.popover) { c.hidePopover(); c.popover = null; }
  };
  let kotak = null;
  const pengamat = new MutationObserver(() => {
    if (tenang.matches) return;
    if (dialog.open) {
      const c = kotak = at(dialog);
      fx.smearTrail(c.x, c.y - c.h * 0.42, c.w * 0.62, c.h * 0.5, { tail: 260, travel: 130, life: 0.18, vertical: true });
      naik(true);
      pegas(dialog, { y: -innerHeight * 0.55, sx: 0.72, sy: 1.25, r: -4 });
      later(150, () => {
        if (!dialog.open) return;
        pegas(dialog, { y: 14, sx: 1.1, sy: 0.8 });
        const y = Math.min(c.y + c.h / 2, scrollY + innerHeight - 8);
        debu(c.x, y, c.w * 0.52, Math.min(34, c.w * 0.08));
        for (const s of [-1, 1]) fx.yutaponCubes(c.x + s * c.w * 0.48, y - 20, { n: 6, speed: 300, size: 15, dir: -Math.PI / 2 + s * 0.5, arc: 1.3 });
        sfx("zudon", c.x + c.w * 0.3, c.y - c.h * 0.34, { size: Math.min(250, c.w * 0.42), ...volt });
      });
    } else if (kotak) {
      naik(false);
      fx.dialogZipDismiss(kotak.x, kotak.y, { bladeW: 90, bladeH: 210, tailH: 240, life: 0.42 });
      sfx("shu", kotak.x + 120, kotak.y - 90, { size: 150 });
    }
  });
  pengamat.observe(dialog, { attributes: true, attributeFilter: ["open"] });
  $$(".kartu .foto").forEach((f) => f.addEventListener("click", (ev) => {
    const c = at(f); fx.zSlash(c.x, c.y, c.w * 0.8, c.h * 0.5); sfx("supa", ev.detail ? ev.pageX : c.x, (ev.detail ? ev.pageY : c.y) - 50, { size: 170, ...volt });
  }));

  /* ---------- menu ---------- */
  $("#menu").addEventListener("click", () => { const c = at($("#menu")); pegas($("#menu"), { sx: 1.15, sy: 0.7 }); fx.ticks(c.x, c.y + c.h / 2, { dir: Math.PI / 2, n: 5, r: 8, len: 16, fan: 0.5 }); sfx("pon", c.x - 62, c.y + 40, { size: 90, ...hollow() }); });
  $("#tautan").addEventListener("click", (ev) => {
    const a = ev.target.closest("a"); if (!a) return;
    const c = at(a); if (c.w) { fx.slash(c.x, c.y, { len: c.w + 50, ang: -0.18, thick: 13 }); fx.ticks(c.x + c.w / 2, c.y - c.h / 2, { n: 3 }); }
  });

  /* ---------- sorotan kecil saat kursor masuk ---------- */
  if (matchMedia("(hover: hover)").matches) {
    for (const el of $$(".alat li, .kontak ul a, .info a")) el.addEventListener("pointerenter", () => { const c = at(el, 1, 0); pegas(el, { sx: 1.08, sy: 0.86 }); fx.ticks(c.x - 4, c.y, { n: 3, r: 5, len: 13, life: 0.38 }); });
    for (const el of $$(".kartu")) el.addEventListener("pointerenter", () => { const c = at(el.querySelector(".foto"), 1, 0); fx.ticks(c.x - 6, c.y + 6, { n: 4, r: 8, len: 22, life: 0.45 }); fx.puff(c.x - 10, c.y + 4, { size: 11, n: 4, vx: 20, vy: -18, life: 0.5 }); });
  }

  /* ---------- judul bagian mendarat saat pertama terlihat ---------- */
  const KATA_JUDUL = { tentang: "bashi", pencapaian: "kira", keahlian: "gachan", proyek: "don", bisnis: "basa", kontak: "doon" };
  const lihat = new IntersectionObserver((daftar) => {
    for (const d of daftar) {
      if (!d.isIntersecting) continue;
      lihat.unobserve(d.target);
      const h = d.target, r = document.createRange(); r.selectNodeContents(h.firstChild);
      const k = r.getBoundingClientRect(), x = k.left + scrollX, y = h.getBoundingClientRect().bottom + scrollY, tinggi = parseFloat(getComputedStyle(h).fontSize) * 0.75;
      pegas(h, { y: -46, sx: 0.94, sy: 1.18, dasar: "skewX(-10deg)" });
      later(120, () => {
        pegas(h, { sx: 1.06, sy: 0.74, dasar: "skewX(-10deg)" });
        fx.puff(x + 6, y, { size: 17, vx: -60, vy: -14 }); fx.puff(x + k.width, y, { size: 17, vx: 60, vy: -14 });
        fx.shards(x + k.width / 2, y, { n: 8, speed: 210, size: 7, arc: 2.6 });
        fx.ticks(x + k.width + 8, y - tinggi, { n: 3, r: 8, len: 22 });
        const w = Math.min(190, innerWidth * 0.34);
        sfx(KATA_JUDUL[h.parentNode.id] || "don", Math.min(x + k.width + w * 0.55, innerWidth - w * 0.6), y - tinggi * 0.9, { size: w, ...volt });
      });
    }
  }, { threshold: 1, rootMargin: "0px 0px -18% 0px" });
  if (!tenang.matches) $$(".pita > h2").forEach((h) => lihat.observe(h));

  /* ---------- pembuka: nama dihantamkan ke layar ---------- */
  if (!tenang.matches) {
    const h1 = $(".hero h1"); let n = 0;
    for (const s of h1.children) {
      const d = n++ * 110;
      pegas(s, { x: -innerWidth * 0.5, sx: 1.25, sy: 0.9 });
      later(190 + d, () => { const r = document.createRange(); r.selectNodeContents(s); const k = r.getBoundingClientRect(); fx.lines(k.left + scrollX, k.top + k.height / 2 + scrollY, { n: 5, len: 60, spread: 30 }); fx.puff(k.right + scrollX, k.bottom + scrollY - 8, { size: 14, vx: 40 }); });
    }
  }
}
