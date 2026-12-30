// NERA chair catalogue (blueprint 2026-12-30): SOREN / ELIO / ARDEN as SAMPLE products, the finder's rule list
// (metaobject finder_rule), the 360° photo field, the new pages and menus, and a WhatsApp fact for the Inbox AI.
// The old furniture samples (tag "sample", not one of the three) are set to DRAFT, not deleted.
// Run: node tools/seed-chairs.mjs [store].   Re-runnable: everything is upserted by handle.
// Placeholders until NERA sends theirs: prices (deck), WhatsApp number (6280000000000 = no such mobile prefix), rules (examples).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";

const STORE = process.argv[2] || "f0xswi-4a.myshopify.com";
const TMP = fs.mkdtempSync(os.tmpdir() + "/nera-chairs-");
const WA = "https://wa.me/6280000000000";
function gql(query, variables = {}) {
  fs.writeFileSync(TMP + "/q.graphql", query); fs.writeFileSync(TMP + "/v.json", JSON.stringify(variables));
  const out = TMP + "/o.json"; fs.rmSync(out, { force: true });
  try { execFileSync("shopify", ["store", "execute", "-s", STORE, "--query-file", TMP + "/q.graphql", "--variable-file", TMP + "/v.json",
    "--allow-mutations", "--output-file", out, "--no-color", "--json"], { stdio: "pipe" }); }
  catch (e) { throw new Error(String(e.stdout).split("\n").filter((l) => !l.includes('"progress"')).join("\n").slice(-1500)); }
  const r = JSON.parse(fs.readFileSync(out, "utf8"));
  if (r.errors) throw new Error(JSON.stringify(r.errors));
  return r.data ?? r;
}
const ok = (res, allow = []) => {
  const errs = Object.values(res).flatMap((v) => v?.userErrors || []).filter((e) => !allow.includes(e.code));
  if (errs.length) throw new Error(JSON.stringify(errs));
  return Object.values(res)[0];
};
const IMG = (id) => `https://images.unsplash.com/photo-${id}?w=2400&q=80&fm=jpg`;
const upsertMO = (type, handle, fields) => ok(gql(`mutation($h: MetaobjectHandleInput!, $m: MetaobjectUpsertInput!) { metaobjectUpsert(handle: $h, metaobject: $m) { metaobject { id } userErrors { code message } } }`,
  { h: { type, handle }, m: { fields: Object.entries(fields).filter(([, v]) => v != null).map(([key, value]) => ({ key, value })) } })).metaobject.id;

// --- 1. definitions: 360° photos on the product, the finder's rule list ---
ok(gql(`mutation($d: MetafieldDefinitionInput!) { metafieldDefinitionCreate(definition: $d) { createdDefinition { id } userErrors { code message } } }`, { d: {
  namespace: "custom", key: "spin", name: "Foto 360°", ownerType: "PRODUCT", type: "list.file_reference", access: { storefront: "PUBLIC_READ" },
  description: "Foto putaran 360° berurutan (24–36 foto, satu putaran penuh). Kosong = galeri biasa.",
  validations: [{ name: "file_type_options", value: '["Image"]' }] } }), ["TAKEN"]);
const Q = { tinggi: ["< 160 cm", "160–170 cm", "170–180 cm", "> 180 cm"], torso: ["< 43 cm", "43–48 cm", "48–53 cm", "> 53 cm"],
  berat: ["< 60 kg", "60–80 kg", "80–100 kg", "> 100 kg"], jam: ["< 4 jam", "4–8 jam", "> 8 jam"], posisi: ["Tegak", "Bersandar", "Campuran"] };
ok(gql(`mutation($d: MetaobjectDefinitionCreateInput!) { metaobjectDefinitionCreate(definition: $d) { metaobjectDefinition { id } userErrors { code message } } }`, { d: {
  type: "finder_rule", name: "Aturan rekomendasi", access: { storefront: "PUBLIC_READ" }, displayNameKey: "catatan",
  description: "Find your NERA: aturan dibaca dari atas (urutan = nomor). Jawaban kosong = semua jawaban. Aturan pertama yang cocok menentukan kursinya.",
  fieldDefinitions: [
    { key: "urutan", name: "Urutan", type: "number_integer", required: true },
    { key: "catatan", name: "Catatan", type: "single_line_text_field" },
    ...Object.entries(Q).map(([key, choices]) => ({ key, name: key[0].toUpperCase() + key.slice(1), type: "single_line_text_field",
      validations: [{ name: "choices", value: JSON.stringify(choices) }] })),
    { key: "kursi", name: "Kursi", type: "product_reference", required: true },
  ] } }), ["TAKEN"]);
