// Seeds a Shopify store with the theme's metafield definitions and the prototype's sample catalogue
// (proto/app.js: PRODUCTS, SERIES, SPACES). Every product is tagged "sample" so it can be found and removed.
// Run: node tools/seed-samples.mjs <store>.myshopify.com   (needs `shopify store auth` with product, publication, file, metaobject, content and online_store_navigation scopes)
// Re-runnable: definitions that exist are skipped, products and collections are upserted by handle.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";

const STORE = process.argv[2] || "f0xswi-4a.myshopify.com";
const ROOT = new URL("..", import.meta.url).pathname;
const PAGES = "https://yustinwill.github.io/nera-furniture/"; // the public demo serves the sample PDFs
const TMP = fs.mkdtempSync(os.tmpdir() + "/nera-seed-");

function gql(query, variables = {}) {
  fs.writeFileSync(TMP + "/q.graphql", query);
  fs.writeFileSync(TMP + "/v.json", JSON.stringify(variables));
  const out = TMP + "/o.json";
  fs.rmSync(out, { force: true });
  try { execFileSync("shopify", ["store", "execute", "-s", STORE, "--query-file", TMP + "/q.graphql", "--variable-file", TMP + "/v.json",
    "--allow-mutations", "--output-file", out, "--no-color", "--json"], { stdio: "pipe" }); }
  catch (e) { throw new Error(String(e.stdout).split("\n").filter((l) => !l.includes('"progress"')).join("\n").slice(-1500)); }
  const r = JSON.parse(fs.readFileSync(out, "utf8"));
  if (r.errors) throw new Error(JSON.stringify(r.errors));
  return r.data ?? r;
}
const ok = (res, allow = []) => { // throws on userErrors, except codes in `allow`
  const errs = Object.values(res).flatMap((v) => v?.userErrors || []).filter((e) => !allow.includes(e.code));
  if (errs.length) throw new Error(JSON.stringify(errs));
  return Object.values(res)[0];
};

// --- prototype data: the array literals in proto/app.js, evaluated as they are ---
const src = fs.readFileSync(ROOT + "proto/app.js", "utf8");
const grab = (name, o = "[", c = "]") => {
  const j = src.indexOf(o, src.indexOf(`const ${name} = ${o}`));
  for (let k = j, d = 0; ; k++) { if (src[k] === o) d++; else if (src[k] === c && !--d) return eval(`(${src.slice(j, k + 1)})`); }
};
const PRODUCTS = grab("PRODUCTS"), SERIES = grab("SERIES"), SETS = grab("SETS"), SPACES = grab("SPACES", "{", "}"), SPACE_LINE = grab("SPACE_LINE", "{", "}");
const IMG = (id) => `https://images.unsplash.com/photo-${id}?w=2400&q=80&fm=jpg`;
const SPACE_HANDLE = { workstation: "area-kerja", meeting: "ruang-rapat", executive: "eksekutif", reception: "lobi" }; // CONTENT-MODEL §2
// Shopify product category per kind. Only categories where the Color field (shopify.color-pattern) is allowed: Desks, Sideboards
// and every Furniture > Tables category are NOT (checked 2026-12-25), hence Workspace Tables / Storage Cabinets as nearest fits
const CATEGORY = { task: "fr-12-2", exec: "fr-12-2", meeting: "fr-12-2", lounge: "fr-7-1-1", desk: "fr-12-4", table: "fr-12-4-2", coffee: "fr-12-4", storage: "fr-4-12", lamp: "hg-13-5-2", "rak-buku": "fr-19-1" };
// colour name -> Shopify base colour (only used by Shopify's filter); the dot's hex comes from the prototype
const BASE = { "Abu-abu": 8, Abu: 8, Hitam: 1, Putih: 3, Cokelat: 7, "Cokelat muda": 7, Walnut: 7, Oak: 6, Hijau: 9, "Hijau zaitun": 9, Biru: 2, Oranye: 10 };
const TYPE = { task: "Kursi", exec: "Kursi", meeting: "Kursi", lounge: "Kursi", desk: "Meja", table: "Meja", coffee: "Meja", storage: "Penyimpanan", lamp: "Aksesori" };

