# Nera — integration procedure: from zero to live (draft v1, 2026-12-11)

How the theme in `theme/` meets a real Shopify store. Companion files: `docs/PLAN.md` (why),
`docs/CONTENT-MODEL.md` (the data contract), `docs/ADMIN-GUIDE.md` (how staff edit content),
`theme/metafields.json` (every definition, ready to apply).

Status: the theme passes Shopify Theme Check (`npx --yes @shopify/cli theme check --path theme`:
68 files, no offenses, 2026-12-11). It has **never been rendered by Shopify**: there is no store yet. Every step
below that depends on Shopify behaviour I could not test is marked ⚠ and must be confirmed in the development
store before it is repeated to Rexus.

Ground rules (from PLAN.md, unchanged):
- **Rexus creates and pays for every account** (Shopify, Xendit, Biteship, domain). We never create an account,
  never type their passwords or API keys, and never accept terms on their behalf.
- Native Shopify only: metafields, metaobjects, the theme editor. Apps: Xendit, Biteship, Search & Discovery.
- A push to `main` of this repo deploys the **public** GitHub Pages prototype. The theme never ships from `main`
  (step 7).

---

## 1. Rexus: create the store and give us access

1. Rexus creates the Shopify store with a Rexus-owned email. Plan: **Grow on annual billing** at minimum if live
   Biteship rates are required (PLAN §4.2); Basic cannot use them.