console.log("definitions ok");

// --- 2. the three chairs ---
const online = gql(`{ publications(first: 10) { nodes { id name } } }`).publications.nodes.find((p) => p.name === "Online Store").id;
const CHAIRS = [
  { h: "soren", name: "SOREN", price: 3099000, tag: "Ringan, terbuka, nyaman untuk bersandar.",
    desc: "Sandaran jaring yang terbuka menopang tanpa terasa berat, dengan sandaran kepala untuk saat Anda butuh jeda sebentar.",
    colors: ["Putih", "Hijau"], fitur: ["sandaran-kepala", "punggung-jaring"],
    imgs: ["1688578735427-994ecdea3ea4", "1688578735352-9a6f2ac3b70a", "1688578735122-f37256f1b8b0", "1688578735997-32626d2babd4"] },
  { h: "elio", name: "ELIO", price: 2999000, tag: "Garis sederhana, nyaman tanpa ramai.",
    desc: "ELIO menjaga bentuknya tetap sederhana, jadi cocok juga untuk kamar tidur. Tanpa sandaran kepala, punggung jaring yang lentur.",
    colors: ["Abu-abu", "Sage"], fitur: ["tanpa-sandaran-kepala", "punggung-jaring"], imgs: ["1657757996603-acec063f1d9b"] },
  { h: "arden", name: "ARDEN", price: 2229000, tag: "Topangan lembut, dari kepala sampai punggung bawah.",
    desc: "Sandaran kepala dan bantal punggung bawah yang empuk untuk hari kerja yang panjang.",
    colors: ["Hitam", "Rust"], fitur: ["sandaran-kepala", "punggung-jaring", "bantal-punggung"],
    imgs: ["1683836809739-c10a7be81028", "1701937189004-cbf07aed8186"] },
];
const pid = {};
for (const c of CHAIRS) {
  const had = gql(`query($h: String!) { productByHandle(handle: $h) { id } }`, { h: c.h }).productByHandle;
  const r = ok(gql(`mutation($h: String!, $in: ProductSetInput!) { productSet(synchronous: true, identifier: { handle: $h }, input: $in) {
    product { id media(first: 40) { nodes { id } } } userErrors { code field message } } }`, { h: c.h, in: {
    title: c.name, handle: c.h, vendor: "NERA (SAMPLE)", productType: "Kursi", status: "ACTIVE", category: "gid://shopify/TaxonomyCategory/fr-12-2",
    descriptionHtml: `<p>${c.desc}</p>`, tags: ["sample", ...c.fitur.map((f) => "fitur:" + f)],
    ...(!had && {
      files: c.imgs.map((id) => ({ originalSource: IMG(id), alt: c.name, contentType: "IMAGE" })),
      productOptions: [{ name: "Warna", position: 1, values: c.colors.map((name) => ({ name })) }],
      variants: c.colors.map((name, k) => ({ optionValues: [{ optionName: "Warna", name }], price: String(c.price), inventoryItem: { tracked: false, sku: `SAMPLE-${c.h}-${k + 1}` } })),
    }),
    metafields: [{ namespace: "custom", key: "tagline", type: "single_line_text_field", value: c.tag }],
  } }));
  pid[c.h] = r.product.id;
  // test frames until NERA's turntable photos exist: the product's own photos, so the spin is jumpy by design
  ok(gql(`mutation($m: [MetafieldsSetInput!]!) { metafieldsSet(metafields: $m) { userErrors { code message } } }`, { m: [
    { ownerId: r.product.id, namespace: "custom", key: "spin", type: "list.file_reference", value: JSON.stringify(r.product.media.nodes.map((n) => n.id)) }] }));
  ok(gql(`mutation($id: ID!, $p: ID!) { publishablePublish(id: $id, input: [{ publicationId: $p }]) { userErrors { field message } } }`, { id: r.product.id, p: online }));
  console.log("chair", c.h, had ? "(updated)" : "(new)");
}
// the old furniture samples: hidden, not deleted
const old = gql(`{ products(first: 50, query: "tag:sample status:active") { nodes { id handle } } }`).products.nodes.filter((p) => !pid[p.handle]);
for (const p of old) ok(gql(`mutation($p: ProductInput!) { productUpdate(input: $p) { product { id } userErrors { field message } } }`, { p: { id: p.id, status: "DRAFT" } }));
console.log("old samples set to draft:", old.length);

