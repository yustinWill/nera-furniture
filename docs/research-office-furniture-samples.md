# Office / workplace furniture sample sites — second pass (2026-12-10)

For: Rexus office furniture line (Shopify custom theme). Brand first, purchase second, B2B/procurement, fast pages.
Skipped (covered earlier): Herman Miller, Steelcase, Vitra, Humanscale, Branch, Fully, Hem, Ergonofis, Secretlab, Stramm, Autonomous, Chitose, Ergotec.

## Oxihom (client's style sample)

**Identified (viewed in Helium after the user opened it, 2026-12-10).** https://oxihom.com/ is an Indonesian mass-market "Home & Office Appliance" brand. It sells plastic storage, kitchen containers, bathroom/cleaning items, gardening tools, and a line of mesh office/gaming chairs with series codes (FSC2, FM7003, FM7218, FGK2, F3, SM6).
- Home page order: pastel hero banner → trust bar (fastest delivery, 7-day return, 100% original, fast support) → "Shop by Category" tiles → 2 promo banners → "Deals of the Day", which links out to **Tokopedia, Shopee, TikTok Shop, Blibli and Lazada** → featured products grid with infographic product images.
- Borrow: marketplace buy buttons, trust bar, chair series as product families, category tiles first.
- Do not borrow: the pastel, promotional, marketplace look. It is the opposite of the brief's "clean, modern, expensive".
- (An earlier pass of this research could not identify it; that was before the user opened it.)

## How the measurements were taken (read before trusting the numbers)

- **HTML** = bytes of the home-page HTML document from `curl -sL`, which also gave platform markers (`cdn.shopify.com` / `window.Shopify`, `wp-content`, `<meta generator>`).
- **Transfer / requests** = `performance.getEntriesByType('resource')` in a real browser about 4 s after load. This is a **floor, not a total**: cross-origin files without `Timing-Allow-Origin` report 0 bytes, lazy-loaded media is excluded, and the cookie banners were left untouched (consent-gated scripts never loaded). Use it to rank sites roughly, not as page weight.
- **Visual style** = computed CSS (body/heading font, colours, size) plus the copy and nav. Screenshots were blocked by cookie banners my clicks could not dismiss, so palette and imagery notes are **not** a full visual review.
- Feature lists come from the live nav/link text and page text. Where only the label was seen and the page wasn't opened, the entry says so.

---

## A. Global contract / workplace brands

### 1. Haworth Asia Pacific + Haworth online store (verified, loaded)
- URLs: https://www.haworth.com/ap/en (from the US, `haworth.com` geo-redirected here) and https://shopping.haworth.com/en-sg
- **Platform (verified):** the AP brand site is **headless Shopify (Hydrogen on Oxygen)**: its assets load from `cdn.shopify.com/oxygen-v2/…`, `window.Shopify` is present, and media comes from Amplience. The store is **Shopify, Prestige theme** (`Shopify.theme.schema_name = "Prestige"`, response header `powered-by: Shopify`).
- Style: warm cream background `rgb(239,236,227)`, black text, **Plantin MT Pro serif** headlines over a system-ui body, short editorial headlines ("Alive, Not Loud."), people-in-workspace photography. The store uses Founders Grotesk on white.
- Worth borrowing:
  - Brand site and store are separate surfaces: the brand site sells the story, and "Shop Now" hands off to the store.
  - Store nav includes **Corporate Accounts**, with **Small & Midsize Business Program** and **Design Support** in the footer. This is the closest pattern to "brand first, purchase second, B2B".
  - Brand-site nav: Products (Seating / Desks & Tables / **Systems → Benching** / **Booths & Pods** / Partitions & Screens / Storage → **Lockers, Pedestals**), **Spaces**, **Workplace Services** (consultancy: feasibility studies, office analytics), Knowledge, **Where to Buy / Find a Dealer**, **myHaworth** login.
  - **Customer stories** (Henkel and Synopsys appear in the menu), **Fabrics & Finishes**, **Revit files**, online configurator, "Second Life" take-back and refurbishment.
  - Store has a country/currency selector that includes Singapore and Malaysia.
