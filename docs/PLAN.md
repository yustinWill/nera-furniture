# Rexus Furniture — Shopify custom theme: plan (draft v0.1, 2026-12-10)

Status: **draft for discussion**. Nothing is decided. Every Rexus fact (products, prices, specs,
warranty terms, SLAs, services) is still a placeholder; §9 lists what we need from Rexus.

Companion files:
- `research-similar-sites.md` — reference sites, what to borrow, every URL marked verified vs search-only.
- `proto/` — clickable prototype (static HTML/CSS/JS, ~30 KB of code). Run: `python3 -m http.server 4747` inside `proto/`.

---

## 0. The headline risk: the calendar

Today is **10 Dec 2026**. "Live in January 2027" leaves **6–7 working weeks**, with Christmas and New Year
in the middle. That is enough for the **theme + checkout**. It is **not** enough if launch waits on a
4-environment photoshoot for every product. The plan below keeps the lookbook system in scope but lets
the *content* launch thin (1–2 scenes per hero product, renders allowed) and fill in during February.

---

## 1. Phases to January 2027

| # | Window | Work | Exit criteria |
|---|---|---|---|
| 0 | 10–16 Dec | Kickoff. Rexus answers the §9 questions, **creates** the Shopify store, Xendit and Biteship accounts and invites us as collaborators (we create no accounts). Product data sheet (dims, prices, variants). | Store access, plan chosen, product list frozen for launch |
| 1 | 14–23 Dec | Visual design signed off *in the browser* (prototype → real fonts/photos). Theme scaffold, metafield + metaobject definitions, settings schema. | Home + PDP approved by Rexus |
| 2 | 22 Dec – 9 Jan (minus 24–26 Dec, 31 Dec–1 Jan) | Build sections: PDP + dimension visualizer, finder, lookbook, B2B form, warranty hub. Xendit + Biteship configured in **test mode**. Content entry starts. | All templates work with real product data |
| 3 | 11–22 Jan | Content (photos/renders), QA on real phones, performance gate (§5), test orders end to end (pay → ship label → tracking), legal pages, Rexus UAT. | Budget met on mobile; 3 successful test orders |
| L | 25–29 Jan | Soft launch behind password → domain switch → monitor. | Live |
| P2 | Feb–Mar | SEO work (§6), AR/3D, quote basket, reviews tagged with reviewer height, Shopify Flow → CRM, warranty registration/extension, English via Shopify Markets. | — |

**Critical path:** product dimension data (blocks visualizer + finder), lookbook imagery, and the
Shopify plan decision (blocks Biteship, see §4.2).

---

## 2. Theme architecture (Online Store 2.0)

> **Superseded 2026-12-12:** the build uses our own theme in theme/, not a Dawn fork (see §8.1). The text below is the original reasoning.

