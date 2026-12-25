# Nera — content model (draft v2, 2026-12-11)

The contract between the theme and the admin: every piece of prototype data (`proto/app.js`) and
where it lives in Shopify. `docs/ADMIN-GUIDE.md` (how staff edit it) and `theme/` (the Liquid that
reads it) both follow this file. Change a name here first, then in both.

Rules:
- Native Shopify fields first, metafields second, metaobjects only for content with its own shape.
- Metafield namespace is always `custom` (what the admin creates by default).
- Choice fields use a **choices validation** in the definition, so a typo cannot reach the theme.
- An empty field hides its block. The theme never shows a placeholder to shoppers.
- ⚠ = not yet confirmed in a real Shopify store; check it in the dev store before telling Rexus.

## 1. Products

| Prototype (`PRODUCTS[]`) | Shopify | Type | Notes |
|---|---|---|---|
| `h` | handle | native | the URL: `/products/<handle>` |
| `name` | title | native | |
| `price` | variant price | native | IDR |
| `was` | variant compare-at price | native | shows the struck-out price and "Hemat Rp X" |
| `imgs[]`, `angles[]` | product media | native | first image = packshot; then photos in use |
| `model` | product media, 3D model (GLB + USDZ) | native | "Lihat dalam 3D" appears only when a model exists |
| `video.film` | product media, video (uploaded) or a YouTube link | native | the first one = the "Film" band; title = its alt text, else the tagline; Vimeo links are skipped |
| `video.loop` | `custom.hero_video` | file_reference (video) | silent 6–15 s loop over the hero photo; empty = photo only |
| `colors[]` | option **Warna**, linked to the category metafield **Color** (`shopify.color-pattern`) | native | each colour is a store-wide **Color** entry (Content › Metaobjects › Color): label = the name shown (any name, e.g. "Putih Gading"), colour = the dot's hex, base colour = only for Shopify's filter. Needs a product category that allows Color: Shopify does NOT allow it on Desks, Sideboards or any Furniture › Tables category (checked 2026-12-25); use e.g. Office Chairs, Armchairs, Workspace Tables, Conference Room Tables, Storage Cabinets & Lockers, Bookcases, Desk Lamps. Shopify leaves `value.swatch` empty on this store (checked 2026-12-25, API and admin link alike), so the theme takes the hex from the linked entry with the same label. Unlinked = text buttons |
| `opts[]` (Ukuran) | option **Ukuran** | native | footprint per value: variant metafields below |
| `na[]` | the variant is missing or unavailable | native | |
| `kind` | `custom.kind` | single_line_text, choices: `task exec meeting lounge desk table coffee storage lamp` | drives the type (`chair / desk / table / storage / accessory`) |
| `w`, `d` | `custom.width_cm`, `custom.depth_cm` | number_integer | footprint, for the planner and the "fits your room" check |
| `min`, `max` | `custom.height_min_cm`, `custom.height_max_cm` | number_integer | desk: top height; chair: seat height; same value for a fixed height |
| `adj` | `custom.height_adjustable` | boolean | |
| `userMin`, `userMax` | `custom.user_height_min_cm`, `custom.user_height_max_cm` | number_integer | body height the product fits (chairs) |
| `finder.slot` | `custom.finder_slot` | single_line_text, choices: `desk chair` | empty = the recommendation ignores this product |
| `finder.style` | `custom.finder_style` | single_line_text, choices: `mesh kulit kain` | chairs only |
| `finder.rank` | `custom.finder_rank` | number_integer | 1 = picked first when several fit |
| `roles[]` | `custom.roles` | list.single_line_text, choices: `office creator exec team` | |
| `spaces[]` | product **tags** `ruang:area-kerja`, `ruang:ruang-rapat`, `ruang:eksekutif`, `ruang:lobi` | native | the space collections are automated on these tags (§2) |
| `tag` | `custom.tagline` | single_line_text | one sentence under the name |
| `statement` | `custom.statement` | multi_line_text | the opening paragraph |
| `story[]` | `custom.story` | list.metaobject_reference → `story_step` | the scroll story; empty = section hidden |
| `size` | `custom.size_note` | multi_line_text | the sentence beside the size drawing |
| `specs[]` | `custom.specs` | multi_line_text, one `Label: nilai` per line | split on the first colon |
| `docs[]` | `custom.documents` | list.file_reference (PDF) | label = the file's alt text, else its file name; the file type shown comes from the URL extension |
| `quote` | `custom.quote_first` | boolean | "Minta penawaran" becomes the main button |

**Variant metafields** (only when the size changes the footprint): `custom.width_cm`, `custom.depth_cm`
(number_integer). The recommendation picks the smallest variant wide enough; empty = use the product's.

## 2. Collections

