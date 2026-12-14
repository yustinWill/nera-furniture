/* Nera theme — Rekomendasi Produk + room planner (CONTENT-MODEL §5: logic that stays in code).
   Ported from proto/app.js. Products = window.NERA.products (printed by Liquid); cart = Ajax Cart API via nera.js.
   Loaded on page "rekomendasi", page "perencana", and when the cart's room plan is opened. */
(() => {
const { $, $$, esc, rp, pimg: img, byH: byHandle, cartLines, cartQtyByHandle, cartAdd, cartUpdate, openDrawer, closeDrawer, toast } = window.Nera;
const TYPE = { desk: "desk", table: "table", coffee: "table", storage: "storage", lamp: "accessory" };
const byH = (h) => { const p = byHandle(h); if (p && !p.type) p.type = TYPE[p.kind] || "chair"; return p; };
const ALL = () => Object.keys(window.NERA.products).map(byH);
const floorItem = (p) => p && p.type !== "accessory" && p.w > 0 && p.d > 0;
const pimg = (p, w = 600, sizes = "64px", u = p.imgs[0]) => img(u, w, sizes, 1, p.name);
const firstVariant = (p) => p.variants.find((v) => v.a) || p.variants[0];
const addTo = (h, qty, variant) => { const p = byH(h); return p ? cartAdd([{ id: (variant || firstVariant(p)).id, quantity: qty }]) : Promise.resolve(); };
const cartQty = (h) => cartQtyByHandle()[h] || 0;

/* Ergonomic approximations from body height (cm). ponytail: rule-of-thumb ratios, replace with Rexus' own
   ergonomics table before launch (open question for the client). */
const ergo = (H) => ({ seated: Math.round(H * 0.42), standing: Math.round(H * 0.63), seat: Math.round(H * 0.26) });

/* ================= room planner ================= */
// ponytail: generic clearance in front of an item (desk = chair + user, lounge = legs). Rexus' planners to confirm.
const FRONT = { desk: 90, lounge: 45 };
const SHAPES = [
  ["Persegi panjang", () => []],
  ["Bentuk L", (w, d) => [[snap5(w * 0.55), 0, w - snap5(w * 0.55), snap5(d * 0.45)]]],
  ["Bentuk U", (w, d) => [[snap5(w / 3), 0, snap5(w / 3), snap5(d * 0.5)]]],
];
const SWATCH = [["Krem", "#e7dfd3"], ["Kayu", "#c9b293"], ["Abu-abu", "#bfc5c9"], ["Biru", "#a9bfd6"], ["Hijau", "#b3c7a5"], ["Terakota", "#dfae95"]];
const planGet = () => {
  let v = null; try { v = JSON.parse(sessionStorage.getItem("plan")); } catch {}
  if (!v || !Array.isArray(v.items)) v = { w: 400, d: 300, items: [] };
  v.cuts ||= [];
  v.items = v.items.filter((x) => byH(x.h)); // a product this page has no data for is left out of the drawing
  return v;
};
const planSet = (v) => { v.sz = Object.fromEntries(v.items.map((o) => { const p = byH(o.h), z = sized(o.h); return [o.h, [z.w, z.d, p.type]]; })); try { sessionStorage.setItem("plan", JSON.stringify(v)); } catch {} };
const rid = () => Math.random().toString(36).slice(2, 8);
// plan <-> link code, so sales can reopen the exact plan from the quote email (Shopify's form sends text only)
const planCode = (pl) => [`${pl.w}x${pl.d}`, ...pl.cuts.map((c) => "~" + [c.x, c.y, c.w, c.d].map(Math.round)), ...pl.items.map((o) => [o.h, Math.round(o.x), Math.round(o.y), o.r || 0])].join(";");
const planFromCode = (s) => {
  const [wd, ...t] = String(s).split(";"), [w, d] = wd.split("x").map(Number), n = (x) => x.split(",").map(Number);
  if (!(w > 0 && d > 0)) return null;
  const cuts = t.filter((x) => x[0] === "~").map((x) => { const [cx, cy, cw, cd] = n(x.slice(1)); return { uid: rid(), x: cx, y: cy, w: cw, d: cd }; });
  const items = t.filter((x) => x[0] !== "~").map((x) => { const [h, ...v] = x.split(","), [ix, iy, r] = v.map(Number); return { uid: rid(), h, x: ix, y: iy, r: r || 0 }; });
  return { w, d, cuts: cuts.filter((c) => [c.x, c.y, c.w, c.d].every(Number.isFinite)), items: items.filter((o) => byH(o.h) && Number.isFinite(o.x) && Number.isFinite(o.y)) };
};
const snap5 = (v) => Math.round(v / 5) * 5;
// geometry: r = quarter turns; front of the item points down at r=0, then left, up, right
// footprint of the variant in the cart (variant width_cm/depth_cm), else the product's
// ponytail: a product bought in two sizes draws every box at its first cart line's size; keep the variant per box if that matters
const sized = (h) => { const p = byH(h), id = cartLines().find((l) => l.h === h)?.id, v = id && p.variants?.find((x) => x.id === id); return v?.w ? { w: v.w, d: v.d || p.d } : p; };
const foot = (it) => { if (!it.h) return { x: it.x, y: it.y, w: it.w, h: it.d }; const p = sized(it.h); return { x: it.x, y: it.y, w: it.r % 2 ? p.d : p.w, h: it.r % 2 ? p.w : p.d }; };
function zone(it) {
  const c = it.h && FRONT[byH(it.h).kind], f = foot(it);
  if (!c) return null;
  return [{ x: f.x, y: f.y + f.h, w: f.w, h: c }, { x: f.x - c, y: f.y, w: c, h: f.h }, { x: f.x, y: f.y - c, w: f.w, h: c }, { x: f.x + f.w, y: f.y, w: c, h: f.h }][it.r];
}
const hit = (a, b, m = 0) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;
const inside = (a, pl) => a.x >= 0 && a.y >= 0 && a.x + a.w <= pl.w && a.y + a.h <= pl.d;
const isChair = (it) => byH(it.h).type === "chair";

const SEAT_AT = { meeting: "table", lounge: "coffee" }; // chairs that gather round a table
// seats round table t for chair product p, facing it: both long sides middle-out (alternating sides), then the ends.
// g = the chair's legroom (FRONT): a lounge chair stays 45 cm off the coffee table, a meeting chair tucks in
function seats(t, p) {
  const g = FRONT[p.kind] || 0, f = foot(t), mid = (n) => [...Array(n).keys()].sort((a, b) => Math.abs(a - (n - 1) / 2) - Math.abs(b - (n - 1) / 2));
  const along = (len) => { const n = Math.max(1, Math.floor(len / (p.w + 10))); return mid(n).map((i) => Math.round((i + 0.5) * len / n - p.w / 2)); };
  const tb = along(f.w).flatMap((o) => [{ x: f.x + o, y: f.y - p.d - g, r: 0 }, { x: f.x + o, y: f.y + f.h + g, r: 2 }]);
  const lr = along(f.h).flatMap((o) => [{ x: f.x - p.d - g, y: f.y + o, r: 3 }, { x: f.x + f.w + g, y: f.y + o, r: 1 }]);
  return f.w >= f.h ? [...tb, ...lr] : [...lr, ...tb];
}

// a work chair goes into the first desk zone without a chair, facing the desk; anything else takes the first free spot
function place(pl, h) {
  const p = byH(h), it = { uid: rid(), h, x: 0, y: 0, r: 0 };
  if (p.kind === "task" || p.kind === "exec") {
    const desk = pl.items.find((d) => byH(d.h).kind === "desk" && !pl.items.some((c) => isChair(c) && hit(foot(c), zone(d))));
    if (desk) {
      const z = zone(desk); it.r = (desk.r + 2) % 4;
      const f = foot(it); it.x = snap5(z.x + (z.w - f.w) / 2); it.y = snap5(z.y + (z.h - f.h) / 2);
      return it;
    }
  }
  const at = SEAT_AT[p.kind];
  if (at) { // a meeting/lounge chair takes the first free seat round its kind of table
    const taken = [...pl.items.map(foot), ...pl.cuts.map(foot)];
    for (const t of pl.items.filter((o) => byH(o.h).kind === at))
      for (const s of seats(t, p)) { Object.assign(it, s); const f = foot(it); if (inside(f, pl) && !taken.some((b) => hit(f, b))) return it; }
    Object.assign(it, { x: 0, y: 0, r: 0 });
  }
  if (Object.values(SEAT_AT).includes(p.kind)) { // a table chairs gather round starts mid-room, when that spot is free
    const f = foot(it); Object.assign(it, { x: snap5((pl.w - f.w) / 2), y: snap5((pl.d - f.h) / 2) });
    const taken = [...pl.items.flatMap((o) => [foot(o), zone(o)]).filter(Boolean), ...pl.cuts.map(foot)], g = foot(it);
    if (inside(g, pl) && !taken.some((b) => hit(g, b, 10))) return it;
  }
  // 1st pass keeps every pull-out/walk zone clear; a crowded room falls back to any spot where the furniture itself does not touch
  for (const strict of [true, false]) {
    const taken = [...pl.items.flatMap((o) => (strict ? [foot(o), zone(o)] : [foot(o)]).filter(Boolean)), ...pl.cuts.map(foot)];
    for (let y = 0; y <= pl.d; y += 10) for (let x = 0; x <= pl.w; x += 10) {
      Object.assign(it, { x, y });
      const mine = (strict ? [foot(it), zone(it)] : [foot(it)]).filter(Boolean);
      if (mine.every((a) => inside(a, pl)) && !mine.some((a) => taken.some((b) => hit(a, b, strict ? 10 : 0)))) return it;
    }
  }
  return Object.assign(it, { x: 0, y: 0 });
}

// cart = what is available, plan = what is placed. pl.seen = the cart quantities the plan last followed.
function planFollowCart() {
  if (!sessionStorage.getItem("plan")) return;
  const pl = planGet(), first = !pl.seen, q = cartQtyByHandle(); let changed = first;
  pl.seen ||= {};
  ALL().filter(floorItem).forEach(({ h }) => {
    const n = q[h] || 0, mine = pl.items.filter((x) => x.h === h);
    const was = first ? Math.min(n, mine.length) : pl.seen[h] || 0;
    if (n > was) for (let i = 0; i < Math.min(n - was, 40); i++) { pl.items.push(place(pl, h)); changed = true; }
    if (n < was && mine.length > n) { const drop = new Set(mine.slice(n)); pl.items = pl.items.filter((x) => !drop.has(x)); changed = true; }
    if (pl.seen[h] !== n) { pl.seen[h] = n; changed = true; }
  });
  if (!changed) return;
  planSet(pl);
  document.dispatchEvent(new CustomEvent("planchange", { detail: null }));
}
document.addEventListener("cartchange", planFollowCart);

// SVG has no text wrapping: split the label into 1–3 lines, pick the split that allows the largest font
function boxLabel(t, f, max) {
  const words = t.split(/\s+/); let best = null;
  for (let L = 1; L <= Math.min(3, words.length); L++) {
    const target = Math.ceil(t.length / L), lines = [""];
    words.forEach((w) => { const cur = lines[lines.length - 1]; if (cur && (cur + " " + w).length > target && lines.length < L) lines.push(w); else lines[lines.length - 1] = cur ? cur + " " + w : w; });
    const size = Math.min(max, (f.w * 0.88) / (Math.max(...lines.map((l) => l.length)) * 0.56), (f.h * 0.85) / (lines.length * 1.2));
    if (!best || size > best.size) best = { lines, size };
  }
  const { lines, size } = best, y0 = f.h / 2 - ((lines.length - 1) * size * 1.2) / 2 + size * 0.35;
  return `<text font-size="${size}" text-anchor="middle">${lines.map((l, i) => `<tspan x="${f.w / 2}" y="${y0 + i * size * 1.2}">${esc(l)}</tspan>`).join("")}</text>`;
}

function planner(root, opts = {}) {
  let pl = planGet(), sel = null, menu = false, fresh = null;
  const cartMode = !!opts.cart, b2b = root.dataset.b2b || window.NERA.routes.b2b;
  // admin only (prototype: ?admin, theme: inside the theme editor): the plan as room_set metaobject fields
  const admin = !cartMode && root.dataset.admin !== undefined;
  const roomSet = () => {
    const ex = {}; cartLines().filter((x) => byH(x.h) && !floorItem(byH(x.h))).forEach((x) => (ex[x.h] = (ex[x.h] || 0) + x.qty));
    return { width_cm: pl.w, depth_cm: pl.d, plan: JSON.stringify(pl.items.map((o) => [o.h, Math.round(o.x), Math.round(o.y), o.r || 0])), extras: JSON.stringify(Object.entries(ex)) };
  };
  const TEMPLATES = (() => { try { return JSON.parse($("#planner-templates")?.textContent || "[]"); } catch { return []; } })()
    .map(([n, w, d, hs]) => [n, w, d, hs.filter((h) => floorItem(byH(h)))]);
  const num = (it) => pl.items.filter((o) => o.h === it.h).indexOf(it) + 1;
  const auto = (it) => byH(it.h).name + (pl.items.filter((o) => o.h === it.h).length > 1 ? ` ${num(it)}` : "");
  const tag = (it) => it.n || auto(it);
  const find = (uid) => [...pl.items, ...pl.cuts].find((x) => x.uid === uid);
  const fitCuts = () => pl.cuts.forEach((c) => { c.w = Math.min(c.w, pl.w); c.d = Math.min(c.d, pl.d); c.x = Math.max(0, Math.min(c.x, pl.w - c.w)); c.y = Math.max(0, Math.min(c.y, pl.d - c.d)); });

  root.innerHTML = `<div class="pl">
    <div class="pl-main">
      <fieldset class="pl-top"><legend>Ruangan</legend>
        <div class="pl-dims"><label class="field"><span>Panjang (cm)</span><input type="number" data-room="w" min="100" max="3000" step="10" inputmode="numeric"></label>
          <label class="field"><span>Lebar (cm)</span><input type="number" data-room="d" min="100" max="3000" step="10" inputmode="numeric"></label>
          <dl class="pl-stats pl-area"></dl></div>
        <div class="pills">${SHAPES.map(([n], i) => `<button type="button" class="pill" data-shape="${i}">${n}</button>`).join("")}<button type="button" class="pill" data-shape="col">+ Kolom / area tertutup</button></div>
      </fieldset>
      <div class="pl-stage"><svg class="pl-svg" role="group" aria-label="Denah ruangan, tampak atas"></svg><ol class="pl-nums"></ol>
        <div class="pl-pop" hidden></div>
        <div class="pl-help"><span>Seret untuk memindahkan · ketuk untuk opsi</span><span class="pl-key"><i class="k-cut"></i>Bukan lantai</span><span class="pl-key"><i class="k-zone"></i>Saran ruang gerak</span></div><button type="button" class="pl-big link-btn">Perbesar denah</button></div>
      <div class="verdict pl-verdict" role="status" aria-live="polite"></div>
    </div>
    <div class="pl-side">
      ${cartMode || !TEMPLATES.length ? "" : `<div class="pl-tpl"><p class="label">Mulai dari templat</p><div class="pills">${TEMPLATES.map(([n], i) => `<button type="button" class="pill" data-tpl="${i}">${esc(n)}</button>`).join("")}</div></div>`}
      <div class="pl-extra" hidden></div>
      ${admin ? `<div class="pl-admin"><p class="label">Admin: salin ke Room set</p>
        ${[["width_cm", "Panjang (cm)"], ["depth_cm", "Lebar (cm)"], ["plan", "Denah"], ["extras", "Barang tambahan"]].map(([k, n]) => `<div class="field"><span>${n} · ${k}</span>
          <span class="pl-copy"><input readonly data-copy="${k}" aria-label="${n}"><button type="button" class="link-btn" data-copy-btn="${k}">Salin</button></span></div>`).join("")}
        <p class="muted pl-admin-cut" hidden>Kolom dan area tertutup tidak ikut tersimpan: set ruangan selalu persegi panjang.</p></div>` : ""}
      <div class="pl-listwrap"><p class="label">${cartMode ? "Belum ada di denah" : "Isi keranjang"}</p><div class="pl-list"></div></div>
      ${cartMode ? "" : `<dl class="pl-stats pl-total"></dl>
      <div class="pl-cta"><button type="button" class="btn" data-pl-to="cart">Lihat keranjang</button>
        <a class="link-btn" href="${esc(b2b)}#form">Minta penawaran untuk denah ini</a>
        <button type="button" class="link-btn" data-pl-clear>Kosongkan</button></div>`}
    </div></div>`;
  const svg = $(".pl-svg", root);
  $$("[data-room]", root).forEach((el) => (el.value = pl[el.dataset.room]));

  function issues() {
    const out = [], bad = new Set(), soft = [], warn = new Set();
    const blocked = (r) => pl.cuts.some((c) => hit(r, foot(c)));
    pl.items.forEach((a, i) => {
      if (!inside(foot(a), pl)) { out.push(`${tag(a)} keluar dari ruangan`); bad.add(a.uid); }
      if (blocked(foot(a))) { out.push(`${tag(a)} berada di area tertutup`); bad.add(a.uid); }
      const z = zone(a);
      if (z && (!inside(z, pl) || blocked(z))) { soft.push(`Ruang di depan ${tag(a)} kurang dari ${FRONT[byH(a.h).kind]} cm`); warn.add(a.uid); }
      pl.items.forEach((b, k) => {
        if (k > i && hit(foot(a), foot(b))) { out.push(`${tag(a)} bertumpuk dengan ${tag(b)}`); bad.add(a.uid); bad.add(b.uid); }
        if (k !== i && z && !isChair(b) && hit(z, foot(b))) { soft.push(`Ruang di depan ${tag(a)} terpakai ${tag(b)}`); warn.add(a.uid); }
      });
    });
    return { out, bad, soft, warn };
  }

  const count = (h) => pl.items.filter((x) => x.h === h).length;
  const full = (h) => cartMode && count(h) >= cartQty(h);
  const row = (p) => {
    const n = count(p.h), q = cartQty(p.h);
    return `<div class="pl-row">${pimg(p, 120, "48px")}
      <div><span>${esc(p.name)}</span><br><span class="muted small">${!cartMode && n >= q ? `${sized(p.h).w} × ${sized(p.h).d} cm · ${rp(p.price)}` : n > q ? `${n} di denah · ${q} di keranjang` : `${n} dari ${q} di denah`}</span></div>
      <span class="stepper"><button type="button" data-pl-del="${p.h}" aria-label="Kurangi ${esc(p.name)} dari denah"${n ? "" : " disabled"}>−</button><output>${n}</output><button type="button" data-pl-add="${p.h}" aria-label="Tambah ${esc(p.name)} ke denah${cartMode || n < q ? "" : " dan keranjang"}"${full(p.h) ? " disabled" : ""}>+</button></span></div>`;
  };
  // full planner: the cart's floor items follow the plan; the other way round is planFollowCart
  // the plan never holds more than the cart: plan edits only GROW the cart (Duplikat, + when every unit is placed);
  // a box removed from the drawing stays in the cart ("1 dari 2 di denah"). Templates and Kosongkan set it exactly.
  let exact = false;
  const syncCart = () => {
    if (!window.NERA.cartLoaded) return; // before /cart.js answers, the empty cart here is not the visitor's
    const n = {}; pl.items.forEach((x) => (n[x.h] = (n[x.h] || 0) + 1));
    const q = cartQtyByHandle(), w = {}; ALL().filter(floorItem).forEach(({ h }) => (w[h] = exact ? n[h] || 0 : Math.max(n[h] || 0, q[h] || 0)));
    exact = false;
    const diff = ALL().filter(floorItem).filter(({ h }) => w[h] !== (q[h] || 0));
    if (!diff.length) return;
    const moved = diff.reduce((a, { h }) => a + Math.abs(w[h] - (q[h] || 0)), 0);
    const updates = {};
    diff.forEach((p) => { // keep the visitor's colour lines: trim from the first line on, add to the last one
      const lines = cartLines().filter((l) => l.h === p.h); let left = w[p.h];
      lines.forEach((l) => { const k = Math.min(l.qty, left); left -= k; if (k !== l.qty) updates[l.key] = k; });
      if (left) { const l = lines[lines.length - 1]; if (l) updates[l.key] = l.qty + left; else updates[firstVariant(p).id] = left; }
    });
    pl.seen = { ...pl.seen }; diff.forEach(({ h }) => (pl.seen[h] = w[h])); // saved by draw() before the cart answers
    // a template or Kosongkan moves many items at once: say so (a single + / − shows in the list and header already)
    cartUpdate(updates).then(() => moved > 1 && toast(`${((t) => (t ? `Keranjang diperbarui: ${t} item` : "Keranjang dikosongkan"))(window.NERA.cart.item_count)} · <button type="button" class="link-btn" data-open="cart">Lihat</button>`));
  };
  // the cart's accessories (lamps…): listed so the list shows the whole cart; read-only (they are not on the plan)
  const acc = () => (cartMode ? [] : window.NERA.cart.items.filter((i) => !floorItem(byH(i.handle))));
  const accRow = (i) => `<div class="pl-row">${i.image ? img(i.image, 120, "48px", 1, i.product_title) : "<span></span>"}<div><span>${esc(i.product_title)}${i.product_has_only_default_variant ? "" : ` · ${esc(i.variant_title)}`}</span><br><span class="muted small">Aksesori · tidak ditata di denah</span></div>
      <span class="small">${i.quantity} ×</span></div>`;
  if (!cartMode) document.addEventListener("cartchange", () => draw(true)); // an accessory changed in the cart
  let listSig = "";
  const extras = () => ALL().map((p) => [p, count(p.h) - cartQty(p.h)]).filter(([, n]) => n > 0);

  function draw(quiet) {
    if (!quiet && !cartMode) syncCart(); // first, so the list below shows the cart as it now is
    const W = pl.w, D = pl.d, fs = Math.max(W, D) / 42, pad = fs * 3, { out, bad, soft, warn } = issues();
    svg.setAttribute("viewBox", `${-pad} ${-pad} ${W + pad * 2} ${D + pad * 2.6}`);
    let s = "";
    for (let x = 50; x < W; x += 50) s += `<path class="pl-grid" d="M${x} 0V${D}"/>`;
    for (let y = 50; y < D; y += 50) s += `<path class="pl-grid" d="M0 ${y}H${W}"/>`;
    s += `<defs><pattern id="pl-hatch" width="${fs}" height="${fs}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="h-bg" width="${fs}" height="${fs}"/><path class="h-ln" d="M0 0V${fs}" stroke-width="${fs * 0.14}"/></pattern></defs>`;
    s += `<rect class="pl-room" width="${W}" height="${D}"/>`;
    pl.cuts.forEach((c) => (s += `<g class="pl-cut${sel === c.uid ? " sel" : ""}" data-uid="${c.uid}" tabindex="0" role="button" aria-haspopup="dialog"
      aria-label="Area tertutup ${c.w} × ${c.d} cm, posisi ${c.x}, ${c.y} cm" transform="translate(${c.x} ${c.y})"><rect class="body" width="${c.w}" height="${c.d}"/></g>`));
    s += `<text x="${W / 2}" y="${-fs * 0.9}" font-size="${fs}" text-anchor="middle">${W} cm</text>`;
    s += `<text transform="translate(${-fs * 0.9} ${D / 2}) rotate(-90)" font-size="${fs}" text-anchor="middle">${D} cm</text>`;
    s += `<path class="pl-scale" d="M0 ${D + fs * 1.6}h100"/><text x="106" y="${D + fs * 1.95}" font-size="${fs * 0.8}">1 m</text>`;
    pl.items.forEach((it) => { const z = zone(it); if (z) s += `<rect class="pl-zone${warn.has(it.uid) ? " warn" : ""}" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}"/>`; });
    const kinds = [...new Set(pl.items.map((o) => o.h))]; // phones: names do not fit, so one number per product, named in .pl-nums
    pl.items.forEach((it) => {
      const p = byH(it.h), f = foot(it);
      s += `<g class="pl-item ${p.type}${bad.has(it.uid) ? " bad" : ""}${sel === it.uid ? " sel" : ""}${fresh?.uid === it.uid && performance.now() - fresh.t < 1400 ? `" style="--t:${fresh.t - performance.now()}ms` : ""}" data-uid="${it.uid}" tabindex="0" role="button" aria-haspopup="dialog"
        aria-label="${esc(tag(it))}, ${esc(p.name)}, posisi ${it.x}, ${it.y} cm${it.r ? `, diputar ${it.r * 90}°` : ""}" transform="translate(${f.x} ${f.y})"${it.c ? ` style="--c:${it.c}"` : ""}>
        <rect class="body" width="${f.w}" height="${f.h}"/>${boxLabel(tag(it), f, fs * 0.7)}<text class="pl-no" font-size="${Math.min(f.w * 0.9, f.h * 0.6)}" x="${f.w / 2}" y="${f.h / 2 + Math.min(f.w * 0.9, f.h * 0.6) * 0.35}" text-anchor="middle">${kinds.indexOf(it.h) + 1}</text></g>`;
    });
    svg.innerHTML = s;
    $(".pl-nums", root).innerHTML = kinds.map((h, i) => `<li><b>${i + 1}</b>${esc(byH(h).name)} × ${count(h)}</li>`).join("");

    const shown = ALL().filter((p) => floorItem(p) && (!cartMode || count(p.h) < cartQty(p.h)));
    $(".pl-listwrap", root).hidden = cartMode && !shown.length;
    const sig = shown.map((p) => `${p.h}${count(p.h)}/${cartQty(p.h)}`).join() + acc().map((i) => i.key + i.quantity).join();
    if (sig !== listSig) { // rebuild only when a count changes, keeping keyboard focus on the same stepper
      listSig = sig;
      const f = document.activeElement?.closest?.(".pl-list button"), key = f && (f.dataset.plAdd ? `[data-pl-add="${f.dataset.plAdd}"]` : `[data-pl-del="${f.dataset.plDel}"]`);
      // full planner: the list IS the cart. Floor items (on the plan) first, then accessories, which are not placed
      const rows = cartMode ? shown : shown.filter((p) => count(p.h) || cartQty(p.h));
      const at = (h) => { const i = window.NERA.cart.items.findIndex((i) => i.handle === h); return i < 0 ? Infinity : i; }; // list in cart order, accessories in their place
      $(".pl-list", root).innerHTML = [...rows.map((p) => [at(p.h), row(p)]), ...acc().map((x) => [at(x.handle), accRow(x)])].sort((a, b) => a[0] - b[0]).map((r) => r[1]).join("")
        || `<p class="muted small">${cartMode ? "Keranjang kosong. Tambahkan produk ke keranjang untuk menatanya di sini." : `Keranjang masih kosong. Pilih templat, atau tambahkan produk dari <a href="/collections/all">halaman produk</a>.`}</p>`;
      if (key) $(key, root)?.focus();
    }
    // ponytail: overlapping blocked areas are subtracted twice; fine for a planning aid
    const area = (W * D - pl.cuts.reduce((a, c) => a + c.w * c.d, 0)) / 1e4;
    const total = window.NERA.cart.total_price / 100; // the cart's (in cents), not the boxes' (a box can be off the plan)
    const stat = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
    $(".pl-area", root).innerHTML = stat("Luas lantai", `${area.toLocaleString("id-ID", { maximumFractionDigits: 1 })} m²`);
    if ($(".pl-total", root)) $(".pl-total", root).innerHTML = stat("Total keranjang", rp(total));
    // empty cart: no "Rp 0" total and no button to an empty drawer (prices are never 0, so total 0 = empty cart)
    $$(".pl-total, [data-pl-to]", root).forEach((el) => (el.hidden = !total));
    $$(".pl-cta a, [data-pl-clear]", root).forEach((el) => (el.hidden = !pl.items.length)); // no quote for an empty plan, nothing to empty
    const v = $(".pl-verdict", root), tips = cartMode ? [] : soft;
    const li = (l, n) => `<ul>${l.slice(0, n).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
    v.className = "verdict pl-verdict" + (out.length ? " bad" : tips.length ? " warn" : "");
    v.innerHTML = !pl.items.length ? (cartMode ? "Denah kosong. Tambahkan produk ke keranjang." : "Denah kosong. Tambahkan produk atau mulai dari templat.")
      : (out.length ? `<b>${out.length} hal perlu diperiksa</b>${li(out, 6)}` : `<b>Semua ${pl.items.length} item muat.</b>`)
        + (tips.length ? `<p class="small" style="margin:8px 0 0">Saran ruang gerak (boleh diabaikan):</p>${li(tips, 4)}` : "");
    const it = menu && find(sel), pop = $(".pl-pop", root);
    pop.hidden = !it;
    if (it) {
      const p = it.h && byH(it.h), g = svg.querySelector(`[data-uid="${it.uid}"]`).getBoundingClientRect(), st = pop.parentElement.getBoundingClientRect();
      pop.innerHTML = !p ? `<p><b>Area tertutup</b><br><span class="muted small">Dinding, kolom atau ruang lain. Seret untuk memindahkan.</span></p>
        <div class="pl-2"><label class="field"><span>Panjang (cm)</span><input type="number" data-cut="w" min="10" max="${pl.w}" step="5" inputmode="numeric" value="${it.w}"></label>
        <label class="field"><span>Lebar (cm)</span><input type="number" data-cut="d" min="10" max="${pl.d}" step="5" inputmode="numeric" value="${it.d}"></label></div>
        <div class="pl-pop-act"><button type="button" data-act="r">Putar 90°</button><button type="button" data-act="x">Hapus</button></div>` : `<p><b>${esc(p.name)}</b><br><span class="muted small">${foot(it).w} × ${foot(it).h} cm</span></p>
        <label class="field pl-name"><span>Label</span><input type="text" data-name maxlength="40" value="${esc(tag(it))}" placeholder="${esc(auto(it))}"></label>
        <div class="pl-sw">${SWATCH.map(([n, c]) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="Warna ${n}" aria-pressed="${it.c === c}"></button>`).join("")}</div>
        <div class="pl-pop-act"><button type="button" data-act="r">Putar 90°</button><button type="button" data-act="d"${full(it.h) ? " disabled" : ""}>Duplikat</button><button type="button" data-act="x">Hapus</button></div>`;
      const below = g.bottom - st.top + 8, h = pop.offsetHeight;
      pop.style.left = Math.max(0, Math.min(st.width - pop.offsetWidth, g.left - st.left + g.width / 2 - pop.offsetWidth / 2)) + "px";
      pop.style.top = (below + h > st.height && g.top - st.top > h + 8 ? g.top - st.top - h - 8 : below) + "px";
    }
    if (cartMode) {
      const ex = extras(), box = $(".pl-extra", root);
      box.hidden = !ex.length;
      box.innerHTML = ex.length ? `<p>Ada di denah, belum di keranjang: ${ex.map(([p, n]) => `${n} × ${esc(p.name)}`).join(", ")}.</p>
        <div><button type="button" class="link-btn" data-extra="add">Tambahkan ke keranjang</button><button type="button" class="link-btn" data-extra="drop">Hapus dari denah</button></div>` : "";
    }
    if (admin) { const v = roomSet(); $$("[data-copy]", root).forEach((el) => (el.value = v[el.dataset.copy])); $(".pl-admin-cut", root).hidden = !pl.cuts.length; }
    if (!quiet) { planSet(pl); document.dispatchEvent(new CustomEvent("planchange", { detail: root })); }
  }
  document.addEventListener("planchange", (e) => {
    if (e.detail === root) return;
    pl = planGet(); sel = null; menu = false;
    $$("[data-room]", root).forEach((el) => (el.value = pl[el.dataset.room]));
    draw(true);
  });
  document.addEventListener("cartchange", () => draw(true)); // counts in the side list
  const redraw = (focus) => { draw(); if (focus && sel) svg.querySelector(`[data-uid="${sel}"]`)?.focus(); };

  const act = (a, it) => {
    if (!it) return;
    if (a === "r" && !it.h) { [it.w, it.d] = [it.d, it.w]; fitCuts(); return; }
    if (a === "d" && (!it.h || full(it.h))) return;
    if (a === "r") { const c = foot(it); it.r = (it.r + 1) % 4; const n = foot(it); it.x = snap5(c.x + (c.w - n.w) / 2); it.y = snap5(c.y + (c.h - n.h) / 2); }
    if (a === "d") { const c = place(pl, it.h); c.c = it.c; pl.items.push(c); sel = c.uid; }
    if (a === "x") { pl.items = pl.items.filter((o) => o !== it); pl.cuts = pl.cuts.filter((o) => o !== it); sel = null; menu = false; if (it.h) toast(`${esc(byH(it.h).name)} dihapus dari denah · tetap di keranjang`); }
  };

  // drag = move; a tap without movement opens the item menu (mouse and touch alike)
  let drag = null;
  const pt = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  svg.addEventListener("pointerdown", (e) => {
    const g = e.target.closest("[data-uid]"), it = g && find(g.dataset.uid);
    if (!it) { sel = null; menu = false; draw(); return; }
    const q = pt(e);
    drag = { it, dx: q.x - it.x, dy: q.y - it.y, sx: e.clientX, sy: e.clientY, moved: false, open: menu && sel === it.uid };
    svg.setPointerCapture(e.pointerId); e.preventDefault();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag || (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6)) return;
    if (!drag.moved) { drag.moved = true; sel = drag.it.uid; menu = false; }
    const q = pt(e), f = foot(drag.it);
    drag.it.x = Math.max(0, Math.min(Math.max(0, pl.w - f.w), snap5(q.x - drag.dx)));
    drag.it.y = Math.max(0, Math.min(Math.max(0, pl.d - f.h), snap5(q.y - drag.dy)));
    draw();
  });
  const end = () => { if (!drag) return; menu = !drag.moved && !drag.open; sel = drag.it.uid; drag = null; redraw(true); };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  document.addEventListener("pointerdown", (e) => { if (menu && !e.target.closest(".pl-stage")) { menu = false; draw(); } });
  root.addEventListener("click", (e) => { // phones: Perbesar = the plan full screen; Selesai = back to the pinned overview
    const b = e.target.closest(".pl-big"); if (!b) return;
    const on = b.closest(".pl-stage").classList.toggle("big"); b.textContent = on ? "Selesai" : "Perbesar denah"; document.body.classList.toggle("locked", on);
  });
  svg.addEventListener("keydown", (e) => {
    const it = find(e.target.closest("[data-uid]")?.dataset.uid);
    if (!it) return;
    sel = it.uid;
    const st = e.shiftKey ? 25 : 5, mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
    if (mv) { it.x += mv[0]; it.y += mv[1]; menu = false; }
    else if (e.key === "Enter" || e.key === " ") menu = !menu;
    else if (e.key === "Escape") menu = false;
    else if (e.key === "Delete" || e.key === "Backspace") act("x", it);
    else return;
    e.preventDefault(); redraw(true);
  });
  root.addEventListener("change", (e) => {
    const k = e.target.dataset.cut, c = k && find(sel);
    if (c) { c[k] = Math.max(10, snap5(+e.target.value || 10)); fitCuts(); draw(); return; }
    const it = e.target.matches("[data-name]") && pl.items.find((x) => x.uid === sel); if (!it) return;
    const v = e.target.value.trim(); it.n = v && v !== auto(it) ? v : undefined; draw();
  });
  root.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("[data-name], [data-cut]")) e.target.blur(); });
  root.addEventListener("input", (e) => {
    const k = e.target.dataset.room;
    if (k && +e.target.value >= 100) { pl[k] = Math.min(3000, Math.round(+e.target.value)); fitCuts(); draw(); }
  });
  root.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.copyBtn) { // clipboard API first; execCommand for the theme editor's iframe, else the text stays selected for Ctrl+C
      const inp = $(`[data-copy="${b.dataset.copyBtn}"]`, root); inp.value = roomSet()[b.dataset.copyBtn]; inp.select();
      const ok = await navigator.clipboard?.writeText(inp.value).then(() => true, () => false) || document.execCommand("copy");
      b.textContent = ok ? "Tersalin ✓" : "Tekan Ctrl+C"; setTimeout(() => (b.textContent = "Salin"), 1600); return;
    }
    const d = b.dataset, it = find(sel);
    if (d.shape === "col") { const c = { uid: rid(), x: snap5(pl.w / 2 - 20), y: snap5(pl.d / 2 - 20), w: 40, d: 40 }; pl.cuts.push(c); sel = c.uid; menu = true; }
    else if (d.shape) { pl.cuts = SHAPES[d.shape][1](pl.w, pl.d).map(([x, y, w, dd]) => ({ uid: rid(), x, y, w, d: dd })); sel = null; menu = false; }
    if (d.tpl) {
      const [, w, dd, hs] = TEMPLATES[d.tpl];
      if (pl.items.length && !confirm("Ganti denah dan isi keranjang dengan templat?")) return;
      exact = true; Object.assign(pl, { w, d: dd, items: [], cuts: [] }); [...hs].sort((a, b) => isChair({ h: a }) - isChair({ h: b })).forEach((h) => pl.items.push(place(pl, h))); /* tables first, so chairs can sit round them */ sel = null;
      $$("[data-room]", root).forEach((el) => (el.value = pl[el.dataset.room]));
    }
    if (d.plAdd && !full(d.plAdd)) { const n = place(pl, d.plAdd); pl.items.push(n); sel = n.uid; menu = false; fresh = { uid: n.uid, t: performance.now() }; }
    if (d.extra === "drop") extras().forEach(([p, n]) => pl.items.filter((x) => x.h === p.h).slice(-n).forEach((x) => (pl.items = pl.items.filter((o) => o !== x))));
    if (d.extra === "add") { // the boxes already exist: mark those units as followed first, so the cart change doesn't place them twice
      const ex = extras(); ex.forEach(([p, n]) => (pl.seen = { ...pl.seen, [p.h]: cartQty(p.h) + n })); planSet(pl);
      for (const [p, n] of ex) await addTo(p.h, n);
    }
    if (d.plDel) { const last = pl.items.filter((x) => x.h === d.plDel).pop(); if (last) act("x", last); }
    if (d.act) act(d.act, it);
    if (d.c && it) it.c = d.c;
    if (d.plTo) openDrawer("cart", b); // the cart already holds the plan
    if (d.plClear !== undefined && pl.items.length && confirm(cartMode ? "Kosongkan denah?" : "Kosongkan denah? Meja dan kursinya juga dihapus dari keranjang.")) { pl.items = []; sel = null; exact = !cartMode; }
    draw();
  });
  draw();
}