// --- 1. definitions (theme/metafields.json) ---
const defs = JSON.parse(fs.readFileSync(ROOT + "theme/metafields.json", "utf8"), (k, v) => (k.startsWith("_") ? undefined : v)); // "_note" keys are for people
const moId = {};
for (const d of defs.metaobjectDefinitionCreate) {
  const r = gql(`mutation($d: MetaobjectDefinitionCreateInput!) { metaobjectDefinitionCreate(definition: $d) { metaobjectDefinition { id } userErrors { code message } } }`, { d });
  moId[d.type] = ok(r, ["TAKEN"]).metaobjectDefinition?.id
    || gql(`query($t: String!) { metaobjectDefinitionByType(type: $t) { id } }`, { t: d.type }).metaobjectDefinitionByType.id;
}
for (const d of defs.metafieldDefinitionCreate) {
  for (const v of d.validations || []) if (v.name === "metaobject_definition_id") v.value = moId.story_step;
  ok(gql(`mutation($d: MetafieldDefinitionInput!) { metafieldDefinitionCreate(definition: $d) { createdDefinition { id } userErrors { code message } } }`, { d }), ["TAKEN"]);
}
console.log("definitions ok");

const online = gql(`{ publications(first: 10) { nodes { id name } } }`).publications.nodes.find((p) => p.name === "Online Store").id;
const publish = (id) => ok(gql(`mutation($id: ID!, $p: ID!) { publishablePublish(id: $id, input: [{ publicationId: $p }]) { userErrors { field message } } }`, { id, p: online }));
const mf = (key, type, value) => value == null || value === "" || (Array.isArray(value) && !value.length) ? null
  : { namespace: "custom", key, type, value: typeof value === "string" ? value : JSON.stringify(value) };

