/* Nera theme — every page. Ported from proto/app.js: the hard-coded PRODUCTS/SERIES/SETS tables are gone; pages are
   rendered by Liquid, and the little product data the JS needs is printed as <script type="application/json"
   data-nera-product> (snippets/nera-product-json.liquid). Cart = Shopify Ajax Cart API; checkout stays Shopify's.
   Finder + planner live in nera-tools.js, loaded only on those pages or when the cart's room plan is opened. */
(() => {
const N = window.NERA;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const rp = (n) => "Rp\u00a0" + Math.round(n).toLocaleString("id-ID"); // no line break inside a price
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// product data printed by Liquid, keyed by handle
N.products = {};
$$("script[data-nera-product]").forEach((s) => { try { const p = JSON.parse(s.textContent); N.products[p.h] = p; } catch {} });
const byH = (h) => N.products[h];

// Shopify CDN image at a given width (and aspect ratio, cropped)
const IMG = (u, w, r) => {
  if (!u) return "";
  const x = new URL(u, location.href);
  x.searchParams.set("width", Math.round(w));
  if (r) { x.searchParams.set("height", Math.round(w / r)); x.searchParams.set("crop", "center"); } else { x.searchParams.delete("height"); x.searchParams.delete("crop"); }
  return x.href;
};
const pimg = (u, w = 600, sizes = "50vw", r = 1, alt = "") =>
  u ? `<img src="${IMG(u, w, r)}" srcset="${IMG(u, w / 2, r)} ${w / 2}w, ${IMG(u, w, r)} ${w}w" sizes="${sizes}" width="${w}" height="${Math.round(w / r)}" loading="lazy" decoding="async" alt="${esc(alt)}">` : "";

function toast(html) {
  document.querySelectorAll(".toast").forEach((o) => o.remove()); // one at a time: quick taps replace, not stack
  const t = Object.assign(document.createElement("div"), { className: "toast", role: "status", innerHTML: html });
  document.body.append(t);
  setTimeout(() => t.remove(), 4500);
}

/* --- cart: Ajax Cart API --- */
N.cart = { items: [], total_price: 0, item_count: 0 };
const json = (url, body) => fetch(url, { method: body ? "POST" : "GET", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: body && JSON.stringify(body) })
  .then(async (r) => { const d = await r.json().catch(() => ({})); if (!r.ok) throw d; return d; });
async function cartFetch() { N.cart = await json(N.routes.cart + ".js"); N.cartLoaded = true; counts(); return N.cart; }
// absolute quantities by line key or variant id, in one request (the full planner keeps the cart equal to the plan)
async function cartUpdate(updates) {
  try { N.cart = await json(N.routes.cart + "/update.js", { updates }); } catch (e) { toast(esc(e.description || "Gagal mengubah keranjang.")); await cartFetch().catch(() => {}); }
  counts();
}
// lines by handle, the shape the planner used (proto store("cart"))
const cartLines = () => N.cart.items.map((i) => ({ h: i.handle, qty: i.quantity, key: i.key, c: i.variant_title, id: i.variant_id }));
const cartQtyByHandle = () => cartLines().reduce((a, l) => ((a[l.h] = (a[l.h] || 0) + l.qty), a), {});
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
  $$(".cart b").forEach((b) => (b.textContent = N.cart.item_count));
  document.dispatchEvent(new Event("cartchange"));
  if (!$("#drawer-cart")?.hidden) renderCart();
}
function renderCart() {
  const list = $("#dcart-list"); if (!list) return;
  list.innerHTML = N.cart.items.length
    ? N.cart.items.map((i) => `<div class="mini"><a href="${i.url}" class="mini-img" tabindex="-1">${pimg(i.image, 160, "64px")}</a>
        <div class="mini-txt"><a class="mini-name" href="${i.url}" title="${esc(i.product_title)}">${esc(i.product_title)}</a>${i.product_has_only_default_variant ? "" : `<span class="muted small">${esc(i.variant_title.replaceAll(" / ", " · "))}</span>`}<span class="small">${rp(i.final_price / 100)} / unit</span></div>
        <div class="mini-act"><span class="stepper"><button type="button" data-key="${i.key}" data-q="${i.quantity - 1}" aria-label="Kurangi ${esc(i.product_title)}"${i.quantity > 1 ? "" : " disabled"}>−</button><output>${i.quantity}</output><button type="button" data-key="${i.key}" data-q="${i.quantity + 1}" aria-label="Tambah ${esc(i.product_title)}">+</button></span>
        <button type="button" class="link-btn" data-key="${i.key}" data-q="0">Hapus</button></div></div>`).join("")
      + `<button type="button" class="plan-peek" data-plan-open><span><b>Muat di ruangan Anda?</b><br><span class="muted small">Atur isi keranjang ini di denah ruangan.</span></span><span class="link">Buka denah</span></button>`
    : `<p class="muted">Keranjang kosong.</p><a class="link" href="/collections/all">Lihat produk</a>`;
  $("#dcart-sum").textContent = `Subtotal ${rp(N.cart.total_price / 100)}`;
  $("#dcart-sum").closest(".drawer-foot").hidden = !N.cart.items.length; // empty cart: no "Subtotal Rp 0", no Checkout or quote for nothing
}

/* --- tools (finder, planner) on demand --- */
let toolsP = null;
const tools = () => (toolsP ||= new Promise((ok, no) => document.head.append(Object.assign(document.createElement("script"), { src: N.tools, onload: ok, onerror: no }))));

/* --- drawers, mega menu --- */
let lastOpener = null;
function closeDrawer() {
  $$("[id^=drawer-]:not([hidden])").forEach((d) => (d.hidden = true));
  $("#ov").hidden = true;
  if ($("#plan-panel")) $("#plan-panel").hidden = true;
  document.body.classList.remove("locked");
  lastOpener?.focus(); lastOpener = null;
}
function openDrawer(name, opener) {
  const d = $("#drawer-" + name); if (!d) return;
  closeMega(); closeDrawer();
  if (name === "cart") renderCart();
  d.hidden = false; $("#ov").hidden = false;
  document.body.classList.add("locked");
  lastOpener = opener || null;
  (d.querySelector("input:not([type=hidden])") || d.querySelector("button, a"))?.focus();
}
function closeMega() {
  $$(".mm > button[aria-expanded=true]").forEach((b) => { b.setAttribute("aria-expanded", "false"); $("#" + b.getAttribute("aria-controls")).hidden = true; });
}
window.Nera = { $, $$, esc, rp, IMG, pimg, byH, toast, cartLines, cartQtyByHandle, cartAdd, cartUpdate, cartFetch, openDrawer, closeDrawer };

$$(".mm > button").forEach((b) => b.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = b.getAttribute("aria-expanded") === "true";
  closeMega();
  if (!open) { b.setAttribute("aria-expanded", "true"); $("#" + b.getAttribute("aria-controls")).hidden = false; }
}));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeMega(); closeDrawer(); } });
document.addEventListener("click", (e) => {
  if (!e.target.closest(".mega")) closeMega();
  const opener = e.target.closest("[data-open]");
  if (opener) { e.preventDefault(); openDrawer(opener.dataset.open, opener); }
  if (e.target.closest("[data-close]") || e.target.id === "ov") closeDrawer();
  const q = e.target.closest("[data-key][data-q]");
  if (q) cartChange(q.dataset.key, +q.dataset.q);
  if (e.target.closest("[data-plan-open]")) tools().then(() => window.NeraTools.openPlan());
  if (e.target.closest("[data-plan-close]")) $("#plan-panel").hidden = true;
});
const hdr = $("#site-header");
if (hdr) { const top = () => hdr.classList.toggle("at-top", scrollY < 8); addEventListener("scroll", top, { passive: true }); top(); }

