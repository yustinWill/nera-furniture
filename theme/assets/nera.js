/* NERA theme, every page. Cart = Shopify Ajax Cart API (checkout stays Shopify's); pages are rendered by Liquid, this only
   wires them up: drawers, cart (+ optional add-ons), search, chair page (360° spin, colour, qty, buy), shop filters,
   room slides, map switch, warranty check. Find your NERA lives in nera-tools.js, loaded only on that page. */
(() => {
const N = window.NERA;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const rp = (n) => "Rp\u00a0" + Math.round(n).toLocaleString("id-ID");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const img = (u, w) => { if (!u) return ""; const x = new URL(u, location.href); x.searchParams.set("width", w); return `<img src="${x.href}" width="${w}" height="${w}" loading="lazy" alt="">`; };

function toast(html) {
  $$(".toast").forEach((o) => o.remove());
  const t = Object.assign(document.createElement("div"), { className: "toast", role: "status", innerHTML: html });
  document.body.append(t);
  setTimeout(() => t.remove(), 4000);
}

/* --- cart --- */
N.cart = { items: [], total_price: 0, item_count: 0 };
const json = (url, body) => fetch(url, { method: body ? "POST" : "GET", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: body && JSON.stringify(body) })
  .then(async (r) => { const d = await r.json().catch(() => ({})); if (!r.ok) throw d; return d; });
async function cartFetch() { N.cart = await json(N.routes.cart + ".js"); counts(); return N.cart; }
async function cartAdd(items) {
  try { await json(N.routes.add + ".js", { items }); }
  catch (e) { toast(esc(e.description || e.message || "Gagal menambahkan ke keranjang.")); throw e; }
  return cartFetch();
}
async function cartChange(key, quantity) {
  try { N.cart = await json(N.routes.change + ".js", { id: key, quantity }); } catch (e) { toast(esc(e.description || "Gagal mengubah keranjang.")); }
  counts();
}
function counts() {
  $$(".cart b").forEach((b) => { b.textContent = N.cart.item_count; b.hidden = !N.cart.item_count; });
  if (!$("#drawer-cart")?.hidden) renderCart();
}
function renderCart() {
  const list = $("#dcart-list"); if (!list) return;
  const items = N.cart.items;
  list.innerHTML = items.length
    ? items.map((i) => `<div class="mini"><a href="${i.url}" class="mini-img" tabindex="-1" aria-hidden="true">${img(i.image, 160)}</a>
        <div class="mini-txt"><a class="mini-name" href="${i.url}">${esc(i.product_title)}</a>${i.product_has_only_default_variant ? "" : `<span class="muted">${esc(i.variant_title)}</span>`}<span>${rp(i.final_line_price / 100)}</span></div>
        <div class="mini-act"><span class="stepper"><button type="button" data-key="${i.key}" data-q="${i.quantity - 1}" aria-label="Kurangi"${i.quantity > 1 ? "" : " disabled"}>−</button><output>${i.quantity}</output><button type="button" data-key="${i.key}" data-q="${i.quantity + 1}" aria-label="Tambah">+</button></span>
        <button type="button" class="link-btn" data-key="${i.key}" data-q="0">Hapus</button></div></div>`).join("")
    : `<p class="muted">Keranjang Anda masih kosong.</p><a class="link" href="/collections/all">Lihat kursi kami</a>`;
  $("#dcart-sum").innerHTML = `<span>Subtotal</span><b>${rp(N.cart.total_price / 100)}</b>`;
  $("#dcart-sum").closest(".drawer-foot").hidden = !items.length;
  addons(items);
}
// "Bikin makin nyaman": Shopify's complementary products for the first chair (set in the Search & Discovery app).
// Off unless theme setting "Tampilkan add-ons di keranjang" is on; nothing set up = nothing shown.
let addonsFor = null;
async function addons(items) {
  const box = $("#dcart-addons");
  if (!N.addons || !items.length) { box.hidden = true; return; }
  const pid = items[0].product_id;
  if (addonsFor === pid) { box.hidden = !box.innerHTML; return; }
  addonsFor = pid;
  const d = await json(`${N.routes.reco}.json?product_id=${pid}&intent=complementary&limit=4`).catch(() => ({}));
  const ps = (d.products || []).filter((p) => p.available && !items.some((i) => i.product_id === p.id));
  box.innerHTML = ps.length ? `<div class="addons"><h3>Bikin makin nyaman</h3>${ps.map((p) => `<div class="addon">${img(p.featured_image, 120)}<span><a href="${p.url}">${esc(p.title)}</a><br>${rp(p.price / 100)}</span><button type="button" class="btn sm ghost" data-addon="${p.variants[0].id}">Tambah</button></div>`).join("")}</div>` : "";
  box.hidden = !ps.length;
}

/* keyboard stays inside an open drawer / big viewer: everything outside `el` goes inert; trap(null) undoes it */
function trap(el) {
  $$("[data-trapped]").forEach((n) => { n.inert = false; delete n.dataset.trapped; });
  for (let e = el; e && e !== document.body; e = e.parentElement)
    for (const s of e.parentElement.children) if (s !== e && s.id !== "ov" && !s.inert) { s.inert = true; s.dataset.trapped = ""; }
}

/* --- drawers --- */
let lastOpener = null;
function closeDrawer() {
  $$("[id^=drawer-]:not([hidden])").forEach((d) => (d.hidden = true));
  $("#ov").hidden = true;
  document.body.classList.remove("locked"); trap(null);
  lastOpener?.focus(); lastOpener = null;
}
function openDrawer(name, opener) {
  const d = $("#drawer-" + name); if (!d) return;
  closeDrawer();
  if (name === "cart") renderCart();
  d.hidden = false; $("#ov").hidden = false;
  document.body.classList.add("locked");
  lastOpener = opener || null; trap(d);
  (d.querySelector("input:not([type=hidden])") || d.querySelector("button, a"))?.focus();
}
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });
document.addEventListener("click", (e) => {
  const opener = e.target.closest("[data-open]");
  if (opener) { e.preventDefault(); openDrawer(opener.dataset.open, opener); }
  if (e.target.closest("[data-close]") || e.target.id === "ov") closeDrawer();
  const q = e.target.closest("[data-key][data-q]");
  if (q) cartChange(q.dataset.key, +q.dataset.q);
  const a = e.target.closest("[data-addon]");
  if (a) { a.disabled = true; cartAdd([{ id: +a.dataset.addon, quantity: 1 }]).catch(() => (a.disabled = false)); }
});

