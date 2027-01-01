/* Find your NERA (page "rekomendasi"). One question at a time; picking an answer moves on, "Lewati" leaves it blank,
   "Kembali" keeps every answer. Rules come from the metaobject list "Aturan rekomendasi" (printed as #finder-rules):
   sorted by Urutan, a rule's blank answer = any answer, the first rule whose every filled answer matches wins.
   So a skipped question only fits rules that leave it blank. */
(() => {
const { $, $$, esc } = window.Nera;
const form = $("#finder"), result = $("#result"); if (!form) return;
const rules = JSON.parse($("#finder-rules").textContent).sort((a, b) => a.n - b.n);
const steps = $$(".step", form);
const answers = {};
let at = 0;

const match = () => rules.find((r) => Object.entries(r.a).every(([k, v]) => !v || v === answers[k]));
const go = (k) => {
  at = k;
  if (at >= steps.length) return finish();
  steps.forEach((s, i) => (s.hidden = i !== at));
  result.hidden = true; form.hidden = false;
  $("input:checked, input", steps[at])?.focus();
};
function finish() {
  const r = match();
  form.hidden = true; result.hidden = false;
  result.innerHTML = r
    ? `<a class="card-img" href="${r.p.url}" tabindex="-1" aria-hidden="true">${r.p.img ? `<img src="${r.p.img}" alt="">` : ""}</a>
       <div><p class="eyebrow">Kursi yang pas untuk Anda</p><h2>${esc(r.p.title)}</h2>${r.p.opt ? `<p class="opt-line">${esc(r.p.opt)}</p>` : ""}${r.p.tag ? `<p class="muted">${esc(r.p.tag)}</p>` : ""}
       <a class="btn" href="${r.p.url}">Lihat kursinya</a> <button type="button" class="link-btn" data-restart>Ulangi</button></div>`
    : `<div><h2>Belum ada kursi yang cocok.</h2><p class="muted">Lihat semua kursi kami, atau tanya kami lewat chat.</p>
       <a class="btn" href="/collections/all">Lihat semua kursi</a> <button type="button" class="link-btn" data-restart>Ulangi</button></div>`;
  result.querySelector("h2").tabIndex = -1; result.querySelector("h2").focus();
}

form.addEventListener("change", (e) => { answers[e.target.name] = e.target.value; go(at + 1); });
form.addEventListener("click", (e) => {
  if (e.target.closest("[data-skip]")) { delete answers[steps[at].dataset.k]; $$("input", steps[at]).forEach((i) => (i.checked = false)); go(at + 1); }
  if (e.target.closest("[data-back]")) go(at - 1);
});
result.addEventListener("click", (e) => {
  if (!e.target.closest("[data-restart]")) return;
  Object.keys(answers).forEach((k) => delete answers[k]);
  form.reset(); go(0);
});
})();