/* --- predictive search (Shopify /search/suggest.json) --- */
const inp = $("#q"), out = $("#q-results");
if (inp) {
  let t = 0;
  const draw = async () => {
    const q = inp.value.trim();
    if (!q) { out.innerHTML = ""; return; }
    const u = `${N.routes.suggest}.json?q=${encodeURIComponent(q)}&resources[type]=product&resources[limit]=4`;
    const hits = (await json(u).catch(() => ({}))).resources?.results?.products || [];
    if (inp.value.trim() !== q) return; // a newer query is on its way
    out.innerHTML = hits.length
      ? `<div class="grid">${hits.map((p) => `<article class="card"><a class="card-img" href="${p.url}" tabindex="-1" aria-hidden="true">${pimg(p.image, 600, "(max-width: 760px) 50vw, 25vw")}</a><div class="meta"><a class="name" href="${p.url}">${esc(p.title)}</a><span>${rp(+p.price)}</span></div></article>`).join("")}</div>
        <p style="margin-top:16px"><a class="link" href="/search?type=product&q=${encodeURIComponent(q)}">Lihat semua hasil →</a></p>`
      : `<p>Tidak ada hasil untuk “${esc(q)}”. Coba kata lain atau <a href="/pages/rekomendasi">bantu saya memilih</a>.</p>`;
  };
  inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(draw, 200); });
}