| What | Shopify | Fields |
|---|---|---|
| Series (Lumo, Orbe, Sola, Arka) — `SERIES[]` | manual collection, template `collection.series` (**required**: the theme finds series by this template, for "Koleksi lainnya" and "Dari koleksi") | title, description = story, image = hero; `custom.tagline` (single_line_text), `custom.lead_product` (product_reference), `custom.gallery` (list.file_reference, images; 1, 2, 3 or 6 are used) |
| Spaces (Area kerja, Ruang rapat, Ruang eksekutif, Lobi & lounge) — `SPACES`, `SPACE_LINE` | automated collection: product tag equals `ruang:…`; **collection handle = the part after `ruang:`** (tag `ruang:area-kerja` → collection `area-kerja`) | title, description = the one-line intro, image = hero (also the product page's "Di berbagai ruang" photo) |
| Category (Kursi, Meja, Penyimpanan, Aksesori) | automated collection on `custom.kind` ⚠ (else on product type) | title, image |
| Filters on the shop page | **Search & Discovery** app (Shopify's own, free) | filters on price, Warna, `custom.width_cm`, `custom.height_adjustable` ⚠ |

## 3. Metaobjects

| Definition | Fields | Used by |
|---|---|---|
| `story_step` | `image` (file, image), `heading` (single_line_text), `text` (multi_line_text) | product scroll story |
| `room_set` — `SETS[]` | `name`, `room_type` (choices `workstation meeting executive reception home`), `photo` (file), `gallery` (list.file), `story` (multi_line_text), `width_cm`, `depth_cm` (number_integer), `plan` (json: `[["handle", x, y, rotation], …]`, cm, rotation 0–3), `extras` (json: `[["handle", qty], …]`, items not drawn on the plan) | Inspirasi gallery, room pages (metaobject **web pages**, URL handle `ruang` ⚠, template `metaobject/room_set`), "Beli satu set" |

`plan` is not typed by hand. It is copied out of the room planner: inside the theme editor
(`request.design_mode`; in the prototype `planner.html?admin`) the planner shows "Admin: salin ke
Room set" with `width_cm`, `depth_cm`, `plan` and `extras` (accessories in the cart), each with a
copy button (ADMIN-GUIDE C4). Columns and blocked areas (`cuts`) are not saved.

## 4. Theme editor (Online Store › Themes › Customize)

Section settings and blocks: things staff change, but which are not per-product data.

| Where | Section | Settings / blocks |
|---|---|---|
| every page | `nera-announcement` | text, link; empty = bar hidden |
| every page | `nera-header` | menu = Navigation menu `main-menu`; blocks `mega-card` (menu_item = which top menu it appears under, label, title, optional text, link) for Rekomendasi Produk and Perencana ruang; logo |
| every page | `nera-footer` | menus, contact text, social links |
| home | `nera-hero` | image, optional eyebrow (large series name), heading, text, button label, link |
| home | `nera-series-grid` | collections (list), heading |
| home | `nera-reco-band` | label, heading, text, button label, page (button target), duration ("± 1 menit"); blocks `step` (text) |
| home | `nera-spaces` | collections (list), heading |
| home | `nera-room-sets` | metaobjects `room_set` (list), heading |
| home | `nera-b2b-band`, `nera-warranty-band` | heading, text, image, button label, link |
| product | `nera-product-main`, `nera-product-gallery`, `nera-product-story`, `nera-product-features`, `nera-product-size`, `nera-product-specs` (with the downloads under its heading), `nera-product-3d`, `nera-product-lookbook`, `nera-product-related` | order and visibility; content comes from §1. Also: `nera-product-main` setting `finder_page` (target of "Cari set yang pas"); `nera-product-specs` blocks `accordion` (title, rich text) for "Pengiriman & instalasi" and "Garansi"; `nera-product-related` heading ("Dari koleksi …" + "Produk lain"); `nera-product-gallery` hides under 2 photos; `nera-product-lookbook` ("Di berbagai ruang") has heading + `spaces` (collection list) and no content of its own: the product's `ruang:` collections (chairs and desks also get the other `spaces`), then every `room_set` whose plan or extras name the product |
| collection | `nera-collection-hero`, `nera-collection-grid` | products per row, sort shown |
| series collection | `nera-series-page` | heading of "Koleksi lainnya" |
| room page | `nera-room-set` | button labels |
| page `rekomendasi` | `nera-finder` | intro text, result button labels |
| page `perencana` | `nera-planner` | blocks `template` (label, width_cm, depth_cm, items: one `handle × jumlah` per line) |
| page `b2b` | `nera-b2b-form` | heading, text, image, submit and thank-you texts; blocks `field` (label, type text/email/tel/select/checkbox/textarea, options, required) — decided 2026-12-11. An email field always posts as `contact[email]` (Shopify needs it); a hidden `contact[Lampiran]` carries the cart / room plan; the message is tagged `b2b-konsultasi` |
| page `garansi` | `nera-warranty` | heading, text, warranty system URL; blocks `faq` (question, answer) |
| theme settings | `config/settings_schema.json` | colours, fonts, style preset (hangat / okamura), `b2b_page` (target of every "Minta penawaran" link) |

## 5. Stays in code (not editable from the admin)

Changing these needs a developer. They are logic, not content:

- Recommendation (`nera-finder`): the 5 questions and the rules (`WIDTH`, `SIT_STAND_FROM`, `ergo()` body ratios).
- Planner: drawing, dragging, clearance in front of desks and lounge chairs (`FRONT`: 90 / 45 cm).
- Size drawing on the product page.
- Checkout: Shopify's own (logo and colours only below Plus). Payment = Xendit app, shipping rates = Biteship app.

## 6. Not built (no contract entry yet)