- Weight: AP site HTML 262 KB, 116 requests, ≥0.5 MB measured. Store 287 requests, ≥2.0 MB.

### 2. Kinnarps (verified, loaded)
- URL: https://www.kinnarps.com/
- Style: warm off-white `rgb(250,248,246)`, **Ivar Fine light serif** headlines at 56px, Roboto body, image-led Scandinavian restraint.
- Worth borrowing:
  - Top nav splits **Products** (Seating, Tables, Storage, Screens, Accessories) from **Environments** (Office, Education, Health & Social Care).
  - **Services** as a top-level item: Kinnarps Next Office (planning, from needs analysis to installation), Furniture cleaning, Refurbishment, Delivery.
  - **Client projects** (AstraZeneca Stockholm, Saab Stockholm), **Find us** (showrooms), **Colour Studio**.
- Not seen on the home page: CAD downloads, configurator, quote form, online shop.
- Weight: HTML 262 KB, 61 requests, ≥1.05 MB. Lean for its category.

### 3. Sedus (verified, loaded)
- URL: https://www.sedus.com/en/
- Platform: TYPO3 (meta generator).
- Style: white with a warm grey text colour `rgb(76,72,70)`, custom **SedusSans Light** headlines at 54px, workplace photography. A "Made in Germany since 1871" heritage line.
- Worth borrowing:
  - The product taxonomy is almost exactly the Rexus range: Task and executive chairs, Visitor chairs, **Single workstations, Team desks/benching, Conference and meeting tables, Storage units and lockers, Desk pedestals, Office cubes / room-in-room, Desk-mounted screens**, Desk accessories.
  - Solutions menu: **Worksettings, Workcafé, Application areas, Hybrid working environments, References, Furniture configurator, Services → Workspace Design**.
  - Knowledge → **Colours**, "Sedus x Kvadrat" (textile partner), World of colour.
  - Header links **PartnerNET** (dealer portal) and **MediaCenter**.
  - Home page has a projects grid with locations and a seasonal "New Arrivals" block. The shop is an external link in the footer.
- Weight: HTML 557 KB (heavy), 93 requests, ≥4.6 MB.

### 4. Nowy Styl (verified, loaded)
- URL: https://www.nowystyl.com/en/. The bare root `https://www.nowystyl.com` timed out from curl.
- Style: white, near-black `rgb(31,31,31)`, **Gotham** at light weight (44px headings), full-bleed project photography, stat counters.
- Worth borrowing:
  - The clearest **"shop by space"** menu seen: **Welcoming zone, Workstations, Managerial rooms, Meeting rooms, Teamwork areas, Focus room**, alongside product menus that include Workbenches, Height-adjustable desks, Lockers, Orga towers, Acoustic pods and Panels.
  - Home page sections by sector (Offices & corporations / Healthcare / Education).
  - A **projects carousel with client name + city** (Waverton Capital London, Groupe La Poste, BILLA, JTI…).
  - "Operational excellence / Expertise and research" value blocks offering workplace-strategy and acoustics consultancy.
- Weight: **≥23.7 MB transferred** (27.7 MB decoded), 106 requests. Almost certainly hero video. **A model to copy for IA, a warning for weight.**

### 5. Bene (verified, loaded)
- URL: https://bene.com/en/
- Platform: TYPO3.
- Style: black on white, **Trade Gothic Bold** headings, system-ui body. Austrian, architectural.
- Worth borrowing:
  - A dedicated **Product data** menu: **CAD data, BIM data, Technical data sheets, Catalogues**. This is the procurement and architect hook.
  - **Areas of application** (Collaboration, Meetings & Discussion, Interaction, Learning & Leisure, Services & Infrastructure).
  - **Design Lines** and **Designers** as browse axes, plus **Colours & Materials**, Office Guide and Colour Concepts.