/* --- image viewer: click any image inside [data-lb] to see the group large (native <dialog>) --- */
const lbShow = (lb, k) => {
  const n = lb.list.length; lb.i = (k + n) % n;
  const im = lb.list[lb.i], big = $("img", lb), f = im.closest("figure");
  Object.assign(big, { src: IMG(im.currentSrc || im.src, 48), alt: im.alt });
  lb.classList.add("loading");
  const src = IMG(im.currentSrc || im.src, 2000), pre = new Image();
  pre.onload = () => { if (lb.list[lb.i] === im) { big.src = src; lb.classList.remove("loading"); } };
  pre.src = src;
  $(".lb-c", lb).textContent = `${lb.i + 1} / ${n}`;
  $(".lb-cap", lb).innerHTML = f?.dataset.cap ? `${esc(f.dataset.cap)} <a href="${esc(f.dataset.href)}">Lihat produk →</a>` : "";
};
document.addEventListener("click", (e) => {
  const img = e.target.closest("[data-lb] img"); if (!img) return;
  let lb = $("#lb");
  if (!lb) {
    document.body.insertAdjacentHTML("beforeend", `<dialog id="lb" aria-label="Galeri foto"><img alt=""><p class="lb-cap"></p><span class="lb-c" aria-live="polite"></span>
      <button type="button" class="lb-x" aria-label="Tutup" autofocus>✕</button><button type="button" class="lb-p" aria-label="Foto sebelumnya">←</button><button type="button" class="lb-n" aria-label="Foto berikutnya">→</button></dialog>`);
    lb = $("#lb");
    lb.addEventListener("click", (ev) => {
      if (ev.target === lb || ev.target.closest(".lb-x")) lb.close();
      else if (ev.target.closest(".lb-p")) lbShow(lb, lb.i - 1);
      else if (ev.target.closest(".lb-n")) lbShow(lb, lb.i + 1);
    });
    lb.addEventListener("keydown", (ev) => { if (ev.key === "ArrowLeft") lbShow(lb, lb.i - 1); if (ev.key === "ArrowRight") lbShow(lb, lb.i + 1); });
  }
  lb.list = $$(`[data-lb="${img.closest("[data-lb]").dataset.lb}"] img`);
  lb.classList.toggle("single", lb.list.length < 2);
  lbShow(lb, lb.list.indexOf(img));
  lb.showModal();
});
// keyboard: every viewer photo is a tab stop that opens on Enter/Space; showModal() then traps focus and close() returns it here
// ponytail: role="button" on the <img>, not a wrapping <button>; galleries render in ~8 places (proto + theme), wrap them if an audit wants native buttons
const lbArm = () => $$("[data-lb] img:not([tabindex])").forEach((im) => {
  im.tabIndex = 0; im.setAttribute("role", "button"); im.setAttribute("aria-haspopup", "dialog");
  if (!im.alt) im.setAttribute("aria-label", "Perbesar foto");
});
new MutationObserver(lbArm).observe(document.body, { childList: true, subtree: true });
lbArm();
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("[data-lb] img")) { e.preventDefault(); e.target.click(); }
  // thumbnail rows: Left/Right step through the photos, wrapping
  const b = e.target.closest?.("#buy-thumbs [data-shot]"), d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (!b || !d) return;
  const all = $$("[data-shot]", b.parentNode);
  e.preventDefault();
  all[(all.indexOf(b) + d + all.length) % all.length].click();
  $('#buy-thumbs [aria-current="true"]')?.focus(); // the click may re-render the row
});