// --- 2. products ---
ok(gql(`mutation { standardMetaobjectDefinitionEnable(type: "shopify--color-pattern") { userErrors { code message } } }`), ["TAKEN"]);
const colorEntry = ([label, hex]) => ok(gql(`mutation($h: MetaobjectHandleInput!, $m: MetaobjectUpsertInput!) { metaobjectUpsert(handle: $h, metaobject: $m) { metaobject { id } userErrors { code message } } }`, {
  h: { type: "shopify--color-pattern", handle: `${label.toLowerCase().replace(/\W+/g, "-")}-${hex.slice(1)}` },
  m: { fields: [{ key: "label", value: label }, { key: "color", value: hex }, { key: "color_taxonomy_reference", value: JSON.stringify([`gid://shopify/TaxonomyValue/${BASE[label] ?? 2865}`]) },
    { key: "pattern_taxonomy_reference", value: "gid://shopify/TaxonomyValue/2874" }] }, // 2865 = Multicolor, 2874 = Solid
})).metaobject.id;
const ids = {};
for (const p of PRODUCTS.filter((p) => !process.env.ONLY || p.h === process.env.ONLY)) {
  const existing = gql(`query($h: String!) { productByHandle(handle: $h) { id metafield(namespace: "custom", key: "documents") { id } } }`, { h: p.h }).productByHandle;
  const colorIds = Object.fromEntries(p.colors.map((c) => [c[0], colorEntry(c)]));
  const opts = [{ name: "Warna", vals: p.colors.map(([n]) => ({ n })) }, ...(p.opts || [])];
  const combos = opts.reduce((acc, o) => acc.flatMap((c) => o.vals.map((v) => [...c, v])), [[]])
    .filter((c) => !(p.na || []).includes(c.map((v) => v.n).join(" / ")));
  const sources = [...new Set([...p.imgs, ...Object.values(p.vimg || {})])];
  const specs = [...(p.specs || []), ...(p.dims || []).map(([k, v]) => [k, `${v} cm`])].map(([k, v]) => `${k}: ${v}`).join("\n");
  const input = {
    title: p.name, handle: p.h, category: `gid://shopify/TaxonomyCategory/${CATEGORY[p.h] || CATEGORY[p.kind]}`, vendor: "Nera (SAMPLE)", productType: TYPE[p.kind], status: "ACTIVE",
    descriptionHtml: (p.desc || []).map((t) => `<p>${t}</p>`).join(""),
    tags: ["sample", ...(p.spaces || []).map((s) => "ruang:" + SPACE_HANDLE[s])],
    productOptions: opts.map((o, i) => ({ name: o.name, position: i + 1, values: o.vals.map((v) => ({ name: v.n })) })),
    ...(!existing && { files: sources.map((id) => ({ originalSource: IMG(id), alt: p.name, contentType: "IMAGE" })) }), // re-run: photos stay as they are
    variants: combos.map((c, k) => {
      const size = c.find((v) => v.w);
      const vimg = p.vimg?.[c[0].n];
      return {
        optionValues: c.map((v, i) => ({ optionName: opts[i].name, name: v.n })),
        price: String(p.price), compareAtPrice: p.was ? String(p.was) : null,
        inventoryItem: { tracked: false, sku: `SAMPLE-${p.h}-${k + 1}` }, // vendor + SKU + tag mark the samples in the admin
        metafields: size ? [mf("width_cm", "number_integer", String(size.w)), mf("depth_cm", "number_integer", String(size.d))] : [],
        ...(vimg && !existing && { file: { originalSource: IMG(vimg), contentType: "IMAGE" } }),
      };
    }),
    metafields: [
      mf("kind", "single_line_text_field", p.kind), mf("width_cm", "number_integer", p.w && String(p.w)), mf("depth_cm", "number_integer", p.d && String(p.d)),
      mf("height_min_cm", "number_integer", p.min && String(p.min)), mf("height_max_cm", "number_integer", p.max && String(p.max)),
      mf("height_adjustable", "boolean", p.adj ? "true" : null),
      mf("user_height_min_cm", "number_integer", p.userMin && String(p.userMin)), mf("user_height_max_cm", "number_integer", p.userMax && String(p.userMax)),
      mf("finder_slot", "single_line_text_field", p.finder?.slot), mf("finder_style", "single_line_text_field", p.finder?.style),
      mf("finder_rank", "number_integer", p.finder?.rank && String(p.finder.rank)), mf("roles", "list.single_line_text_field", p.roles),
      mf("tagline", "single_line_text_field", p.tag), mf("statement", "multi_line_text_field", p.statement),
      mf("size_note", "multi_line_text_field", p.size), mf("specs", "multi_line_text_field", specs),
    ].filter(Boolean),
  };
  // re-run: once Warna is linked, productSet refuses options/variants AND a metafields list (it would touch shopify.color-pattern),
  // so the metafields go through metafieldsSet instead, which leaves the other fields alone
  const fields = input.metafields;
  if (existing) { delete input.productOptions; delete input.variants; delete input.metafields; }
  const r = ok(gql(`mutation($h: String!, $in: ProductSetInput!) { productSet(synchronous: true, identifier: { handle: $h }, input: $in) {
    product { id media(first: 30) { nodes { id } } options { id name linkedMetafield { key } optionValues { id name } } } userErrors { code field message } } }`, { h: p.h, in: input }));
  const { id, media, options } = r.product;
  if (existing) ok(gql(`mutation($m: [MetafieldsSetInput!]!) { metafieldsSet(metafields: $m) { userErrors { code message } } }`, { m: fields.map((m) => ({ ...m, ownerId: id })) }));
  ids[p.h] = id;

  // Warna -> the category's Color field, each value -> its Color entry (CONTENT-MODEL §1); only once, a linked option can't be re-sent
  const warna = options.find((o) => o.name === "Warna");
  if (!warna.linkedMetafield) ok(gql(`mutation($p: ID!, $o: OptionUpdateInput!, $v: [OptionValueUpdateInput!]) {
    productOptionUpdate(productId: $p, option: $o, optionValuesToUpdate: $v, variantStrategy: LEAVE_AS_IS) { userErrors { field message code } } }`, {
    p: id, o: { id: warna.id, linkedMetafield: { namespace: "shopify", key: "color-pattern" } },
    v: warna.optionValues.map((v) => ({ id: v.id, linkedMetafieldValue: colorIds[v.name] })),
  }));

  // scroll story: one story_step per step, its image = the product photo the prototype uses
  const story = (p.story || []).map(([i, heading, text], k) => ok(gql(`mutation($m: MetaobjectUpsertInput!, $h: MetaobjectHandleInput!) {
    metaobjectUpsert(handle: $h, metaobject: $m) { metaobject { id } userErrors { code message } } }`, {
    h: { type: "story_step", handle: `${p.h}-${k + 1}` },
    m: { fields: [{ key: "image", value: media.nodes[Math.min(i, p.imgs.length - 1)].id }, { key: "heading", value: heading }, { key: "text", value: text }] },
  })).metaobject.id);
  // documents: only the sample PDFs that exist in proto/docs
  const docs = existing?.metafield ? [] : (p.docs || []).filter((d) => d.url?.startsWith("docs/") && fs.existsSync(ROOT + "proto/" + d.url)).map((d) =>
    ok(gql(`mutation($f: [FileCreateInput!]!) { fileCreate(files: $f) { files { id } userErrors { code message } } }`,
      { f: [{ originalSource: PAGES + d.url, alt: d.n, contentType: "FILE" }] })).files[0].id);
  const extra = [mf("story", "list.metaobject_reference", story), mf("documents", "list.file_reference", docs)].filter(Boolean);
  if (extra.length) ok(gql(`mutation($m: [MetafieldsSetInput!]!) { metafieldsSet(metafields: $m) { userErrors { code message } } }`,
    { m: extra.map((m) => ({ ...m, ownerId: id })) }));
  publish(id);
  console.log("product", p.h, existing ? "(updated)" : "(new)", `${combos.length} variants, ${sources.length} photos, ${story.length} story, ${docs.length} docs`);
}