- Weight: HTML 218 KB, 41 requests, ≥7.0 MB.

### 6. USM (verified, loaded)
- URL: https://www.usm.com/en
- Platform: Astro v5.3 (meta generator). A static-first framework, the fastest-feeling stack in this set.
- Style: pure white/black, Helvetica Neue, Swiss minimalism. Products shot as **cut-outs on plain backgrounds** (image filenames say "freisteller") next to room shots.
- Worth borrowing:
  - **Solutions → Working: Welcome, Focus, Collaborate, Meet, Organise.** Five verbs, very clean.
  - **How to buy** groups Configurator, Find a Store and Showrooms in one menu.
  - A Professionals area ("Support for Architects and Designers", "Support for Sales Partners").
  - Customer Care → Downloads, Delivery Times.
- Weight: HTML 280 KB, 114 requests, ≥0.3 MB measured (likely undercounted; images are cross-origin).

### 7. Framery (verified, loaded): acoustic pods
- URL: https://framery.com/en/
- Platform: WordPress (`wp-content` paths).
- Style: white, slate text `rgb(68,72,77)`, **FF Mark** at medium weight, product-in-office photography.
- Worth borrowing for Rexus's pods and screens:
  - **Get a quote**, **How to buy**, **Compare pods**.
  - **Framery Subscribe** (rental/subscription).
  - **Pod Placement Guide**, **Design your own**, **Downloads / Models**.
  - Use cases (Pods in offices, Pods in education, All cases).
  - Partner portals split **for architects & designers / dealer partners / installation partners**.
- Weight: HTML 308 KB, 95 requests, ≥4.1 MB.

### 8. Narbutas (verified, loaded)
- URL: https://www.narbutas.com/
- Platform: WordPress + WPML.
- Style: white, Roboto Light, uppercase campaign headlines, news-led home page.
- Worth borrowing:
  - **Planning Ideas Library** (ready-made layouts).
  - **Download area**, **Custom-made furniture**.
  - **Inspiring projects**, **Showrooms & Events** (London, Paris, NY, Chicago…), "sold in 60+ countries" dealer claim.
  - Award and sustainability proof points (German Design Award, EcoVadis rating) as news.
- Weight: **HTML only 74 KB**, 56 requests, ≥3.8 MB.

### 9. Okamura (global) (verified, loaded)
- URL: https://www.okamura.com/. `okamura.co.jp/en/` returned 404.
- Platform: WordPress (Site Kit, `wp-content`).
- Style: **Duplicate Sans**, black on white, "designed to the last detail" craft positioning. Japanese, which is relevant to an Asian brand.
- Worth borrowing:
  - Tight product nav (Office Chairs, Side & Guest, Conference, Stools, Lounge, **Desks & Benching**, Tables, **Pods & Panels**).
  - **Dealers / Showrooms / Sales Offices / Retail** as four separate "where to buy" routes.
  - Regional subsidiaries in SEA (Siam Okamura, Okamura Vietnam), Portfolio, NeoCon pages.
- Weight: HTML 94 KB, 121 requests, ≥4.4 MB.

### 10. Orangebox (verified, loaded)
- URL: https://www.orangebox.com/
- Style: light grey background `rgb(230,230,230)`, **Camber UltraLight** body with Camber Medium headings. Airy and editorial.
- Worth borrowing:
  - Short top nav: **Products, Case Studies, Materials Library**, Sustainability, Knowledge.
  - A **"Your selected resources"** panel, apparently a basket for collecting downloads (seen as a heading; not exercised).
- Weight: **HTML 46 KB, 34 requests, ≥0.4 MB.** The lightest contract site checked.

## B. SEA / Indonesian brands and dealers