/* --- product page --- */
function product() {
  const form = $("#buy-form"), data = JSON.parse($("#product-data")?.textContent || "null");
  if (!form || !data) return;
  const variants = data.variants, select = $(".v-select", form), add = $("#add");
  let v = variants.find((x) => String(x.id) === select.value) || variants[0];
  const sel = [...v.options];
  const find = (opts) => variants.find((x) => x.options.every((o, i) => o === opts[i]));
  const vd = Object.fromEntries(($("#spec")?.dataset.vdims || "").split(",").map((s) => s.split(":"))); // variant id → "160x80"; "x" = the product's size
  const imgs = $$("#buy-img img"), thumbs = $$("#buy-thumbs [data-shot]");
  const shot = (k) => {
    imgs.forEach((im, i) => (im.hidden = i !== k));
    thumbs.forEach((b, i) => (i === k ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
  };
  const paint = () => {
    v = find(sel);
    if (v) select.value = v.id;
    const [w, d] = (vd[v?.id] || "x").split("x"); // the Ukuran table follows a size that changes the footprint
    [["#spec-w", w], ["#spec-d", d]].forEach(([s, n]) => { const td = $(s); if (td) td.textContent = (n || td.dataset.base) + " cm"; });
    add.disabled = !v?.available;
    add.textContent = v?.available ? "Tambah ke keranjang" : "Tidak tersedia";
    if (v) $("#price").innerHTML = `${rp(v.price / 100)}${v.compare_at_price > v.price ? ` <s>${rp(v.compare_at_price / 100)}</s><small>Hemat ${rp((v.compare_at_price - v.price) / 100)}</small>` : ""}`;
    $$("#opts [data-o]").forEach((b) => {
      const o = +b.dataset.o, opts = sel.map((x, j) => (j === o ? b.dataset.v : x)), w = find(opts);
      b.setAttribute("aria-checked", sel[o] === b.dataset.v);
      b.classList.toggle("na", !w?.available);
    });
    $$("#opts [data-sel]").forEach((b) => (b.textContent = sel[+b.dataset.sel] + (v?.available ? "" : " · tidak tersedia")));
    if (v?.featured_image) shot(v.featured_image.position - 1); // the colour's own photo, when it has one
  };
  $("#opts")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-o]"); if (!b) return;
    sel[+b.dataset.o] = b.dataset.v; paint();
    $(`[data-o="${b.dataset.o}"][aria-checked="true"]`)?.focus();
  });
  $("#buy-thumbs")?.addEventListener("click", (e) => { const b = e.target.closest("[data-shot]"); if (b) shot(+b.dataset.shot); });
  paint();

  const qty = $("#qty"), hint = $("#qty-hint"), n = () => Math.max(1, Math.round(+qty.value) || 1);
  const upd = () => (hint.textContent = n() > 1 && v ? `Total ${rp((n() * v.price) / 100)}` : "");
  $$("[data-step]").forEach((b) => b.addEventListener("click", () => { qty.value = Math.max(1, n() + +b.dataset.step); upd(); }));
  qty.addEventListener("input", upd);

  // add to cart: the button confirms (✓), the count pops, then the drawer opens
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (add.disabled || !v) return;
    add.disabled = true;
    try { await cartAdd([{ id: v.id, quantity: n() }]); } catch { add.disabled = false; return; }
    const txt = add.textContent;
    add.classList.add("added");
    add.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>Ditambahkan`;
    $$(".cart b").forEach((b) => { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); });
    setTimeout(() => { openDrawer("cart", add); add.classList.remove("added"); add.textContent = txt; add.disabled = false; }, 550);
  });
  $("#pn-btn")?.addEventListener("click", () => {
    $(".p-buy").scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
    $("#opts")?.classList.remove("flash"); void $("#opts")?.offsetWidth; $("#opts")?.classList.add("flash");
  });

  // description: "Baca selengkapnya" only when it is long
  const d = $("#desc");
  if (d) {
    const body = $(".p-desc-body", d), more = $("button", d);
    if (body.scrollHeight <= body.clientHeight + 4) { d.classList.add("open"); more.hidden = true; }
    more.onclick = () => { const open = d.classList.toggle("open"); more.textContent = open ? "Tutup" : "Baca selengkapnya"; more.setAttribute("aria-expanded", open); };
  }

  // product bar: one link per section that rendered (data-nav), the section in view highlighted
  const nav = $(".p-links");
  if (nav) {
    nav.innerHTML = $$("[data-nav][id]").map((s) => `<a href="#${s.id}">${esc(s.dataset.nav)}</a>`).join("");
    const links = $$("a", nav);
    const spy = () => {
      let cur = null;
      for (const a of links) if ($(a.getAttribute("href")).getBoundingClientRect().top <= 160) cur = a;
      links.forEach((a) => (a === cur ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    };
    addEventListener("scroll", spy, { passive: true }); spy();
    const titles = new Set(), tio = new IntersectionObserver((es) => {
      for (const x of es) x.isIntersecting ? titles.add(x.target) : titles.delete(x.target);
      $(".p-nav").classList.toggle("named", !titles.size);
    }, { rootMargin: "-70px 0px 0px 0px" });
    ["#name", "#buy-name"].forEach((s) => $(s) && tio.observe($(s)));
  }
}

// scroll story: the stage is sticky; scroll progress switches the step copy and crossfades the photos
function story() {
  const sec = $(".showcase"); if (!sec) return;
  const lis = $$("#sc-steps li"), photos = $$("#sc-model img"), segs = $$("#sc-bar i"), count = $(".sc-count"), meter = $("#sc-h");
  const busy = $("#sc-load"), say = (t) => { if (busy && busy.textContent !== t) Object.assign(busy, { textContent: t, hidden: !t }); }; // a slow photo says so
  photos.forEach((img) => img.addEventListener("load", () => update(), { once: true }));
  const last = lis.length - 1, lo = +sec.dataset.min, hi = +sec.dataset.max, pad = (n) => String(n).padStart(2, "0");
  const update = () => {
    const r = sec.getBoundingClientRect();
    if (r.top < innerHeight * 2 && photos[0]?.loading === "lazy") photos.forEach((img) => (img.loading = "eager"));
    const k = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))), at = Math.min(last, Math.floor(k * lis.length));
    lis.forEach((li, i) => li.classList.toggle("on", i === at));
    photos.forEach((img, i) => (img.classList.toggle("on", i === at), img.style.setProperty("--f", Math.min(1, Math.max(0, k * lis.length - i)))));
    if (meter && hi > lo) meter.textContent = Math.round(lo + (hi - lo) * Math.min(1, Math.max(0, (k - 0.18) / 0.4)));
    segs.forEach((s, i) => s.style.setProperty("--f", Math.min(1, Math.max(0, k * lis.length - i))));
    if (count) count.textContent = `${pad(at + 1)} / ${pad(lis.length)}`;
    say(r.top < innerHeight && photos[at] && !photos[at].complete ? "Memuat foto…" : "");
  };
  addEventListener("scroll", update, { passive: true }); update();
}

function gallery() {
  const g = $("#galeri"); if (!g) return;
  g.addEventListener("click", (e) => { if (e.target.closest(".g-all")) $("img", g).click(); });
  const cnt = g.nextElementSibling, pad = (n) => String(n).padStart(2, "0");
  const draw = () => { // phones: which photo of the swipe row is in view
    const figs = g.querySelectorAll("figure"); if (!figs.length || !cnt) return;
    const i = g.scrollLeft >= g.scrollWidth - g.clientWidth - 2 ? figs.length - 1 : Math.round(g.scrollLeft / (figs[0].offsetWidth + 2));
    cnt.innerHTML = [...figs].map((_, k) => `<i${k <= i ? ' class="on"' : ""}></i>`).join("") + `<b>${pad(i + 1)} / ${pad(figs.length)}</b>`;
  };
  g.addEventListener("scroll", draw, { passive: true }); draw();
}

// "Muat di ruangan Anda?": footprint + clearance in front, either way round
function fit() {
  const f = $(".p-fit"); if (!f) return;
  const w = +f.dataset.w, d = +f.dataset.d, front = +f.dataset.front, out = $(".verdict", f);
  f.addEventListener("input", () => {
    const rw = +f.rw.value, rd = +f.rd.value;
    out.hidden = !(rw && rd); if (out.hidden) return;
    const fits = (a, b) => (w <= a && d + front <= b) || (d + front <= a && w <= b);
    const tight = !fits(rw, rd) && ((w <= rw && d <= rd) || (d <= rw && w <= rd));
    out.className = "verdict" + (fits(rw, rd) ? "" : tight ? " warn" : " bad");
    out.textContent = fits(rw, rd) ? `Muat, termasuk ${front ? `${front} cm ruang gerak di depan` : "seluruh tapaknya"}.`
      : tight ? `Tapaknya muat, tetapi ruang gerak di depan kurang dari ${front} cm.` : `Tidak muat: butuh ${w} × ${d + front} cm.`;
  });
}

// Product video (hero loop + film): plays MUTED while on screen; sound only when the visitor asks for it.
// Nothing downloads before it is wanted: the hero loop waits for the page to finish loading, a film for the visitor to
// stop at it, and posters are lazy images (no <video poster>). calm (reduced motion / data saver / 2G-3G): photo only.
// Mirrors proto/app.js.
const calm = () => reduced() || navigator.connection?.saveData || /2g|3g/.test(navigator.connection?.effectiveType);
const afterLoad = (fn) => (document.readyState === "complete" ? fn() : addEventListener("load", fn, { once: true }));
const ICO = { play: '<path d="M8 5v14l11-7z"/>', pause: '<path d="M9 5v14M15 5v14"/>',
  off: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9.5 4 5m0-5-4 5"/>', on: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', shrink: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>' };
const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
// Runs a player ({ play, pause }) while el is half on screen, starting only after it has stayed there 0.7 s (scrolling
// past downloads nothing). The button's pause holds until the visitor plays again; scrolling away only pauses until it
// is back. Returns "make sure it plays".
function playable(el, pl, btn, name) {
  let held = calm(), on = false;
  const set = (run) => { on = run; run ? pl.play() : pl.pause(); btn.innerHTML = svg(run ? "pause" : "play"); btn.setAttribute("aria-label", `${run ? "Jeda" : "Putar"} ${name}`); };
  btn.hidden = false; set(false);
  btn.onclick = () => { held = on; set(!on); };
  let t;
  new IntersectionObserver(([e]) => { clearTimeout(t); if (!held) e.isIntersecting ? (t = setTimeout(set, 700, true)) : on && set(false); }, { threshold: .5 }).observe(el);
  return () => on || btn.click();
}
// YouTube without YouTube's look: the iframe is made on the first play, muted, no controls, no pointer events (CSS);
// our buttons drive it through the player's postMessage commands.
// ponytail: commands in the first second after creation can be lost; add the IFrame API's onReady handshake if that shows.
function youtube(id, box, name) {
  let f, muted = true;
  const cmd = (func) => f?.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
  return {
    play() {
      if (f) return cmd("playVideo");
      f = Object.assign(document.createElement("iframe"), { title: `Film ${name}`, allow: "autoplay; encrypted-media; picture-in-picture", tabIndex: -1,
        src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=${+muted}&controls=0&playsinline=1&loop=1&playlist=${id}&rel=0&enablejsapi=1` });
      box.prepend(f);
    },
    pause: () => cmd("pauseVideo"),
    mute: (m) => { muted = m; cmd(m ? "mute" : "unMute"); },
  };
}
function video() {
  const own = (v) => ((v.muted = true), (v.playsInline = true), v.addEventListener("playing", () => v.classList.add("on"), { once: true }), // fades in over the photo / poster
    { play: () => v.play().catch(() => {}), pause: () => v.pause(), mute: (m) => (v.muted = m) });
  const hv = $(".p-hero video");
  if (hv && calm()) hv.remove();
  else if (hv) afterLoad(() => playable(hv, own(hv), $("#hero-play"), "video latar"));
  const fs = $("#film"); if (!fs) return;
  const pl = fs.dataset.yt ? youtube(fs.dataset.yt, fs, $("#name")?.textContent || "") : own($("video", fs));
  const run = playable(fs, pl, $("#film-play"), "film"), snd = $("#film-sound");
  let muted = true;
  const label = () => (snd.innerHTML = `${svg(muted ? "off" : "on")}<span>${muted ? "Nyalakan suara" : "Matikan suara"}</span>`);
  snd.onclick = () => { muted = !muted; pl.mute(muted); label(); if (!muted) run(); }; // sound on also starts a paused film
  label();
  // full screen = the whole band, so our buttons stay; iPhone has no element full screen, so its own player there.
  // Phones turn to landscape where the browser allows it (Android Chrome); iPhone's player turns with the phone.
  const full = $("#film-full"), fv = $("video", fs);
  full.hidden = !(document.fullscreenEnabled || fv?.webkitEnterFullscreen);
  const fsIcon = () => { const on = document.fullscreenElement === fs; full.innerHTML = svg(on ? "shrink" : "expand"); full.setAttribute("aria-label", on ? "Keluar dari layar penuh" : "Layar penuh"); };
  full.onclick = () => {
    if (document.fullscreenElement) return document.exitFullscreen();
    run();
    if (!document.fullscreenEnabled) return fv.webkitEnterFullscreen();
    fs.requestFullscreen().then(() => screen.orientation?.lock?.("landscape")).catch(() => {}); // desktop: lock rejects, ignored
  };
  document.addEventListener("fullscreenchange", () => { fsIcon(); if (!document.fullscreenElement) screen.orientation?.unlock?.(); });
  fsIcon();
}

