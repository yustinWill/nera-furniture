# Reference sites for the office-furniture Shopify theme

Research date: 2026-12-10. Brief: a branding-first ("clean, modern, expensive") Shopify theme for an Indonesian office-furniture and productivity line, with pages that load in under 3 s. Five features are needed: (1) a needs-based finder, (2) B2B procurement, (3) a per-product lookbook, (4) dimension and fit visualization, (5) a warranty-claim entry point.

**Verification legend**
- **verified (WebFetch)**: page fetched server-side and its text read.
- **verified (browser)**: page loaded in a real browser and DOM/text inspected with JS.
- **search only**: seen only in a search result or snippet. Not loaded.

**Blocked or failed loads (stated plainly):**
- vitra.com returned 403 and a bot-verification interstitial. I did not try to get past it, so Vitra is search-only.
- humanscale.com serves a splash page and has no shop of its own I could reach.
- fully.com redirects (301) to `store.hermanmiller.com/brands-fully`, because Fully is now part of Herman Miller.
- I found no official FlexiSpot Indonesia site: `flexispot.co.id` does not resolve.
- Branch and Secretlab returned 429 to WebFetch, so I re-read those pages in the browser.
- The PageSpeed Insights API quota was exhausted, so I have **no Lighthouse scores**. Performance notes below are request and script counts taken in the browser.

---

## Shopify platform check (literal evidence)

| Site | Platform | Evidence |
|---|---|---|
| Branch (branchfurniture.com) | **Shopify, verified** | HTML contains `cdn.shopify.com` (46×), `/cdn/shop/` (1136×), `Shopify.theme` (5×), `myshopify.com` (15×). `window.Shopify.theme.name` = `live-theme/main`, and `/search/suggest.json` works. |
| Secretlab SG (secretlab.sg) | **Shopify, verified** | `window.Shopify` present, page HTML references `cdn.shopify.com`. Note: `secretlab.co` redirected to `secretlab.sg` for this visitor. |
| Stramm (stramm.com, Indonesian) | **Shopify, verified** | `cdn.shopify.com` in HTML. `Shopify.theme.name` = "[Prod] Stramm Backend Jason", and `/collections/.../products.json` works. Apps seen: RevenueHunt (quiz), Klaviyo, Mageworx APO (product options), plus jQuery and Swiper loaded from public CDNs (unpkg, code.jquery.com, ajax.googleapis.com). |
| Ergonofis | Not Shopify-confirmed | Next.js (`_next/` ×260). The footer credits "Omnigo" as builder and images come from Supabase storage. It uses Shopify-style `/products/` and `/pages/` URLs, which suggests a headless build, but this is unconfirmed. |
| Hem | Not Shopify | `<meta name="generator" content="Gatsby 5.13.3">`, no `window.Shopify`. |
| Herman Miller store | Not Shopify | Salesforce Commerce Cloud (`demandware.store` in URLs). |
| Steelcase | Not Shopify | No Shopify references. The store is at store.steelcase.com. |
| Autonomous | Next.js | `_next/` ×69 and one incidental "shopify" string. Not Shopify. |
| Ergotec (ergotec.id) | WordPress | `wp-content`. |
| Chitose (chitose.id / chitose-indonesia.com) | WordPress + WooCommerce | `woocommerce`, `wp-content`. |

---

## 1. Product finder / quiz

### Branch: "Build My Office" quiz ★ best match
- **URLs:** https://branchfurniture.com/pages/quiz (also `/pages/quiz?quiz=corporate` and `/pages/quiz-byo`). **Verified (WebFetch).**
- **What it does:**
  - The first question forks the flow: Home office or Corporate office.
  - The home path asks the user's **height band** (under 5'3", 5'3"–5'11", 6'0"–6'3", 6'4"+), hours sitting per day (1–4 / 5–7 / 8+), standard vs sit-stand desk, mesh vs upholstered, and adjustability level.
  - The corporate path asks headcount, desk/chair types, meeting-room counts and timeline. The quiz therefore **doubles as a B2B lead-qualifier**.
  - "From The Ergonomist" notes explain each trade-off.
  - It shows a "Step 1 of 3" indicator, an exit-intent "progress won't be saved" prompt, and an **email capture with "Skip for now"** before results. "Chat with sales" is available throughout.
