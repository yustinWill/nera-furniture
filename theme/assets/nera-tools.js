/* Nera theme — Rekomendasi Produk (CONTENT-MODEL §5: logic that stays in code). The room planner was removed 2026-12-28.
   Ported from proto/app.js. Products = window.NERA.products (printed by Liquid); cart = Ajax Cart API via nera.js.
   Loaded on page "rekomendasi". */
(() => {
const { $, $$, esc, rp, pimg: img, byH: byHandle, cartAdd, openDrawer } = window.Nera;
const TYPE = { desk: "desk", table: "table", coffee: "table", storage: "storage", lamp: "accessory" };
const byH = (h) => { const p = byHandle(h); if (p && !p.type) p.type = TYPE[p.kind] || "chair"; return p; };
const ALL = () => Object.keys(window.NERA.products).map(byH);
const pimg = (p, w = 600, sizes = "64px", u = p.imgs[0]) => img(u, w, sizes, 1, p.name);
const firstVariant = (p) => p.variants.find((v) => v.a) || p.variants[0];

/* Ergonomic approximations from body height (cm). ponytail: rule-of-thumb ratios, replace with Rexus' own
   ergonomics table before launch (open question for the client). */
const ergo = (H) => ({ seated: Math.round(H * 0.42), standing: Math.round(H * 0.63), seat: Math.round(H * 0.26) });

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

window.NeraTools = { finderPick };
if ($("[data-finder]")) finder($("[data-finder]"));
})();