function downloads() {
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-spec-pdf]")) {
      document.body.classList.add("print-spec"); // print CSS keeps only the spec sheet; "Simpan sebagai PDF" in the dialog
      addEventListener("afterprint", () => document.body.classList.remove("print-spec"), { once: true });
      print();
    }
    const m = e.target.closest("[data-model-open]");
    if (m) { // model-viewer (Shopify's 3D library) loads only now
      const stage = m.closest("[data-model]");
      if (!customElements.get("model-viewer")) document.head.append(Object.assign(document.createElement("script"), { type: "module", src: "https://ajax.googleapis.com/ajax/libs/model-viewer/4.1.0/model-viewer.min.js" }));
      stage.replaceChildren($("template", stage).content.cloneNode(true));
      const pill = Object.assign(document.createElement("p"), { className: "load-pill", role: "status", textContent: "Memuat model 3D…" });
      stage.append(pill);
      $("model-viewer", stage)?.addEventListener("load", () => (pill.hidden = true)); // progress can stop short of 100%
      $("model-viewer", stage)?.addEventListener("progress", (ev) => { pill.textContent = ev.detail.totalProgress >= .97 ? "Menyiapkan tampilan 3D…" : `Memuat model 3D… ${Math.round(ev.detail.totalProgress * 100)}%`; pill.hidden = ev.detail.totalProgress >= 1; });
    }
  });
}