**Recommendation: fork Dawn** (Shopify's reference OS 2.0 theme) and restyle it, rather than starting
from an empty theme. Reason: with ~6 weeks, Dawn already gives cart, predictive search, accessible
menus, product media with native 3D/AR, and good performance defaults; we delete what we don't use and
add 5 custom sections. A from-scratch theme looks cleaner on paper but spends the January window on
plumbing. *(Decision for you — see §8.)*

```
layout/theme.liquid            one CSS file, one small deferred JS, Organization JSON-LD
sections/ header-group.json footer-group.json
  hero.liquid  category-tiles.liquid  finder-teaser.liquid  featured-collection.liquid
  lookbook-editorial.liquid  b2b-band.liquid  warranty-band.liquid
  main-product.liquid  dimension-visualizer.liquid  product-lookbook.liquid
  product-finder.liquid  b2b-procurement-form.liquid  warranty-hub.liquid
templates/ index.json  collection.json  product.json  product.chair.json
  page.finder.json  page.b2b.json  page.warranty.json
assets/ base.css  finder.js (~3 KB)  dimension-viz.js (~3 KB)  lookbook.js (~1 KB)
```

Every visual block is a section with settings, so Rexus can reorder/re-copy pages in the theme editor
without a developer. Design tokens (colours, type scale) live in `settings_schema.json`.

**Data model** (all native, no app):

| Where | Field | Used by |
|---|---|---|
| Product metafield `custom.*` | `width_cm`, `depth_cm`, `height_min_cm`, `height_max_cm`, `height_adjustable` (bool) | visualizer, finder, collection filter |
| | `seat_height_min_cm`, `seat_height_max_cm`, `user_height_min_cm`, `user_height_max_cm` (chairs) | visualizer, finder |
| | `roles` (list: office / creator / exec / team), `load_capacity_kg`, `warranty_years`, `spec_sheet` (file) | finder, buy box, downloads |
| | `lookbook_scenes` (list of metaobject refs) | product lookbook |
| Metaobject `lookbook_scene` | `environment` (home / corporate / executive / studio), `image`, `caption`, `hotspots` (list of `{product, x%, y%}`) | PDP lookbook + homepage editorial |
| Metaobject `ergonomics_rule` (or shop metafield) | Rexus's own height → desk/seat table | finder + visualizer (replaces the placeholder ratios) |

---

## 3. Key features — how each is built

| Feature | Build | Why not an app | Prototype |
|---|---|---|---|
| **Product finder** (role, height, adjustable, hours → set) | Custom section on `page.finder`. Liquid prints the eligible products + metafields as a small inline JSON; ~3 KB vanilla JS scores them. "Pengadaan untuk tim" answer hands the set to the B2B form. | Quiz apps (e.g. the RevenueHunt app Stramm uses) inject third-party JS on every page; ours is one small script on one page. | `finder.html` ✅ |
| **Dimension visualizer** | Inline SVG section driven by metafields: side view (user silhouette at their height, desk at slider height, dashed sitting/standing ideals, lift-range band) + top-down "muat di ruangan Anda?" check with chair clearance. | Nothing to install; SVG costs no image bytes. | `product.html` ✅ |
| **Fit on the variant** | Each size/variant swatch shows "Cocok untuk tinggi X–Y cm" (Herman Miller / Secretlab pattern). | — | Phase 1 build |
| **AR / 3D** (optional) | Shopify-native 3D model media (GLB + USDZ). `model-viewer` loads **only when the shopper taps "Lihat di ruangan"**, so it costs nothing on load. Needs 3D files from Rexus. | Native. | Phase 2 |
| **Lookbook** | `lookbook_scene` metaobjects referenced from products; tabbed environments, lazy images, hotspots → shop the look. Same scenes feed the homepage editorial. | Native metaobjects; no lookbook app. | `product.html#lookbook` ✅ |
| **Corporate procurement form** | Native `{% form 'contact' %}` with extra `contact[...]` fields (company, PIC, title, email, WhatsApp, city, quantity band, categories, timeline, PKP invoice, notes, consent). Lands in the store's contact email, tagged. **Fields are editable in the theme editor:** each field is a section block (`field` block: label, type text/email/tel/select/checkbox/textarea, options, required), so Rexus adds, removes, renames and reorders fields without code; the block label becomes the `contact[...]` key in the email. Decided 2026-12-11. Phase 2: Shopify Flow → CRM/Sheet; Stramm-style multi-SKU **quote basket**. Shopify B2B (company accounts, price lists) only on Plus. | Native, zero JS. | `b2b.html` ✅ |
| **Warranty claim** | Branded warranty hub: scan the QR, or type the code → hand off to Rexus's existing warranty system. Recorded July 2026: Rexus warranty QR codes encode `https://app.rexus.id/warranty/register?barcode=<code>` and codes are `REX` + 2-digit year + 12 chars. **Re-verify before build.** | We don't rebuild a claim system that exists. | `warranty.html` ✅ |

**Warranty options** (decision, §8):
1. **Link-out (recommended):** branded page on the Shopify site, code check, then a deep link into the existing system. No coupling, works today, and one source of truth for claims.
2. Iframe embed: looks seamless, but needs the warranty app to allow framing (CSP `frame-ancestors`), and it creates mobile problems with camera/photo upload and login inside an iframe.
3. Rebuild on Shopify: duplicates a working system. Not recommended.

Also worth asking: will furniture get Rexus warranty codes at all, and should this new store connect
to the SmartSeller Shopify integration (order sync, warranty, loyalty) the way the main Rexus store
does? That is a scope decision, not a theme task.

---

## 4. Payments and shipping (Rexus owns and pays for all accounts)

### 4.1 Xendit — verified 2026-12-10
- Official app: **Xendit Payments** ([apps.shopify.com/payments-by-xendit](https://apps.shopify.com/payments-by-xendit)). In Shopify, add the provider **"Xendit Payment Gateway (New)"**, and search by provider name, not by channel ([Xendit docs, updated 2025-11-24](https://docs.xendit.co/docs/shopify)).
- Requirements per Xendit: **any Shopify plan**; Xendit account with the Shopify integration User ID + Key; **remove IP whitelisting** in the Xendit dashboard ([docs](https://docs.xendit.co/docs/shopify)).
- Channels: e-wallets (OVO, DANA, ShopeePay, LinkAja…), bank virtual accounts, QRIS, retail outlets, PayLater ([Xendit help](https://help.xendit.co/hc/en-us/articles/4411307446809-What-are-the-available-payment-channels-in-Shopify)). Store currency must be **IDR** for local channels ([Xendit help](https://help.xendit.co/hc/en-us/articles/360028907851-How-can-I-integrate-my-Shopify-with-Xendit)).
- **Decision for Rexus: unpaid-order handling.** Xendit lets the store choose **Pending** (order appears at once; stock reserved while the VA/QRIS is unpaid; less overselling) or **Abandoned checkout** (stock only taken when paid; higher oversell risk) ([docs](https://docs.xendit.co/docs/shopify)). For low-stock furniture I'd lean **Pending**, plus a routine to cancel stale unpaid orders.
- **Cost note:** because Xendit is a third-party gateway, Shopify adds its own plan-dependent transaction fee on top of Xendit's rates ([Shopify pricing overview](https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/pricing-overview)). Third-party sources quote ≈2% Basic / 1% Grow / 0.5–0.6% Advanced. **Confirm on Shopify's Indonesian pricing page**; it matters for the plan choice.
- Old-vs-new integration: older Indonesian guides describe migrating from a deprecated Xendit gateway ([example](https://expatify.co.id/blogs/shopify-journal/action-needed-update-your-xendit-shopify-integration)). A new store only installs the new one.

### 4.2 Biteship — verified 2026-12-10
- App: **Biteship: Multi-courier** ([apps.shopify.com/biteship](https://apps.shopify.com/biteship)) gives live courier rates at checkout, tracking, multi-origin, and rate markups. The listing currently says **"Requires Shopify's Grow Yearly (non-promo) plan or higher"**, from about **Rp 119k/month** (Essential tier).
- Shopify's rule behind that: third-party carrier-calculated shipping is on **Advanced and Plus**. **Grow** stores get it by switching to **annual billing** or paying a monthly add-on ([Shopify help](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/third-party-carrier-calculated-shipping)). **Basic cannot use Biteship live rates.**
- **Furniture-specific question:** desks ship as 25–50 kg boxes. We need Rexus/Biteship to confirm which couriers in Biteship take those dimensions/weights and how volumetric weight prices them. A likely shape: Biteship live rates for chairs and accessories, plus a zone rate "Pengiriman + instalasi" for desks (e.g. Jabodetabek), the way Stramm does free delivery + installation in JADETABEK.

**Implication:** the minimum Shopify plan is **Grow on annual billing** if live Biteship rates are a must.

---

## 5. Performance budget (< 3 s, measured on mobile)

| Metric (mobile, Lighthouse "slow 4G + 4× CPU" profile) | Budget | Hard ceiling |
|---|---|---|
| LCP | ≤ 2.0 s | 2.5 s (Google "good"); the brief's 3 s |
| CLS | ≤ 0.05 | 0.1 |
| INP / TBT | TBT ≤ 150 ms | INP ≤ 200 ms (field) |
| Critical path (HTML + CSS + hero, compressed) | ≤ 150 KB | 250 KB |
| Theme JS total (compressed) | ≤ 30 KB, all `defer`, per-page islands | 50 KB |
| CSS (compressed) | ≤ 30 KB, one file | — |
| Fonts | ≤ 2 WOFF2 files, ≤ 60 KB, `font-display: swap`, display serif preloaded | — |
| Hero image at phone width | ≤ 120 KB (Shopify serves WebP/AVIF via `image_url`) | — |
| Third-party script hosts on storefront | **0** in MVP (Xendit/Biteship live in checkout, not the theme) | each new app needs a budget review |

Rules that keep it there:
- The LCP hero uses `image_url` + `srcset`/`sizes`, `fetchpriority="high"` and a preload. Everything below the fold gets `loading="lazy"` and explicit `width`/`height`, so there is no layout shift.
- No jQuery, no slider library, no quiz/lookbook/form apps. The reference sites show the cost: Branch's desk page made **901 requests and 224 scripts from 25 hosts**; Stramm's made 367 and 253 (see research doc).
- Analytics only via Shopify's native analytics / Customer Events (sandboxed pixels), not tag soup.
- CI gate: Shopify **Theme Check** + **Lighthouse CI** on every PR against the dev theme. A failing budget blocks merge.

### Prototype measurement (2026-12-10)
- **Measured (home page, mobile viewport):** 5 requests on first view. Critical path **≈ 72 KB compressed** (HTML 2.4 KB + CSS 3.7 KB + hero 66 KB); JS 7.4 KB compressed and deferred. **CLS 0.** The LCP element is the hero image, as intended. All pages are free of horizontal scroll at 375 px.
- **Lighthouse, measured 2026-12-14** (PageSpeed Insights, mobile, Lighthouse 13.7, on the GitHub Pages demo): home 82 (LCP 1.2 s, CLS 0.385), collection 68 (LCP 3.4 s, CLS 0.88), product 92 (LCP 3.4 s, CLS 0.012); TBT 0 ms and SEO 100 on all three. Both problems are demo-only: the demo builds heroes in app.js, so the hero box starts empty (shift) and the hero photo is found only after app.js runs (late LCP). The theme renders hero text and `<img fetchpriority="high">` in Liquid. Demo CLS fixed in v0.6z90. **Re-measured live 2026-12-14 18:07:** home 92, collection 91, product 91; CLS 0 on all three; LCP 3.3 / 3.5 / 3.4 s. Home LCP is now the JS-inserted hero photo (2000 px on phones) instead of the caption text, the same demo-only cause. Next real number: the Shopify dev theme.
- **Earlier: Lighthouse not measured.** Running Lighthouse here was blocked by this session's permission guard (it launches a local Chromium browser). The in-app browser's timings were not usable: its networking added about 600 ms per request, while `curl` against the same server answered in about 1 ms.
- **Model estimate (not a measurement):** on Lighthouse's slow-4G profile (150 ms RTT, 1.6 Mbps), 72 KB of critical path works out to an LCP of roughly 1.2–1.5 s. On Shopify, add the store's TTFB and Shopify's own scripts.
- To get the real number, run Lighthouse locally (command in the hand-over). Then measure again on the **Shopify dev theme**, because that is the number that counts.
- Placeholder images are deliberately heavier than tuned photos would be (noise JPEGs: 408 KB at 1600w, 66 KB at 800w).

---

## 6. SEO-readiness (built into phase 1; SEO *work* is phase 2)

Built in now, because it is expensive to retrofit:
- [ ] Semantic HTML: one `h1` per page, `header/nav/main/footer`, breadcrumb `nav` with `aria-current`, `lang="id"`.
- [ ] Structured data from Liquid: `{{ product | structured_data }}` outputs Product / ProductGroup JSON-LD ([Shopify docs](https://shopify.dev/docs/api/liquid/filters/structured_data)). Add Organization + WebSite (with search action) in `theme.liquid` and BreadcrumbList on product and collection pages. Phase 2: FAQPage on the finder and warranty pages.
- [ ] Clean URLs: Shopify's `/products/<handle>`, `/collections/<handle>`, `/pages/<handle>`. Agree on Indonesian handles now (e.g. `/collections/meja-kerja`, `/pages/pengadaan-korporat`) so they never change after launch.
- [ ] Canonicals: products linked from collections must point to `/products/...`, never `/collections/x/products/...` (theme default, keep it).
- [ ] Meta title/description per template from `page_title` / `page_description` with sensible fallbacks. Open Graph + Twitter card snippet. Every image gets `alt` (via a metafield on lookbook scenes).
- [ ] Metafield-driven spec content rendered as **HTML text** (not only SVG/JS), so the dimensions can be indexed.
- [ ] `sitemap.xml` and `robots.txt` are generated by Shopify; check `robots.txt.liquid` only if we need to block filter URLs.
- [ ] Performance budget (§5) is itself an SEO input (Core Web Vitals).
- [ ] Phase 2: Shopify Markets for English (hreflang is automatic), a content/journal hub (Hem-style designer stories), redirects if any old Rexus URLs move, and Search Console + Merchant Center.

---

## 7. What the prototype covers (and what it doesn't)

| Page | File | Shows |
|---|---|---|
| Home | `index.html` | Split nav à la reference, full-bleed hero, categories, finder teaser, featured products, lookbook editorial, corporate and warranty bands |
| Product listing | `shop.html` | Category chips, "Height-adjustable only" filter, sort |
| Product page | `product.html?p=<handle>&h=<cm>` | Buy box, fit facts, side-view height visualizer, top-down space check, tabbed lookbook with hotspots, specs accordion |
| Finder | `finder.html` | 4-step flow, then desk + chair + accessory with reasons; the team role hands off to B2B |
| Corporate form | `b2b.html` | Shopify-native contact form field names; prefilled from the finder |
| Warranty | `warranty.html` | Code validation, then hand-off to the existing Rexus warranty URL |

Not in the prototype: real fonts and photos, cart/checkout (Shopify's own), search, account pages,
mobile mega-menu polish. The fonts are a system Didot/Bodoni stack standing in for a licensed or
self-hosted display serif.

The finder's ergonomic numbers use **rule-of-thumb ratios** (desk ≈ 0.42 × body height sitting,
≈ 0.63 standing, seat ≈ 0.26 × height). They are placeholders to be replaced by Rexus's own table.
Testing the prototype already turned up one case: a 158 cm user gets a chair whose lowest seat sits
above their ideal height, and the finder now recommends a footrest.

---

## 8. Decisions for you / Rexus (with my recommendation)

1. **Theme base:** ✅ decided 2026-12-12: **our own theme** (`theme/`, built from scratch, matches the prototype). Dawn was the earlier recommendation; dropped because every custom section was already built and re-porting into Dawn would cost days in the January window. We own cart, search and accessibility fixes.
7. **Store access:** ✅ decided 2026-12-12: a **staff account created by Rexus** (Settings › Users). We create no Partner account. Uses one staff seat (⚠ check the chosen plan's seat count).
8. **Theme deploy path:** ✅ decided 2026-12-12: **Shopify CLI** `theme push --unpublished`, then publish by hand after the checklist. No GitHub theme sync (the repo is public, and a synced branch would change the store theme on every push).
2. **Shopify plan:** **Grow on annual billing** at minimum if live Biteship rates are required (rec.). Basic only works with flat/zone shipping rates.
3. **Warranty:** link-out to the existing system (rec.) vs iframe vs rebuild.
4. **Lookbook content for launch:** 1–2 scenes per hero product, renders allowed (rec.) vs a full photoshoot before launch (risks the January date).
5. **Desk shipping model:** Biteship live rates for everything vs Biteship for small parcels + zone rate with installation for desks (rec. pending courier check).
6. **Xendit unpaid orders:** Pending (rec. for low stock) vs Abandoned checkout.

## 9. Open questions for Rexus

- Line/sub-brand name, logo, brand fonts, and the photography or 3D assets available (and when).
- Launch SKU list with **real** dimensions, lift ranges, seat ranges, user-height ranges, load capacity, weights and box sizes.
- Rexus's ergonomics guidance (height → desk/seat), or approval to use a published standard.
- Warranty: years per product type, whether furniture carries Rexus warranty QR codes, and whether the `app.rexus.id` flow will handle furniture claims. Is linking out acceptable, or does the brief's "embedding" mean an iframe is required?
- Corporate: who receives procurement leads (email, WhatsApp number), the response SLA, quantity bands, whether PKP tax invoices are offered, and whether installation/layout services exist.
- Shipping: origin warehouse(s), installation coverage, couriers able to carry desk boxes, free-shipping rules.
- Payments: which Xendit channels to enable; PayLater yes/no; Pending vs Abandoned.
- Domain, language (Indonesian only at launch?), and legal pages (privacy, terms, returns, warranty policy).
- Does this store connect to SmartSeller (order sync, loyalty, warranty) like the main Rexus store?
- Who on Rexus's side approves design, and by when, given the holidays?

## 9b. Demo assets to replace in the real store (added 2026-12-14)

The demo runs on stand-ins. Each row is something the real Shopify store needs from Rexus, and where it goes.

| Demo stand-in | Real asset needed | Where it goes in the theme |
|---|---|---|
| `proto/favicon.svg` (a plain "N" made for the demo) | Nera icon, square PNG at least 96 px (512 px is safer) | Theme settings → favicon (`settings.favicon`, `layout/theme.liquid`) |
| "NERA" text wordmark | Nera logo (SVG preferred) | `nera-header` section, `logo` setting (the footer stays a text wordmark) |
| Unsplash photos (hotlinked, demo-only licence use) | Rexus product and room photography, landscape for desktop heroes | Product media, collection images, hero section image settings |
| Portrait phone crops of heroes (Unsplash `w`/`h` crop in the demo; centre crop in `snippets/nera-hero-img`) | Photos whose subject survives a 4:5 / ~3:5 centre crop, or a focal point set per image in Shopify Files | Same image settings; if subjects get cut, switch the snippet to `crop: 'region'` from the image focal point |
| Avenir Next from the visitor's device (system font stack) | Licensed or look-alike web font files (WOFF2) | `assets/` + `@font-face`; then add ONE `<link rel="preload">` for the hero weight (deliberately not added yet, there is no file to preload) |
| Share image: none | One 1200×630 social image for links shared in WhatsApp etc. | Shopify admin → Online Store → Preferences → social sharing image; `snippets/nera-meta-tags` already outputs it as `og:image` |
| Placeholder products, prices, dimensions | Launch SKU list (see §9) | Products + metafields |
| Showroom address, phone, email in the footer | Confirmed contact details | Footer section settings |
| WebMCP tool descriptions (English, written for the demo forms) | Review that names and descriptions match the final forms and policies | `toolname` / `tooldescription` / `toolparamdescription` attributes in the sections |

Demo-only, do not carry over: the `noindex` tag on every demo page, and the hash-routed warranty app prototype in `proto/garansi/` (the real one lives on the SmartSeller warranty site).

## 9a. Backlog (deferred by the user; not in phase 1)

- **Pencarian populer** (removed from the demo 2026-12-13). Search pills shown before typing. Shopify has no API for a store's
  top searches: Predictive Search (`/search/suggest.json`) only suggests while typing, and the top terms live in an admin report
  (Analytics, "Top online store searches") that a theme cannot read. Build it as a team-maintained theme setting (a comma-separated
  list in Customize), rendered as pills that run the search; the team refreshes it from that report. About 10 lines.

## 10. Sources (verified 2026-12-10 unless noted)
- Xendit × Shopify: https://docs.xendit.co/docs/shopify · https://help.xendit.co/hc/en-us/articles/360028907851-How-can-I-integrate-my-Shopify-with-Xendit · https://help.xendit.co/hc/en-us/articles/4411307446809-What-are-the-available-payment-channels-in-Shopify · https://apps.shopify.com/payments-by-xendit
- Biteship app listing: https://apps.shopify.com/biteship
- Shopify carrier-calculated shipping plan rule: https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/third-party-carrier-calculated-shipping
- Shopify transaction fees (structure): https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/pricing-overview (percentages from third-party sources, unconfirmed)
- Liquid `structured_data`: https://shopify.dev/docs/api/liquid/filters/structured_data
- Visual reference: https://www.behance.net/gallery/248801341/Luxury-Fashion-E-commerce-Branding-Website-Design (loaded 2026-12-10). Takeaways: high-contrast serif wordmark, warm off-white + espresso palette, split nav, full-bleed editorial photography, 4-up product rows on warm-grey tiles, tiny tracked uppercase labels.
- Competitor/reference sites: see `research-similar-sites.md`.

---

## 11. Office-first revision (v0.2, 2026-12-10)

Basis: round-2 research (`research-office-furniture-samples.md`): **Haworth AP** for the setup, **Kinnarps** for the look, and **KOKUYO Indonesia** for local habits. Oxihom (consumer marketplace brand): only the trust bar and the "also available on" marketplace row carry over.

| Change | Prototype | Shopify build |
|---|---|---|
| Menu: Produk / Ruang / Proyek / Untuk Bisnis, plus Finder / Showroom / Garansi | header on every page | header section + menu |
| **Ruang** (Area kerja, Ruang rapat, Fokus & pod, Eksekutif, Resepsionis, Penyimpanan) | `shop.html?space=…` | curated collections with an editorial header; `custom.spaces` metafield as a filter |
| **Proyek** (case studies: client, city, seats, products used) | `projects.html` | `project` metaobject + its own template; **client permission needed** for names/logos |
| **Untuk Bisnis** hub (quote, layout planning, catalogue, corporate account, showroom) | `b2b.html` | page template + native contact form |
| **Quote list** ("Tambah ke daftar penawaran") | sessionStorage → hidden field `contact[daftar_penawaran]` | same approach: a small JS block plus a native contact form, no app. Phase 2: Shopify B2B (requires Plus) or a quote app |
| Product page: **quote is the primary button** on contract products, cart is secondary; the reverse for retail | `quote: true` flag | `custom.quote_first` boolean metafield |
| Product page **Unduhan** (downloads: spec sheet, 3D/CAD, catalogue, finishes) | accordion | file metafields (`custom.spec_sheet`, `custom.cad_file`) |
| "Fits your room" for tables, lockers and pods (clearance per type) | top-down check | the same section, fed by width/depth metafields |
| Trust bar + marketplace row | placeholder | section blocks; **the marketplace row is Rexus' decision** |

Weight after the rework: critical path ≈73 KB gz (HTML 2.8 + CSS 4.0 + hero 66), deferred JS 9.7 KB gz. Still within the budget in §5.

New open questions for Rexus: which products are quote-first; does Rexus have case studies with client permission; showroom/dealer addresses; do they want marketplace links on the site; corporate account terms (Plus or not).

### 11a. Second style: Okamura (v0.2, 2026-12-10)
**The only style since 2026-12-14** (hangat retired): fixed `data-gaya="okamura"` in every prototype page and in the theme layouts; the theme has no style setting. The hangat base CSS stays under the overrides until it is flattened (see v0.6 note).
- Visual: white/grey, ink #272727, a single light sans (Avenir Next as a stand-in for Duplicate Sans, which is commercial), sentence case, rounded buttons, photos in greyscale.
- Home: hero = huge thin series name + tagline; "series" section (lifestyle photo | product on grey, alternating).
- Shopify: a **style preset** in `settings_data.json` (colours + font_picker) plus one "series" section with blocks. Not a second theme. CSS for both styles ≈5 KB gz.
- Requirement: consistent studio photography (the same grey backdrop for every product). Without it the look falls flat. Question for Rexus: do assets like that exist?

## 11b. Revisi v0.3 — foto, menu per gaya, UX inti (2026-12-10)

**Foto.** Foto contoh dari Unsplash (lisensi Unsplash), di-hotlink dari CDN, tidak disimpan. Dua set adegan: hangat (kayu, krem) dan Okamura (putih, abu dingin), ditukar saat gaya berganti (`paintScenes()`). Foto produk tetap sama di kedua gaya. Kredit di footer. **Hanya untuk prototipe** — tema final memakai foto studio Rexus (lihat §11a).
Bobot jalur kritis (diukur): HTML 4 + CSS 7,6 + JS 16,4 KB gz + hero AVIF 108 KB (1600 px) ≈ 136 KB desktop; ≈ 72 KB mobile (hero 800 px). Masih di bawah anggaran 150 KB. Lighthouse belum dijalankan.

**Menu per gaya** (Shopify: satu `header` section, gaya dipilih lewat setting preset):
| | Hangat (Kinnarps) | Okamura |
|---|---|---|
| Utility bar | Ya (Showroom / Finder / Garansi) | Tidak |
| Menu | Tengah, panah ▾, panel lebar penuh 6 kolom + pil Seri; Ruang = 6 foto | Kanan, tanpa panah, kartu dropdown kecil 2 kolom, tanpa foto |
| CTA | Pil kuningan "Minta penawaran" | Tidak ada; ☰ selalu tampil |
| Header di home | Solid | Transparan di atas hero sampai di-scroll |
| Mobile | Drawer kiri, akordeon per grup + tautan utilitas + CTA | sama |

**UX yang diubah** (semua diverifikasi di browser, kedua gaya, 1440 px dan 375 px, tanpa overflow):
- Navigasi: pencarian prediktif (pil populer, 4 kartu, "Lihat semua"), drawer penawaran & keranjang dengan stepper (Shopify: cart drawer Dawn + daftar penawaran di localStorage).
- Belanja: banner per ruang, filter dengan pil aktif + reset, URL selalu sinkron (bisa dibagikan), filter jadi sheet di mobile, empty state dengan "hapus filter".
- Halaman produk: galeri 3 tampilan (foto / gambar teknik / suasana), tautan lompat, nama warna terpilih, stepper jumlah dengan petunjuk harga volume mulai 5 unit, urutan tombol mengikuti `quote_first`, bar beli lengket di mobile.
- Product Finder: kartu pilihan berketerangan, label langkah, pertanyaan jumlah orang khusus tim, chip jawaban yang bisa diubah, alternatif per item, total set × jumlah orang, "Tambah semua".
- Penawaran: dua langkah (Kebutuhan → Kontak), galat inline bahasa Indonesia, kelompok jumlah disarankan dari daftar, ringkasan lengket di samping, layar terima kasih dengan nomor referensi + linimasa + cetak/PDF.

**Masih placeholder / keputusan Rexus:** SLA respons, cakupan instalasi, teks privasi, tautan marketplace, foto studio, font berlisensi untuk gaya Okamura.

## 11c. Halaman produk v0.4 — mengikuti referensi Okamura + tampilan 3D (2026-12-10)

Dasar: halaman produk Okamura Contessa II (diamati langsung). Urutannya: hero foto penuh dengan nama + tagline → pernyataan + ukuran + warna → galeri → fitur (foto lebar penuh, lalu judul + paragraf di tengah) → lineup. Saat di-scroll, bar produk lengket menggantikan header utama.

Yang berubah di prototipe:
- **Label prototipe dihapus.** Spanduk "PROTOTIPE", keterangan foto di galeri, dan "(prototipe)" di judul tab. Saklar gaya tinggal berupa pil kecil di bawah tengah layar (hanya untuk membandingkan, bukan bagian tema).
- **Halaman produk disusun ulang:** hero (Hangat: nama serif besar di kiri bawah; Okamura: nama kecil di tengah), bar produk lengket (nama · Ikhtisar/3D/Galeri/Fitur/Ukuran/Spesifikasi · harga · Beli, menandai bagian yang sedang dilihat), pernyataan di tengah, tiga kolom Ukuran / Warna / Pembelian (satu tombol utama + tautan teks), galeri besar + pendukung, fitur gaya referensi, cek ukuran, lookbook, spesifikasi & unduhan, produk lain. Breadcrumb dan kotak "buy box" template dihapus.
- **Tampilan 3D bergulir:** panggung gelap setinggi 320vh (260vh di mobile) yang tetap di tempat saat di-scroll. Scroll menaikkan meja dari 62 ke 127 cm (angka besar ikut berjalan), memutar kamera, dan mengganti teks: "Mulai dari duduk." → "Naik sampai berdiri." → "Pilih warnanya." Pilihan warna di sini dan di Ikhtisar sinkron dan mengecat ulang model. Model bisa diputar dengan jari/mouse.
  - Teknologi: `<model-viewer>` (pustaka yang juga dipakai Shopify untuk media 3D), dimuat hanya saat pengunjung mendekati bagian ini. Bobot tampilan pertama tidak berubah: JS 18,4 KB gz, CSS 8,8 KB gz, model 4 KB.
  - Model meja saat ini **buatan sendiri dari kotak sederhana** (`tools/make_desk_gltf.py`), sebagai pengganti. Tema final memakai GLB dari Rexus yang diunggah sebagai media 3D produk. Animasi naik-turun perlu disertakan di file GLB itu (satu klip bernama `angkat`), atau bagian 3D cukup memutar model tanpa animasi.
  - Shopify: section `product-showcase` yang hanya tampil jika produk punya media model; tagline/pernyataan dari metafield `custom.tagline` / `custom.statement`.
- **Bug yang ikut diperbaiki:** pola nomor telepon di form B2B tidak valid di browser modern (validasi format tidak pernah berjalan); sekarang menerima "+62 812…" dan "(021) 555-0101", menolak huruf.

**Copy draf yang harus diganti Rexus:** tagline "Naik bersama ide Anda.", pernyataan ikhtisar, teks tiga langkah 3D dan tiga fitur (fitur diturunkan dari data produk placeholder: rentang tinggi, ukuran permukaan, 4 warna).

## 11d. v0.5 — katalog 5 produk yang relevan + navigasi halus (2026-12-10)

- **Katalog dipangkas jadi 5 produk, 4 jenis kursi + 1 meja:** Kursi Ergonomis Mesh (kerja), Kursi Eksekutif Kulit, Kursi Rapat Krom, Kursi Lounge Kayu, Meja Elektrik Dual-Motor. Setiap produk punya 4 foto Unsplash yang benar-benar menampilkan jenis produk itu (dipilih dari lembar kontak, bukan dari kata kunci saja). Menu, filter toko (jenis kursi), ruang (4: area kerja, rapat, eksekutif, lobi & lounge), proyek, pencarian dan Product Finder (hanya kursi kerja + eksekutif) mengikuti katalog ini. Pod/loker/aksesori dihapus sementara.
- **Tidak ada lagi gambar buatan sendiri:** model meja kotak, gambar teknis SVG, dan ilustrasi kartu dihapus. Galeri, fitur, lookbook dan baris seri memakai foto produk itu sendiri. Lookbook: tab foto + "Shop the look" (produk + padanannya) menggantikan hotspot yang posisinya menebak.
- **Bagian cerita bergulir untuk setiap produk:** 3 langkah teks + foto produk yang crossfade; langkah terakhir = pilihan warna (warna per produk). Meja tetap menghitung tinggi 62 → 127 cm.
- **3D nyata untuk Kursi Lounge:** "Modern Arm Chair 01" dari Poly Haven (CC0), dimuat dari CDN mereka hanya saat mendekati bagian ini, berputar mengikuti scroll dan bisa digeser. Bobot 3D ≈ 3 MB (tekstur 1k), tidak termasuk tampilan pertama. Model ini contoh; GLB Rexus menggantikannya sebagai media 3D produk (satu file, tanpa perbaikan path tekstur).
- **Navigasi halus:** transisi antarhalaman native (`@view-transition`, header tetap, konten crossfade 0,22 s), prerender tautan saat kursor mendekat (Speculation Rules, Chrome/Edge), scroll halus untuk tautan dalam halaman, semua dimatikan bila pengguna memilih "kurangi gerakan". Browser lain tetap berpindah halaman biasa. Foto cerita dimuat lebih awal agar tidak muncul terlambat.
- Bobot: app.js 18,7 KB gz, styles.css 9,1 KB gz.
- **Halaman toko (v0.5b), tidak lagi "kotak-kotak":** sidebar 12 radio dihapus. Kategori = baris tab teks bergaris bawah (radio native dengan `form="ff"`, URL tetap bisa dibagikan); ruang/fitur/harga pindah ke laci "Filter" dari kanan; urutkan = teks polos. Grid editorial: dua foto besar lalu tiga, label (jenis · height-adjustable · harga proyek) di bawah foto, bukan kotak di atas foto; nama produk serif; foto kedua muncul saat kursor di atas kartu (hanya perangkat dengan mouse). Catatan Shopify di bawah grid dihapus. Shopify: tab = koleksi/filter `product_type`, laci = Search & Discovery.
- **Perencana ruang (v0.5c)** menggantikan kotak "Muat di ruangan Anda?" yang hanya untuk satu produk. Satu komponen dipakai di halaman produk dan di `planner.html` (tautan di bar utilitas/menu). Ukuran ruangan + 4 preset; 4 templat (satu workstation, tim 4 orang, ruang eksekutif, ruang tunggu); tambah produk apa pun dalam jumlah berapa pun (stepper per produk); geser (snap 5 cm), putar 90°, duplikat, hapus, juga dengan keyboard. Kursi kerja otomatis ditempatkan di depan meja yang belum berkursi, menghadap meja. Ruang gerak (meja 90 cm, kursi lounge 45 cm, asumsi yang perlu dikonfirmasi Rexus) digambar sebagai area hijau. Pemeriksaan: keluar ruangan, bertumpuk, ruang gerak menembus dinding/terhalang. Ringkasan: luas, % terpakai, tempat duduk, total harga. Denah disimpan seperti keranjang (sessionStorage), bisa diisi dari keranjang + daftar penawaran, ditambahkan sekaligus ke keranjang/penawaran, dan ringkasannya ikut di field formulir penawaran B2B. Shopify: JS tema biasa; ringkasan denah = field contact form. Batas: ruangan persegi panjang saja; bentuk L/kolom/pintu menyusul bila diperlukan.
- Toko: jarak grid ke footer ditambah (≈ 160 px).
- **v0.5d.** "Daftar penawaran" (laci + tombol header "Penawaran N") dihapus. "Minta penawaran" di produk/Finder/perencana langsung membuka formulir B2B (`b2b.html?hs=…&n=…`), dan ringkasan denah (per produk) ikut di field formulir. Tombol keranjang hanya "Checkout", tanpa nama vendor. Perencana: item berupa kotak polos dengan 6 warna pilihan pengguna. Seret = pindah; ketuk (tanpa geser) = menu (warna, putar, duplikat, hapus); keyboard: panah, Enter, Delete. `.section` memakai `padding-block`, sehingga halaman `wrap section` (perencana, B2B, Finder, garansi) kembali punya gutter samping. Asumsi ruang gerak 90/45 cm masih perlu dikonfirmasi Rexus.
- **v0.5e.** **Lookbook per produk = setiap lingkungan** (area kerja, ruang rapat, ruang eksekutif, lobi): foto ruang + denah mini tampak atas yang menunjukkan produk itu di ruang tersebut, lalu "Atur di perencana" yang membuka denah itu untuk diedit. **Keranjang** menampilkan pratinjau denah (hanya-baca) dengan tautan "Ubah di perencana". **Data nyata** menggantikan placeholder, sumber: rexus.id/pages/contact, rexus.id/pages/rexus-offline-store, rexus.id/policies/privacy-policy, app.rexus.id/warranty (dibaca 2026-12-10). Yang tidak ada sumbernya dihapus, tidak ditebak: masa garansi, SLA, cakupan instalasi, jam buka, katalog PDF, akun korporat, proyek klien. "Proyek" menjadi "Inspirasi ruang" (tanpa klien, kota, atau jumlah kursi rekaan). Catatan prototipe dihapus dari halaman. Pilihan kebutuhan di formulir B2B = katalog yang sebenarnya (5 jenis produk + bantuan tata letak), grid 3 kolom.

- **Nama merek = Nera** (2026-12-10). Semua judul, wordmark, meta dan teks merek sekarang memakai Nera. "Rexus" tetap hanya untuk hal yang memang milik Rexus: Rexus Official Store, app.rexus.id (garansi) dan kebijakan privasi rexus.id.
- **Label item di perencana bisa diubah** (menu item → Label). Bawaan: nama produk, diberi nomor hanya bila produk yang sama ada lebih dari satu. Label membungkus otomatis (1–3 baris) di dalam kotak. Dikosongkan = kembali ke nama produk.
- **v0.5g.** Formulir penawaran menjadi **satu langkah**: daftar 5 produk dengan jumlah per produk (terisi dari tombol "Minta penawaran" di produk/Finder) dan perkiraan harga eceran; denah ruangan opsional ("Lampirkan", bisa dilepas); kontak (nama, perusahaan opsional, email, WhatsApp, kota); catatan; persetujuan. Dihapus: perkiraan jumlah unit, kategori "yang dibutuhkan", target waktu, instalasi, jabatan, industri, PKP; tim sales menanyakannya saat menghubungi. **Ruangan tidak persegi**: area tertutup berarsir (dinding, kolom, ruang lain) yang bisa digeser, diubah ukurannya, diputar dan dihapus; preset Bentuk L / Bentuk U / + Kolom. Furnitur atau ruang gerak yang masuk ke area tertutup diberi peringatan, dan luas ruangan dikurangi area tertutup. Panah dropdown (semua `select`) digeser 16 px dari tepi kanan.
- **v0.5h.** Denah pindah ke **keranjang**: "Atur denah" di keranjang membuka panel denah di sebelah kiri keranjang (layar penuh di ponsel). Isi denah mengikuti keranjang: tambah/kurang/hapus di keranjang langsung mengubah denah, menambah atau menggandakan item di denah menambah keranjang, dan menghapus item di denah mengurangi keranjang. Jika denah berisi item yang tidak ada di keranjang (mis. dari halaman Perencana ruang), panel menampilkan "Ada di denah, belum di keranjang" dengan pilihan Tambahkan / Hapus dari denah. Bagian "Muat di ruangan Anda?" dihapus dari halaman produk. Statistik "Terpakai furnitur %" dihapus. Strip layanan di beranda: 4 tautan seragam (ikon, judul, satu baris), detail alamat/telepon pindah ke halaman tujuan.
- **v0.5i.** Keranjang = tersedia, denah = ditempatkan. Setiap perubahan keranjang (tambah, kurang, Hapus; panel terbuka atau tidak) langsung diikuti denah: unit baru mendapat kotak, unit yang dikurangi/dihapus kehilangan kotaknya. Daftar di panel hanya berisi produk di keranjang, dengan "2 dari 3 di denah"; tombol + berhenti di jumlah keranjang, dan menghapus kotak di denah tidak mengubah keranjang. Ruang gerak kini **saran** (kuning, "boleh diabaikan"), terpisah dari masalah nyata (keluar ruangan, bertumpuk, di area tertutup) yang tetap merah. Statistik "Tempat duduk" dihapus; tersisa Luas lantai dan Total di denah.
- **v0.5j–k.** Arah: **penjualan dulu**, penawaran hanya untuk paket (set ruang, denah keranjang). Halaman produk: hanya "Tambah ke keranjang" (tanpa "Minta penawaran", tanpa "Cocok untuk… · Lihat di showroom", tanpa label "Harga proyek"); tombol header "Minta penawaran" dihapus (tetap di menu Untuk Bisnis). "Gulir" → "Lihat detail". Toko: Filter dan Urutkan jadi tombol berbingkai. Panel Seri: tanpa foto kecil terpotong; nama seri, tagline, nama + harga, "Lihat produk". Galeri: foto kanan mengisi sel (bar putih hilang). Semua foto memakai placeholder buram (salinan 24 px) saat memuat. Lookbook: panel denah setinggi foto. Spesifikasi: tabel dari data produk + unduhan nyata (lembar spesifikasi via cetak/PDF; model 3D bila ada); tautan marketplace "#" dihapus. Copy warna baru. Formulir penawaran: denah pindah ke kolom kanan di atas "Setelah Anda mengirim"; kontak = Nama, Email, WhatsApp (Perusahaan & Kota dihapus, disebut di placeholder catatan).

## v0.5l (2026-12-10)
- 5 new products: Meja Rapat Oval Kayu (Rp 6,5 jt), Kredensa Kayu 2 Pintu (Rp 3,5 jt), Meja Kopi Kayu Solid (Rp 3,9 jt) priced against ruparupa/Informa listings; Lampu Meja (Rp 1,25 jt) and Rak Buku (Rp 4,5 jt) prices are ESTIMATES (no usable retail source fetched). Monitor arm / mobile pedestal dropped: no usable photos.
- Shop categories: Kursi / Meja / Penyimpanan / Aksesori. The lamp never goes on a floor plan; the fit check only shows for seats and desks.
- Seri (Okamura style): full-bleed 16:9 photo, caption over a gradient.
- Inspirasi ruang = picture book: 6 room sets, each a spread (photo | plan, items, total, "Tambah set ke keranjang"; a quote for the set is the secondary link). Buying a set also loads its layout into the cart's plan.
- Product lookbook: now a photo gallery only (rooms + the sets that contain the product); plan panel and tabs removed.

## v0.5m (2026-12-10)
- Product page: "Apakah cocok untuk Anda?" removed (user). Lookbook = photo gallery only.
- Inspirasi: contents page (numbered index + hover photo preview); consultation = a dark spread at the end of the book.
- Editable layout ("wizard friendly"), Shopify mapping for the build:
  - Every product-page block is its own section file (`sections/nera-*.liquid`) with a `{% schema %}`, listed in `templates/product.json`. Staff add, remove and reorder them in the theme editor; no code.
  - Per product / product line: alternate templates (`product.chair.json`, `product.accessory.json`), picked on the product in Shopify admin.
  - Content per product comes from metafields/metaobjects (story steps, lookbook photos, specs, 3D model). A section with no data renders nothing.
  - Prototype equivalent: `p.sections` (ordered list) on a product; `lampu-meja` uses it (no scroll story). Missing data hides the section.
  - Home and Inspirasi are section lists too; room sets = metaobject `room_set` (photo, plan JSON, product list).

## v0.5n (2026-12-10)
- Inspirasi = photo-only story in chapters (Fokus / Bersama / Memimpin / Menyambut), opened by a Churchill quote (1943, attributed). 10 rooms; plates alternate full-bleed / pair (room + product detail) / offset. No plans or prices on this page.
- Closing chapter "Ruang Anda" = consultation: full-bleed photo, 3 steps, quote + planner CTAs.
- New room.html?r=<slug>: hero photo, chapter, story, plan, items with unit prices, sticky buy box (Tambah set ke keranjang / Minta penawaran), next-room banner.
- Shopify: metaobjects `chapter` and `room_set` (slug, chapter, photo, story, plan JSON, products); room.html = metaobject page template.

## v0.5o / v0.5p (2026-12-10)
- Home: one CTA per hero; Seri rows = collections (`shop.html?seri=NN`, no price); trust strip removed (store/help info lives in the footer, the pattern Herman Miller and Steelcase use); Untuk Bisnis and Product Finder are editorial photo splits; inspiration teaser (1 tall + 2) replaces the priced project cards.
- Series data: `SERIES` (no, name, lead, items). Shopify: one collection per series.
- Inspirasi: the chapter story is gone. It is now a masonry gallery of room photos and product close-ups, filtered by room type (`SETS[].type`); every tile opens its room page. Closing block: "Rancang bersama tim Nera."
- Produk menu is built from data (`megaProduk()`): categories with photo and count, series, help links, one staff-picked highlight (`MEGA_PICK`). It never lists single products, so it scales. Shopify: menu linklist plus a featured-product setting.
- Space pages (`shop.html?space=`): name and one line, a gallery of rooms of that type, then "Produk untuk …". The consultation link is removed.
- Cart plan panel: controls on top, plan full width, short help line with a legend; the list shows only cart items not yet on the plan.
- B2B: three photo cards (penawaran / rencanakan / lihat langsung), each with a clear action.

## v0.5q (2026-12-10)
- One style only: Okamura. `data-gaya="okamura"` is fixed in each page's `<html>`; the switch, `setGaya` and the hangat-only markup are gone. ponytail: the base CSS plus `[data-gaya="okamura"]` overrides are kept as they are; flatten them into one layer when the theme is ported to Shopify.
- Untuk Bisnis: hero → "Ruang yang kami rancang" (6 rooms, each opens its room page) → 3 steps → consultation form (name, company, email, WhatsApp, room types, team size, city, message). The per-product quantity list is gone. A room set (`?r=&set=`), a Product Finder pick (`?hs=&n=`) or the cart is attached automatically, plus the room plan, with a checkbox. Shopify contact form tag: `b2b-konsultasi`.
- Before launch: the showcase uses stock photos. Replace them with real Nera installations (client, city, photos) before calling them "karya".

## v0.5r (2026-12-11)
- Collections have names instead of SERI 01–04: Laras (kerja), Temu (rapat), Teduh (lounge), Wibawa (eksekutif). URL `shop.html?koleksi=<slug>`. The names are proposals for Rexus to approve.
- Space section tagline: "Mulai dari ruang yang ingin Anda ubah."
- B2B: the hero has a "Lihat karya" scroll cue (same as the product page); no heading above the showcase; the form is name, company, WhatsApp, email and needs, plus one "Sertakan …" checkbox for the set, cart or plan. The showroom section is removed; every showroom link points to the address in the footer (`#showroom`).

## v0.5s (2026-12-11)
- Colour = variant option, picked only in the buy block ("Warna: Hitam" + swatches) and carried to the cart line. The scroll story has no "Pilih warnanya" step and no swatches. ponytail: one colour per product line in the prototype cart; Shopify variants give each colour its own line. Swapping the photo per colour still waits on verified per-colour images.
- B2B consultation: a photo with the heading on it, beside quiet underline fields.
- Room page: no plan drawing; name and story side by side.

## v0.5t (2026-12-11)
- Home: Product Finder split removed. The hero is the Laras collection: the whole hero is a link with "4 produk", like the rows. No "Lihat" / "Lihat koleksi" text on any whole-card link.
- Collection page (`shop.html?koleksi=`): name, tagline and story (`SERIES[].story`, DRAFT copy), a 3-photo gallery (lead product in its room, then the other items), then "Produk dalam koleksi …". It shares the header block with the space pages.
- Room page: no type label above the name; "Ruang lainnya" shows the next 3 rooms plus a link to all.
- Product buy window: the product photo (sticky) beside name, price, options, quantity, button and dimensions. Options are generic (`p.opts` after colour); `p.na` lists unavailable combinations, which show crossed out, and choosing one disables the button. The photo follows the colour via `p.vimg[colour]` when present. The desk carries DEMO option data (160 × 80, not in white) until Rexus supplies its SKU list. The cart line carries the variant label.

- v0.5u: the room page has only "Tambah set ke keranjang"; quotes start from the cart ("Minta penawaran untuk isi keranjang" in the cart footer → b2b with the cart and its plan attached). The b2b `?r=&set=` path was removed. The inspiration gallery shows one photo per room, captioned with the room name only.

- v0.5v: room gallery (`SETS[].gallery`, photo ids; hidden when absent). Studio kolaborasi now uses one Unsplash upload (@anniespratt, ids 1653463174…): 1 main photo + 6 angles of the same space. It shows NO lounge corner, although the set and its story include one. The other 9 rooms have no gallery yet; they need same-shoot photos (real Nera installs preferred). Image viewer: native <dialog>, for `[data-lb]` groups (room photo + gallery; product #galeri), with arrows/keys/Esc and an "n / N" counter.

- v0.5w: Home "Untuk Bisnis" now uses the b2b hero copy; links go to work / consultation / planner (no showroom, no "harga volume"). Warranty is "Cek garansi" (page, title, home band, product link); the result button is "Lihat garansi". Open: what app.rexus.id/warranty/register shows for a code (status, period, claim?) is unverified, so the page does not promise specifics.

- v0.5x: each collection has its own page, `collection.html?k=<slug>` (Shopify: an alternate collection template assigned to the 4 collections; other collections keep the filterable list). It has: a hero (photo, NAME, tagline, n produk), the story, a gallery of the items in use (lightbox), the products without filters/sort, "Koleksi lainnya", and a link to all products. The home hero/rows and the mega menu link there. The shop lost its collection filter (an old `?koleksi=` link now shows all products). Laras has its own tagline (`SERIES[].tag`), the rest use the lead product tag. Reference: Muuto family pages (e.g. Oslo Family) = hero + story, then the product list, then editorial blocks + other families.

- v0.5y: collection gallery = `SERIES[].gallery` (campaign photos; Shopify: a collection metafield, list of images) when present, otherwise the product photos the cards do not use (imgs[2], imgs[3]), each captioned with its product; only 1, 2, 3 or 6 photos (whatever fills the grid). Viewer: a 48 px uncropped copy shown blurred at once, the 2000 px one swaps in, neighbours preloaded, caption "name · Lihat produk →". Breadcrumb: Beranda / Koleksi (→ home #koleksi) / name. Products: all of a collection's items, at most 4 columns per row (tested with 7 → 2 rows).

- v0.5z: motion. Photos stay blurred (their 24 px placeholder) until fully loaded, then sharpen over .7 s; cover/row/room photos also settle from scale 1.05. A photo clicked on the way to a collection (cover, rows, "Koleksi lainnya") morphs into its hero (cross-document view transition, name `k-hero`); the hero text rises in with a stagger. Reduced motion: none of it. The home cover is now SERIES[0] from data (the Laras chair photo, same URL as its collection hero, so it is cached); the old generic "hero" scene (white desk + a non-Nera chair) was deleted.

- v0.5aa: motion snappier (morph .28 s, sharpen .35 s, settle .7 s, hero text ~.5 s). Collection links are prerendered eagerly (speculation rules); the in-app preview did NOT prerender (activationStart 0), so it is unverified there; check in desktop Chrome. Costs a background load of up to 4 collection pages + heroes after the home page loads.
- v0.6a: photo under the header on home, collection, room, product, b2b: the first section is pulled up by --hh; the header is transparent + white with a faint top fade while at the top, and solid on scroll / hover / focus / open mega. The home cover moved to the white-text dark-fade look (old okamura light-hero overrides deleted). Reference: an Behance concept (Érra Atelier) the user shared.

- v0.6b: collections renamed by the user's choice (2026-12-11): Lumo (work area), Orbe (meeting), Sola (lounge), Arka (executive); slugs lumo/orbe/sola/arka. Benefit-led taglines on SERIES[].tag: "Tubuh nyaman, pikiran jernih." / "Satu meja, semua suara." / "Menunggu tanpa terasa menunggu." / "Tenang di kursi keputusan." OPEN: trademark check on all four names before launch (avoided known office-furniture names, no registry search done). The home cover link now reads from data. Mobile menu keeps the mega groups as small headings and leaves out the featured product.

- v0.6c–g (2026-12-11), menu + polish:
  - Menu: three items, each link in one place. Produk (Kategori / Koleksi / Bantu memilih), Ruang (room types, "Inspirasi ruang →" title, and the dark "Hanya di Nera" Perencana ruang card), Untuk Bisnis (Karya kami, Konsultasi & penawaran). Top-level "Inspirasi" removed (it was the same page as Ruang's title link). Garansi / Hubungi kami moved to the bottom of the mobile menu and the footer's Bantuan. Showroom link removed. Footer mirrors the header (4 columns).
  - 13 eyebrow labels that repeated their heading removed (home ×5, b2b ×2, finder, planner, warranty, shop ×2, finder result).
  - Big collection names are pulled left by their own first letter's side bearing (measured from the font in use), so the ink lines up with the tagline. The cover tagline sits on one line.
  - Planner: room size / presets / shape / templates form a toolbar above the plan; the right column holds only items, totals, verdict, actions. The intro is down to one line. In the cart's plan panel, the verdict and totals sit beside the toolbar.
  - Loading audit across 12 pages: CLS 0 everywhere, every image has a sized box and a placeholder. Added: drawers / search / mega menu / plan panel / lightbox slide or fade in and out (CSS @starting-style + allow-discrete on the existing [hidden]/dialog toggles, off for reduced motion). Fixed: zooming hero/room photos are clipped, so no sideways scrollbar during the .7 s zoom.
- v0.6h: planner toolbar (v0.6e) REVERTED at the user's call ("the previous one is better"): room settings + templates are back at the top of the right column, plan left and sticky. Side effect found: the toolbar's .pl-row class collided with the item-list rows and had restyled them; gone with the revert. Kept: one-line intro, cart plan panel with verdict + totals beside the room size.
- v0.6h+: cart plan panel totals (Luas lantai / Total di denah) back at the bottom, full width, at the user's call; only the verdict sits beside the room size.
- v0.6h++: cart plan panel fully back to the pre-v0.6e design (flex column: room row on top, plan, totals, verdict at the bottom). Of the planner changes, only the one-line intro remains.
- v0.6i: cart plan panel, the verdict sits on the same row as Luas lantai / Total di denah (flex-wrap; it drops under them when the panel is narrow).
- v0.6j: cart plan panel fits the screen again: grid rows = room row / plan (takes the remaining height, min 240 px) / totals + verdict. Measured at 786 px viewport: body 700 = scroll 700.
- v0.6k: cart plan panel on phones (<700 px): no fit-to-height (it shrank the plan to ~190 px wide); plan full width, panel scrolls if needed; quick-size and shape buttons each on one sideways-scrolling row. 375x812: plan 326 px wide, everything fits without scrolling.
- v0.6l: cart plan panel, the verdict box has a fixed 96 px height (desktop) and scrolls inside; a growing warning list had shrunk the fit-to-height plan mid-drag. Measured: plan 722x328 with and without the 2-warning list.
- v0.6m: room size presets (Kantor kecil / Ruang eksekutif / Ruang tim / Lobi) removed from the planner and the cart plan panel at the user's call; width/depth inputs and templates remain.
- v0.6n: cart plan panel (desktop): shape buttons on the same row as Lebar/Kedalaman (inputs 110 px, tighter pills, sideways scroll if narrow). At a 1191 px window all 4 fit; plan 366 -> 408 px tall. Phones unchanged (own row).
- v0.6o: cart plan panel (desktop) reworked at the user's call: shape buttons back on their own row (v0.6n reverted); Luas lantai beside Kedalaman; "Total di denah" hidden in the panel (cart shows the subtotal); verdict full width, fixed 104 px, "Saran ruang gerak" inline. Plan 356 px tall with and without warnings; no panel scroll.
- v0.6p: cart plan panel verdict shows only real problems (overlap / outside the room) or "Semua n item muat"; movement-space tips stay on the planner page and as dashed zones on the plan. Verdict box 76 px (fixed, scrolls when long).
- v0.6q: cart plan panel verdict is one fixed line (42 px): "Semua n item muat." or "n hal perlu diperiksa  item · item…" with ellipsis; "Ruang geraknya juga lega" dropped there. Plan 380 -> 414 px tall; same height with and without problems.
- v0.6r: cart plan panel on phones: shape buttons wrap (2 rows) instead of scrolling sideways. Open: item labels render ~7 px at 375 px (plan scale 0.475); ~90 px unused under the verdict.
- v0.6s: ONE planner layout for planner.html and the cart panel (user: "should follow the one in keranjang"). Main column: Lebar · Kedalaman · Luas lantai / shape buttons / plan / verdict (sticky on the page). Side column (page only): templates, item list, Total di denah, actions; in the panel the cart drawer plays that role. "Bentuk ruangan: arsir…" hint dropped. Phones: size inputs share the row so Luas lantai stays beside Kedalaman. Rotating the plan sideways on phones: declined by the user (hassle). Checked: page 1191 + 375, panel 1191 (722x430 plan, no scroll) + 375 (no scroll), 22 page loads clean.
- v0.6t–u: add to cart = button confirms (✓ Ditambahkan, tick draws), header count pops, drawer opens after .55 s with the new row glowing (user's pick of 3). The sticky "Beli" has the same flow on itself (tick only, keeps its width) and no longer clicks #add. Story steps "Pilih warnanya/kayunya." removed (the colour picker is in the buy box; they printed "undefined"); every story now has 2 steps, section 320vh -> 240vh. Downloads list renders p.docs (user manual, assembly guide…; Shopify: file-list metafield) — NO docs filled: real PDFs needed from Rexus.
- v0.6v: downloads UI with SAMPLE documents (user: "use a random file, just need the UI"): Kursi Ergonomis Mesh and Meja Elektrik Dual-Motor list Panduan perakitan (wrench icon) + Buku manual (book icon), one-page PDFs in proto/docs/ made by tools/make_docs.py. Replace with Rexus's real PDFs.
- v0.6w: contact.html ("Hubungi kami"): phone, email, garansi link; Rexus contact form fields (nama, email, pesan; Shopify contact form tagged "kontak"); Lokasi = Showroom PIM 2 North Skywalk Lt. 2 + Kantor Mangga Dua Mall Lt. 4 No. 1 (both from rexus.id/pages/contact + /pages/rexus-offline-store), Google Maps embed (keyless, lazy) switchable per location + "Petunjuk arah". Footer + mobile menu link to it. No opening hours: not published by Rexus. OPEN: does the PIM 2 store actually show Nera furniture? Scroll cue "Lihat koleksi" on home + collection heroes.
- v0.6x: photos that loaded once are no longer drawn blurred when a list re-renders (LOADED set in pimg/photo; fixes planner list + cart drawer). A plan item added with "+" pops in with a blue tint (negative animation-delay so redraws continue it).
- v0.6y: space pages (shop.html?space=…) open with a full-bleed photo hero under the transparent header (same as collection pages): room photo, title, space line, link to that room, "Lihat produk" cue. The 3-tile teaser is gone (its 2 smaller tiles: a second room + a product photo). A head script adds html.sb when ?space= is present, so the hero box is reserved before app.js runs: no "Semua produk" flash, no jump; photo blurs up, text rises in. Dead .space-head/.sh-text CSS removed.
- v0.6z: room pages: name + story on the photo (same hero as collection/space pages, text rises in, transparent header, "Lihat isi ruangan" cue to #isi); photo still opens the image viewer. .rm-head block and its CSS removed; phones use a 4:5 crop. Checked 10 rooms at 1280 + 375: caption fits, no sideways scroll.
- v0.6z2: room + space heroes: title clamp(44px, 6vw, 88px) (77 px at 1280, one line for all 14 pages); description is a standfirst, not a second headline: 16–19 px, regular weight, 86% white, max 54ch = 2 lines on desktop for all 14. Collection taglines unchanged (short, stay big).
- v0.6z3: planner page title = tool header: clamp(30px, 3.2vw, 42px), tighter margins (~35 px higher plan). Rule recorded: photo heroes for browse/inspire pages (home, collection, space, room, product); plain title for task pages (planner, finder, shop, warranty, contact, cart). Measured: at 1280×800 the plan still runs 393→952 px (svg max-height 72vh + room fields above); open question whether to cap it so plan + verdict fit the screen.
- v0.6z4: product story progress: the 1 px continuous line (read as lag) is now one 3 px segment per step, each filling across its own half of the scroll, 8 px gap, track 22% white, plus a "01 / 02" counter above the right end. Verified fill 0→.5→1 per segment and the counter flip at the midpoint.
- v0.6z5: planner page (≥901px): plan max-height = max(320px, min(72vh, 100vh − header − 280px)), so the pinned column (room fields + plan + help + verdict) fits the screen: plan 448 px at 1280×800, 548 at 1440×900, 368 at 1280×720. On first load the page title is still above it, so the last ~40 px of plan + verdict sit below the fold at 1280×800 until one short scroll. Cart plan panel unaffected (max-height none). A verdict listing several tips can still overrun.
- v0.6z6: Inspirasi ruang (projects.html) opens with a 70vh photo hero (Ruang direksi; whole photo links to that room, "Di foto: Ruang direksi →"), title + intro as standfirst on it, transparent header, "Lihat semua ruang" cue to the filter. Title/intro are static HTML and the box has a fixed height, so only the photo arrives late (blur-up). Filter pills peek at the bottom (610 of 786 px desktop, 626 of 812 phone). Dead .insp-head h1/p CSS removed.
- v0.6z7: Product Finder rebuilt. Questions: (1) Apa yang dicari: set / kursi saja / meja saja, (2) tinggi badan: slider with live ideal seat/desk heights, (3) jam kerja per hari → sit-stand recommended above 4 h (replaces "ingin meja naik-turun?"), (4) isi meja: laptop / 1 / 2+ monitor → desk width 100/120/140, (5) gaya kursi: mesh / kulit photo cards (replaces personas). Kursi saja skips 3–4, meja saja skips 5. One question per screen, a tap on an answer moves on (keyboard arrows do not), segmented progress + "02 / 05". Right side: live side-view SVG (cm units; figure scales with height, furniture real size; desk/chair fade when not wanted; standing height dashed; monitors per setup; mesh hatch vs solid leather back). Result: same drawing at the recommended heights, product cards with reasons + Alternatif, answer chips that jump back to that question, Jumlah set stepper; from 5 sets "Minta penawaran harga volume" (b2b ?hs=&n=). "Untuk tim" question and the Shopify notice removed. Fixed: question headings rendered at 13 px (a theme label rule outranked legend.q). Answers stay in the URL (shareable). Smallest iPhone (667 px): Lanjut just below the fold; tapping an answer advances anyway.
- v0.6z8: Finder is data-driven. Fit data per product (Shopify metafields): finder.slot (desk/chair; empty = ignored), finder.style, finder.rank, plus existing min/max, userMin/userMax, adj, w. A size option value can carry w/d → the Finder recommends the variant (smallest top wide enough), and the cart line gets "Colour / Size" (first combination for sale). Style cards = the styles the chairs have, each with its top-ranked chair (no product handles in code). Rules in code = one table: WIDTH per setup, SIT_STAND_FROM hours, ergo() ratios. finderPick() = the whole decision, shared with finder-coverage.html (internal, noindex, unlinked): heights 140–205 × chair styles × desk answers; demo data: 13 of 70 combinations empty (no work chair <155 or >195 cm, no desk at 140 cm). Open: how the Shopify section loads all desk/chair fit data (page JSON vs Storefront API) — product page-size limits unchecked.
- v0.6z9: Planner on phones (≤900px): .pl-main display:contents so .pl-stage can stick under the header for the whole page (plan max 34vh, legend kept at 12px); item names hidden except on the selected item (a "+" selects the new item, so its name shows); touch targets ≥40px (pills, steppers, "Isi dari keranjang"/"Kosongkan", colour swatches). Desktop untouched (all rules inside the media query). Measured 375×812: stage 68–326 while scrolled to the list, "+" at 600 visible together with the plan; no horizontal overflow.
- v0.6z10: Planner item menu = bottom sheet on phones (≤900px): CSS only, .pl-pop fixed to the bottom (inset !important beats the inline left/top of the desktop popover), rounded top, slide-up 0.22 s (off with reduced motion), action buttons 52px, safe-area padding. Existing logic unchanged: tap opens, tap outside / Escape closes, swatch/label edits keep it open. Desktop popover unchanged (position absolute).
- v0.6z11: Finder result cards show the colour/size picker (shared helpers variantOpts/variantOk/optsHTML, now also used by the product page, so both pickers are one code path). Starts at the Finder pick (size that fits the setup, first colour for sale); the choice is kept per product while cycling Alternatif; the width reason follows the chosen size; an unavailable combination disables the add button ("Kombinasi tidak tersedia"); the cart line carries the chosen "Colour / Size" × Jumlah set.
- v0.6z12: Product page copes with any amount of data (see tools/patch_variety.py header). pic(p,i) = i-th photo or the last (menu, home, collection, story never break on a 1-photo product); card hover photo only if a 2nd exists. Gallery: 1 photo hidden, 2 = two up (.g2), 3+ = big + 2, >3 = "Lihat semua N foto" (all photos in the viewer). Features use only photos the gallery tiles do not show, else text-only (.no-img) — answers "is this part of the gallery?": the feature photo used to sit flush under the gallery and repeat one of its photos; now a gap + never a gallery photo. Existing 4-photo products: feature 1 has a photo, feature 2 is text. Colour feature skipped with one colour. Story optional. dims (extra measurements; buy box shows 4 + "Semua N ukuran") + specs rows + option rows in the spec table. Doc icons: sertifikat, cad. desc[] = long description, clamped with "Baca selengkapnya". vpic(): cart rows + Finder cards show the chosen colour photo. finderVariant generic for any number of options. Samples: kursi-beludru (vimg per colour), kursi-tamu (sparse), meja-rapat-modular (overcomplete: 10 photos, 3 options, 8 extra rows, 7 docs, 4-paragraph desc). FIXED regression from v0.6z11: product-page add-to-cart threw "label is not defined" (shared picker refactor); verified on 4 products.
- v0.6z13: Product lookbook ("Di berbagai ruang"): room-type tiles now link to their space page (shop.html?space=…) with "→", like the room-set tiles already did.
- v0.6z14: Sticky product bar "Beli" ALWAYS scrolls to the buy box (one behaviour, user decision): smooth scroll (instant with reduced motion), focus on the selected first option, the picker glows once (#opts.flash). It never adds to the cart itself; only "Tambah ke keranjang" does. Removed the narrow-button tick code from buy(). .p-buy scroll-margin-top clears the sticky bars.
- v0.6z15: Cart rows (drawer + every renderMini list): name clamped to 2 lines (full name in title), variant on its own line with " · " instead of " / " (stored label unchanged), price on its own line. Story section: the label above the step heading shows only "Tampilan 3D" on products with a model; the product name there repeated the sticky bar and is gone.
- v0.6z16: A Fitur block with no photo whose only content is the size (no p.size text) is left out — it repeated the Ukuran table. If no feature is left, #fitur hides and its product-bar link drops (kursi-tamu: bar = Ikhtisar/Spesifikasi). Products with a photo for that feature keep it.
- v0.6z17: Product bar name (#pn-name) hidden while the hero title (#name) is on screen (IntersectionObserver → .p-nav.named), fades in once it scrolls away; price + Beli stay. Verified in the fronted tab (IO is unreliable in off-screen test iframes).
- v0.6z18: Buy-box photo: click opens the viewer (data-lb="beli"). Optional p.angles (Shopify: the product's own media / packshots) → thumbnails under the photo (64px, scroll sideways if many); the colour photo (vimg) leads, a new colour starts at its own photo; all shots are in the figure (only the current shows) so the viewer pages through them with the right count. imgs (in use) keep feeding story/gallery/features. Demo: kursi-ergonomis angles = 3 shots of the same chair (side/back/front; they also appear in its gallery because the demo has no separate packshots). One-photo products: no thumbs, viewer "1 / 1". Markup: .p-buyimg is now a wrapper div around #buy-img + #buy-thumbs.
- v0.6z19: Promotions. (1) The utility bar carries one promotion line (`.promo` in _header.html; Shopify: announcement-bar text setting, empty = off). While a promotion runs the bar shows in every look and at every width, with the promotion only (the service line and links hide). (3) Sale price = Shopify compare_at_price (`p.was`): `priceHTML()` adds the crossed-out old price on cards, Finder results and the product page; the product page adds "Hemat Rp X". The sticky bar keeps the new price only. No pop-ups, no hero takeover, no promo tile in the grid. DEMO: the promotion text "Gratis ongkir Jabodetabek hingga 31 Januari" and kursi-eksekutif was 8.900.000 are invented. (2) The home campaign block is not built: use it only for a collection/season campaign.

## Product-page aesthetics, round 2 (2026-12-11, pages opened in a browser)
Current base: Okamura (full-bleed hero, sticky product bar, centred statement, story, gallery, features).
| Direction | Reference (opened) | Look | Needs |
|---|---|---|---|
| Catalogue columns | &Tradition https://www.andtradition.com/products/rely-hw6-hw10 | 3 columns split by hairlines: name + designer + year + variants + lead time · one packshot centre (paged 1–7) · description + certifications. Warm grey, small type, no hero | Uniform packshots; a designer/year or collection/year line |
| Split editorial | HAY https://www.hay.com/hay/furniture/seating/chair/about-a-chair/aac-14 | Half room photo, half grey panel: spaced serif capitals title, centred paragraph, one button; then Variants / Family / Story / Designer / Style it with | Good room photos; little else |
| Material-led commerce | Fritz Hansen (Shopify) https://fritzhansen.com/products/oxford-3191w-office-chair-textile-3191wt-scnb-fs | Packshot on white left; right: designer + year, name, subtitle, short copy, large swatch grid; accordions: Specs, Dimensions, Certifications, Care, Delivery & Return, Downloads, Spare parts; AR "Try it in your room" | Swatch images per material |
| Cinematic / technical | Humanscale https://www.humanscale.com/products/seating/freedom-headrest-executive-chair | Macro close-up hero with name + designer; sticky bar "Configure / Buy Now"; lineup of configurations on grey; long story (ergonomics, design story, sustainability). Closest to the current base | Macro photography |
Not reachable: Muuto (blank page), Vitra (Cloudflare human check), karimoku-casestudy.com (domain now an online-casino site — do not link).
Side finding: Fritz Hansen and Humanscale both run the promotion in a thin bar above the header ("Free Shipping on orders above 499 DKK", "Holiday Sale. Enjoy 20% off sitewide") — the pattern used in v0.6z19.
- v0.6z20: Promotion bar = ink background, light text (the light-grey band read as a stray strip on white pages; Fritz Hansen uses a dark bar).
- v0.6z21: Fixed: `// DEMO sale` mid-line had commented out kursi-eksekutif min/max/w/d/user range (cards showed "undefined"). Lamp: lead photo = whole balanced-arm lamp on a plain backdrop (Unsplash 1731762524352, license=free search), colour Oranye added first (demo) to match it; the mushroom-lamp photo (a different product) dropped.
- v0.6z22: Look A (catalogue columns, after &Tradition) for the overview, compare-only via ?tampilan=katalog and a "Sekarang | Katalog" pill (prototype only). Left: kind · Koleksi <SERIES name> (from data, no invented designer/year), name, price, options, qty, add. Centre: photo 4:5, sticky, pager = numbers. Right: Deskripsi (statement + desc) and Ukuran. Hairlines between columns, section on warm grey #ece9e4. Phone: photo → details → description. Hero, story, gallery etc. unchanged. Shopify: alternate overview section or a layout setting on the same section. Unresolved: user reported white gaps beside the promotion bar; not reproduced on 9 pages at 1002/1440/1800 px.
- v0.6z23: Look A tried and rejected by the user ("the current one is better"); its code and switch removed. Research notes above stay.
- v0.6z24: Home on phones (≤760 px): collection photos square instead of 4:5; room tiles 2×2 (3:4, images 50vw) instead of stacked; product cards drop the size line (type, name, price only). First product at 375 px: 3.542 → 2.681 px. Desktop unchanged.
- v0.6z25: Shop on phones: category tabs fade at the right edge (≤900 px, extra right padding so the last tab can scroll clear of the fade); "13 produk" on one line; card name 16 px, max 2 lines with …, type label 1 line with …, price pinned to the bottom so both cards in a row line up (5 of 5 pairs aligned at 375 px). Desktop unchanged.
- v0.6z26: Product page on phones (≤760 px): gallery = swipe row, one 4:5 photo at a time, all photos incl. the extras (no "Lihat semua" button), "N / M" centred below (.g-count, moved with #galeri by the section reorder). Product bar: name hidden while the hero title OR the buy-box title is on screen below the bar (rootMargin -70px). Desktop gallery unchanged.
- v0.6z27: Product page: "Dari koleksi X" row (after HAY Family) above "Produk lain": the other pieces of the product's SERIES collection, its tagline and "Lihat koleksi" → collection.html?k=<slug>; "Produk lain" skips them. Hidden for products in no collection. Sola has 1 other piece (one card). The overcomplete demo table was renamed "Meja Rapat Modular Besar untuk Ruang Rapat dan Ruang Direksi": its old name "Seri Arka" clashed with the Arka collection it is not in.
- v0.6z28: "Dari koleksi" row: columns = number of pieces, min 2 / max 4 (Lumo 3, Orbe 2, Sola 1 piece in a 2-column row), images 1200 px when fewer than 4 columns (card(p, {w, sizes}) — an options object so .map(card) stays safe). Phones stay 2 columns. Gallery → features: the 77 px spacer is now the features section's own grey padding (was a white margin that read as a stray band); 2 px line between them like the gallery gaps.
- v0.6z29: Collection page on phones: the hero scroll hint ("Lihat koleksi", .p-cue) overlapped the tagline; hidden ≤760 px. Open (proposed, not done): photo mosaic captions repeat product names (Meja Elektrik ×2, Lampu ×2) right above the same products in "Dalam koleksi ini"; "Koleksi lainnya" = 3 tall tiles.
- v0.6z30: Collection page: mosaic captions removed (they repeated the product cards below; the viewer still names the product + "Lihat produk"). Phones: "Koleksi lainnya" 2 columns (3/4), an odd last tile spans both at 2/1 (#k-more only; room page "Ruang lainnya" unchanged, still 1 column). Shared .rm-gal on phones: a lone last photo (even count) spans the row.
- v0.6z31: Room page "Ruang lainnya" gets the same phone tiles (the #k-more rule now targets the shared .rm-more).
- v0.6z32: Phone heroes: the corner scroll hint (.p-cue) hidden on all heroes ≤760 px (it overlapped wrapped hero text).
- v0.6z33: Phone gallery: FIX — the global `[hidden]{display:none!important}` beat the phone rule, so only 3 of e.g. 10 photos ever swiped (earlier "swipes 10, reads 3 / 10" was a wrong check: it counted figures, not visible ones). Next photo peeks in (86% width); indicator = the photo story's bars + "03 / 10", laid over the bottom of the photos on a soft shade.
- v0.6z34: Image loading: blur-up placeholder (24 px Unsplash thumb, blur 14 px, hero zoom-settle 1.05) removed. Layout + text show at once on a neutral --surface tone; photos fade in (.45 s) when fully loaded; cached photos show without a fade (data-fade removed). One request less per photo.
- v0.6z35: Product bar: round outline cart icon beside "Beli" (opens the cart drawer, badge = count, no "0"). All pages: back-to-top button (bottom-right), shown past 1.5 screens only while scrolling up or at the footer; hidden on the planner (bottom sheet).
- v0.6z36: B2B: the room photos got a visible heading "Inspirasi ruang" + "Lihat semua ruang" (they are the inspiration rooms, not client jobs; the hero cue said "Lihat karya", now "Lihat inspirasi"). Phones: the 6 tiles are 3 rows of 2 (220 px) instead of 6 stacked; page ~4,900 → ~4,000 px. Back-to-top hidden while a form field has focus. Phone hero shades reach up behind the wrapped text (B2B .bh-photo; .series-row.k-hero = projects + collection heroes); desktop shades unchanged.
- v0.6z37: "Karya kami" removed everywhere: footer → "Layanan bisnis" (b2b.html); Untuk Bisnis menu → "Inspirasi ruang" (b2b.html#karya).
- v0.6z38: Phones: footer bottom padding 88 px so the back-to-top button covers nothing at the end of the page.
- v0.6z39: Planner on phones: "Mulai dari templat" moved above the room-size fields (.pl-side display: contents + .pl-tpl order -1); desktop unchanged.
- v0.6z40: Finder on phones: Kembali / Lanjut bar pinned to the bottom of the screen (sticky inside the wizard), full-width buttons; back-to-top hidden while the questions show (it would cover Lanjut).
- v0.6z41: Shop filter: "Height-adjustable" → "Tinggi bisa diatur" (filter, card label, active chip); filter rows 44 px on phones.
- v0.6z42: Home on phones: "Lihat karya kami" → "Lihat inspirasi ruang"; room-tile labels (.tile .cap, .insp-teaser span) inset 12 px like the other phone tiles, so "Lobi & ruang tunggu" no longer touches the edge.
- v0.6z43: Cart on phones: quantity + Hapus on their own row under the text (text column full width), 40 px buttons.
- v0.6z44: Menu on phones: every link in the sections and the Cek garansi / Hubungi kami links is a 44 px row (was 22 px + 10 px gap).
- v0.6z45: Search: browser blue clear × hidden (close is the only ×); popular chips 40 px on phones.
- v0.6z46: All pills 40 px on phones (one rule; replaces the search-only rule): room filters on Inspirasi ruang, search chips, the rest.
- v0.6z47: Consultation form checkboxes: box at left with the text wrapping beside it (was: long text dropping under the box), 18 px, black like the rest of the site.
- v0.6z48: Shop grid on desktop: an unfilled last row shares the space: one card left = full-width landscape card, two small left = two large half-width cards (13 products ended with one lone small card).
- v0.6z49: Finder drawing: "Berdiri ≈ N cm" is now a right-edge measurement like Meja / Dudukan (the monitor covered it).
- v0.6z50: Rekomendasi Produk highlighted: home band right after the collections (5 steps + "Mulai rekomendasi"), a dark card in the Produk menu (copied into the phone menu, like Perencana ruang), and "Belum yakin ukurannya?" under the buy button. "Product Finder" renamed to "Rekomendasi Produk" everywhere a visitor reads it.
- v0.6z51: "Belum yakin ukurannya?" link on product pages only for desks and chairs (type desk/chair); hidden on meeting tables, storage and accessories.
- v0.6z52: Produk menu: Rekomendasi Produk is a small light block (surface grey, label + one-line title, no description) instead of the dark planner-style card, which looked heavy in that menu.
- v0.6z53: Phone menu: Rekomendasi Produk uses the same light block as desktop (label + title), Perencana ruang keeps its dark bar; the arrow on those bars no longer touches the text (non-breaking space).
- v0.6z54: Planner on phones: pinned plan capped at 22vh (was 34vh). Measured at 375×812 with "Tim 4 orang": pinned area 315 → 241 px, header + plan 47% → 38% of the screen; the list, total and buttons now scroll fully into view under it.
- v0.6z55: `docs/CONTENT-MODEL.md` (contract: every prototype data table → Shopify field, metafield, metaobject or theme-editor setting; product spaces become `ruang:` tags) and `docs/ADMIN-GUIDE.md` (Indonesian admin guide: plan, map of what is edited where, routine tasks, traps). Draft until tried in a dev store. Theme scaffold `theme/` + `docs/INTEGRATION.md` in progress in a parallel session.
- v0.6z56: `theme/` (OS 2.0 theme, built from scratch, Theme Check: 68 files, no offenses; never rendered by Shopify yet) + `docs/INTEGRATION.md` (zero-to-live procedure, ⚠ = unverified). CONTENT-MODEL v2 and ADMIN-GUIDE v2 take the theme's additions: product gallery/related sections, specs accordion, mega-card menu_item, b2b_page setting, warranty FAQ blocks, series found by template `series`, room pages under `ruang`. Open: Dawn vs from scratch, store access (staff account from Rexus recommended), CLI push vs GitHub sync.
- v0.6z57: Planner "Salin denah" for admins: inside the theme editor (prototype: `planner.html?admin`) the planner shows "Admin: salin ke Room set" with width_cm, depth_cm, plan (`[["handle", x, y, rotation 0–3], …]`) and extras (accessories in the cart), each with a Salin button (clipboard API, then execCommand for the editor iframe, else the text stays selected). Columns/blocked areas are not saved: room_set has no field for them. Checked in the prototype: "Ruang eksekutif" + 1 lamp gives 480 / 420 / 6 plan rows / `[["lampu-meja",1]]`, button reads "Tersalin ✓"; the panel is absent without `?admin`. Not checked: the theme editor iframe (no store).
- v0.6z58: The admin box ("Admin: salin ke Room set") moved from below the cart buttons to above the item list, right under the templates, so it is visible next to the plan without scrolling past the product list.
- v0.6z59: Planner "Tambah semua ke keranjang" no longer doubles the plan. It added the cart lines without recording them in `pl.seen`, so a visitor whose cart had been followed before got every box placed twice (8 → 16). It now marks the units as followed first, like "Tambahkan ke keranjang" in the cart panel. The theme already did this. Checked locally: Tim 4 orang + Tambah semua stays 8; one more chair in the cart still adds a box (9).
- v0.6z60: Decisions (user, 2026-12-12): own theme, not a Dawn fork; store access = staff account from Rexus; deploy = Shopify CLI `theme push --unpublished`, no GitHub sync. Recorded in §8 and INTEGRATION §1/§7.
- v0.6z61: Theme: product lookbook ("Di berbagai ruang"), `sections/nera-product-lookbook.liquid`, placed before the specs as in the prototype. Like the prototype it has no content of its own: space collections from the product's `ruang:` tags (collection handle = tag suffix; chairs and desks also show the other collections picked in the section), then every `room_set` whose plan or extras contain the product's handle. This replaces the `lookbook_scene` metaobject and `custom.lookbook_scenes` of §2: nothing new for admins to fill. Not rendered by Shopify yet (no store).
- v0.6z62: Theme "Produk lain" = Shopify product recommendations (`routes.product_recommendations_url`, intent related, the same section rendered with `recommendations.performed?`). The page still renders the shop's first products, so it works without JS and while Shopify has no recommendations yet; `nera.js related()` swaps in up to 4 recommended products, minus this product and its series mates. The demo (`proto/`) is unchanged. Theme Check: 69 files, no offenses; not rendered by a store yet.
- v0.6z63: Quote form "Lampiran" lists what is on the plan (was room size only); demo Checkout says it is a demo.
- v0.6z64: Ticking "Sertakan …" draws the plan under it (drawing only, blocked areas hatched like the planner). Shopify's
  contact form is text only, so Lampiran ends with a "Lihat denah" link (`?denah=` plan code) that reopens the exact plan.
- v0.6z65: Full planner and cart are one: + / − / Duplikat / Hapus / templates / Kosongkan change the cart's floor items;
  on arrival the plan takes the cart's floor items exactly. "Tambah semua ke keranjang" and "Isi dari keranjang" removed;
  the button is now "Lihat keranjang". Theme waits for /cart.js before syncing and sends one absolute /cart/update.js.
- v0.6z66: Lampiran names the room only ("Denah 400 × 300 cm"): the plan's items are the cart's, so listing them twice
  bloated the email; the "Lihat denah" link carries the layout.
- v0.6z67: On the planner page, "Atur denah" in the cart drawer closes the drawer and scrolls to the planner instead of
  opening a second plan view (that view could remove a box the main planner then synced out of the cart).
- v0.6z68: Planner changes that move the cart by more than one item (templates, Kosongkan) show "Keranjang diperbarui:
  N item · Lihat"; the +/− labels now say "… ke denah dan keranjang". Demo drawers open by delegation (the toast's button).
- v0.6z69: Planner list = the cart ("Isi keranjang"): floor items on the plan, then the cart's accessories marked "Aksesori ·
  tidak ditata di denah" with their own +/−; total = "Total keranjang". No catalogue in the planner (it can be large):
  products come from the shop or a template. A folded catalogue tried in between was dropped.
- v0.6z70: Hapus on the drawing and − in the list remove only the box (the user, 2026-12-12: removing "should only affect
  the denah"); the cart is changed from the cart drawer. Accessory rows are read-only. Plan edits only grow the cart
  (Duplikat, + once every unit is placed); templates and Kosongkan set it exactly. On arrival the plan follows what
  changed in the cart (a removed box stays removed). Sync runs at the start of draw() so the list shows the new cart.
- v0.6z71: Removing a box (list −, Hapus, Delete key) shows "<produk> dihapus dari denah · tetap di keranjang"; a new toast
  replaces the previous one instead of stacking.
- v0.6z72: Room sizes read Panjang × Lebar (furniture keeps Lebar/Kedalaman); Luas lantai aligned with the inputs; empty
  cart/plan hide the total and actions. place() gets a 2nd pass for crowded rooms: any spot where furniture does not touch,
  instead of stacking at 0,0 (seen live: 12-item meeting room put 2 chairs on top of another).
- v0.6z73: Quote attachment marks products only partly on the plan: "6 × Kursi Rapat Krom (4 di denah)"; the theme puts it on
  the first cart line of that product ("(4 dari 6 di denah)" when the product spans several variant lines).
- v0.6z74: Planner list (page and drawer) in cart order, accessories in their place, instead of catalogue order.
- v0.6z75: Phone pass (375 px, live): prices never break inside (Rp + nbsp); the drawer plan hides box names except the
  selected one, like the planner page (labels measured 4.8 px); the toast no longer blocks taps on what it covers.
- v0.6z76: Frosted-glass sticky header (75% bg + blur 20px, solid fallback). Promo bar stays solid (user choice: it scrolls
  away, has nothing behind it on most pages, and a solid band sells the promotion better).
- v0.6z77: Frosted read milky, then clear glass (40%, with a glass menu) read too blurry and out of tune. Measured HAY,
  Herman Miller, Fritz Hansen: solid headers, no blur (only Apple blurs). User picked barely-there translucency: 92% bg +
  blur 6px, menu solid white, no blur in the transparent over-the-photo state.
- v0.6z78: Menu matches the bar (user): both 92% + blur 6px. Bar surface on .site-header::after, view-transition-name on logo/tools
  (a backdrop root on the header blanks the menu's blur); hidden in the over-the-photo state.
- v0.6z79: Phone pass on the planner (user picks). Meeting chairs take free seats round a meeting table and lounge chairs
  round a coffee table (45 cm legroom), facing it; that table starts mid-room; templates place tables first. All five templates:
  'Semua item muat', no clearance warnings. Phones get 'Perbesar denah': the plan full screen (a chair 23 → 36 px, names
  shown), 'Selesai' back. Toasts use the full width on phones. Theme: body gets data-page="planner" on page.perencana,
  so nera.css's planner phone rules (pinned plan, 40 px targets, bottom sheet) apply at all; they never did before.
  Still inert in the theme: the transparent-over-hero header rules (data-page home/product/koleksi/room/projects/shop).
- v0.6z80: Theme header goes transparent over an opening photo, as in the demo. Not by template name: every theme hero
  (nera-hero, collection banner, series page, room set, product) makes its photo optional, so the rule is
  body:has(> main > .shopify-section:first-child > :is(.hero, .k-hero, .p-hero) > img). No photo = solid header.
- v0.6z81: Sizes with their own footprint now reach the product page's Ukuran table and the planner: a 160 × 80 desk in the
  cart is drawn 160 × 80 (was the product's 140 × 70). Demo: opts vals w/d matched against the cart line; theme: the variant
  width_cm/depth_cm. Ceiling (theme): one product bought in two sizes draws every box at its first cart line's size.
- v0.6z82: Finder phone pass. A step answered after scrolling down now brings the next question up under the header
  (it opened below the fold). "Lihat rekomendasi" no longer wraps (buttons grow from their text). The drawing's 7 px
  labels are hidden on phones (they repeat the numbers under the slider and in the reasons). An alternative chair no longer
  says "Belum ada kursi mesh untuk tinggi ini" when the first pick IS mesh; it says "Pilihan lain: kursi kulit".
- v0.6z83: Quote form phone pass: fine (17 px fields, autofill hints, errors, thank-you). The demo's Lampiran dropped the
  chosen colour and size ("2 × Meja Elektrik Dual-Motor"); it now reads "(Walnut / 160 × 80 cm)" like the theme already did.
- v0.6z84: Home phone pass. Full-bleed photos were soft on phones: a wide photo cropped into a tall hero or a square card
  was fetched for a screen-wide box (sizes 100vw), about 0.6–0.8 px per point. Phone size hints now ask for the crop:
  heroes (max-width: 760px) 300vw, square rows and feature blocks 180vw, product story 180vw. Demo home hero 0.8 → 1.6 px/pt
  (file 39 → ~100 KB); product hero file raised to 2000 px. Desktop picks unchanged. Theme: 8 image tags, the crop still
  follows the image's Shopify focal point.
- v0.6z85: Shop phone pass: tabs, filter panel (live count, chips, empty state, focus back to Filter), sort all fine.
  The editorial grid's big cards were fetched as if small (one hint for every card, 600 px max): phone full-width card
  1.7 → 3.5 px/pt, desktop half-width cards ~1.0 → 2.1. Hint and file size now follow the card's place in the 5-card
  pattern (demo shop grid + theme nera-collection-grid).
- v0.6z86: Collection phone pass: hero, gallery, lightbox (arrows, caption link, close), cards, "Koleksi lainnya" all fine
  on all 4 collections. The 6th gallery photo spans the row on phones but was fetched half-width: 1.3 → 2.7 px/pt
  (collection + room galleries; theme room-set also sizes its first photo wide). Collections with 2–3 products show
  wider cards on a computer but kept the 4-across hint: Sola 0.8 → 1.7 (demo koleksi + theme nera-series-page).
- v0.6z87: Room phone pass (all 8 rooms): hero, gallery, totals add up, "Tambah set" fills the cart (11 items,
  Rp 54.200.000 for Studio kolaborasi) and carries the plan, drawer opens with focus on its close button. Phones
  only: "2 ×" now sits over the line total beside the product instead of the total dropping to its own row; item
  rows 141 → 101 px (demo + theme CSS).
- v0.6z88: Garansi phone pass: help folds, empty/unknown/valid code all behave. Every text field was 15px (the shared
  input rule), and iOS zooms the page into any field under 16px: on touch screens all fields are now 16px (also the
  cart stepper, planner size/copy boxes and shop sort; the quote form keeps 17px), demo + theme. Demo only: the
  printed warranty link pushed the page 4px sideways; it now wraps (the theme opens the link instead of printing it).
- v0.6z89: Kontak phone pass: links, map switch, form checks and thank-you all fine. Small tap targets fixed on touch
  screens (same look, padding + negative margin): contact phone/email/garansi links and the map/directions links
  21-22 → 46-48px tall, "lanjutkan saja" on Garansi 19 → 46px, every drawer ✕ 28×35 → 44×44. Lightbox caption sits
  above the arrows on phones (its "Lihat produk" link was 15px under the next button). Phone cards show "Tinggi bisa
  diatur" instead of the cut-off "Meja kerja · Tinggi bisa dia…" (demo card + theme nera-card).
- v0.6z90: Mobile Lighthouse run (numbers in §5). Demo layout shift fixed: home cover text is in the HTML (app.js
  wrote it after first paint, CLS 0.385); collection + room heroes reserve their exact box while empty (CLS 0.88:
  the page below dropped by the hero's height). Reserved = filled height checked at 375 / 820 / 1280 px.
- v0.6z91: Plan on phones (cart panel + planner page, ≤900 px): names were hidden there (they render at 2.7–4.8 px)
  and the boxes were left unlabelled. Each box now shows its product's number (14–19 px, sized to fit the box) with
  a list under the plan: "1 Meja Elektrik Dual-Motor × 4". Selected box and the full-screen view keep names; desktop
  unchanged. Closes the v0.6r open item. Ceiling: a visitor's own box names show only when selected on phones.
- v0.6z92: "Koleksi lainnya" / "Ruang lainnya" on phones: the lone full-width tile was a 2:1 strip out of the middle
  of a 4:5 crop (Arka showed a window and a lamp, Lobi a ceiling). Now 4:3, cropped low (object-position 50% 70%),
  and the demo fetches that tile square: Arka shows the chair at the desk, Lobi the reception desk and sofa.
- v0.6z93: Okamura is the only style: theme setting "Gaya tampilan" removed, layouts fixed to okamura. New `proto/garansi/`: mobile-first Nera warranty app (cek kode, daftar, klaim, lacak; no loyalty), design for the SmartSeller storefront second brand, in the okamura look.
- v0.6z94: Optimisation pass. Grey text `--muted` #7a7a7a → #666666 (5.7:1 on white, 5.0:1 on #efefef; was 4.3 / 3.7). Footer column titles h4 → h2 (no heading-level skip), same look. Theme heroes: `snippets/nera-hero-img` serves phones a centre-cropped portrait (400–1000w, sizes 100vw) instead of the 2400w landscape (375 px 2× phone: 2400w → 800w); ponytail: centre crop ignores focal point. Demo heroes: phones get portrait crops, home hero `<picture>` is in the HTML (phone hero ~253 KB → 66–140 KB). Photo viewers: gallery photos are tab stops (Enter/Space opens, arrows page, Esc returns focus), thumbnail row arrow keys, white focus ring in the lightbox. BreadcrumbList JSON-LD on series collections and room sets (the only templates with visible crumbs). No font preload: the single style uses a system font stack.
- v0.6z95: WebMCP (declarative) on every form: search_products, filter_products, recommend_products, check_warranty, request_business_quote, contact_nera, theme add_to_cart. Read-only tools auto-submit; quote/contact never send without the user. Radio-group descriptions go on the <fieldset> (Chrome ignores toolparamdescription on radios; tested). Live PSI after v0.6z94: home 90 (LCP 3.3 → 2.2 s) but CLS 0.188 from the empty #series, collection 96 (LCP 3.5 → 2.6 s); both shifts fixed with one-screen reservations. Lighthouse 13.8 on Helium (local): 6 pages a11y 100, agentic browsing 100. SEO 63 is only the deliberate demo noindex.
