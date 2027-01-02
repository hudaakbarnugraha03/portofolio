/* Aura api hitam di sekeliling tokoh, kilat mata, dan bola.
   Digambar langsung di canvas: puluhan lidah api yang lahir, tumbuh, meliuk, lalu menipis tanpa pernah melompat,
   jadi gerakannya mulus mengikuti kecepatan layar. */
window.AuraHitam = (() => {
  // Koordinat gambar tokoh: 2300 × 1886, mulai dari (-150, -246).
  const X0 = -150, Y0 = -246, LEBAR = 2300, TINGGI = 1886, { sin, cos, PI, min, max } = Math;
  const WARNA = { tepi: "#3fe0ff", api: "#05060e", dalam: "#10226e", kilat: "#2f7bff" };
  const TEMPO = 1;            // kecepatan api: 0.5 = tenang, 1.5 = liar
  const ubah = (a, b, k) => a + (b - a) * k, halus = (k) => (k = max(0, min(1, k)), k * k * (3 - 2 * k));

  let s = 4242; const acak = (a = 0, b = 1) => a + (b - a) * ((s = (s * 16807) % 2147483647) / 2147483647);

  // Garis badan tempat api berpangkal, separuh kanan (kiri dicerminkan): samping kepala, bahu, lalu lengan.
  const GARIS = [[1020, 300], [1130, 420], [1180, 660], [1215, 860], [1400, 960], [1530, 1120], [1570, 1330], [1600, 1520], [1620, 1700]];
  const diGaris = (k) => { const q = k * (GARIS.length - 1), i = min(GARIS.length - 2, Math.floor(q)), u = q - i; return [ubah(GARIS[i][0], GARIS[i + 1][0], u), ubah(GARIS[i][1], GARIS[i + 1][1], u)]; };

  const lidah = (n, f) => Array.from({ length: n }, (_, i) => f(i, n));
  const BELAKANG = lidah(72, (i, n) => {
    const k = ((i >> 1) + acak(0.1, 0.9)) / (n / 2), sisi = i & 1 ? 1 : -1, [x, y] = diGaris(k);
    const luar = k < 0.35 ? 0.20 + k * 0.5 : 0.42;                     // makin ke lengan makin keluar
    return { x: 1000 + (x - 1000) * sisi * 0.94, y: y + 50, sisi, luar: luar + acak(-0.12, 0.2), p: acak(430, 800) * (k < 0.3 ? 0.62 : 1), l: acak(74, 138), f: (i * 0.61803) % 1, laju: acak(0.26, 0.42), a: acak(30, 70), g: acak(0, 6) };
  });
  const DEPAN = lidah(16, (i) => {
    const sisi = i & 1 ? 1 : -1;
    return { x: 1000 + sisi * acak(490, 640), y: acak(1680, 1800), sisi, luar: acak(-0.12, 0.16), p: acak(360, 740), lepas: true, l: acak(50, 84), f: (i * 0.61803) % 1, laju: acak(0.28, 0.46), a: acak(28, 58), g: acak(0, 6) };
  });

  // Satu lidah: garis tengah yang meliuk, lebar di pangkal dan runcing di ujung. tambah = tebal garis tepi.
  const N = 16;
  function bentuk(q, t, tebal, dari, sampai, tambah) {
    const u = (q.f + t * q.laju) % 1, lahir = halus(u / 0.26), habis = halus((u - 0.5) / 0.5);
    const l = q.l * lahir * (1 - habis) * tebal; if (l < 0.8) return null;
    const p = q.p * ubah(0.4, 1, lahir), naik = u * 170 + habis * 170, tepi = tambah * min(1, l / 26);
    const lepas = q.lepas ? 1 : halus((u - 0.3) / 0.4), angin = sin(t * 0.9 + q.y * 0.002) * 46;
    const X = (h) => q.x + q.sisi * q.luar * p * (1 - (1 - h) * (1 - h) - 0.55 * h * h * h) + q.a * (0.15 + h) * sin(h * 4.4 - t * 4.2 + q.g) + angin * h * h;
    const Y = (h) => q.y - naik - p * h;
    const kiri = [], kanan = [];
    for (let i = 0; i <= N; i++) {
      const v = i / N, h = ubah(dari, sampai, v), x = X(h), y = Y(h), dx = X(h + 0.02) - x, dy = Y(h + 0.02) - y, d = Math.hypot(dx, dy) || 1;
      const runcing = Math.pow(1 - v, 0.72) * (0.86 + 0.34 * sin(v * PI)), daun = Math.pow(max(0, sin(PI * Math.pow(v, 0.62))), 0.9) * 0.95;
      const w = l * (dari > 0 ? daun : ubah(runcing, daun, lepas)) + tepi * (v < 1 ? 1 : 0) * (1 - v * 0.55), ex = i === N ? dx / d * tepi * 2.4 : 0, ey = i === N ? dy / d * tepi * 2.4 : 0;
      kiri.push(x - dy / d * w + ex, y + dx / d * w + ey); kanan.push(x + dy / d * w + ex, y - dx / d * w + ey);
    }
    return [kiri, kanan];
  }
  function masuk(j, b) {
    if (!b) return;
    const [a, c] = b, n = a.length;
    j.moveTo(a[0], a[1]);
    for (let i = 2; i < n - 2; i += 2) j.quadraticCurveTo(a[i], a[i + 1], (a[i] + a[i + 2]) / 2, (a[i + 1] + a[i + 3]) / 2);
    j.lineTo(a[n - 2], a[n - 1]); j.lineTo(c[n - 2], c[n - 1]);
    for (let i = n - 4; i > 0; i -= 2) j.quadraticCurveTo(c[i], c[i + 1], (c[i] + c[i - 2]) / 2, (c[i + 1] + c[i - 1]) / 2);
    j.lineTo(c[0], c[1]); j.closePath();
  }

  // Gumpalan dasar di balik badan supaya pangkal api menyatu.
  const DASAR = new Path2D("M760 420 C600 700 640 860 470 960 C350 1060 330 1280 300 1700 H1700 C1670 1280 1650 1060 1530 960 C1360 860 1400 700 1240 420Z");

  // Kilat cahaya yang mengalir dari mata.
  function mata(c, t) {
    for (const [x0, y0, arah, p, l] of [[1040, 552, 1, 640, 25], [814, 532, -1, 340, 15]])
      for (const [tebal, warna] of [[1, "#1557ff"], [0.66, "#5cecff"], [0.3, "#ffffff"]]) {
        const a = [], b = [];
        for (let i = 0; i <= 26; i++) {
          const h = i / 26, x = x0 + arah * h * p * (0.96 + 0.04 * sin(t * 2.1)), y = y0 - h * p * 0.16 - h * h * p * 0.20 + sin(h * 5.2 - t * 5) * 30 * h;
          const w = l * tebal * Math.pow(1 - h, 0.8) * (0.9 + 0.22 * sin(h * 9 - t * 7)); a.push([x, y - w]); b.unshift([x, y + w]);
        }
        c.beginPath(); a.concat(b).forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.closePath(); c.fillStyle = warna; c.fill();
      }
  }

  /* c sudah memakai koordinat gambar tokoh; t dalam detik; depan = lapisan yang lewat di depan badan */
  function lukis(c, t, depan, daftar = depan ? DEPAN : BELAKANG) {
    const tepi = new Path2D(), api = new Path2D(), dalam = new Path2D(), kilat = new Path2D(); t *= TEMPO;
    daftar.forEach((q, i) => {
      masuk(tepi, bentuk(q, t, 1, 0, 1, 8)); masuk(api, bentuk(q, t, 1, 0, 1, 0));
      if (i % 5 < 3) masuk(dalam, bentuk(q, t, 0.36, 0.14, 0.82, 0));
      if (i % 5 === 0) masuk(kilat, bentuk(q, t, 0.1, 0.3, 0.72, 0));
    });
    c.fillStyle = WARNA.tepi; c.fill(tepi);
    if (daftar === BELAKANG) { c.strokeStyle = WARNA.tepi; c.lineWidth = 16; c.stroke(DASAR); api.addPath(DASAR); }
    c.fillStyle = WARNA.api; c.fill(api);
    c.fillStyle = WARNA.dalam; c.fill(dalam);
    c.fillStyle = WARNA.kilat; c.fill(kilat);
    if (daftar === DEPAN) mata(c, t);
  }

  /* Bola sepak: 12 panel segi lima dari bentuk ikosahedron, diputar lalu diproyeksikan. */
  const G = (1 + Math.sqrt(5)) / 2, SUDUT = [];
  for (const a of [-1, 1]) for (const b of [-G, G]) SUDUT.push([0, a, b], [a, b, 0], [b, 0, a]);
  const beda = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  function bola(c, x, y, r, putar) {
    const [sa, ca, sb, cb] = [sin(putar), cos(putar), sin(putar * 0.6 + 0.5), cos(putar * 0.6 + 0.5)];
    const z = (v) => { const n = Math.hypot(...v), [a, b, d] = v.map((q) => q / n), e = a * ca + d * sa, f = d * ca - a * sa; return [e, b * cb - f * sb, f * cb + b * sb]; };
    c.save(); c.translate(x, y); c.lineJoin = c.lineCap = "round";
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = "#b9d4ff"; c.fill(); c.lineWidth = r * 0.07; c.strokeStyle = WARNA.api; c.stroke(); c.clip();
    c.beginPath(); c.arc(-r * 0.16, -r * 0.18, r * 0.98, 0, 7); c.fillStyle = "#fff"; c.fill();
    c.lineWidth = r * 0.045;
    for (const v of SUDUT) {
      const dekat = SUDUT.filter((w) => w !== v && beda(v, w) < 2.1);
      const titik = dekat.map((w) => z(v.map((q, i) => q * 2 / 3 + w[i] / 3))), pusat = z(v);
      dekat.forEach((w) => { const a = z(v.map((q, i) => q * 2 / 3 + w[i] / 3)), b = z(v.map((q, i) => q / 3 + w[i] * 2 / 3)); if (a[2] > -0.1 && b[2] > -0.1) { c.beginPath(); c.moveTo(a[0] * r, a[1] * r); c.lineTo(b[0] * r, b[1] * r); c.stroke(); } });
      if (pusat[2] < -0.15) continue;
      titik.sort((a, b) => Math.atan2(a[1] - pusat[1], a[0] - pusat[0]) - Math.atan2(b[1] - pusat[1], b[0] - pusat[0]));
      c.beginPath(); titik.forEach((p, i) => (i ? c.lineTo(p[0] * r, p[1] * r) : c.moveTo(p[0] * r, p[1] * r))); c.closePath(); c.fillStyle = WARNA.api; c.fill(); c.stroke();
    }
    c.restore();
  }
  return { X0, Y0, LEBAR, TINGGI, lukis, bola };
})();