2. Settings › General: store currency **IDR** (Xendit's local channels need it, PLAN §4.1), time zone
   Asia/Jakarta, unit system metric.
3. Settings › Languages: Indonesian as the default language. ⚠ The theme ships `locales/id.default.json`; confirm
   Shopify accepts `id` as the default locale file name for an Indonesian store.
4. Online Store › Preferences: turn the **store password on** (soft launch, PLAN §1 phase L).
5. Give us access: **a staff account created by Rexus** (Settings › Users), decided 2026-12-12. It uses one staff
   seat (⚠ check the plan's seat count). We do not use a collaborator request, because that needs a Shopify Partner
   account on our side and we create no accounts.
   Permissions needed: Products, Collections, Online Store (themes, navigation, pages), Settings › Custom data,
   Apps (to see Search & Discovery). Not needed: Payments, Orders beyond test orders.

## 2. Create the custom-data definitions

Order matters: **metaobject definitions first**, because `custom.story` references `story_step`.

By hand (Settings › Custom data), using `theme/metafields.json` as the checklist:

| Step | Where | What |
|---|---|---|
| 2.1 | Metaobjects › Add definition | `story_step`: image (file, images only), heading (single line, required), text (multi-line). Storefront access: on. |
| 2.2 | Metaobjects › Add definition | `room_set`: the 9 fields in metafields.json. Turn on **Web pages** with URL handle `ruang` and **Active/draft status**. ⚠ check the resulting URL shape (`/pages/ruang/<handle>`). |
| 2.3 | Products › Add definition | the 19 product metafields, namespace `custom`, keys exactly as listed. Choice fields: add the **choices** validation (Limit to preset choices). `custom.story` → metaobject list → `story_step`. |
| 2.4 | Variants › Add definition | `custom.width_cm`, `custom.depth_cm` (integer). |
| 2.5 | Collections › Add definition | `custom.tagline`, `custom.lead_product`, `custom.gallery`. |
| 2.6 | Products › `custom.kind` | turn on "Use as smart collection condition" ⚠ (needed for the category collections, CONTENT-MODEL §2). |

By script: each object in `theme/metafields.json` is the input of the Admin GraphQL mutation it sits under
(`metaobjectDefinitionCreate`, `metafieldDefinitionCreate`). Sending them needs an Admin API token with the
`write_metaobject_definitions` and `write_products` scopes, which means a custom app **Rexus** creates and whose
token Rexus keeps; we never hold it. Replace `REPLACE with the id of story_step` with the id returned by 2.1.
⚠ The input field names follow the Admin GraphQL API as I know it; validate with one definition first.

Check: Settings › Custom data shows 19 product, 2 variant and 3 collection definitions, and 2 metaobject
definitions; every key matches CONTENT-MODEL §1–3 letter for letter (a typo silently renders nothing).

## 3. Collections

| Collection | Type | Condition | Template |
|---|---|---|---|
| Series: Lumo, Orbe, Sola, Arka | manual | — | `collection.series` |
| Spaces: Area kerja, Ruang rapat, Ruang eksekutif, Lobi & lounge | automated | Product tag equals `ruang:area-kerja` / `ruang:ruang-rapat` / `ruang:eksekutif` / `ruang:lobi` | `collection` (default) |
| Categories: Kursi, Meja, Penyimpanan, Aksesori | automated | `custom.kind` is one of the kinds ⚠ (else Product type) | `collection` |

Each: title, description (series: the story; spaces: the one-line intro), image (the hero). Series also fill
`custom.tagline`, `custom.lead_product`, `custom.gallery`. Series and spaces names are the prototype's demo names;
the trademark check on the series names is still open (PLAN).

## 4. Products

Two ways, both native:

- **CSV import** (Products › Import). Shopify's product CSV carries metafield columns named
  `Label (product.metafields.custom.<key>)`. ⚠ Confirm the exact header format by exporting one product that
  already has every metafield filled, then use that export as the template. List and reference metafields
  (`roles`, `story`, `documents`) are easier by hand.
- **By hand**, one product at a time, following ADMIN-GUIDE.

Per product: title, description, media (first image = packshot, then in-use photos; optional 3D model GLB + USDZ),
options **Warna** (with a swatch colour per value ⚠) and **Ukuran**, variants (delete the combinations not for
sale), price and compare-at price in IDR, tags `ruang:*`, and the §1 metafields. Price, sizes and copy in the
prototype are demo data: only Rexus's product sheet goes in.

## 5. Navigation and pages

1. Online Store › Navigation › `main-menu`: top items **Produk**, **Ruang**, **Untuk Bisnis**. An item with
   child links opens a mega panel; a child with its own children becomes a column with a heading.
2. A `footer` menu (or several; each becomes a footer column block).
3. Online Store › Pages, each with its template:

| Page | Handle | Template |
|---|---|---|
| Rekomendasi Produk | `rekomendasi` | `page.rekomendasi` |
| Perencana ruang | `perencana` | `page.perencana` |
| Untuk Bisnis | `b2b` | `page.b2b` |
| Cek garansi | `garansi` | `page.garansi` |
| Inspirasi ruang | `inspirasi` | `page.inspirasi` (all room sets; order = the section's room list) |
| Hubungi kami | `contact` | `page` (default) |

4. Settings › Policies: privacy, terms, refund, shipping (Rexus's legal text).

## 6. Search & Discovery filters

1. Install **Search & Discovery** (Shopify's own app, free).
2. Filters: Price, Availability, **Warna** (product option), `custom.width_cm`, `custom.height_adjustable`.
   ⚠ number metafields filter as ranges; confirm `width_cm` gives a usable range filter, else drop it.
3. The collection grid section renders whatever filters the app returns (`collection.filters`): no theme change
   is needed to add or remove one.

## 7. Getting the theme into the store

Install the Shopify CLI on our machine (no account is created by installing it). Then, logged in with the access
from step 1:

```bash
npx --yes @shopify/cli theme check --path theme
```

```bash
npx --yes @shopify/cli theme dev --path theme --store <rexus-store>.myshopify.com
```

`theme dev` serves a local preview against the real store data and hot-reloads; it does not publish.

```bash
npx --yes @shopify/cli theme push --path theme --store <rexus-store>.myshopify.com --unpublished
```

`--unpublished` uploads a **new, unpublished** theme. Publishing is a separate, deliberate click (step 11).

**Decided 2026-12-12: CLI push only, no GitHub theme sync.** The GitHub integration would need a branch with the
theme at its root, would make the theme code public (the repo is public), and would change the store theme on
every push to that branch.

`theme/metafields.json` is not a Shopify theme file; ⚠ confirm `theme push` ignores or rejects it, and add
`--ignore metafields.json` if it complains.

## 8. Theme editor (Online Store › Themes › Customize)

1. **Theme settings**: colours, fonts, favicon, **Halaman konsultasi bisnis** = the `b2b` page. Note: the fixed
   `data-gaya="nera"` look overrides some colours in CSS, so not every colour setting shows.
2. **Header**: menu `main-menu`; the two mega-card blocks (Rekomendasi Produk → `Produk`, Perencana ruang →
   `Ruang`) via their "Tampil di menu" setting; logo.
3. **Footer**: contact text, social links, one block per footer menu.
4. **Home**: hero image and text; series collections; reco band (page = `rekomendasi`); spaces collections; room
   sets (pick 3 `room_set` entries); B2B and warranty bands.
5. **Product** template: section order; "Halaman Rekomendasi Produk" in the main section; the two accordion
   blocks in Spesifikasi.
   "Di berbagai ruang": pick the four space collections in its Koleksi ruang setting, otherwise chairs and desks
   show only the spaces from their own ruang: tags.
6. **Garansi** page: the warranty system URL (prototype value `https://app.rexus.id/warranty/register`, recorded
   July 2026: **re-verify before launch**, PLAN §3).
7. **Perencana** page: the template blocks (one `handle × jumlah` per line, handles of real products).
8. **B2B** page: the field blocks (keep one Email field: Shopify needs `contact[email]` to send the form).

## 9. Payments and shipping (summary of PLAN §4, not re-researched)

- **Xendit**: Rexus installs **Xendit Payments** and adds the provider "Xendit Payment Gateway (New)"; any plan;
  needs a Xendit account with the Shopify integration User ID + Key, entered **by Rexus**; IP whitelisting off;
  store currency IDR. Rexus decides **Pending** (recommended for low-stock furniture) vs **Abandoned checkout**
  for unpaid VA/QRIS orders. Shopify adds its own transaction fee for third-party gateways (plan-dependent).
- **Biteship**: Rexus installs **Biteship: Multi-courier**; needs Grow annual or higher for live carrier rates.
  Open: which couriers take 25–50 kg desk boxes; likely live rates for chairs/accessories plus a zone rate
  "Pengiriman + instalasi" for desks.
- Both in **test mode** first. Checkout is Shopify's own; the theme only links to it (logo and colours below Plus).

## 10. Verification checklist (dev store, real phone and desktop)

Each item is an action with the result that must appear. Do them with the store password on.

**Every page**
- [ ] With announcement text empty, no bar shows; with text and a link, the bar shows and the link opens.
- [ ] Each `main-menu` item with children opens its mega panel on click; Esc closes it; the mega-card shows in the
      panel named in its block.
- [ ] On a 375 px wide screen the burger opens the menu drawer with the same links.
- [ ] Typing "meja" in search shows up to 4 product cards; "Lihat semua hasil" opens `/search` with results.
- [ ] Footer shows one column per menu block and only the social links that are filled.

**Product** (use one product with every field filled and one with only title, price and one photo)
- [ ] The full product shows hero, product bar, overview, story, gallery, features, size, 3D (if a model exists),
      specs, downloads, related. The sparse product shows no empty block (no story, no gallery, no 3D).
- [ ] "Di berbagai ruang" shows the product's space collections (a chair or desk: all four), then every room set
      that contains it; each tile opens its collection or room page.
- [ ] "Produk lain": the network panel shows one request to `/recommendations/products?section_id=…` and the
      four cards change to Shopify's recommendations (none of them this product or a mate from its series). On a
      new store Shopify may return none at first: the shop's first products then stay, which is correct.
- [ ] The product bar lists one link per section that rendered, and highlights the one in view while scrolling.
- [ ] Choosing a colour updates the price, the photo (when that variant has its own image) and the selected
      label; a combination that does not exist shows "Tidak tersedia" and disables the button.
- [ ] "Tambah ke keranjang" with quantity 2 opens the cart drawer with that variant × 2; `/cart.js` shows the same.
- [ ] With JavaScript off, the variant `<select>` shows and submitting adds the item via `/cart/add`.
- [ ] A product with `quote_first` = true shows "Minta penawaran" as the main button, linking to the b2b form.
- [ ] Size section: typing a room of 200 × 150 cm for a 140 × 70 cm desk says it fits with 90 cm clearance;
      150 × 100 cm says it does not.
- [ ] "Lembar spesifikasi" opens the print dialog with only the spec sheet on the page.
- [ ] Each file in `custom.documents` downloads, labelled with its alt text.
- [ ] `custom.specs` line `Berat: 78 kg` shows as row "Berat" / "78 kg".

**Cart**
- [ ] The drawer's + / − / Hapus change `/cart.js` quantities and the header count.
- [ ] "Checkout" opens Shopify checkout with the same lines; Xendit (test mode) and Biteship rates appear there.
- [ ] "Buka denah" opens the room plan beside the drawer with one box per floor item in the cart.

**Collection / series**
- [ ] A space collection lists only products tagged with its `ruang:*` tag.
- [ ] Each Search & Discovery filter narrows the grid; the active-filter pills remove themselves; sort changes order.
- [ ] A series page shows the hero, story, gallery (1, 2, 3 or 6 photos), its products and the other series.

**Home**
- [ ] Every home section renders from its theme-editor settings; an emptied heading or button disappears.

**Room set** (`/pages/ruang/<handle>` ⚠)
- [ ] The items list shows each product once with quantity = its rows in `plan` + its `extras` quantity, and the
      total equals the sum of the lines.
- [ ] "Tambah set ke keranjang" adds every item in one step and opens the drawer; "Buka denah" shows the set's
      layout.

**Rekomendasi Produk**
- [ ] Answering Set lengkap / 170 cm / 4–8 jam / 1 monitor / Mesh shows one desk and one chair with reasons; the
      side view shows seat and desk heights.
- [ ] "Tambah ke keranjang" adds both with the shown variants; at 5 sets the volume-quote link appears.
- [ ] A height with no fitting product shows the "Belum ada … yang pas" notice, not an empty result.

**Perencana ruang**
- [ ] Each template button fills the plan with the products in its block; drag, rotate, duplicate and delete work
      with mouse, touch and keyboard (arrows move, Enter opens the menu, Delete removes).
- [ ] Two items placed on top of each other are reported.
- [ ] The planner lists the whole cart; accessories show as "Aksesori · tidak ditata di denah" with their quantity only.
      − in the list and Hapus on the drawing remove only the box (row: "1 dari 2 di denah"); + puts it back without a
      cart request, and adds to the cart only once every unit is placed (as Duplikat does); templates and Kosongkan set it.

**Untuk Bisnis**
- [ ] Submitting with an empty required field shows "Wajib diisi." under it and does not send.
- [ ] A valid submission shows the thank-you text, and the store's contact email receives the fields, the tag
      `b2b-konsultasi` and "Lampiran" with the cart / plan summary.
- [ ] With a plan saved, ticking "Sertakan …" draws the plan under it; the email's "Lihat denah: …/pages/perencana?denah=…"
      link opens the planner with that exact plan (the planner page must use handle `perencana`).

**Garansi**
- [ ] A code `REX25` + 12 valid characters opens the warranty system in a new tab with `?barcode=<code>`; an
      unknown format shows the warning and "lanjutkan saja" opens the same URL.

**Performance (PLAN §5)**: Lighthouse mobile on home, product and collection meets the budget before launch.

## 10.1 First run on the real store: planner, cart and quote (ordered, about 15 minutes)

The demo (`proto/`) cannot prove these paths: its cart is in `sessionStorage`, Shopify's is `/cart.js`. Run this once
on the unpublished theme (`theme dev` or the `--unpublished` push from step 7), in order, before the §10 checklist.
Test carts only: nothing here reaches checkout.

**Set-up.** One desk with **two colour variants** and one chair, both with `custom.width_cm` / `custom.depth_cm`;
one lamp (`custom.kind` = lamp); the planner page with handle `perencana`; an empty cart. Desktop browser with
DevTools › Network open, filtered on `cart`.

1. **Cart loads before the planner syncs.** Add 2 chairs from the product page. Set Network throttling to *Slow 4G*
   and open `/pages/perencana`.
   → `GET /cart.js` answers before any `POST /cart/update.js`; the plan shows 2 chair boxes; the header still says 2
   (not 0, not 4). *If not:* the `window.NERA.cartLoaded` guard in `syncCart` and the arrival block at the end of
   `assets/nera-tools.js`.
2. **Planner → cart.** Throttling off. Press + on the desk once.
   → exactly one `POST /cart/update.js`, body `{"updates": {"<desk variant id>": 1}}` (`cartUpdate` in
   `assets/nera.js`); header 3; no toast (a single step stays quiet).
3. **Several at once.** Press a template button.
   → one `POST /cart/update.js`; toast "Keranjang diperbarui: N item · Lihat"; "Lihat" opens the drawer and its lines
   equal the planner list.
4. **Colour lines survive.** Empty the plan (Kosongkan). From the desk's product page add colour A, then colour B
   (two cart lines). Open the planner: 2 desk boxes. Press + on the desk once (every unit is placed, so the cart grows).
   → the request raises the last line (colour B) to 2; no third line appears. Kosongkan → both lines go to 0.
5. **Cart → planner.** In the cart drawer press + on the chair, then open the planner.
   → one more chair box, no doubling after a reload. "Atur denah" in the drawer on this page closes the drawer and
   scrolls to the planner (no second plan view).
   Tap a chair box › Hapus → no cart request; the row says "1 dari 2 di denah". Reload: the box stays removed. Its + puts
   the box back, again without a request. The list's − also sends no request: it removes a box, never a cart unit.
6. **Accessories are left alone.** Add the lamp, then press Kosongkan in the planner.
   → toast "Keranjang dikosongkan · Lihat"; desks and chairs leave the cart, the lamp stays.
7. **Quote form, plan from the planner.** Build a plan with an L shape, open the B2B page.
   → "Sertakan isi keranjang (N item) dan denah ruangan"; ticked, the plan is drawn under it with the blocked corner
   hatched and every item boxed (sizes come from `sz`, saved with the plan by `planSet`). Unticked, it hides.
8. **Quote form, plan from a room set.** Empty the cart. On a room set press "Tambah set ke keranjang" and accept
   "Ganti denah di keranjang dengan denah set ini?". Go straight to the B2B page without opening the planner.
   → the preview still boxes every item (sizes from the cart's products, `size()` in `b2b()` of `assets/nera.js`).
9. **The email link.** Submit the form with a real inbox as the store's contact email.
   → "Lampiran" lists each cart line once, then "denah W × D cm (tidak persegi)", then
   "Lihat denah: https://<store>/pages/perencana?denah=…". Open that link in a private window: the same room, blocked
   areas, positions and rotations; the address bar drops `?denah=`. That window's cart stays as it was until the plan is
   first edited (the sync waits for `/cart.js`), then it takes the plan's items, as in step 2.
10. **Admin box only in the editor.** Open the planner page in Online Store › Themes › Customize.
   → "Admin: salin ke Room set" appears above the item list (the section adds `data-admin` only when
   `request.design_mode`); "Salin" copies; the same page outside the editor has no such box.

Anything that fails here is a theme bug, not content: note the step number and the Network request, and stop before
§11.

## 11. Go-live and rollback

Go-live (PLAN §1 phase L):
1. Online Store › Themes: the current live theme stays published; the new theme sits in the library.
2. Preview the new theme on phones (Theme library › … › Preview), run §10 once more.
3. **Publish** the new theme. Shopify keeps the previous theme in the library, unpublished.
4. Switch the domain (Rexus, Settings › Domains), then turn the store password off.

Rollback:
- Theme problem: Online Store › Themes › Theme library › previous theme › **Publish**. Immediate; content
  (products, metafields, metaobjects, pages) is untouched because it lives in the store, not the theme.
- Before every publish, **Duplicate** the live theme first, so a known-good copy always exists.
- Theme-editor mistakes: each theme has its own editor history; a duplicate made before the change is the
  reliable undo. ⚠ Confirm whether the editor's version history covers section settings on this plan.

## 12. Things the theme does not do yet

- The planner's "Salin denah" panel (copies `room_set` width, depth, plan and extras) is built but appears only inside the theme editor; ⚠ copying from the editor iframe is untested (no store yet).
- The finder and planner read the first 250 products of the shop (`paginate by 250` ⚠); enough for launch.
- Room pages look products up with `all_products`, ⚠ limited to 20 different handles per page.
- Product JSON-LD comes from `{{ product | structured_data }}` ⚠; check with Google's Rich Results Test.