if (process.env.ONLY) process.exit(0); // ONLY=<handle>: re-seed one product, leave collections alone

// --- 3. collections: series (manual), spaces and categories (automated) ---
const upsertCollection = (handle, input) => {
  input = { sortOrder: "MANUAL", ...input }; // "Unggulan" = the order staff drag in the admin (the API default is MOST_RELEVANT)
  const found = gql(`query($h: String!) { collectionByHandle(handle: $h) { id } }`, { h: handle }).collectionByHandle;
  const r = found
    ? ok(gql(`mutation($in: CollectionInput!) { collectionUpdate(input: $in) { collection { id } userErrors { field message } } }`, { in: { ...input, id: found.id, ruleSet: undefined } }))
    : ok(gql(`mutation($in: CollectionInput!) { collectionCreate(input: $in) { collection { id } userErrors { field message } } }`, { in: { ...input, handle } }));
  publish(r.collection.id);
  console.log("collection", handle);
  return r.collection.id;
};
for (const s of SERIES) {
  const id = upsertCollection(s.slug, { title: s.name, descriptionHtml: `<p>${s.story}</p>`, templateSuffix: "series",
    metafields: [mf("tagline", "single_line_text_field", s.tag), mf("lead_product", "product_reference", ids[s.lead])].filter(Boolean) });
  ok(gql(`mutation($id: ID!, $p: [ID!]!) { collectionAddProducts(id: $id, productIds: $p) { userErrors { field message } } }`,
    { id, p: s.items.map((h) => ids[h]) }), ["ALREADY_EXISTS"]);
}
for (const [k, h] of Object.entries(SPACE_HANDLE)) {
  const photo = SETS.find((s) => s.type === k)?.photo;
  upsertCollection(h, { title: SPACES[k], descriptionHtml: `<p>${SPACE_LINE[k]}</p>`, ...(photo && { image: { src: IMG(photo), altText: SPACES[k] } }),
    ruleSet: { appliedDisjunctively: false, rules: [{ column: "TAG", relation: "EQUALS", condition: "ruang:" + h }] } });
}
const TYPES = [...new Set(Object.values(TYPE))];
for (const t of TYPES)
  upsertCollection(t.toLowerCase(), { title: t, ruleSet: { appliedDisjunctively: false, rules: [{ column: "TYPE", relation: "EQUALS", condition: t }] } });
// Shopify's built-in /collections/all is titled "Products"; a real collection with handle "all" replaces it (any of the four types = every product)
upsertCollection("all", { title: "Semua produk", ruleSet: { appliedDisjunctively: true, rules: TYPES.map((t) => ({ column: "TYPE", relation: "EQUALS", condition: t })) } });

// --- 4. room sets (metaobject room_set; its web page is /pages/ruang/<slug>): photos uploaded on the first run only ---
for (const s of SETS) {
  const h = { type: "room_set", handle: s.slug };
  const had = gql(`query($h: MetaobjectHandleInput!) { metaobjectByHandle(handle: $h) { id } }`, { h }).metaobjectByHandle;
  const file = (id) => ok(gql(`mutation($f: [FileCreateInput!]!) { fileCreate(files: $f) { files { id } userErrors { code message } } }`,
    { f: [{ originalSource: IMG(id), alt: s.name, contentType: "IMAGE" }] })).files[0].id;
  const fields = [["name", s.name], ["room_type", s.type], ["story", s.story], ["width_cm", String(s.w)], ["depth_cm", String(s.d)],
    ["plan", JSON.stringify(s.plan)], ["extras", s.extra && JSON.stringify(s.extra)],
    ...(had ? [] : [["photo", file(s.photo)], ["gallery", s.gallery && JSON.stringify(s.gallery.map(file))]])]
    .filter(([, v]) => v).map(([key, value]) => ({ key, value }));
  ok(gql(`mutation($h: MetaobjectHandleInput!, $m: MetaobjectUpsertInput!) { metaobjectUpsert(handle: $h, metaobject: $m) { metaobject { id } userErrors { code message } } }`,
    { h, m: { fields, capabilities: { publishable: { status: "ACTIVE" } } } }));
  console.log("room set", s.slug);
}