/* --- predictive search --- */
const inp = $("#q"), out = $("#q-results");
if (inp) {
  let t = 0;
  const draw = async () => {
    const q = inp.value.trim();
    if (!q) { out.innerHTML = ""; return; }
    const hits = (await json(`${N.routes.suggest}.json?q=${encodeURIComponent(q)}&resources[type]=product&resources[limit]=4`).catch(() => ({}))).resources?.results?.products || [];
    if (inp.value.trim() !== q) return;
    out.innerHTML = hits.length
      ? `<div class="grid">${hits.map((p) => `<article class="card"><a class="card-img" href="${p.url}" tabindex="-1" aria-hidden="true">${img(p.image, 600)}</a><a class="name" href="${p.url}">${esc(p.title)}</a><p class="price">${rp(+p.price)}</p></article>`).join("")}</div>`
      : `<p>Tidak ada hasil untuk “${esc(q)}”.</p>`;
  };
  inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(draw, 200); });
}

/* --- chair page --- */
function product() {
  const form = $("#buy-form"); if (!form) return;
  const add = $("#add"), qty = $("#qty");
  const vid = () => +form.elements.id.value, n = () => Math.max(1, Math.round(+qty.value) || 1); // id = the checked colour, or the one hidden input
  // options → variant. vs = [{ id, o: [values], price, ok, img }]; a value that makes no buyable combination with the
  // other picks is marked data-na (faded), still clickable, and the button then says why
  const vs = JSON.parse($("#variants")?.textContent || "[]"), sets = $$("[data-opt]", form), buy = $("#buy-now");
  const picked = () => sets.map((f) => $("input:checked", f)?.value);
  const mark = (sel) => sets.forEach((f, i) => $$("input", f).forEach((inp) => {
    const s = sel.slice(); s[i] = inp.value;
    inp.toggleAttribute("data-na", !vs.some((x) => x.ok && x.o.every((o, k) => o === s[k])));
  }));
  form.addEventListener("change", (e) => {
    if (!e.target.name.startsWith("opt")) return;
    const sel = picked(), v = vs.find((x) => x.o.every((o, k) => o === sel[k]));
    sets.forEach((f, i) => ($("[data-opt-name]", f).textContent = sel[i]));
    mark(sel);
    form.elements.id.value = v?.id || "";
    add.disabled = buy.disabled = !v?.ok;
    add.textContent = !v ? "Kombinasi ini tidak tersedia" : v.ok ? "Tambah ke keranjang" : "Habis";
    if (!v) return;
    $("#price").textContent = v.price;
    const u = new URL(location); u.searchParams.set("variant", v.id); history.replaceState(null, "", u); // shareable, keeps preview params
    const c = $("[data-color]", form);
    const first = c && photos(c);
    if (mv) { view("spin"); if (c) fabric($("input:checked", c)); } // 3D: switch the model's fabric
    else if (v.img || first) view(v.img || first); // this combination's photo, else its colour's first photo
  });
  // photo sets: thumbnails whose alt text names another colour hide; returns the first photo left
  const photos = (c) => {
    const all = $$("input", c).map((i) => i.value.toLowerCase()), on = $("input:checked", c).value.toLowerCase();
    const words = (t) => ` ${t.toLowerCase().replace(/[^\p{L}\p{N}-]+/gu, " ")} `;
    let first = null;
    thumbs.forEach((b) => {
      if (b.dataset.alt === undefined) return; // 3D / 360 thumb
      const w = words(b.dataset.alt), named = all.filter((x) => w.includes(` ${x} `));
      b.hidden = named.length > 0 && !named.includes(on);
      if (!b.hidden && !first) first = b.dataset.shot;
    });
    return first;
  };
  mark(picked());
  $$("[data-step]", form).forEach((b) => b.addEventListener("click", () => (qty.value = Math.max(1, n() + +b.dataset.step))));
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    add.disabled = true;
    try { await cartAdd([{ id: vid(), quantity: n() }]); openDrawer("cart", add); } catch {}
    add.disabled = false;
  });
  $("#buy-now")?.addEventListener("click", () => (location.href = `${N.routes.cart}/${vid()}:${n()}`)); // cart permalink = straight to checkout

  // gallery: the 360° spin or one photo
  const shot = $("#shot"), thumbs = $$("#thumbs [data-shot]");
  let want = "";
  const view = (s) => { // "spin" or a photo URL
    want = s;
    thumbs.forEach((x) => x.toggleAttribute("aria-current", x.dataset.shot === s));
    const ctl = $(".spin-ctl"); if (ctl) ctl.hidden = s !== "spin"; // its buttons only work on the 3D/360 view
    if (s === "spin") { shot.hidden = true; spin?.(true); return; }
    const im = Object.assign(new Image(), { src: s, alt: "" });
    im.decode().catch(() => {}).finally(() => { // keep the current picture until the new one is ready: no grey flash
      if (want !== s) return; // another pick came in meanwhile
      shot.replaceChildren(im); shot.hidden = false; spin?.(false);
    });
  };
  $("#thumbs")?.addEventListener("click", (e) => { const b = e.target.closest("[data-shot]"); if (b) view(b.dataset.shot); });
  // uploaded video: plays muted only while on screen (sound via its own controls); not under reduced motion
  const vid0 = $("video[data-autoplay]");
  if (vid0 && !reduced) new IntersectionObserver(([e]) => (e.isIntersecting ? vid0.play().catch(() => {}) : vid0.pause()), { threshold: 0.4 }).observe(vid0);
  const spin = spinner(), mv = model();
  if ($("[data-color]", form)) photos($("[data-color]", form)); // start with the picked colour's photo set
  // colour → model variant: same name (any case), else the same position. ponytail: position is a guess for files
  // whose variants are not named after the colours; ask the 3D artist to name them "Putih", "Hijau" …
  const fabric = (input) => {
    const names = mv?.availableVariants || []; if (!names.length) return;
    const all = $$("input", input.closest("[data-opt]"));
    mv.variantName = names.find((x) => x.toLowerCase() === input.value.toLowerCase()) ?? names[all.indexOf(input) % names.length];
  };
  mv?.addEventListener("load", () => { const c = $("[data-color] input:checked", form); if (c) fabric(c); });
  // viewer full screen: the stage itself grows to fill the window (3D, spin or photo, same controls); Esc or the button closes
  const stage = $("#stage"), full = $("[data-full]");
  const setFull = (on) => {
    stage.classList.toggle("full", on); document.body.classList.toggle("locked", on); trap(on ? stage : null);
    full.classList.toggle("on", on); full.title = on ? "Tutup tampilan besar" : "Perbesar"; full.setAttribute("aria-label", full.title);
  };
  full?.addEventListener("click", () => setFull(!stage.classList.contains("full")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && stage?.classList.contains("full")) setFull(false); });
  // slim bar: shows once the buy button has scrolled up out of view; its button adds the picked variant
  const bar = $("#p-bar");
  if (bar) {
    $("[data-bar-add]", bar).addEventListener("click", () => form.requestSubmit());
    new IntersectionObserver(([e]) => {
      const on = !e.isIntersecting && e.boundingClientRect.bottom < 0;
      if (on) $("[data-bar-price]", bar).textContent = $("#price").textContent.trim();
      bar.hidden = !on;
    }).observe(add);
  }
}

