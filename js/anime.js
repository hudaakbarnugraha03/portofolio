/* Tambahan khusus versi anime. Dimuat setelah halaman.js dan sebelum potret.js. */
const NAMA_JEPANG = "フダ"; // tulisan katakana besar di layar pertama

{
  const KATAKANA = {
    tentang: "プロフィール", pencapaian: "ハイライト", keahlian: "スキル",
    proyek: "プロジェクト", bisnis: "ビジネス", kontak: "コンタクト",
  };
  document.querySelector(".jepang").textContent = NAMA_JEPANG;
  for (const [id, teks] of Object.entries(KATAKANA)) {
    const h = document.querySelector(`#${id} > h2`);
    if (!h) continue;
    const s = document.createElement("span");
    s.lang = "ja"; s.ariaHidden = "true"; s.className = "kana"; s.textContent = teks;
    h.append(s);
  }
}