### 11. KOKUYO Indonesia (verified, loaded): best local reference
- URL: https://www.kokuyo.co.id/ (title in Indonesian: "Perusahaan & Retail Furniture Kantor di Indonesia")
- Platform: WordPress + Elementor.
- Style: white, Nunito Sans bold headings, Bootstrap-like system body. Competent, not premium.
- Worth borrowing:
  - **Product menu by space: Work Space / Meeting Space / Common Space.**
  - **Download → 3D Design Product, E-Catalogue.**
  - **Inspiration → Articles, Case Study, Worksight.**
  - **Jakarta Showroom** CTA and "Contact us now". This is the local procurement flow buyers already expect.
- Weight: HTML 212 KB, 94 requests, **≥10 MB**.

### 12. Indovickers (verified, loaded): Indonesian maker and dealer
- URL: https://indovickers.com/
- Platform: WordPress 6.2.16 (outdated).
- Style: Poppins, white, body text a very light grey `rgb(163,163,163)` (poor contrast). Dated.
- Worth borrowing:
  - Categories include Seating, Table, Storage, **Partition System**, Banquet, Dormitory.
  - A **Principal** menu of foreign brands it represents (Wilkhahn, KI, Optima, David Rowland…).
  - **References**, **Downloads → Brochure, Finished Option** (finish swatches), Awards & Certification, **Locations**, plus a Shop with account creation.
- Weight: HTML 396 KB, **196 requests**, ≥7 MB.

### 13. Ergoworks Singapore (verified, loaded): Shopify
- URL: https://ergoworks.com.sg/
- **Platform (verified):** Shopify, **Impact** theme (`schema_name "Impact"`, theme "December 2026 Ergoworks").
- Style: **Playfair Display serif** headings over Poppins, white, promotional.
- Worth borrowing:
  - Nav items for B2B buyers: **Corporate Inquiry, Corporate Catalogue**, Testimonials, **Pods Rental**, Subscription Plan, **Trade In Program**.
  - Categories include Dual Benching, Work Station, Meeting Pods & Workspace Booth, Drawers & Pedestals.
- Weight: **HTML 1.07 MB, 476 requests**, ≥2.8 MB. A cautionary example of how an app-laden Shopify home page bloats.

### Not usable / not found (SEA)
- `highpoint.co.id`, `ichiko.co.id`, `viewpointoffice.com.sg`, `kokuyo.com.sg`, `chitose.co.id`: no connection (curl 000). These hostnames may simply be wrong. Not researched further.
- `brother.co.id` is **Brother printers**, not a furniture brand.
- `futurafurniture.co.id` loaded, but it is a ThemeWagon/Colorlib template (folding/stacking chairs, school furniture) at **≥30 MB**. Useful only as an anti-example.
- `kokuyo-furniture.com.my` (WordPress) and `informa.co.id` (consumer retail) loaded but were not inspected in depth.

## C. Office-furniture stores on Shopify

### 14. Desky Commercial (verified, loaded): Shopify B2B storefront
- URLs: https://deskycommercial.com.au/, reached from https://desky.com.au/ via "Commercial Sales" (`/pages/register`) and "Become a Reseller".
- **Platform (verified):** Shopify; both stores run the custom theme `schema_name "Desky AU"`.
- Style: navy text `rgb(36,51,73)`, Lato, clean retail.
- Worth borrowing:
  - A **separate commercial storefront** on the same theme, with **registration-gated** commercial sales.
  - Office-specific taxonomy: **Meeting Tables, Training Tables, Casual & Breakout, Meeting Chairs "Boardroom quality", Visitor Seating, Office Sofas & Lounges, Filing Cabinets, Office Pods, Our Services**.
- Weight: commercial home 215 requests, ≥0.76 MB. The B2C desky.com.au has HTML 960 KB and 452 requests.