// --- 5. pages (docs/INTEGRATION.md §5; needs read_content/write_content) ---
const pageId = {};
for (const [handle, title, templateSuffix] of [["rekomendasi", "Rekomendasi Produk", "rekomendasi"], ["perencana", "Perencana ruang", "perencana"],
  ["b2b", "Untuk Bisnis", "b2b"], ["garansi", "Cek garansi", "garansi"], ["inspirasi", "Inspirasi ruang", "inspirasi"], ["contact", "Hubungi kami", ""]]) {
  const found = gql(`query($q: String!) { pages(first: 1, query: $q) { nodes { id } } }`, { q: `handle:${handle}` }).pages.nodes[0];
  pageId[handle] = found?.id || ok(gql(`mutation($p: PageCreateInput!) { pageCreate(page: $p) { page { id } userErrors { code message } } }`,
    { p: { handle, title, templateSuffix, isPublished: true } })).page.id;
  console.log("page", handle, found ? "(kept)" : "(new)");
}

// --- 6. main and footer menus as the demo (needs read/write_online_store_navigation). A child with children = a mega column ---
const colId = (h) => gql(`query($h: String!) { collectionByHandle(handle: $h) { id } }`, { h }).collectionByHandle.id;
const col = (h, title, items = []) => ({ title, type: "COLLECTION", resourceId: colId(h), items });
const pg = (h, title, items = []) => ({ title, type: "PAGE", resourceId: pageId[h], items });
const http = (url, title) => ({ title, type: "HTTP", url, items: [] });
const menus = gql(`{ menus(first: 50) { nodes { id handle } } }`).menus.nodes;
const upsertMenu = (handle, title, items) => {
  const m = menus.find((x) => x.handle === handle);
  ok(m ? gql(`mutation($id: ID!, $t: String!, $h: String!, $items: [MenuItemUpdateInput!]!) { menuUpdate(id: $id, title: $t, handle: $h, items: $items) { menu { id } userErrors { code message } } }`, { id: m.id, t: title, h: handle, items })
    : gql(`mutation($t: String!, $h: String!, $items: [MenuItemCreateInput!]!) { menuCreate(title: $t, handle: $h, items: $items) { menu { id } userErrors { code message } } }`, { t: title, h: handle, items }));
  console.log("menu", handle);
};
const categories = [...TYPES.map((t) => col(t.toLowerCase(), t)), col("all", "Semua produk")];
const spaces = Object.entries(SPACE_HANDLE).map(([k, h]) => col(h, SPACES[k]));
upsertMenu("main-menu", "Main menu", [
  col("all", "Produk", [col("all", "Kategori", categories), col("all", "Koleksi", SERIES.map((s) => col(s.slug, s.name)))]),
  pg("inspirasi", "Ruang", [...spaces, pg("inspirasi", "Inspirasi ruang")]),
  pg("b2b", "Untuk Bisnis", [pg("inspirasi", "Inspirasi ruang"), http("/pages/b2b#form", "Konsultasi & penawaran")]),
]);
// footer columns as the demo's footer; theme/sections/footer-group.json has one menu block per handle
upsertMenu("footer-produk", "Produk", categories);
upsertMenu("footer-ruang", "Ruang", [...spaces, pg("inspirasi", "Inspirasi ruang")]);
upsertMenu("footer-bisnis", "Untuk Bisnis", [pg("b2b", "Layanan bisnis"), http("/pages/b2b#form", "Konsultasi & penawaran")]);
upsertMenu("footer-bantuan", "Bantuan", [pg("rekomendasi", "Rekomendasi Produk"), pg("garansi", "Cek garansi"), pg("contact", "Hubungi kami")]);

fs.rmSync(TMP, { recursive: true, force: true });
console.log("done");