// pause / play button of both viewers: names what a click does
const label = (b, turning) => { if (!b) return; b.classList.toggle("paused", !turning); b.title = turning ? "Jeda putaran" : "Putar"; b.setAttribute("aria-label", b.title); };

// 3D model: Shopify's <model-viewer> (loaded on demand by Shopify)
function model() {
  const mv = $("[data-model]"); if (!mv) return null;
  if (reduced) mv.removeAttribute("auto-rotate");
  const tog = $("[data-spin-toggle]");
  label(tog, mv.hasAttribute("auto-rotate"));
  tog?.addEventListener("click", () => {
    mv.autoRotateDelay = 0; // Play turns at once; the 3 s wait is only for after a drag
    mv.autoRotate = !mv.autoRotate; label(tog, mv.autoRotate);
  });
  mv.addEventListener("pointerdown", () => (mv.autoRotateDelay = 3000));
  window.Shopify?.loadFeatures?.([{ name: "model-viewer-ui", version: "1.0", onLoad: () => {} }]);
  // loading: a ring that fills with the download, "Memuat 3D · 45%", gone once the chair is there
  const box = $("[data-mv-load]"), pct = $("[data-mv-pct]", box);
  mv.addEventListener("progress", (e) => { const p = Math.round(e.detail.totalProgress * 100); box.style.setProperty("--p", p); pct.textContent = `Memuat 3D · ${p}%`; });
  mv.addEventListener("load", () => box.classList.add("done"));
  mv.addEventListener("error", () => (pct.textContent = "Model 3D gagal dimuat"));
  return mv;
}

