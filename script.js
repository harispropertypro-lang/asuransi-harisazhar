/* =========================================================
   PENGATURAN — ganti nomor WhatsApp di sini (format 62...)
   ========================================================= */
const WA_NUMBER = "6281280408910"; // nomor WhatsApp Haris (format 62..., tanpa + dan tanpa 0 di depan)

/* ---------- Fungsi bantu ---------- */
const $ = (sel) => document.querySelector(sel);
const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
const openWa = (msg) => window.open(waLink(msg), "_blank", "noopener,noreferrer");

/* ---------- Tahun di footer & nomor WA yang tampil ---------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
const waText = $("#waText");
if (waText) waText.textContent = "+" + WA_NUMBER.replace(/^(\d{2})(\d{3})(\d{4})(\d+)$/, "$1 $2-$3-$4");

/* ---------- Semua tombol/link WhatsApp ---------- */
document.querySelectorAll(".js-wa").forEach((el) => {
  const msg = el.dataset.msg || "Halo, saya ingin bertanya tentang asuransi kerugian.";
  el.href = waLink(msg);
  el.target = "_blank";
  el.rel = "noopener noreferrer";
});

/* ---------- Menu HP (hamburger) ---------- */
const toggle = $("#navToggle");
const links = $("#navLinks");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* ---------- Kartu produk: buka/tutup detail ---------- */
document.querySelectorAll(".card").forEach((card) => {
  const btn = card.querySelector("button.card-more");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const open = card.classList.toggle("open");
    btn.textContent = open ? "Tutup detail" : "Lihat detail";
  });
});

/* ---------- Formulir permintaan penawaran -> WhatsApp ---------- */
const quoteForm = $("#quoteForm");
if (quoteForm) quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#qName").value.trim();
  const city = $("#qCity").value.trim();
  const type = $("#qType").value;
  const note = $("#qNote").value.trim();
  const err = $("#qError");

  if (!name || !city) { err.hidden = false; return; }
  err.hidden = true;

  let msg = `Halo, saya ${name} dari ${city}.\nSaya ingin penawaran asuransi ${type}.`;
  if (note) msg += `\nKeterangan: ${note}`;
  msg += `\n${location.origin}${location.pathname}`; // pesan WA diakhiri URL halaman
  openWa(msg);
});

/* ---------- Animasi muncul saat di-scroll ---------- */
const revealEls = document.querySelectorAll(".card, .steps li, .faq details, .panel, .link-card, .why-item");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}