function openPlan() {
  // on the planner page the plan is already here: one plan view, so the cart panel can't remove a box the main planner then syncs away
  const main = $("#planner"); if (main) { closeDrawer(); main.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  const panel = $("#plan-panel"); if (!panel) return;
  if (!sessionStorage.getItem("plan")) planSet(planGet());
  planFollowCart();
  panel.hidden = false;
  if (!panel.dataset.ready) { panel.dataset.ready = 1; planner($("#cart-planner"), { cart: true }); }
}

/* ================= Rekomendasi Produk ================= */
/* Fit data lives on each product (metafields finder_slot / finder_style / finder_rank, height range, user heights,
   height_adjustable, width; variant width for sizes). The only rules in code are this table, to be signed off
   once by Rexus: */
const WIDTH = { laptop: 100, one: 120, two: 140 }; // desk width (cm) each setup needs; body ratios: ergo()
const SIT_STAND_FROM = ["mid", "long"];              // working hours that make sit-stand the first choice
const STYLE_TXT = { mesh: ["Mesh", "Sejuk dan ringan untuk kerja seharian"], kulit: ["Kulit", "Klasik, berkesan eksekutif"], kain: ["Kain", "Lembut dan hangat"] };
const LBL = { what: { set: "Set lengkap", chair: "Kursi saja", desk: "Meja saja" }, hours: { short: "< 4 jam", mid: "4–8 jam", long: "> 8 jam" },
  setup: { laptop: "Laptop", one: "1 monitor", two: "2+ monitor" } };
const byRank = (x, y) => (x.finder.rank ?? 99) - (y.finder.rank ?? 99) || x.price - y.price;
const slotPool = (slot) => ALL().filter((p) => p.finder?.slot === slot).sort(byRank);
// variant-level fit: variants with a width -> the smallest available one that is wide enough, else the widest
const deskSize = (p, need) => {
  const v = p.variants.filter((x) => x.w && x.a).sort((a, b) => a.w - b.w);
  return v.length ? v.find((x) => x.w >= need) || v.at(-1) : { w: p.w, d: p.d };
};
function finderPick(a) {
  const H = +a.height, e = ergo(H), wantAdj = SIT_STAND_FROM.includes(a.hours), need = WIDTH[a.setup];
  const covers = (d) => (d.adj ? e.seated >= d.min - 2 && e.standing <= d.max + 2 : Math.abs(e.seated - d.min) <= 3);
  const score = (d) => (d.adj === wantAdj) * 2 + (deskSize(d, need).w >= need);
  return {
    H, e, wantAdj, need,
    desks: a.what === "chair" ? [] : slotPool("desk").filter(covers).sort((x, y) => score(y) - score(x)),
    chairs: a.what === "desk" ? [] : slotPool("chair").filter((c) => H >= c.userMin && H <= c.userMax).sort((x, y) => (y.finder.style === a.style) - (x.finder.style === a.style)),
  };
}

// Side view in cm, the person facing the desk: the figure scales with the user's height, the furniture is real size.
function sideView(a, r = {}) {
  const H = +a.height, e = ergo(H), S = r.seat ?? e.seat, D = r.desk ?? e.seated, y = (h) => (-h).toFixed(1);
  const chairOn = a.what !== "desk", deskOn = a.what !== "chair", stand = deskOn && (r.adj ?? a.hours !== "short");
  const dim = (on) => (on ? "" : ' opacity=".22"');
  const sh = [30, S + 3 + 0.3 * H], el = [37, D - 1], hand = [37 + 0.15 * H, D - 1], knee = [34 + 0.245 * H, S + 3], hr = 0.055 * H;
  const back = a.style === "kulit" ? "currentColor" : a.style === "mesh" ? "url(#fx-mesh)" : "none";
  const L = (pts) => `<polyline points="${pts.map(([px, py]) => `${px.toFixed(1)},${y(py)}`).join(" ")}"/>`;
  const screens = deskOn ? { laptop: `<polyline points="114,${y(D)} 92,${y(D)} 87,${y(D + 19)}" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
    one: `<rect x="104" y="${y(D + 12)}" width="3" height="12"/><rect x="99" y="${y(D + 44)}" width="4" height="34" rx="1"/>`,
    two: `<rect x="104" y="${y(D + 12)}" width="3" height="12"/><rect x="109" y="${y(D + 44)}" width="4" height="34" rx="1" opacity=".45"/><rect x="99" y="${y(D + 44)}" width="4" height="34" rx="1"/>` }[a.setup] || "" : "";
  const tick = (h, t) => `<path d="M150 ${y(h)}h6" stroke="currentColor" stroke-width=".6"/><text x="159" y="${y(h - 2)}">${t}</text>`;
  return `<svg viewBox="-4 -160 222 168" role="img"><defs><pattern id="fx-mesh" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><path d="M0 0l2.4 2.4M2.4 0L0 2.4" stroke="currentColor" stroke-width=".35"/></pattern></defs>
    <path d="M-4 0h222" stroke="currentColor" stroke-width=".6"/>
    <g${dim(deskOn)} fill="currentColor">
      ${stand ? `<rect x="60" y="${y(e.standing)}" width="70" height="3" fill="none" stroke="currentColor" stroke-width=".6" stroke-dasharray="2 1.5"/>${tick(e.standing, `Berdiri ≈ ${e.standing} cm`)}` : ""}
      <rect x="60" y="${y(D)}" width="70" height="3"/>
      ${stand ? `<rect x="111" y="${y(40)}" width="8" height="38"/><rect x="112" y="${y(D - 3)}" width="6" height="${(D - 43).toFixed(1)}"/><rect x="96" y="-3" width="34" height="2.5"/>` : `<rect x="113" y="${y(D - 3)}" width="5" height="${(D - 3).toFixed(1)}"/>`}
      ${screens}
    </g>
    <g${dim(chairOn)} fill="currentColor">
      <rect x="8" y="${y(S + 58)}" width="6" height="52" rx="2.5" fill="${back}" stroke="currentColor" stroke-width=".8"/>
      <rect x="12" y="${y(S)}" width="44" height="6" rx="2.5"/><rect x="32" y="${y(S - 6)}" width="4" height="${(S - 14).toFixed(1)}"/>
      <path d="M12 ${y(7)}h46" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="-3" r="3"/><circle cx="56" cy="-3" r="3"/>
    </g>
    <g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="fx-person">
      ${L([sh, [33, S + 3], knee, [knee[0] + 2, 3], [knee[0] + 13, 3]])}${L([sh, el, hand])}
      <circle cx="${sh[0] + 1}" cy="${y(sh[1] + 0.03 * H + hr)}" r="${hr.toFixed(1)}"/>
    </g>
    ${chairOn ? tick(S, `Dudukan ${S} cm`) : ""}${deskOn ? tick(D, `Meja ${D} cm`) : ""}
  </svg>`;
}

function recommend(root, a, edit, restart) {
  const { H, e, wantAdj, need, desks, chairs } = finderPick(a), wantChair = a.what !== "desk", wantDesk = a.what !== "chair";
  const pick = { desk: 0, chair: 0 }, vs = {}, clamp = (v, p) => Math.min(p.max, Math.max(p.min, v));
  const styleTxt = (k) => (STYLE_TXT[k]?.[0] || k).toLowerCase();
  const out = $("#result"), ds = root.dataset;
  let n = 1;
  const variantOf = (p) => (vs[p.h] ??= p.finder.slot === "desk" && deskSize(p, need).id ? deskSize(p, need) : firstVariant(p));
  const why = (p) => {
    if (p.finder.slot === "desk") {
      const z = variantOf(p).w ? variantOf(p) : { w: p.w };
      return [p.adj ? (wantAdj ? `Anda bekerja ${{ short: "kurang dari 4 jam", mid: "4–8 jam", long: "lebih dari 8 jam" }[a.hours]} sehari: bergantian duduk (≈${e.seated} cm) dan berdiri (≈${e.standing} cm) mengurangi pegal` : `Rentang ${p.min}–${p.max} cm mencakup tinggi duduk (≈${e.seated} cm) dan berdiri (≈${e.standing} cm) Anda`) : `Tinggi ${p.min} cm sesuai tinggi duduk ideal Anda (≈${e.seated} cm)`,
        `Lebar ${z.w} cm${z.w >= need ? `, cukup untuk ${LBL.setup[a.setup].toLowerCase()}` : `: sempit untuk ${LBL.setup[a.setup].toLowerCase()}`}`];
    }
    return [`Untuk tinggi badan ${p.userMin}–${p.userMax} cm`,
      e.seat < p.min ? `Dudukan terendah ${p.min} cm sedikit di atas ideal Anda (≈${e.seat} cm): tambahkan sandaran kaki` : `Dudukan ${p.min}–${p.max} cm mencakup tinggi ideal Anda (≈${e.seat} cm)`,
      ...(a.style && p.finder.style !== a.style ? [chairs.some((c) => c.finder.style === a.style) ? `Pilihan lain: kursi ${styleTxt(p.finder.style)}` : `Belum ada kursi ${styleTxt(a.style)} untuk tinggi ini`] : [])];
  };
  const render = () => {
    const desk = desks[pick.desk], chair = chairs[pick.chair], items = [desk, chair].filter(Boolean);
    const total = items.reduce((s, p) => s + variantOf(p).price, 0) * n, ok = items.every((p) => variantOf(p).a);
    const slot = (p, label, key, pool) => { const v = variantOf(p); return `<article class="rec"><span class="label">${label}</span><a class="rec-img" href="${p.url}">${pimg(p, 600, "(max-width: 900px) 100vw, 30vw", v.img || p.imgs[0])}</a>
      <h3>${esc(p.name)}</h3><span>${rp(v.price)}</span><ul>${why(p).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      ${p.variants.length > 1 ? `<label class="field rec-opts"><span>Varian</span><select data-h="${p.h}">${p.variants.map((x) => `<option value="${x.id}"${x.id === v.id ? " selected" : ""}${x.a ? "" : " disabled"}>${esc(x.t)}${x.a ? "" : " (tidak tersedia)"}</option>`).join("")}</select></label>` : ""}
      <div class="rec-act"><a class="link" href="${p.url}">Lihat detail</a>${pool.length > 1 ? `<button type="button" class="link-btn" data-alt="${key}">Alternatif (${pick[key] + 1}/${pool.length})</button>` : ""}</div></article>`; };
    const asked = ["what", "height", ...(wantDesk ? ["hours", "setup"] : []), ...(wantChair ? ["style"] : [])];
    const chip = (k) => (k === "height" ? `${H} cm` : k === "style" ? `Kursi ${styleTxt(a.style)}` : LBL[k][a[k]]);
    const missing = [wantDesk && !desk && "meja", wantChair && !chair && "kursi kerja"].filter(Boolean).join(" dan ");
    out.innerHTML = `<div class="fx-rhead"><div><p class="fx-count">Rekomendasi</p><h2>${desk && chair ? "Set kerja Anda." : chair ? "Kursi untuk Anda." : desk ? "Meja untuk Anda." : "Belum ada yang pas."}</h2>
        <div class="answers" aria-label="Jawaban Anda">${asked.map((k) => `<button type="button" data-edit="${k}">${chip(k)} <span>ubah</span></button>`).join("")}</div></div>
        <button class="link-btn" type="button" data-restart>Mulai ulang</button></div>
      <div class="fx-rbody"><figure class="fx-vis" aria-hidden="true">${sideView(a, { seat: chair ? clamp(e.seat, chair) : e.seat, desk: desk ? clamp(e.seated, desk) : e.seated, adj: desk?.adj })}</figure>
        <div class="results">${desk ? slot(desk, "Meja", "desk", desks) : ""}${chair ? slot(chair, "Kursi", "chair", chairs) : ""}</div></div>
      ${missing ? `<p class="notice">Belum ada ${missing} yang pas untuk tinggi ${H} cm. Tim kami bisa membantu memilih: <a href="${esc(ds.contact)}">hubungi kami</a>.</p>` : ""}
      ${items.length ? `<div class="bundle"><div><span class="label">Total${n > 1 ? `, ${n} set` : ""}</span><b>${rp(total)}</b><span class="muted small">Ongkir dihitung saat checkout.</span></div>
        <div class="fx-n"><span>Jumlah set</span><span class="stepper"><button type="button" data-n="-1" aria-label="Kurangi jumlah set"${n > 1 ? "" : " disabled"}>−</button><output>${n}</output><button type="button" data-n="1" aria-label="Tambah jumlah set">+</button></span></div>
        <div class="cta"><button type="button" class="btn" data-add${ok ? "" : " disabled"}>${ok ? esc(ds.add) : "Kombinasi tidak tersedia"}</button>${n >= 5 ? `<a class="link" href="${esc(ds.b2b)}?from=finder&hs=${items.map((p) => p.h)}&n=${n}#form">${esc(ds.quote)}</a>` : ""}</div></div>` : ""}`;
  };
  out.onchange = (ev) => { const s = ev.target.closest("select[data-h]"); if (s) { vs[s.dataset.h] = byH(s.dataset.h).variants.find((x) => String(x.id) === s.value); render(); } };
  out.onclick = async (ev) => {
    const t = ev.target.closest("button"); if (!t) return;
    if (t.dataset.alt) { const pool = t.dataset.alt === "desk" ? desks : chairs; pick[t.dataset.alt] = (pick[t.dataset.alt] + 1) % pool.length; render(); }
    if (t.dataset.n) { n = Math.max(1, n + +t.dataset.n); render(); $(`#result [data-n="${t.dataset.n}"]`)?.focus(); }
    if (t.dataset.edit) edit(t.dataset.edit);
    if (t.dataset.restart !== undefined) restart();
    if (t.dataset.add !== undefined) {
      const lines = [desks[pick.desk], chairs[pick.chair]].filter(Boolean).map((p) => ({ id: variantOf(p).id, quantity: n }));
      t.disabled = true;
      await cartAdd(lines).catch(() => {});
      t.disabled = false;
      openDrawer("cart", t);
    }
  };
  render();
  $("#finder").hidden = true; out.hidden = false;
  scrollTo({ top: 0 }); out.focus({ preventScroll: true });
}

function finder(root) {
  const form = $("#finder", root), steps = $$(".step", form), F = form.elements, qs = new URLSearchParams(location.search);
  // chair style cards show the top-ranked chair of each finder_style
  const styles = slotPool("chair").filter((c, i, all) => c.finder.style && all.findIndex((o) => o.finder.style === c.finder.style) === i);
  $("#fx-style").innerHTML = styles.map((c, k) => { const [b, t] = STYLE_TXT[c.finder.style] || [c.finder.style, ""];
    return `<label class="choice"><input type="radio" name="style" value="${esc(c.finder.style)}"${k ? "" : " checked"}><span>${pimg(c, 400, "(max-width: 900px) 45vw, 20vw")}<b>${esc(b)}</b><small>${esc(t)}</small></span></label>`; }).join("");
  if (!styles.length) steps.find((s) => s.dataset.k === "style").dataset.skip = "set"; // no styled chairs: skip the question
  for (const k of ["what", "height", "hours", "setup", "style"]) {
    const v = qs.get(k); if (!v || !F[k]) continue;
    F[k] instanceof RadioNodeList ? [...F[k]].forEach((r) => (r.checked = r.value === v)) : (F[k].value = v);
  }
  const ans = () => Object.fromEntries(new FormData(form));
  const live = () => steps.filter((s) => s.dataset.skip !== F.what.value && !(s.dataset.skip === "set" && s.dataset.k === "style"));
  let i = 0;
  const draw = () => {
    const a = ans(), e = ergo(+a.height);
    $("#fx-h").textContent = `${a.height} cm`;
    $("#fx-ergo").textContent = `Dudukan ideal ≈ ${e.seat} cm · meja ≈ ${e.seated} cm`;
    $("#fx-vis").innerHTML = sideView(a);
  };
  const show = () => {
    const L = live(), pad = (k) => String(k).padStart(2, "0");
    form.hidden = false; $("#result").hidden = true;
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: "start" }); // scrolled down to answer: the next step starts at its question
    steps.forEach((s) => s.classList.toggle("on", s === L[i]));
    $(".fx-prog", form).innerHTML = L.map((_, k) => `<i${k <= i ? ' class="on"' : ""}></i>`).join("");
    $("#fx-count").textContent = `${pad(i + 1)} / ${pad(L.length)}`;
    $("#back").hidden = !i;
    $("#next").textContent = i === L.length - 1 ? "Lihat rekomendasi" : "Lanjut";
    draw();
  };
  const next = () => {
    const L = live();
    if (i < L.length - 1) { i++; show(); L[i].querySelector("input:checked, input")?.focus({ preventScroll: true }); return; }
    const a = ans();
    history.replaceState(null, "", location.pathname + "?" + new URLSearchParams({ ...a, go: 1 }));
    recommend(root, a, (k) => { i = Math.max(0, live().findIndex((s) => s.dataset.k === k)); show(); live()[i].querySelector("input:checked, input")?.focus(); },
      () => { form.reset(); i = 0; history.replaceState(null, "", location.pathname); show(); });
  };
  form.addEventListener("input", draw);
  // a tap on an answer card moves on; arrow keys only change the answer (Lanjut / Enter moves on)
  form.addEventListener("pointerup", (e) => { const at = i; if (e.target.closest(".choice")) setTimeout(() => at === i && next(), 260); });
  form.addEventListener("submit", (e) => { e.preventDefault(); if (e.agentInvoked) i = live().length - 1; next(); }); // WebMCP: an agent fills every answer at once
  $("#back").addEventListener("click", () => { i--; show(); });
  show();
  if (qs.get("go")) { i = live().length - 1; next(); }
}

window.NeraTools = { openPlan, planner, finderPick };
if ($("[data-finder]")) finder($("[data-finder]"));
if ($("#planner")) {
  const r = $("#planner"), shared = new URLSearchParams(location.search).get("denah");
  const pl = shared && planFromCode(shared); // a "Lihat denah" link from a quote email
  if (pl) { pl.seen = cartQtyByHandle(); planSet(pl); history.replaceState(null, "", location.pathname); }
  else { // follow what changed in the cart since the last visit; a box removed here stays removed
    if (!sessionStorage.getItem("plan")) planSet(planGet());
    if (window.NERA.cartLoaded) planFollowCart(); // otherwise it runs on "cartchange" when /cart.js answers
  }
  planner(r);
}
})();