/* --- room set: the whole set in one /cart/add.js call; its plan becomes the cart's room plan --- */
function roomSet() {
  const btn = $("[data-buy-set]"), set = JSON.parse($("#room-set")?.textContent || "null");
  if (!btn || !set) return;
  btn.addEventListener("click", async () => {
    let old = null; try { old = JSON.parse(sessionStorage.getItem("plan")); } catch {}
    const replace = !old?.items?.length || confirm("Ganti denah di keranjang dengan denah set ini?");
    btn.disabled = true;
    try { await cartAdd(set.items); } finally { btn.disabled = false; }
    if (replace) {
      const rid = () => Math.random().toString(36).slice(2, 8);
      const pl = { w: set.w, d: set.d, cuts: [], items: (set.plan || []).map(([h, x, y, r = 0]) => ({ uid: rid(), h, x, y, r })), seen: cartQtyByHandle() };
      try { sessionStorage.setItem("plan", JSON.stringify(pl)); } catch {}
    }
    openDrawer("cart", btn);
  });
}

/* --- consultation form: attach the cart, a Rekomendasi pick (?hs=&n=) or the room plan --- */
function b2b() {
  const form = $("#b2b"), box = $("#attach"); if (!form || !box) return;
  const qs = new URLSearchParams(location.search);
  const pick = (qs.get("hs") || "").split(",").filter(Boolean).map((h) => `${Math.max(1, +qs.get("n") || 1)} × ${h}`);
  const lines = pick.length ? pick : N.cart.items.map((i) => `${i.quantity} × ${i.product_title}${i.product_has_only_default_variant ? "" : ` (${i.variant_title})`}`);
  let pl = null; try { pl = JSON.parse(sessionStorage.getItem("plan")); } catch {}
  // a product only partly on the plan says how many are drawn ("6 × Kursi (4 di denah)"); the "Lihat denah" link carries the layout
  if (!pick.length && pl?.items?.length) {
    const drawn = {}, done = new Set(); pl.items.forEach((o) => (drawn[o.h] = (drawn[o.h] || 0) + 1));
    const qty = {}; N.cart.items.forEach((i) => (qty[i.handle] = (qty[i.handle] || 0) + i.quantity));
    N.cart.items.forEach((i, k) => {
      const h = i.handle, n = drawn[h] || 0;
      if (done.has(h) || !(h in (pl.seen || {}) || pl.sz?.[h]) || n >= qty[h]) return; done.add(h);
      lines[k] += qty[h] === i.quantity ? ` (${n} di denah)` : ` (${n} dari ${qty[h]} di denah)`;
    });
  }
  const plan = pl?.items?.length ? `denah ${pl.w} × ${pl.d} cm${pl.cuts?.length ? " (tidak persegi)" : ""}` : "";
  const what = [lines.length ? `${pick.length ? "pilihan Rekomendasi Produk" : "isi keranjang"} (${lines.length} baris)` : "", plan && "denah ruangan"].filter(Boolean).join(" dan ");
  box.hidden = !what;
  $("span", box).textContent = `Sertakan ${what}`;
  // ponytail: the planner page is assumed to be /pages/perencana (CONTENT-MODEL); add a theme setting if Rexus renames it
  const code = pl?.items?.length ? [`${pl.w}x${pl.d}`, ...(pl.cuts || []).map((c) => "~" + [c.x, c.y, c.w, c.d].map(Math.round)), ...pl.items.map((o) => [o.h, Math.round(o.x), Math.round(o.y), o.r || 0])].join(";") : "";
  const link = code && `Lihat denah: ${location.origin}/pages/perencana?denah=${encodeURIComponent(code)}`;
  // preview: sizes come with the plan (planSet in nera-tools.js) or from the cart's products
  const size = (h) => pl.sz?.[h] || (N.products[h] && [N.products[h].w, N.products[h].d, N.products[h].kind === "desk" ? "desk" : "chair"]);
  if (code) box.insertAdjacentHTML("afterend", `<div class="attach-preview" hidden><svg class="pl-mini" viewBox="-4 -4 ${pl.w + 8} ${pl.d + 8}" role="img" aria-label="Denah ${pl.w} × ${pl.d} cm"><defs><pattern id="pl-mini-hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke="#bdb4a7" stroke-width="3"/></pattern></defs><rect class="pl-room" width="${pl.w}" height="${pl.d}"/>${(pl.cuts || []).map((c) => `<rect class="cut" x="${+c.x}" y="${+c.y}" width="${+c.w}" height="${+c.d}"/>`).join("")}${pl.items.map((o) => { const s = size(o.h); if (!s) return ""; const [w, d] = o.r % 2 ? [s[1], s[0]] : s; return `<rect class="${esc(s[2] || "")}" x="${+o.x}" y="${+o.y}" width="${+w}" height="${+d}"/>`; }).join("")}</svg></div>`);
  const sync = () => {
    const on = $("[data-attach]", box).checked, prev = $(".attach-preview", form);
    if (prev) prev.hidden = !on;
    $("[data-attach-value]", form).value = on ? [...lines, plan, link].filter(Boolean).join("; ") : "";
  };
  form.addEventListener("change", sync); sync();
  form.addEventListener("submit", (e) => {
    $$("small.err", form).forEach((x) => x.remove());
    const bad = $$("[required]", form).filter((el) => !el.checkValidity());
    bad.forEach((el) => { el.setAttribute("aria-invalid", "true"); el.closest("label").insertAdjacentHTML("beforeend", `<small class="err">${el.validity.valueMissing ? (el.type === "checkbox" ? "Centang untuk melanjutkan." : "Wajib diisi.") : el.validity.typeMismatch ? "Format email tidak valid, mis. nama@perusahaan.co.id." : el.validity.patternMismatch ? "Masukkan 8–20 digit, mis. +62 812 3456 7890." : "Periksa isian ini."}</small>`); });
    if (bad[0]) { e.preventDefault(); bad[0].focus(); return; }
    sync();
  });
}

