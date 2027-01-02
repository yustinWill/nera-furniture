# Nera — content model (v3, 2026-12-30: the 3-chair redesign)

The contract between the theme (`theme/`) and the Shopify admin. v2 (series, room sets, spaces, the
planner) is gone with the pivot to three home ergonomic chairs; it is in git history before this date.
Bahasa Indonesia only; no language switcher. **Layout follows the Figma; colours, font and wordmark follow the
blueprint deck** (slide 31: Pine #1F4F43 buttons and logo, Sage #D9DED3 quiet areas and photo backgrounds, Plaster
#F5F6F3 background, Rust #B4583A small touches such as the cart count; DM Sans; the logo is the deck's N mark +
"Nera" (theme/assets/nera-logo.png, white in the footer); a logo image in theme settings replaces it). Pill buttons and the frosted header stay.

Rules: native fields first, metafields second, metaobjects only for content with its own shape. Namespace
`custom`. An empty field hides its block.

## 1. Products (chairs)

| What | Shopify | Notes |
|---|---|---|
| name, price, photos, description | native | price is shown once, never struck out; description = "Ukuran dan detail" on the chair page |
| colours | option **Warna** — keep it the FIRST option | the shop shows **one card per colour that has its own variant image**; the first colour always gets a card (product photo); other colours without a photo get no card and no filter entry. On the chair page, picking a colour that has its own variant image shows that photo. Dot colours: link **Warna** to Shopify's colour list (product › Warna › "Hubungkan ke metafield" › Color) and pick or add an entry; any name works ("Putih Gading"). Unlinked names are looked up in the store's colour list by label, then the fixed lines in `snippets/nera-color.liquid` |
| photo sets per colour | product photos' **alt text** | a photo whose alt text names a colour value (e.g. "Kursi Lounge Beludru Toska, samping") shows only while that colour is picked; photos naming no colour always show. The variant's own photo is the main picture; without one, the colour's first photo |
| other options | up to 2 more Shopify options, e.g. **Sandaran kepala** (Dengan / Tanpa), Ukuran, Bahan | buttons under the colour dots on the chair page; each combination is a variant with its own price, SKU, stock and (optional) photo. A combination that isn't created or is sold out fades and the button says "Kombinasi ini tidak tersedia" / "Habis". They add no shop cards (cards are per colour). Picking updates the address (`?variant=`), so a link opens that exact choice. Sample: ARDEN, Hitam / Rust × Dengan / Tanpa (Rust + Tanpa not created) |
| one line under the name (admin: "3. Tagline") | `custom.tagline` (single_line_text) | cards, chair page, finder result |
| room photos (admin: "1. Foto ruang") | `custom.room_photos` (list.file_reference, images) | chair page: the first = the full-width photo at the top with the name and tagline (blueprint: "a room comes first"); the rest (up to 4) = **Di rumah** mosaic, caption = the photo's alt text (none when it is just the chair's name). Empty = no top photo, the page starts at the buy block |
| opening statement (admin: "2. Pembuka") | `custom.intro` (multi_line_text) | one short paragraph, large and centred, under the top photo |
| highlights (admin: "4. Sorotan") | `custom.highlights` (list of **Sorotan kursi** entries: Nama (admin list only, e.g. "SOREN 1 · …"), Judul, Teks, Foto) | the story after the buy block: the first = a full-width photo with its line under it, the rest alternate text and photo. Add entries in Content › Metaobjects › Sorotan kursi, then pick them on the product. Samples on SOREN, ELIO, ARDEN (3 each, copy from the blueprint) |
| 3D model (best) | product media, 3D model (GLB, ideally under ~5 MB; Shopify makes the iPhone USDZ itself) | replaces the spin: turns by itself (one turn per 18 s, resumes 3 s after a drag), drag in any direction, pinch to zoom, round pause/play and expand (full window) buttons, a ring with the load percentage while the file downloads. No AR button (removed 2026-12-31; model-viewer can add one later). Colour variants inside the file (KHR_materials_variants) **named like the Warna values** ("Putih", "Hijau") switch with the colour dots; unnamed ones follow by position. Source: the maker's CAD, converted and optimised, or a 3D artist. SOREN carries a TEST model (Khronos "Sheen Chair", CC BY 4.0): delete it when NERA's own arrives |
| 360° spin (admin: "5. Foto 360° (opsional)") | `custom.spin` (list.file_reference, images) | one full turn, in order (24–36 photos on a turntable, same light and crop). Empty or 1 photo = a still photo. Turns by itself, a drag takes over, resumes after 3 s; round pause/play button. The 3 sample chairs have none (the test lists were 1–4 ordinary photos, removed 2026-12-31) |
| video | product media, video (upload or YouTube) | under the gallery; plays muted while on screen, sound via its controls; none under reduced motion |
| shop filters | tags `fitur:<slug>` (e.g. `fitur:sandaran-kepala`) | label = slug with spaces, capitalised |
| downloads / 3D model files (admin: "6. Unduhan arsitek") | `custom.documents` (list.file_reference) | chair page › **Spesifikasi** (under the description, "File menyusul" when empty) and "Model 3D untuk kantor" on page `b2b`; link text = the file's alt text (e.g. "Revit"), else its file name / extension |