// --- 3. example rules (NERA's Excel replaces these) ---
[["contoh-1", 1, "Contoh: tinggi di atas 180 cm", { tinggi: "> 180 cm" }, "arden"],
 ["contoh-2", 2, "Contoh: suka bersandar", { posisi: "Bersandar" }, "arden"],
 ["contoh-3", 3, "Contoh: duduk lebih dari 8 jam", { jam: "> 8 jam" }, "soren"],
 ["contoh-4", 4, "Contoh: duduk tegak", { posisi: "Tegak" }, "elio"],
 ["contoh-5", 5, "Contoh: sisanya", {}, "soren"]]
  .forEach(([h, n, note, ans, chair]) => upsertMO("finder_rule", h, { urutan: String(n), catatan: note, ...ans, kursi: pid[chair] }));
console.log("rules ok");

// --- 4. pages and menus ---
const page = (handle, title, templateSuffix) => {
  const found = gql(`query($q: String!) { pages(first: 1, query: $q) { nodes { id } } }`, { q: `handle:${handle}` }).pages.nodes[0];
  return found?.id || ok(gql(`mutation($p: PageCreateInput!) { pageCreate(page: $p) { page { id } userErrors { code message } } }`,
    { p: { handle, title, templateSuffix, isPublished: true } })).page.id;
};
const P = { cerita: page("cerita", "Cerita kami", "cerita"), ruang: page("ruang", "Pilih per ruang", "ruang"), lokasi: page("lokasi", "Tempat membeli", "lokasi"),
  b2b: page("b2b", "Untuk bisnis", "b2b"), garansi: page("garansi", "Garansi & perawatan", "garansi"), contact: page("contact", "Hubungi kami", "contact") };
const all = gql(`{ collectionByHandle(handle: "all") { id } }`).collectionByHandle.id;
const menus = gql(`{ menus(first: 50) { nodes { id handle } } }`).menus.nodes;
const pg = (k, title) => ({ title, type: "PAGE", resourceId: P[k], items: [] });
const http = (url, title) => ({ title, type: "HTTP", url, items: [] });
const upsertMenu = (handle, title, items) => {
  const m = menus.find((x) => x.handle === handle);
  ok(m ? gql(`mutation($id: ID!, $t: String!, $h: String!, $items: [MenuItemUpdateInput!]!) { menuUpdate(id: $id, title: $t, handle: $h, items: $items) { menu { id } userErrors { code message } } }`, { id: m.id, t: title, h: handle, items })
    : gql(`mutation($t: String!, $h: String!, $items: [MenuItemCreateInput!]!) { menuCreate(title: $t, handle: $h, items: $items) { menu { id } userErrors { code message } } }`, { t: title, h: handle, items }));
};
upsertMenu("main-menu", "Main menu", [http("/", "Beranda"), pg("cerita", "Cerita kami"), { title: "Semua kursi", type: "COLLECTION", resourceId: all, items: [] },
  pg("ruang", "Pilih per ruang"), pg("b2b", "Untuk bisnis"), pg("lokasi", "Tempat membeli")]);
upsertMenu("footer-layanan", "Layanan pelanggan", [http("/policies/shipping-policy", "Pengiriman"), http("/policies/refund-policy", "Pengembalian"), pg("garansi", "Garansi")]);
upsertMenu("footer-bantuan", "Bantuan", [pg("garansi", "Perawatan"), pg("contact", "Pertanyaan"), http(WA, "WhatsApp")]);
upsertMenu("footer-legal", "Legal", [pg("contact", "Kontak"), http("/policies/privacy-policy", "Privasi"), http("/policies/terms-of-service", "Ketentuan")]);
console.log("pages + menus ok");

// --- 5. Inbox AI: WhatsApp as a contact option (Knowledge Base fact) ---
upsertMO("shopify--knowledge-base-fact", "nera_whatsapp", { external_id: "nera_whatsapp", published: "true", category: "customer_service_info", source: "admin",
  title: "WhatsApp", value_string: `Pelanggan juga bisa menghubungi tim NERA lewat WhatsApp: ${WA} . Tawarkan tautan ini saat pelanggan minta kontak, ingin bicara dengan staf, atau saat staf sedang tidak tersedia.` });
console.log("whatsapp fact ok");
fs.rmSync(TMP, { recursive: true, force: true });
console.log("done");
