/* Aura energi hitam di sekeliling tokoh. Digambar langsung di canvas, bukan gambar jadi:
   puluhan lidah api yang tumbuh dari badan, meliuk ke atas, lalu lepas. Warna datar dan bergaris, seperti anime. */
window.AuraHitam = (() => {
  // Koordinat gambar tokoh: 2300 × 1886, mulai dari (-150, -246).
  const X0 = -150, Y0 = -246, LEBAR = 2300, TINGGI = 1886, { sin, cos, PI, min, max } = Math;
  const WARNA = { tepi: "#f4f5ff", api: "#07070d", dalam: "#262742", kilat: "#b9c1f2" };
  const ubah = (a, b, k) => a + (b - a) * k;

  let s = 4242; const acak = (a = 0, b = 1) => a + (b - a) * ((s = (s * 16807) % 2147483647) / 2147483647);

  // Garis badan tempat api berpangkal, separuh kanan (kiri dicerminkan): bahu, lengan, lalu samping kepala.
  const GARIS = [[1020, 300], [1130, 420], [1180, 660], [1215, 860], [1400, 960], [1530, 1120], [1570, 1330], [1600, 1520], [1620, 1700]];
  const diGaris = (k) => { const q = k * (GARIS.length - 1), i = min(GARIS.length - 2, Math.floor(q)), u = q - i; return [ubah(GARIS[i][0], GARIS[i + 1][0], u), ubah(GARIS[i][1], GARIS[i + 1][1], u)]; };

  const lidah = (n, f) => Array.from({ length: n }, (_, i) => f(i, n));
  const BELAKANG = lidah(64, (i, n) => {
    const k = ((i >> 1) + acak(0.1, 0.9)) / (n / 2), sisi = i & 1 ? 1 : -1, [x, y] = diGaris(k);
    const luar = k < 0.35 ? 0.20 + k * 0.5 : 0.42;                     // arah awal: makin ke lengan makin keluar
    return { x: 1000 + (x - 1000) * sisi * 0.94, y: y + 50, sisi, luar: luar + acak(-0.12, 0.2), p: acak(430, 800) * (k < 0.3 ? 0.62 : 1), l: acak(74, 138), f: acak(), laju: acak(0.55, 0.95), a: acak(36, 84), g: acak(6) };
  });
  const DEPAN = lidah(14, (i) => {
    const sisi = i & 1 ? 1 : -1, tengah = i > 11;
    return { x: 1000 + sisi * (tengah ? 440 : acak(500, 640)), y: acak(1660, 1800), sisi, luar: acak(-0.12, 0.16), p: tengah ? acak(260, 360) : acak(380, 760), lepas: true, l: tengah ? acak(60, 90) : acak(52, 86), f: acak(), laju: acak(0.6, 1), a: acak(30, 64), g: acak(6) };
  });

  // Satu lidah: garis tengah yang meliuk, lebar di pangkal dan runcing di ujung.
  function bentuk(q, t, tebal, dari, sampai) {
    const u = (q.f + t * q.laju) % 1, tumbuh = sin(PI * min(1, u * 1.35 + 0.1) * 0.5), habis = max(0, (u - 0.62) / 0.38);
    const p = q.p * ubah(0.35, 1, tumbuh), naik = u * 150 + habis * 190, l = q.l * (1 - habis * habis) * ubah(0.7, 1, tumbuh) * tebal;
    const N = 14, kiri = [], kanan = []; let px, py;
    const tengah = (h) => [q.x + q.sisi * (q.luar * p * (1 - (1 - h) * (1 - h)) - q.luar * p * 0.55 * h * h * h) + q.a * (0.15 + h) * sin(h * 4.6 - t * 7.5 * q.laju + q.g), q.y - naik - p * h];
    for (let i = 0; i <= N; i++) {
      const h = ubah(dari, sampai, i / N), [x, y] = tengah(h), [nx0, ny0] = tengah(h + 0.02), dx = nx0 - x, dy = ny0 - y, d = Math.hypot(dx, dy) || 1;
      const v = i / N, w = l * (dari === 0 && !habis ? Math.pow(1 - v, 0.72) * (0.86 + 0.34 * sin(v * PI)) * (q.lepas ? min(1, 0.05 + v * 5) : 1) : Math.pow(sin(PI * Math.pow(v, 0.62)), 0.9) * 0.9) / 1;
      kiri.push([x - dy / d * w, y + dx / d * w]); kanan.push([x + dy / d * w, y - dx / d * w]);
    }
    return kiri.concat(kanan.reverse());
  }
  const masuk = (j, p) => {
    const n = p.length, h = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ujung = n / 2;
    j.moveTo(...p[0]);
    for (let i = 1; i < n; i++) i === ujung - 1 || i === ujung ? j.lineTo(...p[i]) : j.quadraticCurveTo(...p[i], ...(i + 1 < n && i + 1 !== ujung - 1 ? h(p[i], p[i + 1]) : p[i]));
    j.closePath();
  };

  // Gumpalan dasar di balik badan supaya pangkal api menyatu.
  const dasar = new Path2D("M760 420 C600 700 640 860 470 960 C350 1060 330 1280 300 1700 H1700 C1670 1280 1650 1060 1530 960 C1360 860 1400 700 1240 420Z");

  /* c sudah memakai koordinat gambar tokoh; t dalam detik; depan = lapisan yang lewat di depan badan */
  function lukis(c, t, depan, daftar = depan ? DEPAN : BELAKANG) {
    const api = new Path2D(), dalam = new Path2D(), kilat = new Path2D();
    daftar.forEach((q, i) => {
      masuk(api, bentuk(q, t, 1, 0, 1));
      if (i % 5 < 3) masuk(dalam, bentuk(q, t, 0.36, 0.14, 0.82));
      if (i % 5 === 0) masuk(kilat, bentuk(q, t, 0.1, 0.3, 0.72));
    });
    if (daftar === BELAKANG) api.addPath(dasar);
    c.save(); c.lineJoin = "round";
    c.strokeStyle = WARNA.tepi; c.lineWidth = 15; c.stroke(api);
    c.fillStyle = WARNA.api; c.fill(api, "nonzero");
    c.fillStyle = WARNA.dalam; c.fill(dalam);
    c.fillStyle = WARNA.kilat; c.fill(kilat);
    c.restore();
  }
  return { X0, Y0, LEBAR, TINGGI, lukis };
})();