Also confirmed on Shopify but not written up (consumer-chair or home-office focus): **SIDIZ** (sidiz.com, Symmetry theme, 378 requests) and **ErgoTune** (ergotune.com). FlexiSpot, Vari and UPLIFT loaded without Shopify markers.

Not checked this pass (time): Wilkhahn, Interstuhl, Boss Design (WordPress), Martela (Drupal 10), Arper, Andreu World, Actiu, Teknion AP (Sitefinity), Knoll, Profim (`profim.com` is an unrelated Italian property firm; the brand is `profim.eu`, HTML 192 KB). Senator: `senatorgroup.com` failed to connect.

---

## (1) Top 6 closest to the brief

1. **Haworth AP + shopping.haworth.com.** The only sample that is literally a premium workplace brand on Shopify. It has a brand-first site, a separate Prestige-theme store, and "Corporate Accounts / SMB Program / Design Support". This is the architecture the brief describes.
2. **Kinnarps.** The best "clean, modern, expensive" tone at a modest weight (≥1 MB): warm off-white, light serif, Products vs Environments vs Services, client projects.
3. **Sedus.** Its product taxonomy (workstations, benching, conference, lockers, room-in-room, screens) maps almost 1:1 to the Rexus office range, plus references, a configurator and a workspace-design service.
4. **KOKUYO Indonesia.** A local proof that Indonesian corporate buyers expect Work/Meeting/Common Space browsing, 3D/e-catalogue downloads, case studies and a Jakarta showroom CTA. Rexus can match the IA and beat it on polish and weight.
5. **Nowy Styl.** The richest shop-by-space IA (Welcoming zone → Focus room) and client-named project carousel. Copy the structure, not the 24 MB home page.
6. **Desky Commercial.** A practical Shopify pattern for procurement: a registration-gated commercial store with an office-only taxonomy. Pair it with Ergoworks' "Corporate Inquiry / Corporate Catalogue" links.

## (2) Five IA changes vs a home-office-first store

1. **Add "Spaces" as a top-level axis beside "Products".** Use Reception / Workstations / Meeting & Boardroom / Collaboration & Breakout / Focus & Pods / Storage & Lockers / Executive Office (sources: Nowy Styl, USM, Kokuyo ID, Sedus). Products stay as categories; Spaces become curated Shopify collections with editorial headers.
2. **Make "Projects" (case studies with client name + city + products used) a first-class section.** Link each project to its products, and show client logos on the home page (Haworth, Kinnarps, Nowy Styl, Narbutas, Kokuyo ID). Shopify blog or metaobjects can carry this without an app.
3. **Add a "For Business" hub in the main nav** covering: Request a Quote (Framery), Corporate Account / bulk pricing (Haworth store, Desky Commercial), Corporate Catalogue PDF (Ergoworks), Planning & Design Support (Sedus, Kinnarps, Haworth), and Delivery & Installation. Treat "Add to cart" as the secondary CTA on contract products and "Request quote" as the primary.
4. **Add a "Resources / Downloads" area with a spec block on every product page.** It holds Product data (spec sheet PDF, CAD/3D/BIM, e-catalogue, finish and material swatches, certifications such as SNI / BIFMA where true), following Bene, Kokuyo ID, Indovickers and Orangebox. Procurement teams and fit-out contractors need these before they buy.
5. **Add "Where to see it / Where to buy"** (Jakarta showroom, dealer/reseller list, contact sales) in the header utility bar, not the footer (Okamura, USM, Haworth, Kokuyo ID). Drop home-office-first devices like lifestyle bundles, gift cards and "work from home" promos from the primary nav.

Performance note for the theme: only Orangebox (≥0.4 MB) and Kinnarps (≥1 MB) were reasonably light; the "premium" look in this set is usually bought with 4–24 MB home pages (hero video, uncompressed photography). Get the expensive look from type and whitespace instead (a light serif or a grotesk, warm off-white backgrounds like Haworth AP and Kinnarps). Use a poster image in place of autoplay video.
