/* Menyusun halaman dari data di isi.js. Biasanya tidak perlu diubah. */
{
  const AKAR = document.documentElement.dataset.akar || ""; // versi patung ada satu folder di dalam
  const $ = (s) => document.querySelector(s);
  const e = (s = "") => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const tiap = (daftar, f) => (daftar || []).map(f).join("");
  const luar = (url) => (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "");
  const tombol = (url, teks, kelas = "") => (url ? `<a class="tombol ${kelas}" href="${e(url)}"${luar(url)}>${teks}</a>` : "");
  const aksi = (isi) => (isi ? `<div class="aksi">${isi}</div>` : "");
  const rincian = (d, kelas) => `<dl class="${kelas}">${tiap(d, (x) => `<div><dt>${e(x.label)}</dt><dd>${e(x.isi)}</dd></div>`)}</dl>`;

  const IKON = {
    lokasi: '<path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    studi: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V17c3.5 2.5 8.5 2.5 12 0v-5.5"/>',
    kode: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  };

  const nama = ISI.nama.join(" ");
  $(".nav-nama").textContent = nama;
  $(".hero h1").innerHTML = tiap(ISI.nama, (n) => `<span>${e(n)} </span>`);
  $(".ringkas").innerHTML = tiap(ISI.ringkas, (r) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${IKON[r.ikon] || IKON.kode}</svg>${e(r.teks)}</li>`);
  $("#potret").alt = `Potret ${nama}`;

  const P = ISI.proyek || [];
  const jumlahAlat = (ISI.keahlian || []).reduce((n, k) => n + k.alat.length, 0);
  $(".info").innerHTML = `
    <div><small>Saat ini</small><b>${e(ISI.saatIni.judul)}</b>${e(ISI.saatIni.teks)}</div>
    ${P[0] ? `<div><small>Proyek terbaru</small><a href="#proyek"><b>${e(P[0].judul)}</b></a>${e(P[0].jenis)}, ${e(P[0].tahun)}</div>` : ""}
    <div class="hitung">
      <span><b>${P.length}</b><small>Proyek</small></span>
      <span><b>${jumlahAlat}</b><small>Alat</small></span>
      <span><b>${(ISI.pencapaian || []).length}</b><small>Prestasi</small></span>
    </div>`;

  const BAGIAN = [
    ["tentang", "Tentang", ISI.tentang, (t) => `
      <div class="kolom">
        <div><p class="utama">${e(t.utama)}</p><p>${e(t.lanjutan)}</p></div>
        ${rincian(t.fakta, "fakta")}
      </div>`],
    ["pencapaian", "Pencapaian", ISI.pencapaian, (d) => tiap(d, (x) => `
      <article class="baris">
        <div class="bingkai"><img src="${e(x.gambar)}" alt="" loading="lazy">${x.lencana ? `<span class="lencana">${e(x.lencana)}</span>` : ""}</div>
        <div>
          <h3>${e(x.judul)}</h3><p class="acara">${e(x.acara)}</p><p class="teks">${e(x.teks)}</p>
          ${rincian(x.rincian, "rincian")}${aksi(tombol(x.tautan, "Baca ceritanya"))}
        </div>
      </article>`)],
    ["keahlian", "Keahlian", ISI.keahlian, (d) => `<div class="tiga">${tiap(d, (k) => `
      <div><h3>${e(k.judul)}</h3><p class="teks">${e(k.teks)}</p>
        <ul class="alat">${tiap(k.alat, (a) => `<li>${a.ikon ? `<img src="${AKAR}assets/ikon/${e(a.ikon)}.svg" alt="">` : "<i></i>"}${e(a.nama)}</li>`)}</ul>
      </div>`)}</div>`],
    ["proyek", "Proyek", P, (d) => `<div class="kisi">${tiap(d, (p, i) => `
      <article class="kartu">
        <button class="foto" data-detail="${i}" aria-label="Lihat detail ${e(p.judul)}"><img src="${e(p.gambar)}" alt="" loading="lazy"></button>
        <p class="label">${e(p.jenis)}, ${e(p.tahun)}</p>
        <h3>${e(p.judul)}</h3><p class="teks">${e(p.teks)}</p>
        <div class="aksi"><button class="tombol" data-detail="${i}">Lihat detail</button>${tombol(p.situs, "Buka situs", "sepi")}</div>
      </article>`)}</div>`],
    ["bisnis", "Bisnis", ISI.bisnis, (d) => tiap(d, (x) => `
      <article class="baris">
        <div class="bingkai"><img src="${e(x.gambar)}" alt="" loading="lazy"></div>
        <div>
          ${x.status ? `<span class="status">${e(x.status)}</span>` : ""}
          <h3>${e(x.judul)}</h3><p class="acara">${e(x.acara)}</p><p class="teks">${e(x.teks)}</p>
          <ul class="poin">${tiap(x.poin, (t) => `<li>${e(t)}</li>`)}</ul>${aksi(tombol(x.tautan, "Kunjungi situs"))}
        </div>
      </article>`)],
    ["kontak", "Kontak", ISI.kontak, (k) => `
      <div class="kolom"><div>
        <p class="teks">${e(k.teks)}</p>
        <ul>${tiap(k.tautan.filter((t) => t.url), (t) => `<li><a href="${e(t.url)}"${luar(t.url)}>${e(t.nama)}<span>${e(t.isi)}</span></a></li>`)}</ul>
      </div></div>
      <img class="hias" src="assets/gambar/kontak.webp" alt="" loading="lazy">
      <footer><span>© ${new Date().getFullYear()} ${e(nama)}</span>${ISI.catatan ? `<span>${e(ISI.catatan)}</span>` : ""}</footer>`],
  ].filter(([, , data]) => data && (!Array.isArray(data) || data.length));

  const kelas = { bisnis: "usaha" };
  $("#bagian").innerHTML = tiap(BAGIAN, ([id, judul, data, isi]) => `<section class="pita ${kelas[id] || id}" id="${id}"><h2>${judul}</h2>${isi(data)}</section>`);
  $("#tautan").innerHTML = tiap(BAGIAN, ([id, judul]) => `<a href="#${id}">${judul}</a>`);

  // Menu ponsel
  const nav = $(".nav"), menu = $("#menu");
  const buka = (ya) => { nav.classList.toggle("buka", ya); menu.setAttribute("aria-expanded", ya); };
  menu.onclick = () => buka(!nav.classList.contains("buka"));
  document.addEventListener("click", (ev) => { if (!ev.target.closest("#menu")) buka(false); });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") buka(false); });

  // Detail proyek
  const dialog = $("#detail");
  document.addEventListener("click", (ev) => {
    const t = ev.target.closest("[data-detail]");
    if (t) {
      const tunda = window.GAYA_HALAMAN?.tunda || 0, p = P[t.dataset.detail];
      dialog.innerHTML = `<img src="${e(p.gambar)}" alt=""><div class="dalam">
        <p class="label">${e(p.jenis)}, ${e(p.tahun)}</p><h3 id="detail-judul">${e(p.judul)}</h3>
        <p class="teks">${e(p.detail || p.teks)}</p><ul class="alat">${tiap(p.teknologi, (x) => `<li>${e(x)}</li>`)}</ul>
        <div class="aksi">${tombol(p.situs, "Buka situs")}${tombol(p.kode, "Lihat kode", "sepi")}<button class="tombol sepi" data-tutup>Tutup</button></div></div>`;
      setTimeout(() => { if (!dialog.open) { dialog.showModal(); dialog.scrollTop = 0; } }, tunda);
    } else if (ev.target === dialog || ev.target.closest("[data-tutup]")) dialog.close();
  });
}