- **Borrow:** our exact brief (role → height → wants height-adjustable → products) as a 3-step flow. Make the first question "Personal / Company" so the same component feeds the B2B form. Make the email step skippable.
- **Why it fits:** the inputs map one-to-one onto what we want (role, height, sit-stand). The B2B fork removes the need for a separate finder.
- The PDP links back to it with "Want a personalized recommendation? Take our quiz" in a "FIND YOUR FIT" block, next to "Compare desks". **Verified (browser)** on https://www.branchfurniture.com/products/duo-standing-desk.

### Herman Miller: Office Chair Selector Quiz
- **URL:** https://store.hermanmiller.com/chair-selector-quiz.html?lang=en_US. **Verified (WebFetch)**, though only questions 1–2 of 7 render server-side.
- **What it does:**
  - Q1 is "How long do you usually sit?" (Not very long / A few hours / A full workday). Q2 is "How many people will be using the chair?" (Just me / Sharing).
  - Each question has a one-line *why this matters* note.
  - Results show "More of Your Matches" and "View Chair Details Side by Side".
- **Borrow:** the *why this matters* microcopy under each question, and ending on a **side-by-side comparison** of 2–3 matches instead of a single product.
- **Why it fits:** it is premium in tone, short (7 questions, under a minute), and recommends without hard-selling.

### Stramm (Indonesia): quiz via RevenueHunt app
- **URL:** https://stramm.com/products/business-bruno. **Verified (browser).**
- **What it does:** the PDP has an "Ambil kuis – Apakah Anda kesulitan untuk menentukan kursi pilihan Anda?" block. It links to `#quiz-meHoqJ`, which is a popup trigger for the RevenueHunt quiz app (`admin.revenuehunt.com/embed.js` is loaded).
- **Caveat:** the adjacent "Petunjuk membeli kursi kerja" link points to a literal placeholder URL, `/products/HowTo%20URL`, on the live site.
- **Borrow:** proof that an Indonesian Shopify store already does this with an off-the-shelf app, and Indonesian copy we can reference.
- **Avoid:** an app-embed quiz adds third-party JS to every PDP. For under 3 s, prefer a Liquid section plus a small vanilla-JS island that maps answers to product tags or metafields.

### Desk height calculators (feeds the "height" step of our finder)
- **Autonomous:** https://www.autonomous.ai/en-GB/desk-height-calculator. **Verified (WebFetch).**
  - Inputs: height in cm or in (measured with shoes) and a Sitting/Standing toggle.
  - Outputs: elbow/desk height, seat height (sitting only) and monitor eye height. Example: 5'0" sitting gives 25.0" elbow, 16.0" seat, 43.0" eye.
  - It shows numbers only, no figure diagram.
  - Note: the page embeds a block of instructions aimed at AI agents. I ignored it.
- **Desky, Omni, Uplift, Ergotron workspace planner:** search only.
  - https://desky.ca/pages/desk-height-calculator (Desky is a Shopify-style `/pages/` URL, unverified)
  - https://www.omnicalculator.com/everyday-life/standing-desk-height
  - https://www.upliftdesk.com/en/ergonomic-calculator/
  - https://www.ergotron.com/en-sg/tools/workspace-planner
- **Ergonofis:** I found **no** height calculator on ergonofis.com. Nav, footer and the Sway PDP were checked. **Verified (browser).** The calculator idea in the brief appears not to exist there.
- **Borrow:** a cm-first (Indonesia) calculator. Output the recommended sitting and standing desk height, then **check it against each desk's lift range** (see §4). Its result is the "fits your height" check.

---

## 2. Lookbook / editorial

### Branch: "Shop by space" curated rooms + PDP gallery tabs
- **URLs:** https://www.branchfurniture.com/pages/personas and https://www.branchfurniture.com/products/duo-standing-desk. **Verified (browser).**
- **What it does:**
  - Persona-led curation: "For the Locked-in Programmer", "For the Minimalist Design Lover", "For the Tense-neck Night Owl" and so on.
  - Curated room scenes, each with a **numbered product list** (e.g. 1 Ergonomic Chair Pro, 2 Duo Standing Desk, 3 Monitor Stand…), which is a shop-the-look pattern.
  - On the PDP the gallery is split into labelled groups: DEFAULT / OVERVIEW / CLOSER LOOK / IN ACTION / APP / ASSEMBLY / WORK S… (truncated in the DOM text).
- **Borrow:**
  - Per-product **gallery chapters**, e.g. "Studio / Detail / In the home office / In the corporate office / Small apartment". That is our "product in different environments" lookbook, built from Shopify product media plus a metafield for chapter labels.
  - Room scenes with numbered hotspots for cross-sell.
