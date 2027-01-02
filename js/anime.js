/* Tambahan khusus versi anime. Dimuat setelah halaman.js dan sebelum potret.js. */
const NAMA_JEPANG = "フダ"; // tulisan katakana besar di layar pertama

{
  const KATAKANA = {
    tentang: "プロフィール", pencapaian: "ハイライト", keahlian: "スキル",
    proyek: "プロジェクト", bisnis: "ビジネス", kontak: "コンタクト",
  };
  // Salinan teks untuk efek nama yang terbelah (lihat .hero h1 di css/anime.css).
  for (const s of document.querySelectorAll(".hero h1 span")) s.dataset.teks = s.textContent;
  document.querySelector(".jepang").textContent = NAMA_JEPANG;
  for (const [id, teks] of Object.entries(KATAKANA)) {
    const h = document.querySelector(`#${id} > h2`);
    if (!h) continue;
    const s = document.createElement("span");
    s.lang = "ja"; s.ariaHidden = "true"; s.className = "kana"; s.textContent = teks;
    h.append(s);
  }

  // Kedalaman layar pertama: latar, tokoh, dan pecahan kaca bergeser dengan jarak berbeda mengikuti kursor dan gulir.
  const hero = document.querySelector(".hero");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let tx = 0, ty = 0, x = 0, y = 0, jalan = 0, lalu = 0;
    // Langsung ke tiga lapisan, bukan lewat variabel CSS, supaya bagian lain tidak ikut dihitung ulang setiap bingkai.
    const latar = [...hero.querySelectorAll(".latar i")], kaca = hero.querySelector(".kaca i");
    const pasang = () => {
      const w = innerWidth / 100, geser = `${(-1.6 * w * x).toFixed(1)}px ${(-1.1 * w * y + Math.min(scrollY, innerHeight) * 0.14).toFixed(1)}px`;
      for (const l of latar) l.style.translate = geser;
      kaca.style.translate = `${(3.4 * w * x).toFixed(1)}px ${(2.4 * w * y).toFixed(1)}px`;
    };
    const langkah = (kini) => {
      const k = 1 - Math.exp(-Math.min(50, kini - lalu) / 160); lalu = kini;
      x += (tx - x) * k; y += (ty - y) * k;
      pasang();
      jalan = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(langkah) : 0;
    };
    const mulai = () => { if (!jalan) { lalu = performance.now(); jalan = requestAnimationFrame(langkah); } };
    hero.addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; mulai(); });
    hero.addEventListener("pointerleave", () => { tx = ty = 0; mulai(); });
    addEventListener("scroll", () => { if (scrollY < innerHeight) pasang(); }, { passive: true });
  }
}