/* --- warranty: format check, then hand off to Rexus's warranty system (?barcode=) --- */
function warranty() {
  const form = $("#warranty"), out = $("#w-out"); if (!form) return;
  let confirmed = false;
  form.addEventListener("submit", (e) => {
    const code = form.barcode.value.trim().toUpperCase().replace(/\s+/g, "");
    form.barcode.value = code;
    out.hidden = false;
    if (!form.dataset.url) { e.preventDefault(); out.textContent = "Alamat sistem garansi belum diatur di tema."; return; }
    const url = form.dataset.url + (form.dataset.url.includes("?") ? "&" : "?") + "barcode=" + encodeURIComponent(code);
    // Current Rexus format: REX + 2-digit year + 12 chars (no 0/O/1/I/L). Legacy formats exist too.
    e.preventDefault(); // a GET form would drop a query string already in the URL setting
    if (/^REX\d{2}[A-HJKMNP-Z2-9]{12}$/.test(code) || confirmed) {
      out.classList.remove("warn");
      out.innerHTML = `<p>Anda diarahkan ke sistem garansi Rexus. Tidak terbuka? <a href="${esc(url)}" target="_blank" rel="noopener">Buka di sini</a>.</p>`;
      open(url, "_blank", "noopener"); return;
    }
    out.classList.add("warn"); // "not recognised" in amber, not the green of a valid code
    out.innerHTML = `<p>Format kode tidak dikenali. Kode garansi diawali <b>REX</b> (17 karakter). Kode lama dengan format lain tetap bisa diproses — <a href="${esc(url)}" target="_blank" rel="noopener">lanjutkan saja</a> atau hubungi layanan pelanggan.</p>`;
    confirmed = true;
  });
}