The sample chairs SOREN, ELIO, ARDEN (vendor `NERA (SAMPLE)`, tag `sample`) are placeholders; prices,
colours and photos are not NERA's. Seed: `tools/seed-chairs.mjs`. A fourth sample, **Kursi Lounge Beludru**
(`kursi-lounge-beludru`, same vendor and tag, made by hand 2026-12-31), shows price and a photo SET per colour:
Oranye Rp 4.200.000 and Toska Rp 4.450.000, three photos each (depan, samping, belakang) rendered from the Sheen
Chair 3D model (Khronos, CC BY 4.0), so it is the same chair in both colours. Delete it with the other samples.

Publish each chair to **Online Store** and **Inbox** (the chat recommends only products on Inbox).

## 2. Find your NERA (page `rekomendasi`, hidden while theme setting "Tampilkan Find your NERA" is off)

Rules live in **Content › Metaobjects › Aturan rekomendasi** (`finder_rule`), so NERA's Excel table becomes rows here:

| Field | Type | Meaning |
|---|---|---|
| `urutan` | integer, required | rules are read in this order |
| `tinggi`, `torso`, `berat`, `jam`, `posisi` | text with fixed choices | empty = any answer |
| `kursi` | product, required | the chair this rule picks |
| `varian` | variant, optional | one option of that chair, e.g. ARDEN · Hitam / Dengan: shown under the name, and "Lihat kursinya" opens the chair with it picked. Sample: rule `contoh-2` (suka bersandar) |
| `catatan` | text | staff note; the entry's name |

The first rule whose every filled field matches wins; a skipped question only matches rules that leave it
empty, so keep a last rule with every field empty as the fallback. The questions and their answers are
blocks of the `nera-finder` section; an answer must be spelled exactly like the choice in the definition.

## 3. Theme editor

| Where | Section | Content |
|---|---|---|
| every page | `nera-announcement` | text, link; empty = hidden |
| every page | `nera-header` | menu (`main-menu`, flat, 6 items); logo from theme settings, else the shop name |
| every page | `nera-footer` | menu columns (blocks: `footer-layanan`, `footer-bantuan`), mission text, newsletter (customer form, tag `newsletter`), legal menu (`footer-legal`) |
| home | `nera-promo` | promotion / collab / launch banner: small label, heading, text, button, photo (the photo links like the button), dark or light panel; switch off with the section's eye icon. SAMPLE now: "ARDEN sudah tiba." launch, label "Kursi baru · Januari 2027" (made-up date) |
| home | `nera-slides` | room photos with a line of text; arrows only, nothing moves by itself |
| home, page `ruang` | `nera-rooms` | tiles: photo, caption, the chair it opens |
| home | `nera-services` | big cards (colour panel + photo) and small notes |
| home | `nera-chairs` | a collection's chairs: photo, name, one line |
| chair page | `nera-product-main` | blocks = the closed details (rich text + link); "Ukuran dan detail" = description |
| chair page, page `ruang` | `nera-band` | photo + invitation, or a plain panel; "only with Find your NERA" hides it while the finder is off |
| page `cerita` | `nera-story`, `nera-rows`, `nera-cards` | story text, Visi / Misi / Keyakinan rows, certificates (empty image = "… menyusul") |
| page `b2b` | `nera-b2b-form`, `nera-downloads` | form fields as blocks (an email field posts as `contact[email]`, tagged `b2b`); chairs for the 3D models |
| page `lokasi` | `nera-locations`, `nera-cards` | places (name, details, the address for Google Maps; no API key) |
| page `garansi` | `nera-warranty` | warranty system URL, FAQ blocks |
| theme settings | | logo, WhatsApp, Instagram, TikTok, colours (Pine, text, muted text, Plaster, Sage, dark panel, Rust), font (DM Sans); **Tampilkan Find your NERA** (off), **Tampilkan pelengkap di keranjang** (off) |

Cart add-ons ("Bikin makin nyaman"): Shopify's complementary products, set per chair in the **Search &
Discovery** app; shown only while the theme setting is on.

## 4. Chat (Shopify Inbox)

The chat bubble replaces "Ask us". Contact details for the AI go in **Agentic › Knowledge base › Contact
Details** (the persona refuses them). WhatsApp: fact `nera_whatsapp`, placeholder number `6280000000000`.