// 360°: frames shown one at a time. Turns by itself (one full turn per ~6 s) until the visitor drags or slides;
// the drag follows the finger with easing, then it resumes after 3 s. Reduced motion = no self-turning.
function spinner() {
  const el = $("[data-spin]"); if (!el) return null;
  const frames = $$("img", el), n = frames.length, tog = $("[data-spin-toggle]");
  let pos = 0, target = 0, auto = !reduced, held = false, idle = 0, shown = -1, visible = true, last = performance.now();
  frames.forEach((f) => f.setAttribute("loading", "eager")); // all frames are needed for a smooth turn
  el.classList.add("ready");
  const show = () => {
    const k = ((Math.round(pos) % n) + n) % n;
    if (k !== shown) { frames[shown]?.classList.remove("on"); frames[k].classList.add("on"); shown = k; }
  };
  const tick = (now) => {
    const dt = Math.min(64, now - last); last = now;
    if (visible) {
      if (auto && !held && now > idle) target += (n / 18000) * dt; // one turn in 18 s, as slow as the 3D model
      pos += (target - pos) * Math.min(1, dt / 90);
      show();
    }
    requestAnimationFrame(tick);
  };
  const pause = () => (idle = performance.now() + 3000);
  let x0 = 0, p0 = 0;
  el.addEventListener("pointerdown", (e) => { held = true; x0 = e.clientX; p0 = target; el.setPointerCapture(e.pointerId); el.classList.add("dragging"); });
  el.addEventListener("pointermove", (e) => { if (held) target = p0 - ((e.clientX - x0) / el.clientWidth) * n; });
  const up = () => { if (!held) return; held = false; el.classList.remove("dragging"); pause(); };
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  const setAuto = (on) => { auto = on; label(tog, on); };
  tog?.addEventListener("click", () => setAuto(!auto));
  setAuto(auto);
  requestAnimationFrame(tick);
  return (on) => { visible = on; };
}