// back to top: past 1.5 screens, shown while scrolling up or at the footer
function toTop() {
  const b = $(".to-top"); if (!b) return;
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY, atEnd = y + innerHeight >= document.documentElement.scrollHeight - 240;
    if (Math.abs(y - lastY) < 8 && !atEnd) return;
    b.classList.toggle("on", y > innerHeight * 1.5 && (y < lastY || atEnd));
    lastY = y;
  }, { passive: true });
  b.addEventListener("click", () => scrollTo({ top: 0 }));
}

// "Produk lain": Shopify's related products replace the fallback list (the shop's first products) when there are any
function related() {
  const g = $("[data-reco-url]"); if (!g) return;
  const skip = g.dataset.skip.split(",");
  fetch(g.dataset.recoUrl).then((r) => (r.ok ? r.text() : "")).then((t) => {
    const cards = $$("[data-h]", new DOMParser().parseFromString(t, "text/html")).filter((c) => !skip.includes(c.dataset.h)).slice(0, 4);
    if (cards.length) g.replaceChildren(...cards.map((c) => c.firstElementChild));
  }).catch(() => {});
}

$$("[data-autosubmit]").forEach((s) => s.addEventListener("change", () => s.form.submit()));
// Inspirasi ruang: room-type pills show only that type's tiles (as proto projects())
$("#insp-filter")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-t]"); if (!b) return;
  $$("[data-t]", e.currentTarget).forEach((x) => x.setAttribute("aria-pressed", x === b));
  $$(".m-tile").forEach((x) => (x.hidden = Boolean(b.dataset.t) && x.dataset.type !== b.dataset.t));
});
// category tabs are links now (one page per category): on a phone the current one (Aksesori) can sit past the edge
const curTab = $(".cat-tabs [aria-current]");
if (curTab) curTab.parentElement.scrollLeft += Math.max(0, curTab.getBoundingClientRect().right - curTab.parentElement.getBoundingClientRect().right + 16);

related(); product(); story(); gallery(); video(); fit(); downloads(); roomSet(); warranty(); toTop();
cartFetch().then(b2b).catch(() => b2b());
if ($("[data-finder]") || $("#planner")) tools();
})();