- **Why it fits:** it is a lookbook that also sells, with no separate CMS.

### Hem: editorial journal + "Featured images"
- **URLs:** https://hem.com/en-us and https://hem.com/en-us/furniture/chairs-and-stools/hunk/32171. **Verified (WebFetch + browser).**
- **What it does:**
  - The homepage is image-led with short headlines, generous whitespace, uniform tiles, and a "Latest from Hem" article strip (designer interviews such as `/en-us/articles/designing-a-natural-connection-with-kwangho-lee`).
  - The PDP has a "Featured images" section after the buy box, then "Technical details", then "Design by Kwangho Lee", then "Downloads".
  - Images are served as `<picture>` with **AVIF sources**.
- **Borrow:**
  - Page rhythm: buy box → environment imagery → technical details → designer story → downloads.
  - The tone: "Imaginative designs of obsessive quality" (Hem's tagline) shows the confidence level of copy to aim for.
- **Why it fits:** it is the closest verified example of the "clean, modern, expensive" aesthetic.

### Vitra: editorial and product family pages (search only)
- **URLs:** https://www.vitra.com/en-gb/product/tyde and https://www.vitra.com/en-as/product/details/tyde-2-home-desk. Both returned **403 / bot check**, so I have **no verified content**.
- From search snippets, PDPs have sections titled "Colours and materials, CAD data, Product and safety information, Dimensions, Product family". A Tyde 2 factbook PDF exists: https://static.vitra.com/media/asset/5328376/storage/master/download/Factbook%2520Tyde2%25202023-EN.pdf
- **Borrow (tentative):** a "Product family" block linking sibling sizes and variants.

### Herman Miller: Why Magazine / Stories (link verified only)
- **URL:** https://www.hermanmiller.com/en_apc/stories/why-magazine/. The link was found in nav (WebFetch). The magazine itself was not read.

---

## 3. Dimensions / size guidance / AR-3D

### Herman Miller Aeron PDP: size tiles + AR + 3D ★
- **URL:** https://store.hermanmiller.com/office-chairs/aeron-chair/2195348.html?lang=en_US. **Verified (WebFetch).**
- **What it does:**
  - The size selector (A/B/C) shows a **recommended user height and weight range on each tile**, e.g. Size A for 4'10"–5'4", up to 300 lbs.
  - A "Size and Fit" section links a PDF chart, with a "contact us" link for people who are unsure.
  - Dimensions are a per-size text list: height, width, depth, **seat-height range**, base diameter, weight and capacity. I saw no labelled diagram.
  - "Show 3D configurator" sits in the gallery and **"View in Your Space"** (AR) under the main image.
  - Incompatible options trigger a modal, and "Need help selecting options?" opens a specialist chat.
- **Borrow:** put the **fit range directly on the variant swatch**, e.g. "Cocok untuk tinggi 155–170 cm". Add a "View in your space" AR button.
- **Why it fits:** fit guidance appears at the point of choice, not in a separate guide.

### Secretlab SG: height/weight per size, in the PDP FAQ ★ (SEA, Shopify)
- **URL:** https://secretlab.sg/products/titan-evo-lite. **Verified (browser).**
- **What it does:**
  - "2. Choose your size" step.
  - A PDP FAQ "What size should I choose…" gives per size: Regular = **170–189 cm**, recommended under 100 kg, max 130 kg; XL = **181–205 cm**, 80–180 kg, max 180 kg. Both cm and imperial are shown.
  - Technical Specification Sheet per size.
- **Borrow:** dual-unit (cm first) height and weight bands per variant, plus a downloadable spec sheet per size.
- **Why it fits:** it is SEA, runs on Shopify, and targets the same buyer.

### Branch Duo Standing Desk: lift range + spec sheet + 2D/3D models
- **URL:** https://www.branchfurniture.com/products/duo-standing-desk. **Verified (browser).**
- **What it does:**
  - The spec block gives per size `48" W x 24" D x 28 – 47.3" H`, "Lift range: 19.3" (28–47.3" H)" and weight limit 275 lbs.
  - It offers a "Spec Sheet Download" and "Models: 2D & 3D models available".
  - **Reviews are tagged with reviewer height band (4'0"–4'11" … 6'3"+) and hours at desk per day.**
  - "FIND YOUR FIT" cross-links to a larger desk with an "extended adjustment range".
- **Borrow:**
  - Show the lift range as a number **and** compare it with the user's calculated height (from §1).
  - **Tag reviews with reviewer height.** This is cheap social proof for "will this fit me?".

### Ergonofis Sway: height range in specs, nothing visual
- **URL:** https://ergonofis.com/products/sway-standing-desk. **Verified (browser).**
- The "Specifications" accordion reads `Height-adjustable from 22" to 48,3"`, with sizes 24×48 / 30×60 / 30×72. There is no diagram and no calculator.
- "Compare all standing desks" sits near the buy box.
- **Lesson:** even premium brands leave this as plain text. A visual height diagram is an **opportunity to differentiate**.

### Hem: downloads (3D files, fact sheet)
- **URL:** https://hem.com/en-us/furniture/chairs-and-stools/hunk/32171. **Verified (browser).**
- "Downloads" offers Fact sheet PDF, **3D files ZIP**, Care PDF and Ecology PDF. The Technical details list weight, package volume and box dimensions, which is useful for B2B logistics.
- The homepage loads `viewer-cdn.cylindo.com` (a 3D/360 product viewer vendor). I did not confirm it in use on the PDP checked.

### Vitra Tyde: dimension drawing (search only)
- Search snippets and the factbook PDF mention a dimension drawing with a 650–1250 mm height range. **Not verified on the live PDP (403).**

### Implementation note (not from the sites)
Shopify supports 3D model (GLB/USDZ) product media natively, with AR on iOS/Android through Shopify's model viewer. That covers "optional AR/3D" without an app. The dimension diagram is best done as an **inline SVG section driven by metafields** (width, depth, min/max height), with an overlaid user-height marker. That avoids images and JS weight.

---

## 4. B2B / corporate procurement

### Secretlab SG: Corporate Sales "Request for Quote" ★ (SEA, Shopify, Indonesia in the country list)
- **URL:** https://secretlab.sg/pages/for-business (redirects to `/pages/corporate-sales`). **Verified (browser).**
- **Page structure:**
  - Hero, then 12 client testimonials (including Shopify APAC and Facebook APAC).
  - "Why choose Secretlab?" with 4 benefit tiles: **Dedicated account manager, Custom solutions, Exclusive corporate offers, Extended warranty**.
  - Product range tiles, then the form.
- **Form fields:**
  - Name*, Company*, Email*, Contact Number, Country/Region* (SEA countries listed first: Brunei, HK, **Indonesia**, Philippines, SG, Thailand, Taiwan, Vietnam).
  - Where did you hear about us?* and "Purpose for bulk order*".
  - **Quantity\* dropdown [5–9 | 10–30 | 31–50 | 51+]**, Brand*, Details*, and reCAPTCHA.
  - Personal bulk orders are routed to email instead.
- **Borrow:** the whole form, especially quantity **bands** (not free text) and the regional country ordering. Add "Extended warranty" as a corporate benefit, which ties into feature 5.

### Branch: "For Teams" ★
- **URL:** https://www.branchfurniture.com/pages/for-teams. **Verified (WebFetch).**
- **Page content:**
  - Savings calculator: headcount 1–200+, giving savings per workstation and per conference area versus a comparable Herman Miller setup.
  - Free space plan, delivery and installation, building coordination (freight elevator, COI, after-hours).
  - Client logos, and 3 case studies each marked "100% on-budget install".
- **Form fields:** name, company, work email, phone, **office size band (1–10 / 11–50 / 51–100 / 100+)** and project description.
- The site-wide header toggles **HOME OFFICE / BUSINESS** ("Shopping for a team? Switch over to Branch Business!"), with a separate business login.
- **Borrow:** the header audience toggle and the "Free space plan" offer as the high-value CTA.

### Stramm (Indonesia): "Tambah ke Inquiry" quote cart ★ local precedent
- **URLs:** https://stramm.com/pages/business-home and https://stramm.com/products/business-bruno. **Verified (browser).**
- **What it does:**
  - A parallel business catalogue lives in the same Shopify store (`/collections/business-*`).
  - Business PDPs replace Add-to-cart with **"TAMBAH KE INQUIRY"** (a quote basket at `/pages/inquiry`) and add "Anda ingin membeli untuk personal? Klik di sini."
  - The PDP also shows "Garansi 2 tahun Motor, Smart Controller", "Gratis Pengiriman dan Instalasi (JADETABEK)", and a WhatsApp CTA via a `wa.me` link.
  - The business home shows "33 tahun berpengalaman", a Projects list (Tugu Reasuransi, DISPUSIP DKI Jakarta, RS Kanker Dharmais, Cedea), and "Konsultasikan kebutuhan Anda dengan ahlinya".
- **Weakness:** the "Untuk Perusahaan" CTAs land on generic `/pages/contact` or `/collections/seating`, and there is no structured form.
- **Borrow:** a **quote basket** (add several SKUs plus quantities, then submit as one RFQ), WhatsApp as the primary Indonesian channel, and a named-client project gallery.
- **Do better:** pair the basket with the Secretlab-style structured form.

### Steelcase: topic-routed contact form
- **URL:** https://www.steelcase.com/contact-us/. **Verified (WebFetch).**
- **What it does:**
  - A "I am contacting you about:" selector branches the form: General / **I Have a Project** / Product Support / Becoming a Dealer / ….
  - The project branch asks: purchased before? (Y/N), **space size bands (sq ft)**, **number of employees bands**, **budget bands (optional, incl. "To be determined")**, products of interest, and comments.
- **Borrow:** a single contact page whose topic selector routes to B2B project, warranty claim (§5) or general enquiries. The optional budget band with a "TBD" choice is a good qualifier.

### Hem Pro / Ergonofis: trade programmes
- **Hem Pro:** https://www.hem.com/en-us/hem-pro. **Verified (WebFetch).** Trade discounts built into the account, set delivery dates on quotes, free material samples, CAD and hi-res assets per PDP, real-time stock and lead times. The hem.com root also asks "Are you a private or trade customer?" on entry.
- **Ergonofis:** https://ergonofis.com/pages/corporate-partners. **Verified (browser).** Three doors: Design Professional / Business / Reach Partner.
- **Borrow:** segment entry ("Saya pembeli pribadi / perusahaan / desainer interior"). Phase 2: Shopify B2B (company accounts and price lists) if on Shopify Plus.

### Herman Miller: dealer route (weak for our purpose)
- **URL:** https://www.hermanmiller.com/en_apc/where-to-buy/contact-a-dealer/. **Verified (WebFetch)**, but no form or locator rendered server-side; it is probably JS-loaded. Not useful as a pattern.

---

## 5. Warranty / support

### Hem: "Submit a claim" form ★
- **URL:** https://hem.com/en-us/claims. **Verified (WebFetch).**
- **Fields:**
  - Name, email, order number.
  - **Per product, repeatable ("Add another product"):** article number (with a hint on where to find it), product name, and issue-type dropdown.
- **Required uploads:** ≥1 overview photo, ≥1 detail photo of the issue, **1 photo of the serial number or box datestamp**, and damaged-packaging photos if applicable. Accepted formats: jpg, png, pdf, mp4, mov, with drag-and-drop.
- **Borrow:** exactly this structure for the warranty-claim entry. Since our platform has warranty **barcodes**, swap "article number" for "scan or enter the warranty barcode" and link into our existing claim flow.
- **Why it fits:** short, specific, and it asks for the evidence support actually needs.

### Secretlab: warranty statement + extension
- **URL:** https://secretlab.sg/pages/warranty-terms. **Verified (browser).**
- **What it does:** headings are "Secretlab Warranty Statement", "Refund & Return Policy", and **"Extend your warranty from 3 to 5 years. All it takes is 3 simple steps."**, which links to `/pages/redeem`. The PDP shows "View Warranty Statement" right under Add to Cart.
- **Borrow:** warranty **registration or extension** as a post-purchase hook (it captures the owner and product, then feeds claims later), plus a warranty link next to the buy button.

### Steelcase / Herman Miller / Ergonofis / Branch: warranty as trust copy
- **Steelcase:** has a dedicated `/warranty/` page and "Furniture Products Support" as a contact topic. Verified (WebFetch), nav links only.
- **Herman Miller Aeron:** shows "12-year warranty" in the summary, details table and FAQ. Verified.
- **Branch Duo:** shows "backed by the Branch Warranty for 10 years". Verified.
- **Ergonofis:** shows "Up to 10-year warranty" in the buy box. Verified.
- **Stramm:** shows "Garansi 2 tahun Motor, Smart Controller". Verified.
- **Borrow:** a warranty length badge in the buy box on every PDP that links to a warranty hub (terms, register, claim).

---

## 6. Overall premium aesthetic + performance

These are request and script counts measured in the browser after about 5 s. They are not Lighthouse scores, and transfer sizes were unreliable because of caching and cross-origin limits.

| Page | Requests | JS requests | JS hosts | Images (lazy) | Notes |
|---|---|---|---|---|---|
| Branch Duo PDP | **901** | **224** | **25** | 1090 (1011 lazy) | Shopify. Klaviyo, Okendo, HubSpot, Shogun, Visually, GTM, FB, accessiBe (`acsbapp.com`), Postscript… The look is premium but the page is **app-heavy**: an anti-pattern for under 3 s. |
| Stramm Bruno PDP | 367 | 253 | 11 | 75 (47 lazy) | Shopify. jQuery from two CDNs plus Swiper from unpkg, RevenueHunt, Mageworx, Klaviyo. Also app-heavy. |
| Hem homepage | **93** | **42** | 12 | 64 (24 lazy) | Gatsby. AVIF `<picture>` sources. Much leaner, and the visual result is the most "expensive". |

- **Borrow for aesthetic:** Hem (image-led, whitespace, short confident copy, designer stories) and Herman Miller (calm PDP with per-size fit tiles).
- **Borrow for performance:** Hem's discipline: few scripts, AVIF/responsive images, lazy-loading below the fold.
- **Avoid:** Branch and Stramm stacking 10–25 third-party script hosts. In a custom theme, build the quiz, height check, quote basket and claim form as native Liquid sections with small vanilla JS. Use Shopify's built-in `image_url` + `image_tag` responsive srcset (Shopify serves WebP/AVIF automatically).

### Indonesian landscape (what I actually found)
- **Stramm (stramm.com):** the strongest local reference. It is on Shopify, runs B2B and B2C in one store, and has an Indonesian-first UI and WhatsApp. Verified.
- **Chitose:** chitose-indonesia.com is a corporate/investor site, and the shop at chitose.id runs WordPress/WooCommerce. No B2B form, finder or warranty page was seen. Verified (WebFetch + curl).
- **Ergotec (ergotec.id):** a WordPress brochure site. No cart, no B2B form, a "Two-year Warranty" claim, and a catalog download. Verified. Not a pattern to copy.
- **Informa (informa.co.id):** a JS SPA. I saw only a "Komersil" banner category in the raw HTML. Not explored further.
- **FlexiSpot ID:** no official ID site found; flexispot.co.id does not resolve.
- **Secretlab:** SEA via the SG site, which lists Indonesia in its B2B form. Verified.
- **Dowell / Ergoworks / Highpoint:** guessed domains did not resolve, so these are not verified brands with sites.
- **Market observation (search only):** Indonesian ergonomic and standing-desk sellers (UDESK Ergo, Boovi, Mxtark, Stramm) sell mainly through Tokopedia and Lazada official stores. A premium brand-owned D2C site is therefore a gap our theme could own.

---

## Ranked top 5 "borrow these"

1. **Branch "Build My Office" quiz → our finder** (https://branchfurniture.com/pages/quiz, verified). Fork on Personal/Company first. Ask role, height band, hours seated and sit-stand. End on 2–3 matches side by side (Herman Miller style), with a skippable email step. The Company branch pre-fills the B2B RFQ.
2. **Hem "Submit a claim" → our warranty-claim entry** (https://hem.com/en-us/claims, verified). Repeatable product rows, guided photo evidence and serial/box-date photo, adapted to "scan or enter warranty barcode". Add Secretlab's warranty-registration/extension hook post-purchase.
3. **Secretlab Corporate Sales RFQ + Stramm "Tambah ke Inquiry" quote basket → our B2B procurement** (https://secretlab.sg/pages/corporate-sales and https://stramm.com/products/business-bruno, both verified). Quantity bands, SEA-first country list, account-manager and extended-warranty benefits, a multi-SKU inquiry basket, and WhatsApp as the Indonesian fallback.
4. **Fit-at-the-point-of-choice → our dimensions feature** (Herman Miller Aeron size tiles + Secretlab cm bands + Branch lift range and height-tagged reviews, all verified). Show "Cocok untuk tinggi X–Y cm" on each variant. Draw an inline SVG of the desk's min/max height with the user's calculated elbow height overlaid (Autonomous-style calculator inputs, cm first). Add Shopify-native 3D/AR media where models exist.
5. **Hem PDP rhythm + Branch gallery chapters → our lookbook and premium feel** (verified). Buy box → environment imagery grouped by setting (studio / home office / corporate / small space) → technical details → designer story → downloads (spec sheet, 3D). Keep Hem-level script discipline (about 40 JS requests, not Branch's 224) to hold under 3 s.