/* --- shop: search, filters, sort (all in the browser; a handful of products) --- */
function shop() {
  const root = $("[data-shop]"); if (!root) return;
  const grid = $(".grid", root), cards = $$(".card", grid), q = $("[data-q]", root), sort = $("[data-sort]", root);
  const run = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    const fit = $$("[name=fitur]:checked", root).map((c) => c.value), war = $$("[name=warna]:checked", root).map((c) => c.value);
    let shown = 0;
    cards.forEach((c) => {
      const tags = c.dataset.fitur.split(" "), hay = (c.dataset.name + " " + c.dataset.fitur.replace(/fitur:|-/g, " ")).toLowerCase();
      const ok = words.every((w) => hay.includes(w)) && fit.every((f) => tags.includes(f)) && (!war.length || war.includes(c.dataset.warna));
      c.hidden = !ok; shown += ok;
    });
    $("[data-empty]", root).hidden = shown > 0;
    const by = { lo: (a, b) => a.dataset.price - b.dataset.price, hi: (a, b) => b.dataset.price - a.dataset.price, az: (a, b) => a.dataset.name.localeCompare(b.dataset.name) }[sort.value];
    if (by) grid.append(...[...cards].sort(by));
  };
  root.addEventListener("input", run);
  root.addEventListener("click", (e) => {
    if (!e.target.closest("[data-clear]")) return;
    q.value = ""; $$("[name=fitur], [name=warna]", root).forEach((c) => (c.checked = false)); run();
  });
  if (matchMedia("(max-width: 760px)").matches) $(".filters", root)?.removeAttribute("open");
}

/* --- room slides: arrows only, nothing moves by itself --- */
$$("[data-slides]").forEach((s) => s.addEventListener("click", (e) => {
  const b = e.target.closest("[data-dir]"); if (!b) return;
  const t = $(".slides-track", s), w = t.clientWidth, i = Math.round(t.scrollLeft / w), last = Math.round(t.scrollWidth / w) - 1;
  let k = i + +b.dataset.dir; if (k < 0) k = last; if (k > last) k = 0;
  t.scrollTo({ left: k * w, behavior: reduced ? "auto" : "smooth" });
}));

/* --- where to buy: tap a place, the map follows --- */
$$("[data-map]").forEach((b) => b.addEventListener("click", () => {
  $$("[data-map]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  $(".loc-map").src = `https://maps.google.com/maps?q=${b.dataset.map}&z=14&output=embed`;
}));

/* --- warranty: format check, then hand off to Rexus's warranty system (?barcode=) --- */
function warranty() {
  const form = $("#warranty"), out = $("#w-out"); if (!form) return;
  let confirmed = false;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = form.barcode.value.trim().toUpperCase().replace(/\s+/g, "");
    form.barcode.value = code;
    out.hidden = false;
    if (!form.dataset.url) { out.textContent = "Alamat sistem garansi belum diatur di tema."; return; }
    const url = form.dataset.url + (form.dataset.url.includes("?") ? "&" : "?") + "barcode=" + encodeURIComponent(code);
    // Current Rexus format: REX + 2-digit year + 12 chars (no 0/O/1/I/L). Legacy formats exist too.
    if (/^REX\d{2}[A-HJKMNP-Z2-9]{12}$/.test(code) || confirmed) {
      out.classList.remove("warn");
      out.innerHTML = `<p>Anda diarahkan ke sistem garansi Rexus. Tidak terbuka? <a href="${esc(url)}" target="_blank" rel="noopener">Buka di sini</a>.</p>`;
      open(url, "_blank", "noopener"); return;
    }
    out.classList.add("warn");
    out.innerHTML = `<p>Format kode tidak dikenali. Kode garansi diawali <b>REX</b> (17 karakter). Kode lama dengan format lain tetap bisa diproses: <a href="${esc(url)}" target="_blank" rel="noopener">lanjutkan saja</a> atau hubungi layanan pelanggan.</p>`;
    confirmed = true;
  });
}

if ($("[data-finder]")) document.head.append(Object.assign(document.createElement("script"), { src: N.tools, defer: true }));
window.Nera = { $, $$, esc, rp };
product(); shop(); warranty();
// chair page hero: the header lies see-through over the photo until the page scrolls
if ($(".p-hero")) {
  const ann = $(".nera-announcement"); if (ann) document.documentElement.style.setProperty("--ann", ann.offsetHeight + "px");
  const top = () => document.body.classList.toggle("hero-top", scrollY < 8);
  addEventListener("scroll", top, { passive: true }); top();
}
cartFetch().catch(() => {});
})();
