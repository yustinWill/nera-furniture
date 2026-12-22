/* Rexus office furniture — prototype script. Products, prices, projects = PLACEHOLDER, not Rexus data.
   Photos = Unsplash examples (Unsplash licence), hotlinked; the real theme uses Rexus' own media.
   Shopify mapping: products/prices = Liquid, dims = product metafields, spaces = curated collections,
   projects = metaobjects, scene photos = section image settings per style preset. */

const SPACES = {
  workstation: "Area kerja", meeting: "Ruang rapat",
  executive: "Ruang eksekutif", reception: "Lobi & lounge",
};

/* Scene photos per style: warm wood/beige for "hangat" (Kinnarps), white/grey for "okamura". Unsplash photo ids. */
const SCENES = {
  hangat: {
    workstation: "1700809887580-d4deec386633", meeting: "1764810815228-b7f9432eec5c",
    focus: "1756480336914-c282fdc8372b", executive: "1784012980517-005c26585344", reception: "1758448093806-88b2089068ab",
    storage: "1693892985308-44965a6060d1", corporate: "1765371512971-9d4da531d004", execroom: "1777264935754-aa53096c2d68",
    studio: "1772751541531-e084e8f56630", home: "1596022326953-84f20bfebb77",
  },
  okamura: {
    workstation: "1577412647305-991150c7d163", meeting: "1582653291997-079a1c04e5a1",
    focus: "1756480089667-3db4864409ab", executive: "1518455027359-f3f8164ba6bd", reception: "1652803723541-ffc5a8783329",
    storage: "1763306934305-39de4bbf19d9", corporate: "1431540015161-0bf868a2d407", execroom: "1745970347652-8f22f5d7d3ba",
    studio: "1604328698692-f76ea9498e76", home: "1666618207644-4de0226a3f85",
    s02: "1782290547035-bbf088a6a024", s03: "1756368881750-e9e065a1d1ec", s04: "1598300042247-d088f8ab3a91",
  },
};

/* Every photo below shows the product type it illustrates (Unsplash examples, not Rexus products).
   imgs[0] = packshot/hero, then any number of in-use photos (pic() falls back to the last). story = scroll section: [photo index, heading, text]. Shopify: product media + metafields custom.tagline / custom.statement /
   custom.story (metaobject list). Copy = DRAFT for Rexus to replace. */
// type groups kinds for the planner and the shop: tables are drawn like desks, the lamp never goes on a floor plan
const TYPE = { desk: "desk", table: "table", coffee: "table", storage: "storage", lamp: "accessory" };
const CAT = { chair: "kursi", desk: "meja", table: "meja", storage: "penyimpanan", accessory: "aksesori" };
const PRODUCTS = [
  { h: "kursi-ergonomis", kind: "task", name: "Kursi Ergonomis Mesh", price: 4900000, min: 44, max: 54, w: 66, d: 66, userMin: 155, userMax: 190,
    finder: { slot: "chair", style: "mesh", rank: 1 },
    // SAMPLE files (tools/make_docs.py) for the UI; replace with Rexus's real PDFs
    docs: [{ k: "rakit", n: "Panduan perakitan", f: "PDF · 1 halaman", url: "docs/nera-kursi-ergonomis-panduan-perakitan.pdf" },
      { k: "manual", n: "Buku manual", f: "PDF · 1 halaman", url: "docs/nera-kursi-ergonomis-buku-manual.pdf" }],
    roles: ["office", "creator", "team"], spaces: ["workstation"],
    colors: [["Abu-abu", "#a3a29d"], ["Hitam", "#1c1917"], ["Putih", "#ecebe7"]],
    imgs: ["1688578735427-994ecdea3ea4", "1688578735352-9a6f2ac3b70a", "1688578735122-f37256f1b8b0", "1688578735997-32626d2babd4"],
    angles: ["1688578735427-994ecdea3ea4", "1688578735352-9a6f2ac3b70a", "1688578735122-f37256f1b8b0"], // same chair: side, back, front
    tag: "Duduk lebih lama, lelah lebih sedikit.",
    statement: "Sandaran mesh yang bernapas, penyangga punggung bawah dan sandaran kepala yang mengikuti Anda dari rapat pagi sampai tenggat malam.",
    story: [[1, "Mesh yang bernapas.", "Udara mengalir melalui sandaran, punggung tetap sejuk sepanjang hari."], [3, "Menopang, bukan menahan.", "Penyangga punggung bawah dan sandaran kepala diatur sesuai postur Anda."]] },
  { h: "kursi-eksekutif", kind: "exec", name: "Kursi Eksekutif Kulit", price: 7800000, was: 8900000 /* DEMO sale */, min: 46, max: 54, w: 70, d: 72, userMin: 160, userMax: 195,
    finder: { slot: "chair", style: "kulit", rank: 1 },
    roles: ["exec"], spaces: ["executive", "meeting"],
    colors: [["Cokelat", "#6b4a33"], ["Hitam", "#1c1917"]],
    imgs: ["1612372606404-0ab33e7187ee", "1563253746-350a0a877afa", "1793964920356-0cf17b08d766", "1764410481612-7544525b2991"],
    tag: "Duduk sebagai pemimpin.",
    // DEMO videos, made from this product's own photos (ffmpeg); a film already on YouTube: film: { yt: "<video id>" }
    // HIDDEN for now (restore by uncommenting): video: { loop: "media/kursi-eksekutif-loop.mp4", film: { src: "media/kursi-eksekutif-film.mp4", len: "0:17", title: "Kulit, bantalan dan putaran yang tenang." } },
    statement: "Kulit yang lembut, bantalan tebal dan putaran yang tenang. Kursi untuk keputusan panjang dan percakapan penting.",
    story: [[2, "Kulit yang menua dengan indah.", "Setiap tahun pemakaian menambah karakter, bukan kerusakan."], [3, "Hadir di ruang yang tepat.", "Proporsi yang pas untuk meja eksekutif dan ruang direksi."]] },
  { h: "kursi-rapat", kind: "meeting", name: "Kursi Rapat Krom", price: 2350000, min: 45, max: 52, w: 60, d: 62, userMin: 150, userMax: 195,
    roles: [], spaces: ["meeting"],
    colors: [["Hitam", "#1c1917"], ["Abu-abu", "#8a8984"]],
    imgs: ["1628062699790-7c45262b82b4", "1431540015161-0bf868a2d407", "1729551610680-c6ea05b08937", "1771270759486-1f7703945072"],
    tag: "Rapat yang lebih fokus.",
    statement: "Rangka krom, sandaran yang menopang dan roda yang senyap. Seragam di sepanjang meja, nyaman sampai agenda terakhir.",
    story: [[1, "Seragam di sepanjang meja.", "Satu model untuk ruang rapat kecil sampai ruang direksi."], [2, "Nyaman sampai agenda terakhir.", "Sandaran yang menopang untuk rapat yang lebih panjang dari jadwal."]] },
  { h: "kursi-lounge", kind: "lounge", name: "Kursi Lounge Kayu", price: 5600000, min: 42, max: 42, w: 66, d: 80, userMin: 150, userMax: 195,
    roles: [], spaces: ["reception", "executive"],
    colors: [["Hitam", "#1c1917"], ["Cokelat", "#6b4a33"]],
    imgs: ["1617364852223-75f57e78dc96", "1788025555394-86c7d29d1de8", "1765728616619-1b5c9dab87ae", "1761864293821-033e75c1eba3"],
    // ponytail: Poly Haven's glTF names its textures with paths that 404 on their CDN, so app code rewrites them.
    // A Rexus GLB (one self-contained file, uploaded as Shopify 3D media) needs none of this.
    model: { gltf: "https://dl.polyhaven.org/file/ph-assets/Models/gltf/1k/modern_arm_chair_01/modern_arm_chair_01_1k.gltf",
             tex: "https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/modern_arm_chair_01/", page: "https://polyhaven.com/a/modern_arm_chair_01", credit: "Model 3D contoh: Modern Arm Chair 01, Poly Haven (CC0)" },
    tag: "Ruang tunggu yang terasa seperti ruang tamu.",
    statement: "Rangka kayu solid dan bantalan kulit. Untuk lobi, ruang tunggu dan sudut santai di ruang eksekutif.",
    story: [[1, "Rangka kayu solid.", "Lengan kayu yang hangat disentuh, kokoh untuk dipakai setiap hari."], [2, "Bantalan kulit yang tebal.", "Duduk lebih dalam, untuk tamu yang menunggu dan percakapan yang santai."]] },
  // SAMPLE product to show a photo per colour (vimg): Unsplash stand-ins of similar chairs, price and sizes are DEMO.
  { h: "kursi-beludru", kind: "lounge", name: "Kursi Lounge Beludru", price: 4200000, min: 44, max: 44, w: 72, d: 74, userMin: 150, userMax: 190,
    roles: [], spaces: ["reception", "executive"],
    colors: [["Hijau", "#2f4a3a"], ["Biru", "#1f3a5f"], ["Abu-abu", "#6b7378"]],
    imgs: ["1708696415488-75a60df6f92a", "1630903668894-f2def3c914a0", "1779801833909-bf9824b14e86", "1771039621912-0b33cd630815"],
    vimg: { Hijau: "1708696415488-75a60df6f92a", Biru: "1630903668894-f2def3c914a0", "Abu-abu": "1779801833909-bf9824b14e86" },
    tag: "Warna yang menjadi pusat ruangan.",
    statement: "Beludru yang lembut di atas kaki baja ramping. Untuk sudut baca, ruang tunggu dan ruang eksekutif yang ingin terasa hangat.",
    story: [[1, "Beludru yang lembut.", "Kain yang hangat disentuh dan tetap rapi setelah dipakai setiap hari."], [3, "Kaki baja ramping.", "Ringan dipandang, kokoh menopang."]] },
  // SAMPLE, sparse: one photo, one colour, no story, no documents, no tagline. Shows the page with the least data.
  { h: "kursi-tamu", kind: "lounge", name: "Kursi Tamu Kulit", price: 3100000, min: 45, max: 45, w: 64, d: 70,
    roles: [], spaces: [], colors: [["Cokelat muda", "#b5683a"]], imgs: ["1771147372634-976f022c0033"],
    tag: "", statement: "Kursi tamu berlapis kulit." },
  // SAMPLE, overcomplete: 10 photos, 3 options (one combination not for sale), many measurements and specs,
  // 7 documents, a long description, 4 story steps. Photos are Unsplash stand-ins; every value is DEMO.
  { h: "meja-rapat-modular", kind: "table", name: "Meja Rapat Modular Besar untuk Ruang Rapat dan Ruang Direksi", price: 18500000, min: 74, max: 74, w: 240, d: 110,
    roles: ["team"], spaces: ["meeting", "executive"],
    colors: [["Walnut", "#5a4636"], ["Oak", "#c9a77c"], ["Abu", "#8a8984"], ["Hitam", "#1c1917"], ["Putih", "#f2efe9"], ["Hijau zaitun", "#5b6b4a"]],
    opts: [{ name: "Ukuran", vals: [{ n: "180 × 90 cm" }, { n: "240 × 110 cm" }, { n: "320 × 120 cm" }, { n: "400 × 130 cm" }] },
      { name: "Kaki", vals: [{ n: "Baja" }, { n: "Kayu solid" }] }],
    na: ["Putih / 400 × 130 cm / Kayu solid", "Hijau zaitun / 400 × 130 cm / Baja"],
    dims: [["Tebal daun meja", 3], ["Jarak antar kaki", 180], ["Ruang lutut", 66], ["Lubang kabel (diameter)", 8], ["Tinggi rangka", 8]],
    specs: [["Material daun", "Kayu lapis berlapis veneer"], ["Rangka", "Baja 2 mm, lapis bubuk"], ["Beban maksimal", "150 kg"], ["Kapasitas", "8–12 orang"],
      ["Manajemen kabel", "Baki kabel di bawah daun, 2 lubang kabel"], ["Perakitan", "Dirakit oleh tim Nera, ±45 menit"], ["Berat", "78 kg"], ["Garansi", "5 tahun rangka, 2 tahun daun"]],
    docs: [{ k: "rakit", n: "Panduan perakitan", f: "PDF · 12 halaman", url: "docs/nera-meja-elektrik-dual-panduan-perakitan.pdf" },
      { k: "manual", n: "Buku manual", f: "PDF · 8 halaman", url: "docs/nera-meja-elektrik-dual-buku-manual.pdf" },
      { k: "manual", n: "Panduan perawatan kayu", f: "PDF · 2 halaman", url: "docs/nera-meja-elektrik-dual-buku-manual.pdf" },
      { k: "sertifikat", n: "Sertifikat bahan", f: "PDF · 1 halaman", url: "docs/nera-meja-elektrik-dual-buku-manual.pdf" },
      { k: "cad", n: "Gambar teknik", f: "DWG · 1,2 MB", url: "docs/nera-meja-elektrik-dual-buku-manual.pdf" },
      { k: "cad", n: "Denah tata letak", f: "PDF · 3 halaman", url: "docs/nera-meja-elektrik-dual-buku-manual.pdf" },
      { k: "manual", n: "Katalog meja rapat modular", f: "PDF · 24 halaman", url: "docs/nera-meja-elektrik-dual-buku-manual.pdf" }],
    imgs: ["1779700210487-a01758a3c55a", "1571624436279-b272aff752b5", "1765638647849-f525bece7ca4", "1582653291997-079a1c04e5a1", "1462826303086-329426d1aef5",
      "1503423571797-2d2bb372094a", "1497366858526-0766cadbe8fa", "1777264935754-aa53096c2d68", "1572025442348-511bdcae389b", "1573165759995-5865a394a1aa"],
    tag: "Satu meja, dari rapat kecil sampai rapat direksi.",
    statement: "Daun meja yang lebar, kaki yang ramping, dan kabel yang tidak terlihat. Untuk ruang rapat yang dipakai setiap hari.",
    desc: ["Meja ini dirancang untuk ruang rapat yang dipakai dari pagi sampai sore: presentasi klien, rapat tim mingguan, dan diskusi direksi. Daun meja yang lebar memberi ruang untuk laptop, dokumen dan cangkir tanpa terasa sesak.",
      "Baki kabel di bawah daun menyembunyikan adaptor dan kabel daya, sementara dua lubang kabel di tengah membuat colokan tetap dalam jangkauan setiap orang. Kaki baja yang ramping atau kaki kayu solid memberi ruang lutut yang lega di setiap sisi.",
      "Tersedia dalam empat ukuran untuk 4 sampai 12 orang. Untuk ruang yang lebih besar, dua meja dapat disambung dengan penyambung tersembunyi. Setiap meja dikirim dan dirakit oleh tim Nera, termasuk penataan kabel.",
      "Veneer kayu dipilih per lembar sehingga serat di satu meja tetap selaras. Lapisan akhirnya tahan noda dan bekas cangkir, cukup dibersihkan dengan kain lembap."],
    story: [[1, "Daun yang lebar.", "Ruang untuk laptop, dokumen dan cangkir setiap orang."], [3, "Kabel yang tidak terlihat.", "Baki kabel dan dua lubang kabel di tengah meja."],
      [5, "Kaki yang ramping.", "Ruang lutut yang lega di setiap sisi."], [7, "Dapat disambung.", "Dua meja menjadi satu untuk ruang rapat besar."]] },
  { h: "meja-elektrik-dual", kind: "desk", name: "Meja Elektrik Dual-Motor", price: 8900000, adj: true, min: 62, max: 127, w: 140, d: 70,
    finder: { slot: "desk", rank: 1 },
    // SAMPLE files (tools/make_docs.py) for the UI; replace with Rexus's real PDFs
    docs: [{ k: "rakit", n: "Panduan perakitan", f: "PDF · 1 halaman", url: "docs/nera-meja-elektrik-dual-panduan-perakitan.pdf" },
      { k: "manual", n: "Buku manual", f: "PDF · 1 halaman", url: "docs/nera-meja-elektrik-dual-buku-manual.pdf" }],
    // DEMO variant data: a second option and one unavailable combination, to show the picker. Replace with Rexus' SKU list.
    opts: [{ name: "Ukuran", vals: [{ n: "140 × 70 cm", w: 140, d: 70 }, { n: "160 × 80 cm", w: 160, d: 80 }] }], na: ["Putih / 160 × 80 cm"],
    roles: ["office", "creator", "exec", "team"], spaces: ["workstation", "executive"],
    colors: [["Walnut", "#5a4636"], ["Oak", "#c9a77c"], ["Hitam", "#1c1917"], ["Putih", "#f2efe9"]],
    imgs: ["1623177623442-979c1e42c255", "1681418659069-eef28d44aeab", "1632923946204-a7bc5c848ca6", "1622131278701-eb225474ffd2"],
    tag: "Naik bersama ide Anda.",
    statement: "Meja kerja yang mengikuti ritme Anda: duduk saat fokus, berdiri saat berpikir, dan kembali lagi dengan satu sentuhan.",
    story: [[1, "Mulai dari duduk.", "Permukaan di 62 cm, pas untuk mengetik dan menulis."], [2, "Naik sampai berdiri.", "Satu sentuhan di panel kontrol membawanya ke 127 cm."]] },
  // --- v0.5l additions. Sizes/prices: meeting table, credenza and coffee table follow listed Indonesian retail prices
  // (ruparupa/Informa, 2026-12); lamp and bookshelf prices are estimates. Photos: Unsplash stand-ins.
  { h: "meja-rapat", kind: "table", name: "Meja Rapat Oval Kayu", price: 6500000, min: 75, max: 75, w: 240, d: 120,
    roles: [], spaces: ["meeting", "executive"],
    colors: [["Walnut", "#5a4636"], ["Oak", "#c9a77c"]],
    imgs: ["1431540015161-0bf868a2d407", "1517502884422-41eaead166d4", "1764810815228-b7f9432eec5c", "1729551610680-c6ea05b08937"],
    size: "Muat enam sampai delapan orang. Sudut oval membuat semua peserta saling melihat.",
    tag: "Satu meja, semua suara.",
    statement: "Permukaan kayu yang lapang dengan sudut membulat: tidak ada kursi di ujung, tidak ada yang tertinggal dari percakapan.",
    story: [[1, "Lapang untuk delapan.", "240 × 120 cm, cukup untuk laptop, catatan dan kopi semua peserta."], [2, "Tanpa sudut yang tajam.", "Bentuk oval memudahkan lalu lalang dan membuat semua orang saling melihat."]] },
  { h: "kredensa", kind: "storage", name: "Kredensa Kayu 2 Pintu", price: 3500000, min: 80, max: 80, w: 120, d: 40,
    roles: [], spaces: ["executive", "workstation", "reception"],
    colors: [["Walnut", "#5a4636"], ["Oak", "#c9a77c"], ["Hitam", "#1c1917"]],
    imgs: ["1767963758785-b9def36c13e3", "1713810958247-01dbd76b4a61", "1721385675060-9982ec72385e", "1758974782657-e5ada4b01c3c"],
    size: "Setinggi meja, pas di belakang kursi eksekutif atau di dinding ruang rapat.",
    tag: "Rapi tanpa terlihat berusaha.",
    statement: "Dua pintu dan rak dalam untuk berkas, perlengkapan dan kabel. Bagian atasnya menjadi tempat untuk buku, tanaman dan hal yang ingin Anda pajang.",
    story: [[1, "Tersimpan, bukan tersembunyi.", "Berkas dan perlengkapan di balik pintu, permukaan atas untuk dipajang."], [2, "Setinggi meja.", "80 cm, sejajar dengan meja kerja sehingga ruangan terasa tertata."]] },
  { h: "meja-kopi", kind: "coffee", name: "Meja Kopi Kayu Solid", price: 3900000, min: 42, max: 42, w: 100, d: 60,
    roles: [], spaces: ["reception", "executive"],
    colors: [["Oak", "#c9a77c"], ["Walnut", "#5a4636"]],
    imgs: ["1777513538143-8525eb3943f6", "1758565811033-84d1365000c6", "1774953037913-af0cf688491a", "1604328698692-f76ea9498e76"],
    size: "Setinggi dudukan kursi lounge, sehingga cangkir selalu dalam jangkauan.",
    tag: "Tempat percakapan dimulai.",
    statement: "Kayu solid dengan sambungan yang terlihat. Untuk ruang tunggu, sudut santai dan ruang pimpinan.",
    story: [[1, "Kayu solid.", "Serat kayu yang hangat, kokoh untuk dipakai setiap hari."], [2, "Pusat ruang tunggu.", "Dipadukan dengan Kursi Lounge Kayu untuk lobi yang terasa ramah."]] },
  // sections: this product's page layout (here: no scroll story, gallery before the features)
  { h: "lampu-meja", kind: "lamp", sections: ["ikhtisar", "galeri", "fitur", "lookbook", "spesifikasi", "lainnya"], name: "Lampu Meja Lengan Seimbang", price: 1250000, min: 40, max: 75, w: 18, d: 18,
    roles: ["office", "creator", "exec"], spaces: ["workstation", "executive"],
    colors: [["Oranye", "#d9772b"], ["Abu-abu", "#8a8984"], ["Hitam", "#1c1917"]],
    imgs: ["1731762524352-b5663f83a830", "1551380701-5dd33d5b5d06", "1519219788971-8d9797e0928e", "1761323612470-b8de857169e1"], // lead = whole lamp on a plain backdrop
    size: "Lengan yang bisa diatur dari 40 sampai 75 cm, cahaya tepat di tempat Anda bekerja.",
    tag: "Cahaya di tempat yang Anda butuhkan.",
    statement: "Lengan seimbang yang diam di posisi mana pun. Arahkan cahaya ke dokumen, bukan ke layar.",
    story: [[1, "Diam di posisi mana pun.", "Lengan seimbang tanpa kenop: arahkan, lepas, selesai."], [2, "Untuk kerja sampai larut.", "Cahaya fokus ke meja, mata tetap nyaman."]] },
  { h: "rak-buku", kind: "storage", name: "Rak Buku Terbuka 5 Tingkat", price: 4500000, min: 180, max: 180, w: 80, d: 35,
    roles: [], spaces: ["executive", "workstation"],
    colors: [["Walnut", "#5a4636"], ["Oak", "#c9a77c"]],
    imgs: ["1708161885729-63faff807840", "1640294692089-2821ca381dbd", "1688560723505-b5ef5d40a82b", "1688561117294-9aa6a511cc0a"],
    size: "Lima tingkat setinggi 180 cm dengan tapak hanya 80 × 35 cm.",
    tag: "Perpustakaan kecil untuk tim Anda.",
    statement: "Rak terbuka untuk buku, arsip dan tanaman. Menjadi sekat yang ringan di antara area kerja.",
    story: [[1, "Lima tingkat.", "Buku, binder, tanaman: semuanya terlihat dan mudah dijangkau."], [2, "Juga sebagai sekat.", "Tempatkan di antara meja untuk memisahkan area tanpa menutup ruangan."]] },
].map((p) => ({ ...p, type: TYPE[p.kind] || "chair", img: p.imgs[0] }));


const byH = (h) => PRODUCTS.find((p) => p.h === h);
const rp = (n) => "Rp\u00a0" + n.toLocaleString("id-ID"); // no line break inside a price
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// image viewer: click any image inside [data-lb] to see the whole group large. Native <dialog> gives Esc + focus.
// ponytail: the large URL is rebuilt from the Unsplash id; on Shopify use image_url with width: 2000
const lbUrl = (im, w) => (im.currentSrc || im.src).replace(/\?.*/, `?w=${w}&q=${w > 100 ? 80 : 30}&auto=format`);
const lbShow = (lb, k) => {
  const n = lb.list.length; lb.i = (k + n) % n;
  const im = lb.list[lb.i], big = $("img", lb), src = lbUrl(im, 2000), f = im.closest("figure");
  // a 48 px copy of the same, uncropped photo shows at once (blurred), then the sharp one replaces it
  Object.assign(big, { src: lbUrl(im, 48), alt: im.alt });
  lb.classList.add("loading");
  const pre = new Image();
  pre.onload = () => { if (lb.list[lb.i] === im) { big.src = src; lb.classList.remove("loading"); } };
  pre.src = src;
  [lb.i + 1, lb.i - 1].forEach((j) => (new Image().src = lbUrl(lb.list[(j + n) % n], 2000)));
  $(".lb-c", lb).textContent = `${lb.i + 1} / ${n}`;
  $(".lb-cap", lb).innerHTML = f?.dataset.cap ? `${esc(f.dataset.cap)} <a href="${f.dataset.href}">Lihat produk →</a>` : "";
};
document.addEventListener("click", (e) => {
  const img = e.target.closest("[data-lb] img"); if (!img) return;
  let lb = $("#lb");
  if (!lb) {
    document.body.insertAdjacentHTML("beforeend", `<dialog id="lb" aria-label="Galeri foto"><img alt=""><p class="lb-cap"></p><span class="lb-c" aria-live="polite"></span>
      <button type="button" class="lb-x" aria-label="Tutup" autofocus>✕</button><button type="button" class="lb-p" aria-label="Foto sebelumnya">←</button><button type="button" class="lb-n" aria-label="Foto berikutnya">→</button></dialog>`);
    lb = $("#lb");
    lb.addEventListener("click", (ev) => {
      if (ev.target === lb || ev.target.closest(".lb-x")) lb.close();
      else if (ev.target.closest(".lb-p")) lbShow(lb, lb.i - 1);
      else if (ev.target.closest(".lb-n")) lbShow(lb, lb.i + 1);
    });
    lb.addEventListener("keydown", (ev) => { if (ev.key === "ArrowLeft") lbShow(lb, lb.i - 1); if (ev.key === "ArrowRight") lbShow(lb, lb.i + 1); });
  }
  lb.list = $$(`[data-lb="${img.closest("[data-lb]").dataset.lb}"] img`);
  lb.classList.toggle("single", lb.list.length < 2);
  lbShow(lb, lb.list.indexOf(img));
  lb.showModal();
});
// keyboard: every viewer photo is a tab stop that opens on Enter/Space; showModal() then traps focus and close() returns it here
// ponytail: role="button" on the <img>, not a wrapping <button>; galleries render in ~8 places (proto + theme), wrap them if an audit wants native buttons
const lbArm = () => $$("[data-lb] img:not([tabindex])").forEach((im) => {
  im.tabIndex = 0; im.setAttribute("role", "button"); im.setAttribute("aria-haspopup", "dialog");
  if (!im.alt) im.setAttribute("aria-label", "Perbesar foto");
});
new MutationObserver(lbArm).observe(document.body, { childList: true, subtree: true });
lbArm();
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("[data-lb] img")) { e.preventDefault(); e.target.click(); }
  // thumbnail rows: Left/Right step through the photos, wrapping
  const b = e.target.closest?.("#buy-thumbs [data-shot]"), d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (!b || !d) return;
  const all = $$("[data-shot]", b.parentNode);
  e.preventDefault();
  all[(all.indexOf(b) + d + all.length) % all.length].click();
  $('#buy-thumbs [aria-current="true"]')?.focus(); // the click may re-render the row
});
const qs = new URLSearchParams(location.search);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const KIND_LABEL = { task: "Kursi kerja", exec: "Kursi eksekutif", meeting: "Kursi rapat", lounge: "Kursi lounge", desk: "Meja kerja", chair: "Kursi",
  table: "Meja rapat", coffee: "Meja kopi", storage: "Penyimpanan", lamp: "Lampu kerja", kursi: "Kursi", meja: "Meja", penyimpanan: "Penyimpanan", aksesori: "Aksesori" };
const floorItem = (p) => p.type !== "accessory";

/* Ergonomic approximations from body height (cm). ponytail: rule-of-thumb ratios, replace with
   Rexus' own ergonomics table before launch (open question for the client). */
const ergo = (H) => ({ seated: Math.round(H * 0.42), standing: Math.round(H * 0.63), seat: Math.round(H * 0.26) });

/* --- images --- */
const IMG = (id, w, r) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${Math.round(w / r)}&fit=crop&q=70&auto=format`;
const srcset = (id, w, r) => `${IMG(id, w / 2, r)} ${w / 2}w, ${IMG(id, w, r)} ${w}w`;
function setImg(img, id) {
  if (!id) return;
  const w = +img.dataset.w || 800, r = +img.dataset.r || 1.5;
  img.width = w; img.height = Math.round(w / r);
  if (!img.hasAttribute("fetchpriority")) img.loading = "lazy";
  img.decoding = "async";
  img.sizes = img.dataset.sizes || "(max-width: 760px) 100vw, 50vw";
  if (!LOADED.has(IMG(id, w, r))) img.setAttribute("data-fade", ""); // fades in once loaded, like photo()
  img.srcset = srcset(id, w, r);
  img.src = IMG(id, w, r);
}
// scene images; called on load and after dynamic renders
const paintScenes = (root = document) => $$("img[data-scene]", root).forEach((img) => setImg(img, SCENES.okamura[img.dataset.scene] || SCENES.hangat[img.dataset.scene]));
const scene = (key, w, r, alt, sizes = "") => `<img data-scene="${key}" data-w="${w}" data-r="${r}" ${sizes && `data-sizes="${sizes}"`} alt="${alt}">`;
const LOADED = new Set(); // img src values that finished loading once: re-rendered copies show at once, no fade
const lq = (id, w, r) => (LOADED.has(IMG(id, w, r)) ? "" : "data-fade");
// i-th photo, or the last one the product has (a product may have only one)
const pic = (p, i) => p.imgs[Math.min(i, p.imgs.length - 1)];
// the photo of the colour in a variant label ("Hijau / 120 cm"), else the packshot
const vpic = (p, label) => p.vimg?.[String(label || "").split(" / ")[0]] || p.img;
const pimg = (p, w = 600, sizes = "(max-width: 760px) 50vw, 25vw", id = p.img, r = 1, alt = p.name) =>
  `<img src="${IMG(id, w, r)}" srcset="${srcset(id, w, r)}" sizes="${sizes}" ${lq(id, w, r)} width="${w}" height="${Math.round(w / r)}" loading="lazy" decoding="async" alt="${alt}">`;

const spec = (p) => `${p.type === "accessory" ? "" : `${p.w} × ${p.d} cm · `}${p.type === "chair" ? "dudukan " : "tinggi "}${p.min === p.max ? p.min : p.min + "–" + p.max} cm`;
const card = (p, o = {}) => `<article class="card"><a class="card-img" href="product.html?p=${p.h}" tabindex="-1" aria-hidden="true">${pimg(p, o.w, o.sizes)}${p.imgs[1] ? pimg(p, o.w || 600, o.sizes || "(max-width: 760px) 50vw, 33vw", p.imgs[1], 1, "").replace("<img ", '<img class="alt" ') : ""}</a>
  <div class="meta"><span class="label">${p.adj ? `<span class="kind">${KIND_LABEL[p.kind]} · </span>Tinggi bisa diatur` : KIND_LABEL[p.kind]}</span><a class="name" href="product.html?p=${p.h}">${p.name}</a><span class="muted">${spec(p)}</span><span>${priceHTML(p)}${p.quote ? ' <span class="muted">· volume via penawaran</span>' : ""}</span></div></article>`;


/* --- per-viewer state (prototype). Shopify: cart = /cart.js; quote list = cart attribute or localStorage + contact form --- */
function store(key, update) {
  let v = [];
  try { v = JSON.parse(sessionStorage.getItem(key) || "[]"); } catch {}
  if (!Array.isArray(v)) v = [];
  if (update) { v = update(v); try { sessionStorage.setItem(key, JSON.stringify(v)); } catch {} }
  return v;
}
function counts() {
  $$(".cart b").forEach((b) => (b.textContent = store("cart").reduce((a, x) => a + x.qty, 0), b.hidden = b.closest(".pn-cart") && b.textContent === "0")); // the bar's icon shows no "0" badge
  planFollowCart();
  if ($("#drawer-cart") && !$("#drawer-cart").hidden) renderMini("cart"); // the cart can change from the plan panel beside it
}
// ponytail: one colour per product line (the last one chosen); Shopify variants give each colour its own line
const addTo = (key, h, qty, c) => { store(key, (l) => { const i = l.find((x) => x.h === h); i ? (i.qty += qty) : l.push({ h, qty }); if (c) (i || l[l.length - 1]).c = c; return l; }); counts(); };
const changeQty = (key, h, d) => { store(key, (l) => (d === "del" ? l.filter((x) => x.h !== h) : l.map((x) => (x.h === h ? { ...x, qty: Math.max(1, x.qty + +d) } : x)))); counts(); };
function toast(html) {
  document.querySelectorAll(".toast").forEach((o) => o.remove()); // one at a time: quick taps replace, not stack
  const t = Object.assign(document.createElement("div"), { className: "toast", role: "status", innerHTML: html });
  document.body.append(t);
  setTimeout(() => t.remove(), 4500);
}

/* --- header: mega menus, drawers, search --- */
let lastOpener = null;
function closeDrawer() {
  $$("[id^=drawer-]:not([hidden])").forEach((d) => (d.hidden = true));
  $("#ov").hidden = true;
  if ($("#plan-panel")) $("#plan-panel").hidden = true;
  document.body.classList.remove("locked");
  lastOpener?.focus();
  lastOpener = null;
}
function openDrawer(name, opener) {
  const d = $("#drawer-" + name);
  if (!d) return;
  closeMega(); closeDrawer();
  if (name === "cart") renderMini(name);
  d.hidden = false; $("#ov").hidden = false;
  document.body.classList.add("locked");
  lastOpener = opener || null;
  (d.querySelector("input:not([type=hidden])") || d.querySelector("button, a"))?.focus();
}
// HIDDEN for now (restore: PLAN_ON = true + the planner.html line in styles.css): no plan card in the cart, sets bring no plan
const PLAN_ON = false;
const peekHTML = () => {
  if (!PLAN_ON) return "";
  const pl = planGet();
  return pl.items.length
    ? `<button type="button" class="plan-peek" data-plan-open>${planMini(pl)}<span><b>Denah ruangan</b><br><span class="muted small">${pl.w} × ${pl.d} cm · ${pl.items.length} item</span></span><span class="link">Atur denah</span></button>`
    : `<button type="button" class="plan-peek empty" data-plan-open><span><b>Muat di ruangan Anda?</b><br><span class="muted small">Atur isi keranjang ini di denah ruangan.</span></span><span class="link">Buka denah</span></button>`;
};
// cart = what is available, plan = what is placed. New cart units get a box; when the cart shrinks, the plan
// drops boxes down to the new count. pl.seen remembers the cart quantities the plan last followed.
function planFollowCart() {
  if (!sessionStorage.getItem("plan")) return; // no plan yet: nothing to keep in step
  const pl = planGet(), first = !pl.seen; let changed = first;
  pl.seen ||= {};
  PRODUCTS.filter(floorItem).forEach(({ h }) => {
    const n = store("cart").find((x) => x.h === h)?.qty || 0, mine = pl.items.filter((x) => x.h === h);
    const was = first ? Math.min(n, mine.length) : pl.seen[h] || 0;
    if (n > was) for (let i = 0; i < Math.min(n - was, 40); i++) { pl.items.push(place(pl, h)); changed = true; }
    if (n < was && mine.length > n) { const drop = new Set(mine.slice(n)); pl.items = pl.items.filter((x) => !drop.has(x)); changed = true; }
    if (pl.seen[h] !== n) { pl.seen[h] = n; changed = true; }
  });
  if (!changed) return;
  planSet(pl);
  document.dispatchEvent(new CustomEvent("planchange", { detail: null }));
}
// the room plan opens beside the cart
function openPlan() {
  // on the planner page the plan is already here: one plan view, so the cart panel can't remove a box the main planner then syncs away
  const main = $("#planner"); if (main) { closeDrawer(); main.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  const panel = $("#plan-panel"); if (!panel) return;
  if (!sessionStorage.getItem("plan")) planSet(planGet());
  planFollowCart();
  panel.hidden = false;
  if (!panel.dataset.ready) { panel.dataset.ready = 1; planner($("#cart-planner"), null, { cart: true }); }
}
// demo only: on the real store Shopify's checkout takes over
document.addEventListener("click", (e) => { const b = e.target.closest(".drawer-foot > button.btn"); if (b) b.textContent = "Demo: checkout di toko Shopify asli"; });
document.addEventListener("planchange", () => { const el = $("#dcart-list .plan-peek"); if (el) el.outerHTML = peekHTML(); });

function closeMega() {
  $$(".mm > button[aria-expanded=true]").forEach((b) => { b.setAttribute("aria-expanded", "false"); $("#" + b.getAttribute("aria-controls")).hidden = true; });
}
function renderMini(kind) {
  if (!$(`#d${kind}-list`)) return; // the b2b product list renders itself
  const list = store(kind).filter((x) => byH(x.h));
  const total = list.reduce((a, x) => a + x.qty * byH(x.h).price, 0);
  $(`#d${kind}-list`).innerHTML = list.length
    ? list.map((x) => { const p = byH(x.h); return `<div class="mini"><a href="product.html?p=${p.h}" class="mini-img" tabindex="-1">${pimg(p, 160, "64px", vpic(p, x.c))}</a>
        <div class="mini-txt"><a class="mini-name" href="product.html?p=${p.h}" title="${esc(p.name)}">${p.name}</a>${x.c ? `<span class="muted small">${esc(x.c.replaceAll(" / ", " · "))}</span>` : ""}<span class="small">${rp(p.price)} / unit</span></div>
        <div class="mini-act"><span class="stepper"><button type="button" data-k="${kind}" data-h="${p.h}" data-d="-1" aria-label="Kurangi ${p.name}">−</button><output>${x.qty}</output><button type="button" data-k="${kind}" data-h="${p.h}" data-d="1" aria-label="Tambah ${p.name}">+</button></span>
        <button type="button" class="link-btn" data-k="${kind}" data-h="${p.h}" data-d="del">Hapus</button></div></div>`; }).join("")
    : `<p class="muted">Keranjang kosong.</p><a class="link" href="shop.html">Lihat produk</a>`;
  $(`#d${kind}-sum`).textContent = `Subtotal ${rp(total)}`;
  $(`#d${kind}-sum`).closest(".drawer-foot").hidden = !list.length; // empty cart: no "Subtotal Rp 0", no Checkout or quote for nothing
  if (list.length) $(`#d${kind}-list`).insertAdjacentHTML("beforeend", peekHTML());
}
const matchQ = (p, q) => !q || [p.name, KIND_LABEL[p.kind], ...p.spaces.map((s) => SPACES[s])].join(" ").toLowerCase().includes(q.toLowerCase());

// Produk menu: built from data so it scales to any catalogue size. Categories (photo + count) and series never
// list single products; one highlight slot is picked by staff (Shopify: menu linklist + a "featured product" setting).
const MEGA_PICK = "meja-rapat";
function megaProduk() {
  const cats = Object.keys(CAT).map((t) => CAT[t]).filter((c, i, a) => a.indexOf(c) === i)
    .map((c) => [c, PRODUCTS.filter((p) => CAT[p.type] === c)]).filter(([, l]) => l.length);
  const f = byH(MEGA_PICK);
  $("#mm-produk .wrap").innerHTML = `<div class="mega-p">
    <div><p class="mega-h">Kategori</p><div class="mega-cats">${cats.map(([c, l]) => `<a href="shop.html?type=${c}" data-t="${KIND_LABEL[c]}">${pimg(l[0], 120, "48px")}<span>${KIND_LABEL[c]}<small>${l.length} produk</small></span></a>`).join("")}</div>
      <a class="mega-all" href="shop.html" data-t="Semua produk">Semua produk (${PRODUCTS.length}) →</a></div>
    <div><p class="mega-h">Koleksi</p>${SERIES.map((s) => `<a href="collection.html?k=${s.slug}">${s.name}</a>`).join("")}
      <a class="mega-plan" href="finder.html" data-t="Rekomendasi Produk"><small>Bantu memilih</small><b>Rekomendasi Produk</b></a></div>
    <a class="mega-feat" href="product.html?p=${f.h}" data-t="${f.name}">${pimg(f, 480, "200px", pic(f, 2), 0.8)}<span class="label">Sorotan</span><b>${f.name}</b></a></div>`;
}

function header() {
  const hdr = $("#site-header");
  megaProduk();
  $$(".mm > button").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = b.getAttribute("aria-expanded") === "true";
    closeMega();
    if (!open) { b.setAttribute("aria-expanded", "true"); $("#" + b.getAttribute("aria-controls")).hidden = false; }
  }));
  document.addEventListener("click", (e) => { if (!e.target.closest(".mega")) closeMega(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeMega(); closeDrawer(); } });
  const top = () => hdr.classList.toggle("at-top", scrollY < 8);
  addEventListener("scroll", top, { passive: true });
  top();

  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]"); if (o) openDrawer(o.dataset.open, o);
    if (e.target.closest("[data-close]") || e.target.id === "ov") closeDrawer();
    const b = e.target.closest("[data-k][data-d]");
    if (b) { changeQty(b.dataset.k, b.dataset.h, b.dataset.d); renderMini(b.dataset.k); window.onStoreChange?.(); document.dispatchEvent(new Event("storechange")); }
    if (e.target.closest("[data-plan-open]")) openPlan();
    if (e.target.closest("[data-plan-close]")) $("#plan-panel").hidden = true;
  });

  // mobile/full menu is built from the desktop nav: one source of truth (= Shopify main-menu linklist)
  $("#dm-body").innerHTML = $$(".mainnav > *").map((el) => (el.matches(".mm")
    ? `<details><summary>${$("button", el).textContent}</summary><div>${$$(".mega-h, .mega a:not(.mega-feat)", el).map((a) => a.matches(".mega-h")
      ? `<p class="dm-h">${a.textContent.trim()}</p>`
      : a.matches(".mega-p .mega-plan") // the Produk-menu block stays light on phones too, label included
        ? `<a href="${a.getAttribute("href")}" class="dm-plan dm-light"><small>${$("small", a).textContent}</small>${a.dataset.t}</a>`
        : `<a href="${a.getAttribute("href")}"${a.matches(".mega-plan") ? ' class="dm-plan"' : ""}>${a.dataset.t || a.textContent.trim()}</a>`).join("")}</div></details>`
    : `<a class="dm-top" href="${el.getAttribute("href")}">${el.textContent}</a>`)).join("")
    + `<div class="dm-util"><a href="warranty.html">Cek garansi</a><a href="contact.html">Hubungi kami</a></div>`;

  // search (Shopify: predictive search API returns the same shape)
  const inp = $("#q"), out = $("#q-results");
  const draw = () => {
    const q = inp.value.trim(), hits = PRODUCTS.filter((p) => matchQ(p, q));
    out.innerHTML = !q
      ? "" // empty until typing, as in the theme (popular searches: PLAN.md backlog)
      : hits.length
        ? `<div class="grid">${hits.slice(0, 4).map(card).join("")}</div><p style="margin-top:16px"><a class="link" href="shop.html?q=${encodeURIComponent(q)}">Lihat semua ${hits.length} hasil →</a></p>`
        : `<p>Tidak ada hasil untuk “${esc(q)}”. Coba kata lain atau <a href="finder.html">bantu saya memilih</a>.</p>`;
  };
  inp.addEventListener("input", draw);
  $("#q-form").addEventListener("submit", (e) => { e.preventDefault(); location.href = "shop.html?q=" + encodeURIComponent(inp.value.trim()); });
  draw();
}

/* --- pages --- */
const pages = {
  home() {
    $("#featured").innerHTML = ["kursi-ergonomis", "kursi-eksekutif", "kursi-rapat", "kursi-lounge"].map((h) => card(byH(h))).join("");
    // inspiration teaser: one tall photo + two stacked, names only (prices live on the room page)
    $("#insp-teaser").innerHTML = [0, 6, 8].map((i) => { const s = SETS[i]; return `<a href="${roomUrl(s)}">${photo(s.photo, 1400, 1.2, s.name, "(max-width: 760px) 100vw, 50vw")}<span>${s.name}</span></a>`; }).join("");
    $("#fs-b2b").innerHTML = photo(SETS.find((r) => r.slug === "ruang-rapat-pimpinan").photo, 1600, 1.25, "Kantor dengan furnitur Nera", "(max-width: 900px) 100vw, 55vw");
    // the cover is the first collection, from the same data (and the same photo URL) as its collection page
    const L = SERIES[0], lp = byH(L.lead);
    // #hero-img (pic(lp, 2), phone crop included) is written in index.html, so the browser fetches it before this script runs (LCP)
    $("#hero-name").textContent = L.name.toUpperCase();
    $("#hero-tag").textContent = L.tag || lp.tag;
    $("#hero-count").textContent = L.items.length + " produk";
    Object.assign($(".hero-link"), { href: `collection.html?k=${L.slug}`, ariaLabel: `Koleksi ${L.name}` });
    // Okamura style only: series rows (lifestyle photo | product on grey). Shopify: "series" section with blocks.
    // lifestyle photo | packshot + series name, both from the product's own media
    // series rows: one collection each, photo from its lead product; no prices here
    $("#series").innerHTML = SERIES.slice(1).map((s) => { const p = byH(s.lead); return `<a class="series-row" href="collection.html?k=${s.slug}">${pimg(p, 2000, BLEED_SQ, pic(p, 2), 1.78, `Koleksi ${s.name}`)}
      <span class="series-cap"><span class="series-name">${s.name.toUpperCase()}</span><span class="series-tag">${s.tag || p.tag}</span>
        <span class="series-meta"><span>${s.items.length} produk</span></span></span></a>`; }).join("");
  },

  projects() {
    const hero = SETS.find((s) => s.slug === "ruang-direksi");
    $("#insp-hero").insertAdjacentHTML("afterbegin", photo(hero.photo, 2000, 1.78, hero.name, BLEED, true));
    // gallery: one photo per room, filterable by room type; plans and prices are on each room's page
    const R = [0.8, 1.5, 1, 1.25, 0.8, 1.33];
    const tiles = SETS.map((s, i) => `<a class="m-tile" data-type="${s.type}" href="${roomUrl(s)}">${photo(s.photo, 900, R[i % R.length], s.name, "(max-width: 760px) 50vw, 33vw", i < 3)}<span class="m-cap">${s.name}</span></a>`);
    $("#insp").innerHTML = tiles.join("");
    const types = [...new Set(SETS.map((s) => s.type))];
    $("#insp-filter").innerHTML = [["", "Semua"], ...types.map((t) => [t, ROOMTYPE[t]])].map(([t, l], i) => `<button type="button" class="pill" data-t="${t}" aria-pressed="${!i}">${l}</button>`).join("");
    $("#insp-filter").addEventListener("click", (e) => {
      const b = e.target.closest("[data-t]"); if (!b) return;
      $$("[data-t]", e.currentTarget).forEach((x) => x.setAttribute("aria-pressed", x === b));
      $$(".m-tile").forEach((x) => (x.hidden = !!b.dataset.t && x.dataset.type !== b.dataset.t));
    });
    $("#ruang-anda .ra-bg").innerHTML = photo("1577412647305-991150c7d163", 2000, 1.78, "", BLEED);
  },

  room() {
    const i = Math.max(0, SETS.findIndex((s) => s.slug === qs.get("r"))), s = SETS[i];
    document.title = s.name + " — Nera";
    $("#rm-crumb").textContent = s.name;
    $("#rm-photo").innerHTML = `${heroPhoto(s.photo, 2, s.name, 0.8)}
      <figcaption class="series-cap"><h1>${s.name}</h1><span class="series-tag">${s.story}</span></figcaption><a class="p-cue" href="#isi">Lihat isi ruangan</a>`;
    $("#rm-gal").hidden = !s.gallery;
    $("#rm-gal").innerHTML = (s.gallery || []).map((id, k) => `<figure>${photo(id, k ? 900 : 1400, 1.333, s.name, k ? GAL(k) : "(max-width: 760px) 100vw, 66vw")}</figure>`).join("");
    $("#rm-items").innerHTML = setItems(s).map(([h, q]) => { const p = byH(h); return `<li><a href="product.html?p=${h}">${pimg(p, 160, "64px")}<span>${p.name}<br><span class="muted small">${rp(p.price)} / unit</span></span></a><span class="muted">${q} ×</span><span>${rp(p.price * q)}</span></li>`; }).join("");
    $("#rm-total").textContent = rp(setTotal(s));
    $("#rm-buy").addEventListener("click", (e) => buySet(s, e.currentTarget));
    $("#rm-more").innerHTML = [1, 2, 3].map((k) => SETS[(i + k) % SETS.length]).map((r, k) => `<a href="${roomUrl(r)}">${photo(r.photo, 900, k === 2 ? 1 : 0.8, r.name, "(max-width: 760px) 100vw, 33vw")}<span>${r.name}</span></a>`).join("");
  },

  shop() {
    const f = $("#ff"), grid = $("#grid"), sort = $("#sort");
    let q = qs.get("q") || "";
    for (const [k, v] of qs) {
      const el = f.elements[k];
      if (el instanceof RadioNodeList) [...el].forEach((r) => (r.checked = r.value === v));
      else if (el?.type === "checkbox") el.checked = v === "1";
    }
    sort.value = qs.get("sort") || "";
    const PRICE = { lt2: (p) => p.price < 2e6, mid: (p) => p.price >= 2e6 && p.price <= 1e7, gt10: (p) => p.price > 1e7 };
    const labelOf = (name, v) => f.querySelector(`[name=${name}][value="${v}"]`)?.parentElement.textContent.trim();

    const render = () => {
      const s = Object.fromEntries(new FormData(f));
      let list = PRODUCTS.filter((p) => (!s.space || p.spaces.includes(s.space)) && (!s.type || p.kind === s.type || p.type === s.type || CAT[p.type] === s.type)
        && (!s.adj || p.adj) && (!s.price || PRICE[s.price](p)) && matchQ(p, q));
      if (sort.value === "asc") list = [...list].sort((a, b) => a.price - b.price);
      if (sort.value === "desc") list = [...list].sort((a, b) => b.price - a.price);
      // editorial grid (CSS .grid.editorial): of every 5, the 1st is full width on phones and the 1st two are half width on desktop
      // ponytail: the last-card span rules (phones, styles.css) are not mirrored here; a lone last card is a little soft
      const ed = (i) => (i % 5 > 1 ? { w: 900, sizes: "(max-width: 760px) 50vw, 33vw" } : { w: 1200, sizes: i % 5 ? "50vw" : "(max-width: 760px) 100vw, 50vw" });
      grid.innerHTML = list.map((p, i) => card(p, ed(i))).join("") || '<div class="empty"><p>Tidak ada produk untuk kombinasi filter ini.</p><button class="btn ghost" type="button" data-clear>Hapus semua filter</button></div>';

      const title = q ? `Hasil untuk “${q}”` : s.space ? SPACES[s.space] : s.type ? KIND_LABEL[s.type] : "Semua produk";
      $("#space-banner").hidden = $("#sb-products").hidden = !s.space;
      document.documentElement.classList.toggle("sb", !!s.space);
      if (s.space && $("#space-banner").dataset.k !== s.space) {
        $("#space-banner").dataset.k = s.space;
        // the rooms of this type first, topped up with the space's products in use; every photo opens its room or product
        const gal = [...SETS.filter((r) => r.type === s.space).map((r) => [roomUrl(r), r.photo, r.name]), ...PRODUCTS.filter((p) => p.spaces.includes(s.space)).map((p) => [`product.html?p=${p.h}`, pic(p, 2), p.name])];
        const [href, id, n] = gal[0];
        $("#space-banner").innerHTML = `${photo(id, 2000, 1.78, n, BLEED, true)}
          <span class="series-cap"><h1>${SPACES[s.space]}</h1><span class="series-tag">${SPACE_LINE[s.space]}</span>
          <span class="series-meta"><a class="link" href="${href}">${n} →</a></span></span><a class="p-cue" href="#sb-products">Lihat produk</a>`;
        $("#sb-products").textContent = `Produk untuk ${SPACES[s.space].toLowerCase()}`;
      }
      $("#title-row").hidden = !!s.space;
      $("#title").textContent = $("#crumb-here").textContent = title;
      document.title = title + " — Nera";
      $("#count").textContent = list.length + " produk";

      const act = [];
      if (q) act.push(["q", `“${q}”`]);
      ["space", "price"].forEach((k) => s[k] && act.push([k, labelOf(k, s[k])]));
      if (s.adj) act.push(["adj", "Tinggi bisa diatur"]);
      $("#active").innerHTML = act.map(([k, l]) => `<button type="button" class="pill" data-rm="${k}" aria-label="Hapus filter ${esc(l)}">${esc(l)} ✕</button>`).join("") + (act.length > 1 ? '<button type="button" class="link-btn" data-clear>Hapus semua</button>' : "");
      $("#fcount").textContent = act.length ? ` (${act.length})` : "";
      $("#fshow").textContent = `Tampilkan ${list.length} produk`;

      const u = new URLSearchParams(q ? { q } : {});
      for (const [k, v] of Object.entries(s)) if (v) u.set(k, v);
      if (sort.value) u.set("sort", sort.value);
      history.replaceState(null, "", "shop.html" + (u.toString() ? "?" + u : ""));
    };
    $("main").addEventListener("change", render);
    f.addEventListener("submit", render); // WebMCP filter_products submits instead of changing fields one by one // tabs (form="ff"), drawer filters and sort; radios outside the form don't bubble to it
    $("main").addEventListener("click", (e) => {
      const rm = e.target.closest("[data-rm]")?.dataset.rm;
      if (rm === "q") q = "";
      else if (rm) { const el = f.elements[rm]; el instanceof RadioNodeList ? [...el].forEach((r) => (r.checked = r.value === "")) : (el.checked = false); }
      if (e.target.closest("[data-clear]")) { f.reset(); q = ""; }
      if (rm || e.target.closest("[data-clear]")) render();
    });
    render();
  },

  product() {
    const p = byH(qs.get("p")) || byH("meja-elektrik-dual");
    document.title = p.name + " — Nera";
    $("#p-cat").textContent = KIND_LABEL[p.kind];
    $("#name").textContent = $("#pn-name").textContent = p.name;
    // the bar names the product only once the hero title is out of view (no name twice on one screen)
    // the bar shows the name only while neither the hero title nor the buy-box title is on screen (below the bar)
    const titles = new Set(), tio = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) titles.add(e.target); else titles.delete(e.target);
      $(".p-nav").classList.toggle("named", !titles.size);
    }, { rootMargin: "-70px 0px 0px 0px" });
    tio.observe($("#name")); tio.observe($("#buy-name"));
    $("#tagline").textContent = p.tag;
    $("#statement").textContent = p.statement;
    if (p.desc?.length) {
      const d = $("#desc");
      d.hidden = false;
      d.innerHTML = `<div class="p-desc-body" id="desc-body">${p.desc.map((t) => `<p>${esc(t)}</p>`).join("")}</div><button type="button" class="link-btn" aria-expanded="false" aria-controls="desc-body">Baca selengkapnya</button>`;
      const body = $(".p-desc-body", d), more = $("button", d);
      if (body.scrollHeight <= body.clientHeight + 4) { d.classList.add("open"); more.hidden = true; } // short: no fade, no button
      more.onclick = () => { const open = d.classList.toggle("open"); more.textContent = open ? "Tutup" : "Baca selengkapnya"; more.setAttribute("aria-expanded", open); };
    }
    $("#p-hero-src").srcset = srcset(p.img, 1000, 0.56).replaceAll("fit=crop", "fit=crop&crop=focalpoint&fp-x=.3"); // phone portrait crop; fp-x = the 30% object-position phones use (styles.css)
    Object.assign($("#p-hero-img"), { src: IMG(p.img, 2000, 1.777), srcset: srcset(p.img, 2000, 1.777), sizes: "100vw", width: 2000, height: 1125, alt: p.name });

    $("#price").innerHTML = priceHTML(p) + (p.was > p.price ? `<small>Hemat ${rp(p.was - p.price)}</small>` : "");
    $("#pn-price").textContent = rp(p.price);
    const hLabel = p.type === "chair" ? "Tinggi dudukan" : "Tinggi";
    const spec = (z) => { // Ukuran table: the chosen size's own footprint (opts vals with w/d), else the product's
    const dims = [["Lebar", z.w], ["Kedalaman", z.d], [p.adj ? "Rentang tinggi" : hLabel, p.min && (p.min === p.max ? p.min : p.min + "–" + p.max)], ["Tinggi pengguna", p.userMin && p.userMin + "–" + p.userMax], ...(p.dims || [])].filter((r) => r[1]);
    const row = ([k, v]) => `<tr><td>${k}</td><td>${v} cm</td></tr>`;
    $("#spec").innerHTML = (dims.length > 5 ? dims.slice(0, 4).map(row).join("") + `<tr><td colspan="2"><a class="link" href="#spesifikasi">Semua ${dims.length} ukuran</a></td></tr>` : dims.map(row).join(""))
      || "<tr><td>Dimensi</td><td>lihat spec sheet</td></tr>";
    };

    showcase(p);
    // The photo follows the colour when the product has a photo for it (vimg), otherwise it stays on the packshot.
    const sel = variantOpts(p).map((o) => o.vals[0].n), ok = (x) => variantOk(p, x);
    let colour = sel[0], shot = 0;
    $("#buy-name").textContent = p.name;
    $(".reco-link").hidden = !["chair", "desk"].includes(p.type); // the recommender sets desks and chairs only
    const paint = () => {
      $("#opts").innerHTML = optsHTML(p, sel);
      $("#add").disabled = !ok(sel);
      $("#add").textContent = ok(sel) ? "Tambah ke keranjang" : "Tidak tersedia";
      spec(variantOpts(p).flatMap((o, i) => o.vals.filter((v) => v.w && v.n === sel[i]))[0] || p);
      // photos: the chosen colour's photo first, then the product's other angles; a new colour starts at its own photo
      if (sel[0] !== colour) { colour = sel[0]; shot = 0; }
      const shots = [...new Set([p.vimg?.[sel[0]] || p.imgs[0], ...(p.angles || [])])], key = shots.join() + shot;
      if ($("#buy-img").dataset.id !== key) {
        $("#buy-img").dataset.id = key;
        // every shot is in the figure (the viewer pages through all of them), only the current one shows
        $("#buy-img").innerHTML = shots.map((id, i) => pimg(p, 1200, "(max-width: 900px) 100vw, 50vw", id, 1, `${p.name}, ${sel[0]}${shots.length > 1 ? `, foto ${i + 1}` : ""}`).replace("<img ", i === shot ? "<img " : "<img hidden ")).join("");
        $("#buy-thumbs").innerHTML = shots.length > 1 ? shots.map((id, i) => `<button type="button" data-shot="${i}" aria-label="Foto ${i + 1} dari ${shots.length}"${i === shot ? ' aria-current="true"' : ""}>${pimg(p, 160, "64px", id, 1, "")}</button>`).join("") : "";
      }
    };
    $("#opts").addEventListener("click", (e) => {
      const b = e.target.closest("[data-o]"); if (!b) return;
      sel[+b.dataset.o] = b.dataset.v; paint();
      $(`[data-o="${b.dataset.o}"][aria-checked="true"]`).focus();
    });
    $("#buy-thumbs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-shot]"); if (!b) return;
      shot = +b.dataset.shot; paint();
      $(`#buy-thumbs [data-shot="${shot}"]`).focus();
    });
    paint();

    // gallery (reference: one large image + two supporting), all the product's own photos
    const nImg = p.imgs.length, used = Math.min(nImg, 3), g = $("#galeri"), alt = `${p.name} digunakan`;
    g.hidden = nImg < 2; // one photo: the hero and the buy image already show it
    g.classList.add("g" + used);
    g.innerHTML = `<figure class="g-a">${pimg(p, 1200, "(max-width: 900px) 100vw, 62vw", p.imgs[0], 1, p.name)}</figure>
      <figure class="g-b">${pimg(p, 800, `(max-width: 900px) 100vw, ${nImg === 2 ? 50 : 38}vw`, p.imgs[1], 1.25, alt)}</figure>
      ${nImg > 2 ? `<figure class="g-c">${pimg(p, 800, "(max-width: 900px) 100vw, 38vw", p.imgs[2], 1.25, alt)}${nImg > 3 ? `<button type="button" class="g-all">Lihat semua ${nImg} foto</button>` : ""}</figure>` : ""}
      ${p.imgs.slice(3).map((id) => `<figure hidden>${pimg(p, 1200, "100vw", id, 1, alt)}</figure>`).join("")}`; // in the DOM for the viewer only
    g.addEventListener("click", (e) => { if (e.target.closest(".g-all")) $("img", g).click(); });
    // phones: the gallery is a swipe row (CSS); "1 / N" under it
    g.insertAdjacentHTML("afterend", '<p class="g-count" aria-hidden="true"></p>');
    const gCount = () => { // phone indicator: which photo is in view (the next one peeks in, so step = photo width + 2 px gap; the last can only be reached as "scrolled to the end")
      const figs = g.querySelectorAll("figure"); if (!figs.length) return;
      const i = g.scrollLeft >= g.scrollWidth - g.clientWidth - 2 ? figs.length - 1 : Math.round(g.scrollLeft / (figs[0].offsetWidth + 2));
      const pad = (n) => String(n).padStart(2, "0"); // same bars + "02 / 10" as the photo story above
      g.nextElementSibling.innerHTML = [...figs].map((_, k) => `<i${k <= i ? ' class="on"' : ""}></i>`).join("") + `<b>${pad(i + 1)} / ${pad(figs.length)}</b>`;
    };
    g.addEventListener("scroll", gCount, { passive: true }); gCount();

    // video (hero loop + film): plays MUTED while on screen; sound only when the visitor asks for it.
    // Nothing downloads before it is wanted: the hero loop waits for the page to finish loading, a film for the visitor to
    // stop at it (playable), and the film's poster is a lazy image. CALM (reduced motion / data saver / 2G-3G): photo only.
    const own = (v) => (v.addEventListener("playing", () => v.classList.add("on"), { once: true }), // fades in over the photo / poster
      { play: () => v.play().catch(() => {}), pause: () => v.pause(), mute: (m) => (v.muted = m) });
    if (p.video?.loop && !CALM) afterLoad(() => {
      const v = Object.assign(document.createElement("video"), { src: p.video.loop, muted: true, loop: true, playsInline: true, preload: "none" });
      v.setAttribute("aria-hidden", "true");
      $(".p-hero picture").after(v); // the photo's crop is the loop's first frame
      playable(v, own(v), $("#hero-play"), "video latar");
    });
    const film = p.video?.film, fs = $("#film");
    fs.hidden = !film;
    if (film) {
      $("#film-label").textContent = `Film${film.len ? " · " + film.len : ""}`;
      $("#film-title").textContent = film.title || p.tag;
      const poster = film.poster ? IMG(film.poster, 1600, 1.777) : film.yt ? `https://i.ytimg.com/vi/${film.yt}/maxresdefault.jpg` : IMG(p.img, 1600, 1.777);
      let pl;
      fs.insertAdjacentHTML("afterbegin", `<img src="${poster}" alt="" loading="lazy">`); // not <video poster>: that downloads at page load
      if (film.yt) pl = youtube(film.yt, fs, p.name);
      else { const v = Object.assign(document.createElement("video"), { src: film.src, muted: true, loop: true, playsInline: true, preload: "none" }); fs.prepend(v); pl = own(v); }
      const run = playable(fs, pl, $("#film-play"), "film"), snd = $("#film-sound");
      let muted = true;
      const label = () => (snd.innerHTML = `${svg(muted ? "off" : "on")}<span>${muted ? "Nyalakan suara" : "Matikan suara"}</span>`);
      snd.onclick = () => { muted = !muted; pl.mute(muted); label(); if (!muted) run(); }; // sound on also starts a paused film
      label();
      // full screen = the whole band, so our buttons stay; iPhone has no element full screen, so its own player there.
      // Phones turn to landscape where the browser allows it (Android Chrome); iPhone's player turns with the phone.
      const full = $("#film-full"), fv = $("video", fs);
      full.hidden = !(document.fullscreenEnabled || fv?.webkitEnterFullscreen);
      const fsIcon = () => { const on = document.fullscreenElement === fs; full.innerHTML = svg(on ? "shrink" : "expand"); full.setAttribute("aria-label", on ? "Keluar dari layar penuh" : "Layar penuh"); };
      full.onclick = () => {
        if (document.fullscreenElement) return document.exitFullscreen();
        run();
        if (!document.fullscreenEnabled) return fv.webkitEnterFullscreen();
        fs.requestFullscreen().then(() => screen.orientation?.lock?.("landscape")).catch(() => {}); // desktop: lock rejects, ignored
      };
      document.addEventListener("fullscreenchange", () => { fsIcon(); if (!document.fullscreenElement) screen.orientation?.unlock?.(); });
      fsIcon();
    }

    // specs: only what the product data actually knows
    const listId = (a) => a.join(", ").replace(/, ([^,]*)$/, " dan $1");
    $("#spec-table").innerHTML = [
      ["Kategori", KIND_LABEL[p.kind]],
      !(p.opts || []).some((o) => o.vals.some((v) => v.w)) && ["Dimensi (L × D)", `${p.w} × ${p.d} cm`], // sized variants: the Ukuran row lists them
      [p.type === "chair" ? "Tinggi dudukan" : p.type === "desk" || p.type === "table" ? "Tinggi meja" : "Tinggi", p.min === p.max ? `${p.min} cm` : `${p.min}–${p.max} cm${p.adj ? ", elektrik" : ", dapat diatur"}`],
      p.userMin && ["Tinggi pengguna", `${p.userMin}–${p.userMax} cm`],
      ...(p.dims || []).map(([k, v]) => [k, `${v} cm`]),
      ["Warna", listId(p.colors.map((c) => c[0]))],
      ...(p.opts || []).map((o) => [o.name, listId(o.vals.map((v) => v.n))]),
      ...(p.specs || []),
      p.spaces.length && ["Cocok untuk", listId(p.spaces.map((s) => SPACES[s].toLowerCase()))],
    ].filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    const DOC_ICON = { rakit: '<path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-3-1-1-3z"/>', manual: '<path d="M5 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H5zM19 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
      sertifikat: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/>', cad: '<path d="M4 20V4h16v16zM4 9h16M9 4v16"/>' };
    const DL = (icon, t, d, attr) => `<${attr.startsWith("href") ? "a" : "button type=\"button\""} class="dl" ${attr}><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span><b>${t}</b><span>${d}</span></span><span class="dl-go" aria-hidden="true">↓</span></${attr.startsWith("href") ? "a" : "button"}>`;
    $("#downloads").innerHTML = DL('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', "Lembar spesifikasi", "PDF · dicetak dari halaman ini", "data-spec-pdf")
      // product documents (user manual, assembly guide…): on Shopify a file-list metafield; none are filled yet
      + (p.docs || []).map((d) => DL(DOC_ICON[d.k] || DOC_ICON.manual, d.n, d.f, `href="${d.url}" download`)).join("")
      + (p.model ? DL('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>', "Model 3D", "glTF · contoh dari Poly Haven (CC0)", `href="${p.model.page}" target="_blank" rel="noopener"`) : "");
    $("#downloads").addEventListener("click", (e) => {
      if (!e.target.closest("[data-spec-pdf]")) return;
      document.body.classList.add("print-spec"); // print CSS keeps only the spec sheet; "Simpan sebagai PDF" in the dialog
      addEventListener("afterprint", () => document.body.classList.remove("print-spec"), { once: true });
      print();
    });
    $("#print-head").innerHTML = `${pimg(p, 600, "200px")}<div><p class="label">Nera · Lembar spesifikasi</p><h1>${p.name}</h1><p>${rp(p.price)}</p></div>`;

    // features: full-width photo, then a centred heading + paragraph (reference pattern). Text derived from product data.
    const range = p.min === p.max ? `${p.min} cm` : `${p.min}–${p.max} cm`;
    const feats = [
      !p.userMin && !p.adj ? [2, p.type === "accessory" ? `${p.min}–${p.max} cm.` : `${p.w} × ${p.d} cm.`, p.size || "Ukuran lengkap ada di spesifikasi.", ["#spesifikasi", "Lihat spesifikasi"], !p.size]
      : p.adj ? [2, `Dari ${p.min} sampai ${p.max} cm.`, "Rentang tinggi yang mencakup posisi duduk dan berdiri.", ["#spesifikasi", "Lihat spesifikasi"]]
        : [2, `Dudukan ${range}.`, `Dirancang untuk pengguna dengan tinggi ${p.userMin}–${p.userMax} cm.`, ["#spesifikasi", "Lihat spesifikasi"]],
      p.colors.length > 1 && [3, "Warna yang tenang, untuk ruang mana pun.", `Tersedia dalam ${p.colors.map((c) => c[0].toLowerCase()).join(", ").replace(/, ([^,]*)$/, " dan $1")}. Detail yang sama di setiap pilihan, sehingga satu lantai kantor tetap terlihat utuh, hari ini dan saat tim Anda bertambah.`],
    ];
    const spare = p.imgs.slice(used); // never a photo the gallery already shows
    // a feature with no photo and nothing but the size (already in the Ukuran table) is left out
    $("#fitur").innerHTML = feats.filter(Boolean).map(([, t, d, l, sizeOnly], k) => sizeOnly && !spare[k] ? "" : `<article class="feat${spare[k] ? "" : " no-img"}">${spare[k] ? pimg(p, 1600, BLEED_SQ, spare[k], 2.4, "") : ""}<div class="wrap feat-copy"><h2>${t}</h2><p>${d}</p>${l ? `<a class="link" href="${l[0]}">${l[1]}</a>` : ""}</div></article>`).join("");
    $("#fitur").hidden = !$("#fitur .feat");

    // quantity stepper + volume hint
    const qty = $("#qty"), hint = $("#qty-hint");
    const n = () => Math.max(1, Math.round(+qty.value) || 1);
    const upd = () => {
      hint.textContent = n() > 1 ? `Total ${rp(n() * p.price)}` : "";
    };
    $$("[data-step]").forEach((b) => b.addEventListener("click", () => { qty.value = Math.max(1, n() + +b.dataset.step); upd(); }));
    qty.addEventListener("input", upd);
    upd();

    // quotes are for room sets (Inspirasi ruang) and the cart's plan, never a single product
    // add to cart: the button confirms (✓), the count pops, then the drawer opens with the new row glowing
    const cartBtn = $("#add"), pnBtn = $("#pn-btn");
    const buy = (btn) => {
      if (cartBtn.disabled || $$(".btn.added").length) return;
      addTo("cart", p.h, n(), sel.join(" / "));
      const txt = btn.textContent;
      btn.classList.add("added");
      btn.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>Ditambahkan`;
      $$(".cart b").forEach((b) => { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); });
      setTimeout(() => {
        openDrawer("cart", btn);
        $(`#dcart-list [data-h="${p.h}"]`)?.closest(".mini")?.classList.add("just-added");
        setTimeout(() => { btn.classList.remove("added"); btn.textContent = txt; }, 600);
      }, 550);
    };
    cartBtn.addEventListener("click", () => buy(cartBtn));
    pnBtn.textContent = "Beli";
    // the bar's "Beli" always takes the visitor to the buy box (variant, quantity, then add): one behaviour everywhere
    pnBtn.onclick = () => {
      $(".p-buy").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      $("#opts [aria-checked=\"true\"]").focus({ preventScroll: true });
      $("#opts").classList.remove("flash"); void $("#opts").offsetWidth; $("#opts").classList.add("flash");
    };

    lookbook(p);
    // the rest of this product's collection first (sells the set), then other products, without repeats
    const kol = SERIES.find((x) => x.items.includes(p.h)), mates = kol ? kol.items.filter((h) => h !== p.h).map(byH) : [];
    const kCols = Math.max(2, Math.min(4, mates.length)); // 1 piece still sits in a 2-column row, not one huge card
    if (mates.length) $("#lainnya .wrap").insertAdjacentHTML("afterbegin", `<div class="k-row"><div class="head-row"><div><h2>Dari koleksi ${kol.name}</h2><p class="muted">${kol.tag}</p></div><a class="link" href="collection.html?k=${kol.slug}">Lihat koleksi</a></div><div class="grid" style="--cols:${kCols}">${mates.map((x) => card(x, { w: kCols < 4 ? 1200 : 600, sizes: `(max-width: 760px) 50vw, ${Math.round(100 / kCols)}vw` })).join("")}</div></div>`);
    const rest = PRODUCTS.filter((x) => x.h !== p.h && !mates.includes(x));
    $("#more").innerHTML = rest.filter((x) => x.type === p.type).concat(rest.filter((x) => x.type !== p.type)).slice(0, 4).map(card).join("");
    $("#more-link").href = "shop.html?type=" + p.type;

    // page layout = an ordered list of sections, set per product (Shopify: the product template's sections,
    // which the theme editor lets staff add, remove and reorder; alternate templates per product line).
    // A section whose data is missing hides itself, so an empty metafield never shows an empty block.
    const SECTIONS = ["ikhtisar", "tampilan-3d", "galeri", "film", "fitur", "lookbook", "spesifikasi", "lainnya"];
    if (!$("#look-grid figure")) $("#lookbook").hidden = true;
    (p.sections || SECTIONS).forEach((id) => $("main").append($("#" + id), ...(id === "galeri" ? [$(".g-count")] : []))); // the gallery's phone counter travels with it
    SECTIONS.filter((id) => !(p.sections || SECTIONS).includes(id)).forEach((id) => ($("#" + id).hidden = true));

    // product bar: drop links to absent sections, highlight the section in view
    $$(".p-links a").forEach((a) => { const t = $(a.getAttribute("href")); if (!t || t.hidden) a.hidden = true; });
    const links = $$(".p-links a:not([hidden])");
    const spy = () => {
      let cur = null;
      for (const a of links) if ($(a.getAttribute("href")).getBoundingClientRect().top <= 160) cur = a;
      links.forEach((a) => (a === cur ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    };
    addEventListener("scroll", spy, { passive: true }); spy();
  },

  // internal: every height × answer through finderPick(), so catalogue gaps are visible before visitors hit them
  coverage() {
    const styles = [...new Set(slotPool("chair").map((c) => c.finder.style))];
    const cols = [...styles.map((st) => [`Kursi ${(STYLE_TXT[st]?.[0] || st).toLowerCase()}`, { what: "chair", style: st }]),
      ["Meja, < 4 jam", { what: "desk", hours: "short", setup: "one" }], ["Meja, 4–8 jam", { what: "desk", hours: "mid", setup: "one" }],
      ["Meja, 2+ monitor", { what: "desk", hours: "mid", setup: "two" }]];
    let gaps = 0, cells = 0;
    const rows = [];
    for (let H = 140; H <= 205; H += 5) rows.push(`<tr><th>${H} cm</th>${cols.map(([, q]) => {
      const r = finderPick({ ...q, height: H }), p = r.desks[0] || r.chairs[0]; cells++;
      if (!p) { gaps++; return '<td class="gap">tidak ada</td>'; }
      const note = q.style && p.finder.style !== q.style ? " (gaya lain)" : q.what === "desk" && deskSize(p, r.need).w < r.need ? " (sempit)" : "";
      return `<td${note ? ' class="warn"' : ""}>${p.name}${p.opts && q.what === "desk" ? `, ${deskSize(p, r.need).n}` : ""}${note}</td>`; }).join("")}</tr>`);
    $("#cov").innerHTML = `<thead><tr><th>Tinggi badan</th>${cols.map(([t]) => `<th>${t}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody>`;
    $("#cov-sum").innerHTML = `<b>${gaps} dari ${cells}</b> kombinasi belum punya produk. ${slotPool("desk").length} meja dan ${slotPool("chair").length} kursi kerja memiliki data Finder.`;
  },

  finder() {
    const form = $("#finder"), steps = $$(".step", form), F = form.elements;
    // chair style cards show the real chairs (Shopify: the products tagged mesh / kulit)
    const styles = slotPool("chair").filter((c, i, all) => all.findIndex((o) => o.finder.style === c.finder.style) === i); // top-ranked chair per style
    $("#fx-style").innerHTML = styles.map((c, k) => { const [b, t] = STYLE_TXT[c.finder.style] || [c.finder.style, ""];
      return `<label class="choice"><input type="radio" name="style" value="${c.finder.style}"${k ? "" : " checked"}><span>${pimg(c, 400, "(max-width: 900px) 45vw, 20vw")}<b>${b}</b><small>${t}</small></span></label>`; }).join("");
    for (const k of ["what", "height", "hours", "setup", "style"]) {
      const v = qs.get(k); if (!v) continue;
      F[k] instanceof RadioNodeList ? [...F[k]].forEach((r) => (r.checked = r.value === v)) : (F[k].value = v);
    }
    const ans = () => Object.fromEntries(new FormData(form));
    const live = () => steps.filter((s) => s.dataset.skip !== F.what.value); // "Kursi saja" skips the desk questions and vice versa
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
      $(".fx-prog").innerHTML = L.map((_, k) => `<i${k <= i ? ' class="on"' : ""}></i>`).join("");
      $("#fx-count").textContent = `${pad(i + 1)} / ${pad(L.length)}`;
      $("#back").hidden = !i;
      $("#next").textContent = i === L.length - 1 ? "Lihat rekomendasi" : "Lanjut";
      draw();
    };
    const next = () => {
      const L = live();
      if (i < L.length - 1) { i++; show(); L[i].querySelector("input:checked, input")?.focus({ preventScroll: true }); return; }
      const a = ans();
      history.replaceState(null, "", "finder.html?" + new URLSearchParams({ ...a, go: 1 }));
      recommend(a, (k) => { i = Math.max(0, live().findIndex((s) => s.dataset.k === k)); show(); live()[i].querySelector("input:checked, input")?.focus(); },
        () => { form.reset(); i = 0; history.replaceState(null, "", "finder.html"); show(); });
    };
    form.addEventListener("input", draw);
    // a tap on an answer card moves on; arrow keys only change the answer (Lanjut / Enter moves on)
    form.addEventListener("pointerup", (e) => { const at = i; if (e.target.closest(".choice")) setTimeout(() => at === i && next(), 260); });
    form.addEventListener("submit", (e) => { e.preventDefault(); if (e.agentInvoked) i = live().length - 1; next(); }); // WebMCP: an agent fills every answer at once
    $("#back").addEventListener("click", () => { i--; show(); });
    show();
    if (qs.get("go")) { i = live().length - 1; next(); }
  },

  b2b() {
    // showcase of room designs + one short consultation form. Shopify: {% form 'contact' %}, posts to the store email.
    $("#bh-photo").innerHTML = photo(SETS.find((r) => r.slug === "ruang-direksi").photo, 2000, 1.78, "", BLEED, true);
    $("#karya-grid").innerHTML = ["area-kerja-terbuka", "ruang-rapat-pimpinan", "lounge-kantor", "ruang-kerja-pribadi", "studio-kolaborasi", "lobi"]
      .map((k, i) => { const s = SETS.find((r) => r.slug === k); return `<a href="${roomUrl(s)}">${photo(s.photo, i ? 900 : 1600, i ? 1.25 : 1.2, s.name, i ? "(max-width: 760px) 100vw, 33vw" : "(max-width: 760px) 100vw, 66vw")}<span><b>${s.name}</b>${ROOMTYPE[s.type]}</span></a>`; }).join("");

    $("#consult-photo").innerHTML = photo(SETS.find((r) => r.slug === "ruang-rapat-enam-orang").photo, 1200, 0.8, "", "(max-width: 900px) 100vw, 42vw");
    // attachments: a Product Finder pick (?hs=&n=) or the cart, plus the room plan if there is one
    const form = $("#b2b"), att = form.elements["contact[lampiran]"];
    const fromQs = (qs.get("hs") || "").split(",").map((h) => [h, qs.get("n")])
      .filter(([h]) => byH(h)).map(([h, q]) => [byH(h), Math.max(1, +q || 1)]);
    const items = fromQs.length ? fromQs : store("cart").map(({ h, qty, c }) => [byH(h), qty, c]).filter(([p]) => p);
    const pl = planGet();
    const units = items.reduce((a, [, n]) => a + n, 0);
    const what = [units ? `${fromQs.length ? "pilihan Rekomendasi Produk" : "isi keranjang"} (${units} item)` : "", pl.items.length ? "denah ruangan" : ""].filter(Boolean).join(" dan ");
    $("#attach").hidden = !what;
    $("#attach").innerHTML = `<input type="checkbox" name="att" form="b2b" checked> Sertakan ${what}`;
    const onPlan = (h) => pl.items.filter((o) => o.h === h).length; // fewer drawn than bought → "(4 di denah)"
    const lines = [...items.map(([p, n, c]) => `${n} × ${p.name}${c ? ` (${c})` : ""}${!fromQs.length && pl.items.length && floorItem(p) && onPlan(p.h) < n ? ` (${onPlan(p.h)} di denah)` : ""}`), planSummary(pl)].filter(Boolean);
    if (pl.items.length) $("#attach").insertAdjacentHTML("afterend", `<div class="attach-preview" hidden>${planMini(pl)}</div>`);
    if (pl.items.length) lines.push(`Lihat denah: ${new URL(`planner.html?denah=${encodeURIComponent(planCode(pl))}`, location.href).href}`);
    const sync = () => { const on = !!what && !!form.elements.att?.checked; if ($(".attach-preview")) $(".attach-preview").hidden = !on; att.value = on ? lines.join("; ") : ""; };
    $("#attach").addEventListener("change", sync); sync(); // #attach sits outside the form

    const msg = (el) => (el.validity.valueMissing ? (el.type === "checkbox" ? "Centang untuk melanjutkan." : "Wajib diisi.")
      : el.validity.typeMismatch ? "Format email tidak valid, mis. nama@perusahaan.co.id."
      : el.validity.patternMismatch ? "Masukkan 8–20 digit, mis. +62 812 3456 7890." : "Periksa isian ini.");
    form.addEventListener("input", (e) => { if (e.target.checkValidity()) { e.target.removeAttribute("aria-invalid"); e.target.closest("label")?.querySelector(".err")?.remove(); } });
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Shopify: plain POST to /contact; this JS only validates and shows the summary.
      $$("small.err", form).forEach((x) => x.remove());
      const bad = $$("[required]", form).filter((el) => !el.checkValidity());
      bad.forEach((el) => { el.setAttribute("aria-invalid", "true"); el.closest("label").insertAdjacentHTML("beforeend", `<small class="err">${msg(el)}</small>`); });
      if (bad[0]) return bad[0].focus();
      sync();
      const d = new FormData(form), v = (k) => esc(d.get(`contact[${k}]`) || "—");
      const ref = "RQ-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + [...crypto.getRandomValues(new Uint8Array(2))].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
      const done = $("#b2b-done");
      done.innerHTML = `<p class="label">Permintaan terkirim</p><h2>Terima kasih, ${v("name")}.</h2>
        <p>Nomor referensi <b>${ref}</b></p>
        <table class="spec"><tbody><tr><td>Kontak</td><td>${d.get("contact[company]") ? `${v("company")}<br>` : ""}${v("email")} · ${v("phone")}</td></tr>
        <tr><td>Kebutuhan</td><td>${v("notes")}</td></tr><tr><td>Lampiran</td><td>${v("lampiran")}</td></tr></tbody></table>
        <h3 style="margin-top:32px">Selanjutnya</h3>
        <ol class="timeline"><li><b>Sekarang</b>Ringkasan dikirim ke ${v("email")}.</li><li><b>Berikutnya</b>Tim Nera menghubungi Anda via WhatsApp atau telepon.</li>
        <li><b>Setelah konsultasi</b>Usulan tata letak &amp; penawaran harga volume.</li></ol>
        <div class="cta no-print"><button class="btn" type="button" onclick="print()">Cetak / simpan PDF</button><a class="btn ghost" href="projects.html">Lihat inspirasi ruang</a></div>`;
      form.hidden = true; done.hidden = false;
      done.focus(); done.scrollIntoView({ block: "start" });
    });
  },

  planner() {
    const root = $("#planner"), shared = qs.get("denah") && planFromCode(qs.get("denah"));
    // a "Lihat denah" link from a quote email: show that plan (replaces this browser's plan), then drop it from the URL
    if (shared) { shared.seen = Object.fromEntries(store("cart").map((x) => [x.h, x.qty])); planSet(shared); history.replaceState(null, "", location.pathname); }
    else { // follow what changed in the cart since the last visit; a box removed here stays removed
      if (!sessionStorage.getItem("plan")) planSet(planGet());
      planFollowCart();
    }
    planner(root);
  },

  koleksi() {
    const s = SERIES.find((x) => x.slug === qs.get("k")) || SERIES[0], lead = byH(s.lead), items = s.items.map(byH);
    document.title = `Koleksi ${s.name} — Nera`;
    $("#k-crumb").textContent = s.name;
    $("#k-hero").innerHTML = `${heroPhoto(pic(lead, 2), 1.78, `Koleksi ${s.name}`, 0.8)}
      <span class="series-cap"><h1 class="series-name">${s.name.toUpperCase()}</h1><span class="series-tag">${s.tag || lead.tag}</span><span class="series-meta"><span>${items.length} produk</span></span></span><a class="p-cue" href="#k-story">Lihat koleksi</a>`;
    $("#k-story").textContent = s.story;
    // gallery: the collection's own campaign photos (Shopify: a collection metafield, list of images) when it has them;
    // otherwise the product photos the cards below don't use (imgs[2], imgs[3]), each captioned with its product.
    // Only counts that fill the grid: 1, 2, 3 or 6.
    const seen = new Set([pic(lead, 2)]);
    let gal = s.gallery ? s.gallery.map((id) => [id]) : items.flatMap((p) => [[pic(p, 2), p], [pic(p, 3), p]]).filter(([id]) => !seen.has(id) && seen.add(id));
    gal = gal.slice(0, gal.length >= 6 ? 6 : gal.length >= 3 ? 3 : gal.length);
    $("#k-gal").dataset.n = gal.length;
    $("#k-gal").innerHTML = gal.map(([id, p], k) => `<figure${p ? ` data-cap="${esc(p.name)}" data-href="product.html?p=${p.h}"` : ""}>${photo(id, k ? 900 : 1400, 1.333, p ? p.name : `Koleksi ${s.name}`, k ? GAL(k) : "(max-width: 760px) 100vw, 66vw")}</figure>`).join("");
    const n = Math.min(items.length, 4); // fewer products = wider cards on a computer, so a bigger photo
    $("#k-grid").style.setProperty("--n", n);
    $("#k-grid").innerHTML = items.map((p) => card(p, { w: n < 4 ? 1200 : 600, sizes: `(max-width: 760px) 50vw, ${Math.round(100 / n)}vw` })).join("");
    $("#k-more").innerHTML = SERIES.filter((x) => x !== s).map((x, k) => { const p = byH(x.lead); return `<a href="collection.html?k=${x.slug}">${photo(pic(p, 2), 900, k === 2 ? 1 : 0.8, x.name, "(max-width: 760px) 100vw, 33vw")}<span>${x.name}</span></a>`; }).join("");
  },

  kontak() {
    $("#locs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-q]"); if (!b) return;
      $$("#locs [data-q]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      $("#map").src = `https://maps.google.com/maps?q=${encodeURIComponent(b.dataset.q)}&output=embed`;
    });
    $("#kontak").addEventListener("submit", (e) => { e.preventDefault(); e.target.hidden = true; $("#kontak-done").hidden = false; $("#kontak-done").focus(); });
  },
  warranty() {
    const form = $("#warranty"), out = $("#w-out");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = form.code.value.trim().toUpperCase().replace(/\s+/g, "");
      // Current Rexus format: REX + 2-digit year + 12 chars (no 0/O/1/I/L). Legacy formats exist too.
      const modern = /^REX\d{2}[A-HJKMNP-Z2-9]{12}$/.test(code);
      const url = "https://app.rexus.id/warranty/register?barcode=" + encodeURIComponent(code);
      out.hidden = false;
      out.classList.toggle("warn", !modern); // "not recognised" in amber, not the green of a valid code
      out.innerHTML = modern
        ? `<p>Format kode valid. Status garansi Anda ada di sistem garansi Rexus.</p><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">Lihat garansi</a>`
        : `<p>Format kode tidak dikenali. Kode garansi diawali <b>REX</b> (17 karakter). Kode lama dengan format lain tetap bisa diproses — <a href="${esc(url)}" target="_blank" rel="noopener">lanjutkan saja</a> atau hubungi layanan pelanggan.</p>`;
    });
  },
};

/* --- side-view height check + room planner (top-down, any number of items) --- */
/* Scroll-driven story stage: the section is 240vh (two steps) and its stage is sticky. Scroll progress switches the
   step copy and crossfades the product's own photos; a product with a 3D model shows the model instead,
   orbiting with the scroll. Height-adjustable products also count the height up. model-viewer = the library
   Shopify itself uses for 3D media; loaded only when the section is near, so it stays out of the first view. */
const CALM = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData || /2g|3g/.test(navigator.connection?.effectiveType);
const afterLoad = (fn) => (document.readyState === "complete" ? fn() : addEventListener("load", fn, { once: true }));
const ICO = { play: '<path d="M8 5v14l11-7z"/>', pause: '<path d="M9 5v14M15 5v14"/>',
  off: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9.5 4 5m0-5-4 5"/>', on: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', shrink: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>' };
const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
// Runs a player ({ play, pause }) while el is half on screen, starting only after it has stayed there 0.7 s (scrolling
// past downloads nothing). The button's pause holds until the visitor plays again; scrolling away only pauses until it
// is back. CALM starts held. Returns "make sure it plays".
function playable(el, pl, btn, name) {
  let held = CALM, on = false;
  const set = (run) => { on = run; run ? pl.play() : pl.pause(); btn.innerHTML = svg(run ? "pause" : "play"); btn.setAttribute("aria-label", `${run ? "Jeda" : "Putar"} ${name}`); };
  btn.hidden = false; set(false);
  btn.onclick = () => { held = on; set(!on); };
  let t;
  new IntersectionObserver(([e]) => { clearTimeout(t); if (!held) e.isIntersecting ? (t = setTimeout(set, 700, true)) : on && set(false); }, { threshold: .5 }).observe(el);
  return () => on || btn.click();
}
// YouTube without YouTube's look: the iframe is made on the first play (nothing loads before), muted, no controls,
// never takes pointer events (CSS); our buttons drive it through the player's postMessage commands.
// ponytail: commands sent in the first second after creation can be lost (the player is not listening yet); add the
// IFrame API's onReady handshake if that ever shows.
function youtube(id, box, name) {
  let f, muted = true;
  const cmd = (func) => f?.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
  return {
    play() {
      if (f) return cmd("playVideo");
      f = Object.assign(document.createElement("iframe"), { title: `Film ${name}`, allow: "autoplay; encrypted-media; picture-in-picture",
        src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=${+muted}&controls=0&playsinline=1&loop=1&playlist=${id}&rel=0&enablejsapi=1` });
      f.tabIndex = -1;
      box.prepend(f);
    },
    pause: () => cmd("pauseVideo"),
    mute: (m) => { muted = m; cmd(m ? "mute" : "unMute"); },
  };
}

function showcase(p) {
  const sec = $("#tampilan-3d"), steps = p.story || [];
  if (!steps.length) return; // no story: the section stays hidden
  sec.hidden = false;
  const last = steps.length - 1;
  // the product bar above already names the product; the label only says when the stage is a rotatable 3D model
  Object.assign($("#sc-label"), { textContent: p.model ? "Tampilan 3D" : "", hidden: !p.model });
  $('.p-links a[href="#tampilan-3d"]').textContent = p.model ? "3D" : "Cerita";
  $("#sc-steps").innerHTML = steps.map(([, h, t], i) => `<li${i ? "" : ' class="on"'}><h2>${h}</h2><p>${t}${i === last && p.model ? " Geser model untuk memutar." : ""}</p></li>`).join("");
  const stage = $("#sc-model");
  if (!p.model) stage.innerHTML = steps.map(([i], k) => pimg(p, 1600, "(max-width: 700px) 180vw, 70vw", pic(p, i), 1.25, "").replace("<img ", `<img class="${k ? "" : "on"}" `)).join("");
  stage.classList.toggle("photos", !p.model);
  $("#sc-credit").textContent = p.model?.credit || "";
  $(".sc-meter").style.display = p.adj ? "" : "none";
  $("#sc-bar").innerHTML = `<b class="sc-count"></b>${"<i></i>".repeat(steps.length)}`;
  const lis = $$("#sc-steps li"), photos = $$("img", stage), meter = $("#sc-h"), segs = $$("#sc-bar i"), count = $(".sc-count");
  const pad = (n) => String(n).padStart(2, "0");
  const busy = $("#sc-load"), say = (t) => { if (busy.textContent !== t) Object.assign(busy, { textContent: t, hidden: !t }); }; // a slow model or photo says so
  photos.forEach((img) => img.addEventListener("load", () => update(), { once: true }));
  let mv = null;
  const update = () => {
    const r = sec.getBoundingClientRect();
    const near = r.top < innerHeight * 2 && r.bottom > -innerHeight;
    if (p.model && !mv && near) load(); // lazy: only near the section
    // photos: fetch before they're needed; an image still loading when its step turns on can stay unpainted
    if (near && photos[0]?.loading === "lazy") photos.forEach((img) => Object.assign(img, { loading: "eager", decoding: "sync" }));
    const k = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    const at = Math.min(last, Math.floor(k * steps.length));
    lis.forEach((li, i) => li.classList.toggle("on", i === at));
    photos.forEach((img, i) => (img.classList.toggle("on", i === at), img.style.setProperty("--f", Math.min(1, Math.max(0, k * steps.length - i)))));
    if (p.adj) meter.textContent = Math.round(p.min + (p.max - p.min) * Math.min(1, Math.max(0, (k - 0.18) / 0.4)));
    segs.forEach((s, i) => s.style.setProperty("--f", Math.min(1, Math.max(0, k * steps.length - i))));
    count.textContent = `${pad(at + 1)} / ${pad(steps.length)}`;
    if (!p.model) say(near && photos[at] && !photos[at].complete ? "Memuat foto…" : "");
    if (mv?.loaded) mv.cameraOrbit = `${-40 + 110 * k}deg ${78 - 10 * k}deg auto`;
  };
  const load = async () => {
    if (!customElements.get("model-viewer")) document.head.append(Object.assign(document.createElement("script"), { type: "module", src: "https://ajax.googleapis.com/ajax/libs/model-viewer/4.1.0/model-viewer.min.js" }));
    mv = document.createElement("model-viewer");
    say("Memuat model 3D…");
    mv.addEventListener("progress", (e) => say(e.detail.totalProgress >= 1 ? "" : e.detail.totalProgress >= .97 ? "Menyiapkan tampilan 3D…" : `Memuat model 3D… ${Math.round(e.detail.totalProgress * 100)}%`));
    mv.addEventListener("error", () => say("Model 3D gagal dimuat."));
    for (const [k, v] of Object.entries({ alt: `Model 3D ${p.name}`, "camera-controls": "", "disable-zoom": "", "touch-action": "pan-y", "interaction-prompt": "none",
      "shadow-intensity": "1", exposure: "1.1", "environment-image": "neutral", "camera-orbit": "-40deg 78deg auto", "field-of-view": "26deg" })) mv.setAttribute(k, v);
    mv.addEventListener("load", () => (say(""), update())); // progress can stop short of 100%: "load" is the real end
    stage.append(mv);
    const g = await (await fetch(p.model.gltf)).json();
    g.images?.forEach((im) => (im.uri = p.model.tex + im.uri.split("/").pop()));
    g.buffers?.forEach((b) => (b.uri = new URL(b.uri, p.model.gltf).href));
    mv.src = URL.createObjectURL(new Blob([JSON.stringify(g)], { type: "model/gltf+json" }));
  };
  addEventListener("scroll", update, { passive: true });
  update();
}

/* --- lookbook: a picture gallery of the product's rooms (Shopify: metaobject "lookbook_scene" list on the product) --- */
// the product's own spaces first (seats and desks also show the rest), then every room set that includes it
function lookbook(p) {
  const envs = [...p.spaces, ...(p.type === "chair" || p.type === "desk" ? Object.keys(SPACES).filter((k) => !p.spaces.includes(k)) : [])];
  const cap = (t) => `<figcaption>${t}</figcaption>`;
  $("#look-grid").innerHTML = [
    ...envs.map((k, i) => `<figure><a href="shop.html?space=${k}">${scene(k, i ? 900 : 1600, 1.5, `${SPACES[k]} dengan ${p.name}`, i ? "(max-width: 760px) 50vw, 33vw" : "(max-width: 760px) 100vw, 66vw")}${cap(SPACES[k] + " →")}</a></figure>`),
    ...SETS.map((st, i) => [st, i]).filter(([st]) => st.plan.some(([h]) => h === p.h) || (st.extra || []).some(([h]) => h === p.h))
      .map(([st]) => `<figure><a href="${roomUrl(st)}">${photo(st.photo, 900, 1.5, st.name, "(max-width: 760px) 50vw, 33vw")}${cap(st.name + " →")}</a></figure>`),
  ].join("");
  paintScenes($("#look-grid"));
}

const planMini = (pl, h) => `<svg class="pl-mini" viewBox="-4 -4 ${pl.w + 8} ${pl.d + 8}" role="img" aria-label="Denah ${pl.w} × ${pl.d} cm, ${pl.items.length} item">
  <defs><pattern id="pl-mini-hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke="#bdb4a7" stroke-width="3"/></pattern></defs><rect class="pl-room" width="${pl.w}" height="${pl.d}"/>${(pl.cuts || []).map((c) => `<rect class="cut" x="${c.x}" y="${c.y}" width="${c.w}" height="${c.d}"/>`).join("")}${pl.items.map((it) => { const f = foot(it);
    return `<rect class="${byH(it.h).type}${it.h === h ? " hl" : ""}" x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}"${it.c && !h ? ` style="fill:${it.c}"` : ""}/>`; }).join("")}</svg>`;

/* --- room sets (Inspirasi ruang): one photo, one hand-laid plan, the items to buy together.
   Shopify: metaobject "room_set" (photo, plan JSON, product list) or a collection per set. --- */
// collections, each with its own name (Shopify: one collection each, handle = slug); the first is the home cover.
// Names chosen by the user 2026-12-11; trademark check still pending.
const SERIES = [
  { slug: "lumo", name: "Lumo", lead: "kursi-ergonomis", tag: "Tubuh nyaman, pikiran jernih.", items: ["kursi-ergonomis", "meja-elektrik-dual", "lampu-meja", "rak-buku"],
    story: "Kursi, meja, lampu dan rak yang bekerja selaras dengan tubuh Anda. Diatur sekali, lalu tidak lagi terasa." },
  { slug: "orbe", name: "Orbe", lead: "meja-rapat", tag: "Satu meja, semua suara.", items: ["meja-rapat", "kursi-rapat", "kredensa"],
    story: "Meja oval, kursi rapat dan kredensa untuk ruang tempat keputusan dibuat bersama." },
  { slug: "sola", name: "Sola", lead: "kursi-lounge", tag: "Menunggu tanpa terasa menunggu.", items: ["kursi-lounge", "meja-kopi"],
    story: "Kursi lounge berangka kayu dan meja kopi kayu solid, untuk ruang tunggu yang tenang dan ramah." },
  { slug: "arka", name: "Arka", lead: "kursi-eksekutif", tag: "Tenang di kursi keputusan.", items: ["kursi-eksekutif", "meja-elektrik-dual", "kredensa", "rak-buku"],
    story: "Kulit, kayu dan penyimpanan yang tertata untuk ruang pimpinan." },
];
const SPACE_LINE = {
  workstation: "Meja yang naik dan turun, kursi yang menopang seharian, rak yang menjaga semuanya tetap rapi.",
  meeting: "Meja yang mempertemukan semua orang, kursi untuk rapat yang panjang, tempat untuk perlengkapan presentasi.",
  executive: "Kayu hangat, kulit dan penyimpanan yang tertata untuk ruang pimpinan.",
  reception: "Kursi lounge dan meja kopi untuk lobi yang terasa ramah sejak tamu masuk.",
};
const ROOMTYPE = { workstation: "Area kerja", meeting: "Ruang rapat", executive: "Ruang eksekutif", reception: "Lobi & lounge", home: "Kerja dari rumah" };
const SETS = [
  { slug: "area-kerja-terbuka", type: "workstation", name: "Area kerja terbuka", photo: "1718220216044-006f43e3a9b1", w: 640, d: 420,
    story: "Empat meja yang naik dan turun bersama ritme tim, dengan rak terbuka sebagai sekat yang ringan.",
    plan: [["meja-elektrik-dual", 60, 40], ["meja-elektrik-dual", 240, 40], ["meja-elektrik-dual", 60, 250], ["meja-elektrik-dual", 240, 250],
      ["kursi-ergonomis", 97, 120, 2], ["kursi-ergonomis", 277, 120, 2], ["kursi-ergonomis", 97, 330, 2], ["kursi-ergonomis", 277, 330, 2],
      ["rak-buku", 470, 40, 1], ["rak-buku", 470, 250, 1]], extra: [["lampu-meja", 4]] },
  { slug: "ruang-kerja-pribadi", type: "executive", name: "Ruang kerja pribadi", photo: "1772475385529-92037713a057", w: 380, d: 320,
    story: "Kayu hangat, cahaya yang terarah dan rak di jangkauan tangan: ruang untuk satu orang yang ingin tenggelam dalam pekerjaannya.",
    plan: [["meja-elektrik-dual", 120, 40], ["kursi-ergonomis", 157, 120, 2], ["rak-buku", 0, 40, 1], ["rak-buku", 0, 130, 1], ["kredensa", 130, 280]],
    extra: [["lampu-meja", 1]] },
  { slug: "kerja-dari-rumah", type: "home", name: "Kerja dari rumah", photo: "1623177623442-979c1e42c255", w: 300, d: 280,
    story: "Sudut kecil di rumah yang terasa seperti kantor: meja yang bisa berdiri, kursi yang menopang, lampu untuk malam yang panjang.",
    plan: [["meja-elektrik-dual", 80, 30], ["kursi-ergonomis", 117, 110, 2], ["rak-buku", 250, 30, 1]], extra: [["lampu-meja", 1]] },
  { slug: "ruang-rapat-kecil", type: "meeting", name: "Ruang rapat empat orang", photo: "1764810815228-b7f9432eec5c", w: 400, d: 320,
    story: "Cukup untuk empat orang dan satu layar. Rapat yang singkat, keputusan yang cepat.",
    plan: [["meja-rapat", 80, 100], ["kursi-rapat", 110, 34], ["kursi-rapat", 250, 34], ["kursi-rapat", 110, 224, 2], ["kursi-rapat", 250, 224, 2], ["kredensa", 360, 100, 1]] },
  { slug: "ruang-rapat-enam-orang", type: "meeting", name: "Ruang rapat enam orang", photo: "1729551610680-c6ea05b08937", w: 500, d: 380,
    story: "Meja oval di tengah, kredensa di dinding untuk layar dan perlengkapan presentasi.",
    plan: [["meja-rapat", 130, 130], ["kursi-rapat", 150, 64], ["kursi-rapat", 220, 64], ["kursi-rapat", 290, 64],
      ["kursi-rapat", 150, 254, 2], ["kursi-rapat", 220, 254, 2], ["kursi-rapat", 290, 254, 2], ["kredensa", 0, 130, 1]] },
  { slug: "studio-kolaborasi", type: "workstation", name: "Studio kolaborasi", photo: "1653463174260-8e974b584704",
    gallery: ["1653463174231-3911539cfdd9", "1653463174218-d18958c2dcfa", "1653463174218-ab3a7533e588", "1653463174308-518cff322388", "1653463174226-76848e041450", "1653463174260-421a58ef7975"], w: 600, d: 420,
    story: "Dua meja untuk fokus, sudut lounge untuk berdiskusi, rak untuk buku dan tanaman.",
    plan: [["meja-elektrik-dual", 40, 40], ["meja-elektrik-dual", 200, 40], ["kursi-ergonomis", 77, 120, 2], ["kursi-ergonomis", 237, 120, 2],
      ["rak-buku", 555, 40, 1], ["rak-buku", 555, 140, 1], ["kursi-lounge", 330, 200], ["kursi-lounge", 450, 200], ["meja-kopi", 383, 330]],
    extra: [["lampu-meja", 2]] },
  { slug: "ruang-direksi", type: "executive", name: "Ruang direksi", photo: "1764410481612-7544525b2991", w: 480, d: 420,
    story: "Meja kerja menghadap pintu, sudut lounge untuk tamu, kredensa di belakang untuk berkas penting.",
    plan: [["kredensa", 180, 0], ["meja-elektrik-dual", 170, 60], ["kursi-eksekutif", 205, 135, 2],
      ["kursi-lounge", 90, 290, 3], ["meja-kopi", 190, 300], ["kursi-lounge", 320, 290, 1]], extra: [["lampu-meja", 1]] },
  { slug: "ruang-rapat-pimpinan", type: "meeting", name: "Ruang rapat pimpinan", photo: "1774186184398-1cc2da3d029e", w: 520, d: 400,
    story: "Kursi eksekutif di sekeliling meja oval, untuk rapat yang menentukan arah perusahaan.",
    plan: [["meja-rapat", 140, 140], ["kursi-eksekutif", 150, 64], ["kursi-eksekutif", 225, 64], ["kursi-eksekutif", 300, 64],
      ["kursi-eksekutif", 150, 264, 2], ["kursi-eksekutif", 225, 264, 2], ["kursi-eksekutif", 300, 264, 2], ["kredensa", 470, 140, 1]] },
  { slug: "lobi", type: "reception", name: "Lobi & ruang tunggu", photo: "1758448093806-88b2089068ab", w: 500, d: 350,
    story: "Empat kursi lounge di sepanjang dinding dan dua meja kopi: tamu langsung tahu di mana harus duduk.",
    plan: [["kursi-lounge", 50, 40], ["kursi-lounge", 150, 40], ["kursi-lounge", 284, 40], ["kursi-lounge", 384, 40],
      ["meja-kopi", 83, 200], ["meja-kopi", 317, 200]] },
  { slug: "lounge-kantor", type: "reception", name: "Lounge kantor", photo: "1774953037913-af0cf688491a", w: 600, d: 400,
    story: "Dua sudut duduk di koridor yang lapang: untuk menunggu, mengobrol, atau sekadar berhenti sejenak.",
    plan: [["kursi-lounge", 60, 60], ["kursi-lounge", 160, 60], ["meja-kopi", 93, 190], ["kredensa", 240, 0],
      ["kursi-lounge", 380, 60], ["kursi-lounge", 480, 60], ["meja-kopi", 413, 190]] },
];
const roomUrl = (s) => `room.html?r=${s.slug}`;
// a second, closer photo for the gallery: the set's most expensive product, in its own detail shot
const setPlan = (s) => ({ w: s.w, d: s.d, cuts: [], items: s.plan.map(([h, x, y, r = 0]) => ({ uid: rid(), h, x, y, r })) });
const setItems = (s) => { const n = {}; s.plan.forEach(([h]) => (n[h] = (n[h] || 0) + 1)); (s.extra || []).forEach(([h, q]) => (n[h] = (n[h] || 0) + q)); return Object.entries(n); };
const setTotal = (s) => setItems(s).reduce((a, [h, q]) => a + byH(h).price * q, 0);
// full-bleed photos are cropped tall (heroes) or square on phones: the browser must fetch a wider file than the screen
const GAL = (k) => `(max-width: 760px) ${k === 5 ? 100 : 50}vw, 33vw`; // .rm-gal photo k>0; on phones the 6th spans the row (styles.css)
const BLEED = "(max-width: 760px) 300vw, 100vw", BLEED_SQ = "(max-width: 760px) 180vw, 100vw";
const photo = (id, w, r, alt, sizes, eager) => `<img src="${IMG(id, w, r)}" srcset="${srcset(id, w, r)}" sizes="${sizes}" ${lq(id, w, r)} width="${w}" height="${Math.round(w / r)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${alt}">`;
// heroes: phones get their own portrait crop at the box ratio pr (styles.css), not a 300vw slice of the 2000px landscape.
// ponytail: built here per URL param, so no preload; the real theme renders heroes in Liquid
const heroPhoto = (id, r, alt, pr) => `<picture><source media="(max-width: 760px)" srcset="${srcset(id, 1000, pr)}" sizes="100vw">${photo(id, 2000, r, alt, "100vw", true)}</picture>`;
// add a whole set: cart first, then (if the visitor agrees) the set's own layout becomes the plan
function buySet(s, btn) {
  const replace = PLAN_ON && (!planGet().items.length || confirm("Ganti denah di keranjang dengan denah set ini?"));
  setItems(s).forEach(([h, q]) => addTo("cart", h, q));
  if (replace) {
    const pl = setPlan(s); pl.seen = Object.fromEntries(store("cart").map((x) => [x.h, x.qty]));
    planSet(pl); document.dispatchEvent(new CustomEvent("planchange", { detail: null }));
  }
  openDrawer("cart", btn);
}

/* --- room planner: room size + any number of items in a top-down plan; drag, rotate, duplicate.
   The plan persists like the cart (sessionStorage "plan") so it follows the visitor from product to product,
   and its summary travels with the quote request. Units = cm. Shopify: plain theme JS + a contact-form field. --- */
// ponytail: generic clearance in front of an item (desk = chair + user, lounge = legs). Rexus' planners to confirm.
const FRONT = { desk: 90, lounge: 45 };
const TEMPLATES = [
  ["Satu workstation", 300, 250, ["meja-elektrik-dual", "kursi-ergonomis"]],
  ["Tim 4 orang", 640, 420, ["meja-elektrik-dual", "meja-elektrik-dual", "meja-elektrik-dual", "meja-elektrik-dual", "kursi-ergonomis", "kursi-ergonomis", "kursi-ergonomis", "kursi-ergonomis"]],
  ["Ruang rapat", 500, 380, ["meja-rapat", "kursi-rapat", "kursi-rapat", "kursi-rapat", "kursi-rapat", "kursi-rapat", "kursi-rapat"]],
  ["Ruang eksekutif", 480, 420, ["meja-elektrik-dual", "kursi-eksekutif", "kredensa", "kursi-lounge", "kursi-lounge", "meja-kopi"]],
  ["Ruang tunggu", 500, 350, ["kursi-lounge", "kursi-lounge", "kursi-lounge", "kursi-lounge", "meja-kopi"]],
];
const planGet = () => {
  let v = null; try { v = JSON.parse(sessionStorage.getItem("plan")); } catch {}
  if (!v || !Array.isArray(v.items)) v = { w: 400, d: 300, items: [] };
  v.cuts ||= []; // blocked-off rectangles (walls, columns, a neighbouring room): this is how a room gets an L/U/odd shape
  return v;
};
const rid = () => Math.random().toString(36).slice(2, 8);
// plan <-> link code, so sales can reopen the exact plan from the quote email (Shopify's form sends text only)
const planCode = (pl) => [`${pl.w}x${pl.d}`, ...pl.cuts.map((c) => "~" + [c.x, c.y, c.w, c.d].map(Math.round)), ...pl.items.map((o) => [o.h, Math.round(o.x), Math.round(o.y), o.r || 0])].join(";");
const planFromCode = (s) => {
  const [wd, ...t] = String(s).split(";"), [w, d] = wd.split("x").map(Number), n = (x) => x.split(",").map(Number);
  if (!(w > 0 && d > 0)) return null;
  const cuts = t.filter((x) => x[0] === "~").map((x) => { const [cx, cy, cw, cd] = n(x.slice(1)); return { uid: rid(), x: cx, y: cy, w: cw, d: cd }; });
  const items = t.filter((x) => x[0] !== "~").map((x) => { const [h, ...v] = x.split(","), [ix, iy, r] = v.map(Number); return { uid: rid(), h, x: ix, y: iy, r: r || 0 }; });
  return { w, d, cuts: cuts.filter((c) => [c.x, c.y, c.w, c.d].every(Number.isFinite)), items: items.filter((o) => byH(o.h) && Number.isFinite(o.x) && Number.isFinite(o.y)) };
};
const SHAPES = [
  ["Persegi panjang", () => []],
  ["Bentuk L", (w, d) => [[snap5(w * 0.55), 0, w - snap5(w * 0.55), snap5(d * 0.45)]]],
  ["Bentuk U", (w, d) => [[snap5(w / 3), 0, snap5(w / 3), snap5(d * 0.5)]]],
];
const planSet = (v) => { try { sessionStorage.setItem("plan", JSON.stringify(v)); } catch {} };
// the plan's items are the cart's (the planner keeps them equal) and the "Lihat denah" link carries the layout: name the room only
const planSummary = (pl) => (pl.items.length ? `Denah ${pl.w} × ${pl.d} cm${pl.cuts?.length ? " (tidak persegi)" : ""}` : "");
const SWATCH = [["Krem", "#e7dfd3"], ["Kayu", "#c9b293"], ["Abu-abu", "#bfc5c9"], ["Biru", "#a9bfd6"], ["Hijau", "#b3c7a5"], ["Terakota", "#dfae95"]];

// geometry: r = quarter turns; front of the item points down at r=0, then left, up, right
// footprint of the size in the cart, when that size has its own (opts vals w/d); demo cart: one line per product
const sized = (h) => { const p = byH(h), c = (store("cart").find((x) => x.h === h)?.c || "").split(" / "); return (p.opts || []).flatMap((o) => o.vals).find((v) => v.w && c.includes(v.n)) || p; };
const foot = (it) => { if (!it.h) return { x: it.x, y: it.y, w: it.w, h: it.d }; const p = sized(it.h); return { x: it.x, y: it.y, w: it.r % 2 ? p.d : p.w, h: it.r % 2 ? p.w : p.d }; };
function zone(it) {
  const c = it.h && FRONT[byH(it.h).kind], f = foot(it);
  if (!c) return null;
  return [{ x: f.x, y: f.y + f.h, w: f.w, h: c }, { x: f.x - c, y: f.y, w: c, h: f.h }, { x: f.x, y: f.y - c, w: f.w, h: c }, { x: f.x + f.w, y: f.y, w: c, h: f.h }][it.r];
}
const hit = (a, b, m = 0) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;
const inside = (a, pl) => a.x >= 0 && a.y >= 0 && a.x + a.w <= pl.w && a.y + a.h <= pl.d;
const isChair = (it) => byH(it.h).type === "chair";
const snap5 = (v) => Math.round(v / 5) * 5;

const SEAT_AT = { meeting: "table", lounge: "coffee" }; // chairs that gather round a table
// seats round table t for chair product p, facing it: both long sides middle-out (alternating sides), then the ends.
// g = the chair's legroom (FRONT): a lounge chair stays 45 cm off the coffee table, a meeting chair tucks in
function seats(t, p) {
  const g = FRONT[p.kind] || 0, f = foot(t), mid = (n) => [...Array(n).keys()].sort((a, b) => Math.abs(a - (n - 1) / 2) - Math.abs(b - (n - 1) / 2));
  const along = (len) => { const n = Math.max(1, Math.floor(len / (p.w + 10))); return mid(n).map((i) => Math.round((i + 0.5) * len / n - p.w / 2)); };
  const tb = along(f.w).flatMap((o) => [{ x: f.x + o, y: f.y - p.d - g, r: 0 }, { x: f.x + o, y: f.y + f.h + g, r: 2 }]);
  const lr = along(f.h).flatMap((o) => [{ x: f.x - p.d - g, y: f.y + o, r: 3 }, { x: f.x + f.w + g, y: f.y + o, r: 1 }]);
  return f.w >= f.h ? [...tb, ...lr] : [...lr, ...tb];
}

// new items: a work chair goes into the first desk zone without a chair, facing the desk; anything else takes
// the first free spot (10 cm grid, 10 cm gap, clearance kept free) or the corner if the room is full
function place(pl, h) {
  const p = byH(h), it = { uid: rid(), h, x: 0, y: 0, r: 0 };
  if (p.kind === "task" || p.kind === "exec") {
    const desk = pl.items.find((d) => byH(d.h).kind === "desk" && !pl.items.some((c) => isChair(c) && hit(foot(c), zone(d))));
    if (desk) {
      const z = zone(desk); it.r = (desk.r + 2) % 4;
      const f = foot(it); it.x = snap5(z.x + (z.w - f.w) / 2); it.y = snap5(z.y + (z.h - f.h) / 2);
      return it;
    }
  }
  const at = SEAT_AT[p.kind];
  if (at) { // a meeting/lounge chair takes the first free seat round its kind of table
    const taken = [...pl.items.map(foot), ...(pl.cuts || []).map(foot)];
    for (const t of pl.items.filter((o) => byH(o.h).kind === at))
      for (const s of seats(t, p)) { Object.assign(it, s); const f = foot(it); if (inside(f, pl) && !taken.some((b) => hit(f, b))) return it; }
    Object.assign(it, { x: 0, y: 0, r: 0 });
  }
  if (Object.values(SEAT_AT).includes(p.kind)) { // a table chairs gather round starts mid-room, when that spot is free
    const f = foot(it); Object.assign(it, { x: snap5((pl.w - f.w) / 2), y: snap5((pl.d - f.h) / 2) });
    const taken = [...pl.items.flatMap((o) => [foot(o), zone(o)]).filter(Boolean), ...(pl.cuts || []).map(foot)], g = foot(it);
    if (inside(g, pl) && !taken.some((b) => hit(g, b, 10))) return it;
  }
  // 1st pass keeps every pull-out/walk zone clear; a crowded room falls back to any spot where the furniture itself does not touch
  for (const strict of [true, false]) {
    const taken = [...pl.items.flatMap((o) => (strict ? [foot(o), zone(o)] : [foot(o)]).filter(Boolean)), ...(pl.cuts || []).map(foot)];
    for (let y = 0; y <= pl.d; y += 10) for (let x = 0; x <= pl.w; x += 10) {
      Object.assign(it, { x, y });
      const mine = (strict ? [foot(it), zone(it)] : [foot(it)]).filter(Boolean);
      if (mine.every((a) => inside(a, pl)) && !mine.some((a) => taken.some((b) => hit(a, b, strict ? 10 : 0)))) return it;
    }
  }
  return Object.assign(it, { x: 0, y: 0 });
}

// SVG has no text wrapping: split the label into 1–3 lines and pick the split that allows the largest font inside the box
function boxLabel(t, f, max) {
  const words = t.split(/\s+/); let best = null;
  for (let L = 1; L <= Math.min(3, words.length); L++) {
    const target = Math.ceil(t.length / L), lines = [""];
    words.forEach((w) => { const cur = lines[lines.length - 1]; if (cur && (cur + " " + w).length > target && lines.length < L) lines.push(w); else lines[lines.length - 1] = cur ? cur + " " + w : w; });
    const size = Math.min(max, (f.w * 0.88) / (Math.max(...lines.map((l) => l.length)) * 0.56), (f.h * 0.85) / (lines.length * 1.2));
    if (!best || size > best.size) best = { lines, size };
  }
  const { lines, size } = best, y0 = f.h / 2 - ((lines.length - 1) * size * 1.2) / 2 + size * 0.35;
  return `<text font-size="${size}" text-anchor="middle">${lines.map((l, i) => `<tspan x="${f.w / 2}" y="${y0 + i * size * 1.2}">${esc(l)}</tspan>`).join("")}</text>`;
}

function planner(root, current, opts = {}) {
  let pl = planGet(), sel = null, menu = false, fresh = null; // fresh = { uid, t } of the item just added
  const cartMode = !!opts.cart;
  // admin only (prototype: ?admin, theme: inside the theme editor): the plan as room_set metaobject fields
  const admin = !cartMode && new URLSearchParams(location.search).has("admin");
  const roomSet = () => {
    const ex = {}; store("cart").filter((x) => byH(x.h)?.type === "accessory").forEach((x) => (ex[x.h] = (ex[x.h] || 0) + x.qty));
    return { width_cm: pl.w, depth_cm: pl.d, plan: JSON.stringify(pl.items.map((o) => [o.h, Math.round(o.x), Math.round(o.y), o.r || 0])), extras: JSON.stringify(Object.entries(ex)) };
  };
  if (current && !pl.items.length) { pl.items.push(place(pl, current)); planSet(pl); }
  const num = (it) => pl.items.filter((o) => o.h === it.h).indexOf(it) + 1;
  // label: the visitor's own name for the box, else the product name (numbered only when it appears more than once)
  const auto = (it) => byH(it.h).name + (pl.items.filter((o) => o.h === it.h).length > 1 ? ` ${num(it)}` : "");
  const tag = (it) => it.n || auto(it);
  const find = (uid) => [...pl.items, ...pl.cuts].find((x) => x.uid === uid);
  const fitCuts = () => pl.cuts.forEach((c) => { c.w = Math.min(c.w, pl.w); c.d = Math.min(c.d, pl.d); c.x = Math.max(0, Math.min(c.x, pl.w - c.w)); c.y = Math.max(0, Math.min(c.y, pl.d - c.d)); });

  root.innerHTML = `<div class="pl">
    <div class="pl-main">
      <fieldset class="pl-top"><legend>Ruangan</legend>
        <div class="pl-dims"><label class="field"><span>Panjang (cm)</span><input type="number" data-room="w" min="100" max="3000" step="10" inputmode="numeric"></label>
          <label class="field"><span>Lebar (cm)</span><input type="number" data-room="d" min="100" max="3000" step="10" inputmode="numeric"></label>
          <dl class="pl-stats pl-area"></dl></div>
        <div class="pills">${SHAPES.map(([n], i) => `<button type="button" class="pill" data-shape="${i}">${n}</button>`).join("")}<button type="button" class="pill" data-shape="col">+ Kolom / area tertutup</button></div>
      </fieldset>
      <div class="pl-stage"><svg class="pl-svg" role="group" aria-label="Denah ruangan, tampak atas"></svg><ol class="pl-nums"></ol>
        <div class="pl-pop" hidden></div>
        <div class="pl-help"><span>Seret untuk memindahkan · ketuk untuk opsi</span><span class="pl-key"><i class="k-cut"></i>Bukan lantai</span><span class="pl-key"><i class="k-zone"></i>Saran ruang gerak</span></div><button type="button" class="pl-big link-btn">Perbesar denah</button></div>
      <div class="verdict pl-verdict" role="status" aria-live="polite"></div>
    </div>
    <div class="pl-side">
      ${cartMode ? "" : `<div class="pl-tpl"><p class="label">Mulai dari templat</p><div class="pills">${TEMPLATES.map(([n], i) => `<button type="button" class="pill" data-tpl="${i}">${n}</button>`).join("")}</div></div>`}
      <div class="pl-extra" hidden></div>
      ${admin ? `<div class="pl-admin"><p class="label">Admin: salin ke Room set</p>
        ${[["width_cm", "Panjang (cm)"], ["depth_cm", "Lebar (cm)"], ["plan", "Denah"], ["extras", "Barang tambahan"]].map(([k, n]) => `<div class="field"><span>${n} · ${k}</span>
          <span class="pl-copy"><input readonly data-copy="${k}" aria-label="${n}"><button type="button" class="link-btn" data-copy-btn="${k}">Salin</button></span></div>`).join("")}
        <p class="muted pl-admin-cut" hidden>Kolom dan area tertutup tidak ikut tersimpan: set ruangan selalu persegi panjang.</p></div>` : ""}
      <div class="pl-listwrap"><p class="label">${cartMode ? "Belum ada di denah" : "Isi keranjang"}</p><div class="pl-list"></div></div>
      ${cartMode ? "" : `<dl class="pl-stats pl-total"></dl>
      <div class="pl-cta"><button type="button" class="btn" data-pl-to="cart">Lihat keranjang</button>
        <a class="link-btn" href="b2b.html#form">Minta penawaran untuk denah ini</a>
        <button type="button" class="link-btn" data-pl-clear>Kosongkan</button></div>`}
    </div></div>`;
  const svg = $(".pl-svg", root);
  $$("[data-room]", root).forEach((el) => (el.value = pl[el.dataset.room]));

  function issues() {
    const out = [], bad = new Set(), soft = [], warn = new Set();
    const blocked = (r) => pl.cuts.some((c) => hit(r, foot(c)));
    pl.items.forEach((a, i) => {
      if (!inside(foot(a), pl)) { out.push(`${tag(a)} keluar dari ruangan`); bad.add(a.uid); }
      if (blocked(foot(a))) { out.push(`${tag(a)} berada di area tertutup`); bad.add(a.uid); }
      const z = zone(a);
      if (z && (!inside(z, pl) || blocked(z))) { soft.push(`Ruang di depan ${tag(a)} kurang dari ${FRONT[byH(a.h).kind]} cm`); warn.add(a.uid); }
      pl.items.forEach((b, k) => {
        if (k > i && hit(foot(a), foot(b))) { out.push(`${tag(a)} bertumpuk dengan ${tag(b)}`); bad.add(a.uid); bad.add(b.uid); }
        if (k !== i && z && !isChair(b) && hit(z, foot(b))) { soft.push(`Ruang di depan ${tag(a)} terpakai ${tag(b)}`); warn.add(a.uid); }
      });
    });
    return { out, bad, soft, warn };
  }

  // cart mode: boxes on the plan beyond what the cart holds are listed, never silently dropped
  const cartQty = (h) => store("cart").find((x) => x.h === h)?.qty || 0;
  const count = (h) => pl.items.filter((x) => x.h === h).length;
  const full = (h) => cartMode && count(h) >= cartQty(h);
  const row = (p) => {
    const n = count(p.h), q = cartQty(p.h);
    return `<div class="pl-row${p.h === current ? " cur" : ""}">${pimg(p, 120, "48px")}
      <div><span>${p.name}</span><br><span class="muted small">${!cartMode && n >= q ? `${sized(p.h).w} × ${sized(p.h).d} cm · ${rp(p.price)}` : n > q ? `${n} di denah · ${q} di keranjang` : `${n} dari ${q} di denah`}</span></div>
      <span class="stepper"><button type="button" data-pl-del="${p.h}" aria-label="Kurangi ${p.name} dari denah"${n ? "" : " disabled"}>−</button><output>${n}</output><button type="button" data-pl-add="${p.h}" aria-label="Tambah ${p.name} ke denah${cartMode || n < q ? "" : " dan keranjang"}"${full(p.h) ? " disabled" : ""}>+</button></span></div>`;
  };
  // full planner: the cart's floor items follow the plan; the other way round is planFollowCart
  // the plan never holds more than the cart: plan edits only GROW the cart (Duplikat, + when every unit is placed);
  // a box removed from the drawing stays in the cart ("1 dari 2 di denah"). Templates and Kosongkan set it exactly.
  let exact = false;
  const syncCart = () => {
    const n = {}; pl.items.forEach((x) => (n[x.h] = (n[x.h] || 0) + 1));
    const w = {}; PRODUCTS.filter(floorItem).forEach(({ h }) => (w[h] = exact ? n[h] || 0 : Math.max(n[h] || 0, cartQty(h))));
    exact = false;
    const diff = Object.keys(w).filter((h) => w[h] !== cartQty(h));
    if (!diff.length) return;
    const moved = diff.reduce((a, h) => a + Math.abs(w[h] - cartQty(h)), 0);
    pl.seen = { ...pl.seen }; diff.forEach((h) => (pl.seen[h] = w[h])); planSet(pl); // first, so counts() → planFollowCart finds nothing to follow
    store("cart", (l) => { diff.forEach((h) => { const i = l.find((x) => x.h === h); if (!w[h]) l = l.filter((x) => x.h !== h); else if (i) i.qty = w[h]; else l.push({ h, qty: w[h] }); }); return l; });
    counts();
    // a template or Kosongkan moves many items at once: say so (a single + / − shows in the list and header already)
    if (moved > 1) toast(`${((t) => (t ? `Keranjang diperbarui: ${t} item` : "Keranjang dikosongkan"))(store("cart").reduce((a, x) => a + x.qty, 0))} · <button type="button" class="link-btn" data-open="cart">Lihat</button>`);
  };
  // the cart's accessories (lamps…): listed so the list shows the whole cart; read-only (they are not on the plan)
  const acc = () => (cartMode ? [] : store("cart").filter((x) => byH(x.h) && !floorItem(byH(x.h))));
  const accRow = (x) => { const p = byH(x.h); return `<div class="pl-row">${pimg(p, 120, "48px")}<div><span>${p.name}</span><br><span class="muted small">Aksesori · tidak ditata di denah</span></div>
      <span class="small">${x.qty} ×</span></div>`; };
  if (!cartMode) document.addEventListener("storechange", () => draw(true)); // an accessory changed in the cart
  let listSig = "";
  const extras = () => PRODUCTS.map((p) => [p, pl.items.filter((x) => x.h === p.h).length - cartQty(p.h)]).filter(([, n]) => n > 0);

  function draw(quiet) {
    if (!quiet && !cartMode) syncCart(); // first, so the list below shows the cart as it now is
    const W = pl.w, D = pl.d, fs = Math.max(W, D) / 42, pad = fs * 3, { out, bad, soft, warn } = issues();
    svg.setAttribute("viewBox", `${-pad} ${-pad} ${W + pad * 2} ${D + pad * 2.6}`);
    let s = "";
    for (let x = 50; x < W; x += 50) s += `<path class="pl-grid" d="M${x} 0V${D}"/>`;
    for (let y = 50; y < D; y += 50) s += `<path class="pl-grid" d="M0 ${y}H${W}"/>`;
    s += `<defs><pattern id="pl-hatch" width="${fs}" height="${fs}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="h-bg" width="${fs}" height="${fs}"/><path class="h-ln" d="M0 0V${fs}" stroke-width="${fs * 0.14}"/></pattern></defs>`;
    s += `<rect class="pl-room" width="${W}" height="${D}"/>`;
    pl.cuts.forEach((c) => (s += `<g class="pl-cut${sel === c.uid ? " sel" : ""}" data-uid="${c.uid}" tabindex="0" role="button" aria-haspopup="dialog"
      aria-label="Area tertutup ${c.w} × ${c.d} cm, posisi ${c.x}, ${c.y} cm" transform="translate(${c.x} ${c.y})"><rect class="body" width="${c.w}" height="${c.d}"/></g>`));
    s += `<text x="${W / 2}" y="${-fs * 0.9}" font-size="${fs}" text-anchor="middle">${W} cm</text>`;
    s += `<text transform="translate(${-fs * 0.9} ${D / 2}) rotate(-90)" font-size="${fs}" text-anchor="middle">${D} cm</text>`;
    s += `<path class="pl-scale" d="M0 ${D + fs * 1.6}h100"/><text x="106" y="${D + fs * 1.95}" font-size="${fs * 0.8}">1 m</text>`;
    pl.items.forEach((it) => { const z = zone(it); if (z) s += `<rect class="pl-zone${warn.has(it.uid) ? " warn" : ""}" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}"/>`; });
    const kinds = [...new Set(pl.items.map((o) => o.h))]; // phones: names do not fit, so one number per product, named in .pl-nums
    pl.items.forEach((it) => {
      const p = byH(it.h), f = foot(it);
      s += `<g class="pl-item ${p.type}${bad.has(it.uid) ? " bad" : ""}${sel === it.uid ? " sel" : ""}${fresh?.uid === it.uid && performance.now() - fresh.t < 1400 ? `" style="--t:${fresh.t - performance.now()}ms` : ""}" data-uid="${it.uid}" tabindex="0" role="button" aria-haspopup="dialog"
        aria-label="${esc(tag(it))}, ${p.name}, posisi ${it.x}, ${it.y} cm${it.r ? `, diputar ${it.r * 90}°` : ""}" transform="translate(${f.x} ${f.y})"${it.c ? ` style="--c:${it.c}"` : ""}>
        <rect class="body" width="${f.w}" height="${f.h}"/>
        ${boxLabel(tag(it), f, fs * 0.7)}<text class="pl-no" font-size="${Math.min(f.w * 0.9, f.h * 0.6)}" x="${f.w / 2}" y="${f.h / 2 + Math.min(f.w * 0.9, f.h * 0.6) * 0.35}" text-anchor="middle">${kinds.indexOf(it.h) + 1}</text></g>`;
    });
    svg.innerHTML = s;
    $(".pl-nums", root).innerHTML = kinds.map((h, i) => `<li><b>${i + 1}</b>${esc(byH(h).name)} × ${count(h)}</li>`).join("");

    // side panel
    const shown = PRODUCTS.filter((p) => floorItem(p) && (!cartMode || count(p.h) < cartQty(p.h)));
    $(".pl-listwrap", root).hidden = cartMode && !shown.length;
    const sig = shown.map((p) => `${p.h}${count(p.h)}/${cartQty(p.h)}`).join() + acc().map((x) => x.h + x.qty).join();
    if (sig !== listSig) { // rebuild only when a count changes, and keep keyboard focus on the same stepper
      listSig = sig;
      const f = document.activeElement?.closest?.(".pl-list button"), key = f && (f.dataset.plAdd ? `[data-pl-add="${f.dataset.plAdd}"]` : `[data-pl-del="${f.dataset.plDel}"]`);
      // full planner: the list IS the cart. Floor items (on the plan) first, then accessories, which are not placed
      const rows = cartMode ? shown : shown.filter((p) => count(p.h) || cartQty(p.h));
      const at = (h) => { const i = store("cart").findIndex((x) => x.h === h); return i < 0 ? Infinity : i; }; // list in cart order, accessories in their place
      $(".pl-list", root).innerHTML = [...rows.map((p) => [at(p.h), row(p)]), ...acc().map((x) => [at(x.h), accRow(x)])].sort((a, b) => a[0] - b[0]).map((r) => r[1]).join("")
        || `<p class="muted small">${cartMode ? "Keranjang kosong. Tambahkan produk ke keranjang untuk menatanya di sini." : `Keranjang masih kosong. Pilih templat, atau tambahkan produk dari <a href="shop.html">halaman produk</a>.`}</p>`;
      if (key) $(key, root)?.focus();
    }
    // ponytail: overlapping blocked areas are subtracted twice; fine for a planning aid
    const area = (W * D - pl.cuts.reduce((a, c) => a + c.w * c.d, 0)) / 1e4;
    const total = store("cart").reduce((a, x) => a + (byH(x.h)?.price || 0) * x.qty, 0); // the cart's, not the boxes' (a box can be off the plan)
    const stat = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
    $(".pl-area", root).innerHTML = stat("Luas lantai", `${area.toLocaleString("id-ID", { maximumFractionDigits: 1 })} m²`);
    if ($(".pl-total", root)) $(".pl-total", root).innerHTML = stat("Total keranjang", rp(total));
    // empty cart: no "Rp 0" total and no button to an empty drawer (prices are never 0, so total 0 = empty cart)
    $$(".pl-total, [data-pl-to]", root).forEach((el) => (el.hidden = !total));
    $$(".pl-cta a, [data-pl-clear]", root).forEach((el) => (el.hidden = !pl.items.length)); // no quote for an empty plan, nothing to empty
    const v = $(".pl-verdict", root);
    const li = (l, n) => `<ul>${l.slice(0, n).map((t) => `<li>${t}</li>`).join("")}</ul>`;
    const tips = cartMode ? [] : soft; // the cart panel reports only real problems (overlap, outside the room)
    v.className = "verdict pl-verdict" + (out.length ? " bad" : tips.length ? " warn" : "");
    v.innerHTML = !pl.items.length ? (cartMode ? "Denah kosong. Tambahkan produk ke keranjang." : "Denah kosong. Tambahkan produk atau mulai dari templat.")
      : (out.length ? `<b>${out.length} hal perlu diperiksa</b>${li(out, 6)}` : `<b>Semua ${pl.items.length} item muat.</b>`)
        + (tips.length ? `<p class="small" style="margin:8px 0 0">Saran ruang gerak (boleh diabaikan):</p>${li(tips, 4)}` : "");
    const it = menu && find(sel), pop = $(".pl-pop", root);
    pop.hidden = !it;
    if (it) {
      const p = byH(it.h), g = svg.querySelector(`[data-uid="${it.uid}"]`).getBoundingClientRect(), st = pop.parentElement.getBoundingClientRect();
      pop.innerHTML = !p ? `<p><b>Area tertutup</b><br><span class="muted small">Dinding, kolom atau ruang lain. Seret untuk memindahkan.</span></p>
        <div class="pl-2"><label class="field"><span>Panjang (cm)</span><input type="number" data-cut="w" min="10" max="${pl.w}" step="5" inputmode="numeric" value="${it.w}"></label>
        <label class="field"><span>Lebar (cm)</span><input type="number" data-cut="d" min="10" max="${pl.d}" step="5" inputmode="numeric" value="${it.d}"></label></div>
        <div class="pl-pop-act"><button type="button" data-act="r">Putar 90°</button><button type="button" data-act="x">Hapus</button></div>` : `<p><b>${p.name}</b><br><span class="muted small">${foot(it).w} × ${foot(it).h} cm</span></p>
        <label class="field pl-name"><span>Label</span><input type="text" data-name maxlength="40" value="${esc(tag(it))}" placeholder="${esc(auto(it))}"></label>
        <div class="pl-sw">${SWATCH.map(([n, c]) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="Warna ${n}" aria-pressed="${it.c === c}"></button>`).join("")}</div>
        <div class="pl-pop-act"><button type="button" data-act="r">Putar 90°</button><button type="button" data-act="d"${full(it.h) ? " disabled" : ""}>Duplikat</button><button type="button" data-act="x">Hapus</button></div>`;
      const below = g.bottom - st.top + 8, h = pop.offsetHeight;
      pop.style.left = Math.max(0, Math.min(st.width - pop.offsetWidth, g.left - st.left + g.width / 2 - pop.offsetWidth / 2)) + "px";
      pop.style.top = (below + h > st.height && g.top - st.top > h + 8 ? g.top - st.top - h - 8 : below) + "px";
    }
    if (cartMode) {
      const ex = extras(), box = $(".pl-extra", root);
      box.hidden = !ex.length;
      box.innerHTML = ex.length ? `<p>Ada di denah, belum di keranjang: ${ex.map(([p, n]) => `${n} × ${p.name}`).join(", ")}.</p>
        <div><button type="button" class="link-btn" data-extra="add">Tambahkan ke keranjang</button><button type="button" class="link-btn" data-extra="drop">Hapus dari denah</button></div>` : "";
    }
    if (admin) { const v = roomSet(); $$("[data-copy]", root).forEach((el) => (el.value = v[el.dataset.copy])); $(".pl-admin-cut", root).hidden = !pl.cuts.length; }
    if (!quiet) { planSet(pl); document.dispatchEvent(new CustomEvent("planchange", { detail: root })); }
  }
  // another planner on the page (product page, cart panel) changed the plan: pick it up without echoing it back
  document.addEventListener("planchange", (e) => {
    if (e.detail === root) return;
    pl = planGet(); sel = null; menu = false;
    $$("[data-room]", root).forEach((el) => (el.value = pl[el.dataset.room]));
    draw(true);
  });
  const redraw = (focus) => { draw(); if (focus && sel) svg.querySelector(`[data-uid="${sel}"]`)?.focus(); };

  const act = (a, it) => {
    if (!it) return;
    if (a === "r" && !it.h) { [it.w, it.d] = [it.d, it.w]; fitCuts(); return; }
    if (a === "d" && !it.h) return;
    if (a === "r") { const c = foot(it); it.r = (it.r + 1) % 4; const n = foot(it); it.x = snap5(c.x + (c.w - n.w) / 2); it.y = snap5(c.y + (c.h - n.h) / 2); }
    if (a === "d" && full(it.h)) return;
    if (a === "d") { const c = place(pl, it.h); c.c = it.c; pl.items.push(c); sel = c.uid; }
    if (a === "x") { pl.items = pl.items.filter((o) => o !== it); pl.cuts = pl.cuts.filter((o) => o !== it); sel = null; menu = false; if (it.h) toast(`${byH(it.h).name} dihapus dari denah · tetap di keranjang`); }
  };

  // drag = move; a tap without movement opens the item menu (mouse and touch alike)
  let drag = null;
  const pt = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  svg.addEventListener("pointerdown", (e) => {
    const g = e.target.closest("[data-uid]"), it = g && find(g.dataset.uid);
    if (!it) { sel = null; menu = false; draw(); return; }
    const q = pt(e);
    drag = { it, dx: q.x - it.x, dy: q.y - it.y, sx: e.clientX, sy: e.clientY, moved: false, open: menu && sel === it.uid };
    svg.setPointerCapture(e.pointerId); e.preventDefault();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag || (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6)) return;
    if (!drag.moved) { drag.moved = true; sel = drag.it.uid; menu = false; }
    const q = pt(e), f = foot(drag.it);
    drag.it.x = Math.max(0, Math.min(Math.max(0, pl.w - f.w), snap5(q.x - drag.dx)));
    drag.it.y = Math.max(0, Math.min(Math.max(0, pl.d - f.h), snap5(q.y - drag.dy)));
    draw();
  });
  const end = () => { if (!drag) return; menu = !drag.moved && !drag.open; sel = drag.it.uid; drag = null; redraw(true); };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  document.addEventListener("pointerdown", (e) => { if (menu && !e.target.closest(".pl-stage")) { menu = false; draw(); } });
  root.addEventListener("click", (e) => { // phones: Perbesar = the plan full screen; Selesai = back to the pinned overview
    const b = e.target.closest(".pl-big"); if (!b) return;
    const on = b.closest(".pl-stage").classList.toggle("big"); b.textContent = on ? "Selesai" : "Perbesar denah"; document.body.classList.toggle("locked", on);
  });
  svg.addEventListener("keydown", (e) => {
    const it = find(e.target.closest("[data-uid]")?.dataset.uid);
    if (!it) return;
    sel = it.uid;
    const st = e.shiftKey ? 25 : 5, mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
    if (mv) { it.x += mv[0]; it.y += mv[1]; menu = false; }
    else if (e.key === "Enter" || e.key === " ") menu = !menu;
    else if (e.key === "Escape") menu = false;
    else if (e.key === "Delete" || e.key === "Backspace") act("x", it);
    else return;
    e.preventDefault(); redraw(true);
  });

  // rename commits on Enter / leaving the field, so the menu isn't rebuilt under the cursor while typing; empty = back to the product name
  root.addEventListener("change", (e) => {
    const k = e.target.dataset.cut, c = k && find(sel);
    if (c) { c[k] = Math.max(10, snap5(+e.target.value || 10)); fitCuts(); draw(); return; }
    const it = e.target.matches("[data-name]") && pl.items.find((x) => x.uid === sel); if (!it) return;
    const v = e.target.value.trim(); it.n = v && v !== auto(it) ? v : undefined; draw();
  });
  root.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("[data-name], [data-cut]")) e.target.blur(); });
  root.addEventListener("input", (e) => {
    const k = e.target.dataset.room;
    if (k && +e.target.value >= 100) { pl[k] = Math.min(3000, Math.round(+e.target.value)); fitCuts(); draw(); }
  });
  root.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.copyBtn) { // clipboard API first; execCommand for the theme editor's iframe, else the text stays selected for Ctrl+C
      const inp = $(`[data-copy="${b.dataset.copyBtn}"]`, root); inp.value = roomSet()[b.dataset.copyBtn]; inp.select();
      const ok = await navigator.clipboard?.writeText(inp.value).then(() => true, () => false) || document.execCommand("copy");
      b.textContent = ok ? "Tersalin ✓" : "Tekan Ctrl+C"; setTimeout(() => (b.textContent = "Salin"), 1600); return;
    }
    const d = b.dataset, it = find(sel);
    if (d.shape === "col") { const c = { uid: rid(), x: snap5(pl.w / 2 - 20), y: snap5(pl.d / 2 - 20), w: 40, d: 40 }; pl.cuts.push(c); sel = c.uid; menu = true; }
    else if (d.shape) { pl.cuts = SHAPES[d.shape][1](pl.w, pl.d).map(([x, y, w, dd]) => ({ uid: rid(), x, y, w, d: dd })); sel = null; menu = false; }
    if (d.tpl) {
      const [, w, dd, hs] = TEMPLATES[d.tpl];
      if (pl.items.length && !confirm("Ganti denah dan isi keranjang dengan templat?")) return;
      exact = true; Object.assign(pl, { w, d: dd, items: [], cuts: [] }); [...hs].sort((a, b) => isChair({ h: a }) - isChair({ h: b })).forEach((h) => pl.items.push(place(pl, h))); /* tables first, so chairs can sit round them */ sel = null;
      $$("[data-room]", root).forEach((el) => (el.value = pl[el.dataset.room]));
    }
    if (d.plAdd && !full(d.plAdd)) { const n = place(pl, d.plAdd); pl.items.push(n); sel = n.uid; menu = false; fresh = { uid: n.uid, t: performance.now() }; }
    if (d.extra === "drop") extras().forEach(([p, n]) => pl.items.filter((x) => x.h === p.h).slice(-n).forEach((x) => (pl.items = pl.items.filter((o) => o !== x))));
    if (d.extra === "add") { // the boxes already exist: mark those units as followed first, so the cart change doesn't place them twice
      const ex = extras(); ex.forEach(([p, n]) => (pl.seen = { ...pl.seen, [p.h]: cartQty(p.h) + n })); planSet(pl);
      ex.forEach(([p, n]) => addTo("cart", p.h, n));
    }
    if (d.plDel) { const last = pl.items.filter((x) => x.h === d.plDel).pop(); if (last) act("x", last); }
    if (d.act) act(d.act, it);
    if (d.c && it) it.c = d.c;
    if (d.plTo) openDrawer(d.plTo, b); // the cart already holds the plan
    if (d.plClear !== undefined && pl.items.length && confirm(cartMode ? "Kosongkan denah?" : "Kosongkan denah? Meja dan kursinya juga dihapus dari keranjang.")) { pl.items = []; sel = null; exact = !cartMode; }
    draw();
  });
  draw();
}

/* variants: colour + any extra option (Shopify: product options/variants; na = combinations not for sale) */
const variantOpts = (p) => [{ name: "Warna", vals: p.colors.map(([n, hex]) => ({ n, hex })) }, ...(p.opts || [])];
const variantOk = (p, x) => !(p.na || []).includes(x.join(" / "));
const optsHTML = (p, sel, data = "") => variantOpts(p).map((o, i) => `<div class="vopt"><p class="sw-label">${o.name}: <b>${sel[i]}${variantOk(p, sel) ? "" : " · tidak tersedia"}</b></p>
  <div class="${o.vals[0].hex ? "swatches" : "opt-pills"}" role="radiogroup" aria-label="${o.name}">${o.vals.map((v) => {
    const na = !variantOk(p, sel.map((x, j) => (j === i ? v.n : x)));
    return `<button type="button" role="radio" aria-checked="${sel[i] === v.n}" data-o="${i}" data-v="${esc(v.n)}"${data}${na ? ' class="na" title="Tidak tersedia"' : ""}${v.hex ? ` aria-label="${v.n}${na ? " (tidak tersedia)" : ""}" style="--c:${v.hex}">` : `>${v.n}`}</button>`; }).join("")}</div></div>`).join("");

/* --- recommender (Product Finder) ---
   Fit data lives on each product (Shopify metafields): finder.slot / finder.style / finder.rank, plus the height
   range (min/max), user heights (userMin/userMax), sit-stand (adj) and width. A product without finder.slot is
   ignored. The only rules in code are this table, to be signed off once by Rexus: */
const WIDTH = { laptop: 100, one: 120, two: 140 }; // desk width (cm) each setup needs; body ratios: ergo()
const SIT_STAND_FROM = ["mid", "long"];              // working hours that make sit-stand the first choice
const STYLE_TXT = { mesh: ["Mesh", "Sejuk dan ringan untuk kerja seharian"], kulit: ["Kulit", "Klasik, berkesan eksekutif"], kain: ["Kain", "Lembut dan hangat"] };
const LBL = { what: { set: "Set lengkap", chair: "Kursi saja", desk: "Meja saja" }, hours: { short: "< 4 jam", mid: "4–8 jam", long: "> 8 jam" },
  setup: { laptop: "Laptop", one: "1 monitor", two: "2+ monitor" } };
const byRank = (x, y) => (x.finder.rank ?? 99) - (y.finder.rank ?? 99) || x.price - y.price;
const slotPool = (slot) => PRODUCTS.filter((p) => p.finder?.slot === slot).sort(byRank);
// variant-level fit: a size option whose values carry w/d -> the smallest that is wide enough, else the widest
const deskSize = (p, need) => {
  const v = (p.opts || []).flatMap((o) => o.vals).filter((x) => x.w);
  return v.length ? v.find((x) => x.w >= need) || v.at(-1) : { w: p.w, d: p.d };
};
// first colour (+ size) that is for sale, as the cart line label
const priceHTML = (p) => `${rp(p.price)}${p.was > p.price ? ` <s>${rp(p.was)}</s>` : ""}`; // was = Shopify compare_at_price
const finderVariant = (p, size) => {
  const combos = variantOpts(p).reduce((acc, o) => acc.flatMap((c) => (o.vals.includes(size) ? [size] : o.vals).map((v) => [...c, v.n])), [[]]);
  return (combos.find((c) => variantOk(p, c)) || combos[0]).join(" / ");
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
// r = the recommended seat / desk heights (result); without it, the ideal heights for this user.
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

function recommend(a, edit, restart) {
  const { H, e, wantAdj, need, desks, chairs } = finderPick(a), wantChair = a.what !== "desk", wantDesk = a.what !== "chair";
  const pick = { desk: 0, chair: 0 }, vs = {}, clamp = (v, p) => Math.min(p.max, Math.max(p.min, v));
  const styleTxt = (k) => (STYLE_TXT[k]?.[0] || k).toLowerCase();
  let n = 1;

  const why = (p) => {
    if (p.finder.slot === "desk") {
      const z = (p.opts || []).flatMap((o) => o.vals).find((v) => v.w && vs[p.h]?.includes(v.n)) || deskSize(p, need);
      return [p.adj ? (wantAdj ? `Anda bekerja ${{ short: "kurang dari 4 jam", mid: "4–8 jam", long: "lebih dari 8 jam" }[a.hours]} sehari: bergantian duduk (≈${e.seated} cm) dan berdiri (≈${e.standing} cm) mengurangi pegal` : `Rentang ${p.min}–${p.max} cm mencakup tinggi duduk (≈${e.seated} cm) dan berdiri (≈${e.standing} cm) Anda`) : `Tinggi ${p.min} cm sesuai tinggi duduk ideal Anda (≈${e.seated} cm)`,
        `Lebar ${z.w} cm${z.w >= need ? `, cukup untuk ${LBL.setup[a.setup].toLowerCase()}` : `: sempit untuk ${LBL.setup[a.setup].toLowerCase()}`}`];
    }
    return [`Untuk tinggi badan ${p.userMin}–${p.userMax} cm`,
      e.seat < p.min ? `Dudukan terendah ${p.min} cm sedikit di atas ideal Anda (≈${e.seat} cm): tambahkan sandaran kaki` : `Dudukan ${p.min}–${p.max} cm mencakup tinggi ideal Anda (≈${e.seat} cm)`,
      ...(a.style && p.finder.style !== a.style ? [chairs.some((c) => c.finder.style === a.style) ? `Pilihan lain: kursi ${styleTxt(p.finder.style)}` : `Belum ada kursi ${styleTxt(a.style)} untuk tinggi ini`] : [])];
  };

  const render = () => {
    const desk = desks[pick.desk], chair = chairs[pick.chair], items = [desk, chair].filter(Boolean), total = items.reduce((s, p) => s + p.price, 0) * n;
    for (const p of items) vs[p.h] ??= finderVariant(p, p.opts && deskSize(p, need)).split(" / ");
    const ok = items.every((p) => variantOk(p, vs[p.h]));
    const slot = (p, label, key, pool) => `<article class="rec"><span class="label">${label}</span><a class="rec-img" href="product.html?p=${p.h}&h=${H}">${pimg(p, 600, "(max-width: 900px) 100vw, 30vw", vpic(p, vs[p.h].join(" / ")))}</a>
      <h3>${p.name}</h3><span>${priceHTML(p)}</span><ul>${why(p).map((r) => `<li>${r}</li>`).join("")}</ul>
      <div class="rec-opts">${optsHTML(p, vs[p.h], ` data-h="${p.h}"`)}</div>
      <div class="rec-act"><a class="link" href="product.html?p=${p.h}&h=${H}">Lihat detail</a>${pool.length > 1 ? `<button type="button" class="link-btn" data-alt="${key}">Alternatif (${pick[key] + 1}/${pool.length})</button>` : ""}</div></article>`;
    const asked = ["what", "height", ...(wantDesk ? ["hours", "setup"] : []), ...(wantChair ? ["style"] : [])];
    const chip = (k) => (k === "height" ? `${H} cm` : k === "style" ? `Kursi ${styleTxt(a.style)}` : LBL[k][a[k]]);
    const missing = [wantDesk && !desk && "meja", wantChair && !chair && "kursi kerja"].filter(Boolean).join(" dan ");
    $("#result").innerHTML = `<div class="fx-rhead"><div><p class="fx-count">Rekomendasi</p><h2>${desk && chair ? "Set kerja Anda." : chair ? "Kursi untuk Anda." : desk ? "Meja untuk Anda." : "Belum ada yang pas."}</h2>
        <div class="answers" aria-label="Jawaban Anda">${asked.map((k) => `<button type="button" data-edit="${k}">${chip(k)} <span>ubah</span></button>`).join("")}</div></div>
        <button class="link-btn" type="button" data-restart>Mulai ulang</button></div>
      <div class="fx-rbody"><figure class="fx-vis" aria-hidden="true">${sideView(a, { seat: chair ? clamp(e.seat, chair) : e.seat, desk: desk ? clamp(e.seated, desk) : e.seated, adj: desk?.adj })}</figure>
        <div class="results">${desk ? slot(desk, "Meja", "desk", desks) : ""}${chair ? slot(chair, "Kursi", "chair", chairs) : ""}</div></div>
      ${missing ? `<p class="notice">Belum ada ${missing} Nera yang pas untuk tinggi ${H} cm. Tim kami bisa membantu memilih: <a href="contact.html">hubungi kami</a>.</p>` : ""}
      ${items.length ? `<div class="bundle"><div><span class="label">Total${n > 1 ? `, ${n} set` : ""}</span><b>${rp(total)}</b><span class="muted small">Ongkir dihitung saat checkout.</span></div>
        <div class="fx-n"><span>Jumlah set</span><span class="stepper"><button type="button" data-n="-1" aria-label="Kurangi jumlah set"${n > 1 ? "" : " disabled"}>−</button><output>${n}</output><button type="button" data-n="1" aria-label="Tambah jumlah set">+</button></span></div>
        <div class="cta"><button type="button" class="btn" data-add="cart"${ok ? "" : " disabled"}>${ok ? `Tambah ${items.length > 1 ? "semua " : ""}ke keranjang` : "Kombinasi tidak tersedia"}</button>${n >= 5 ? `<a class="link" href="b2b.html?from=finder&hs=${items.map((p) => p.h)}&n=${n}#form">Minta penawaran harga volume</a>` : ""}</div></div>` : ""}`;
  };
  $("#result").onclick = (ev) => {
    const t = ev.target.closest("button"); if (!t) return;
    if (t.dataset.o) { vs[t.dataset.h][+t.dataset.o] = t.dataset.v; render(); $(`#result [data-h="${t.dataset.h}"][data-o="${t.dataset.o}"][aria-checked="true"]`)?.focus(); }
    if (t.dataset.alt) { const pool = t.dataset.alt === "desk" ? desks : chairs; pick[t.dataset.alt] = (pick[t.dataset.alt] + 1) % pool.length; render(); }
    if (t.dataset.n) { n = Math.max(1, n + +t.dataset.n); render(); $(`#result [data-n="${t.dataset.n}"]`)?.focus(); }
    if (t.dataset.edit) edit(t.dataset.edit);
    if (t.dataset.restart !== undefined) restart();
    if (t.dataset.add) {
      const desk = desks[pick.desk], chair = chairs[pick.chair];
      for (const p of [desk, chair]) if (p) addTo("cart", p.h, n, vs[p.h].join(" / "));
      openDrawer("cart", t);
    }
  };
  render();
  $("#finder").hidden = true; $("#result").hidden = false;
  scrollTo({ top: 0 }); $("#result").focus({ preventScroll: true });
}

header();
counts();
document.addEventListener("prerenderingchange", counts); // speculation rules prerender pages; refresh cart/quote counts on activation
pages[document.body.dataset.page]?.();
paintScenes();

const optical = () => $$(".series-name").forEach((el) => {
  const cs = getComputedStyle(el), c = document.createElement("canvas").getContext("2d");
  c.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  el.style.marginLeft = `${c.measureText(el.textContent).actualBoundingBoxLeft / parseFloat(cs.fontSize)}em`;
});
optical();
document.fonts?.ready.then(optical);

// the page shows at once on a neutral tone; each photo fades in once fully loaded (CSS [data-fade].in); ones already in cache show without a fade
const loaded = (i) => { i.classList.add("in"); LOADED.add(i.getAttribute("src")); };
document.addEventListener("load", (e) => e.target.tagName === "IMG" && loaded(e.target), true);
$$("img").forEach((i) => i.complete && i.naturalWidth && (i.removeAttribute("data-fade"), loaded(i)));
// the photo clicked on the way to a collection morphs into its hero (cross-document view transition).
// One name per page: the clicked photo takes it, this page's own hero gives it up.
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="collection.html"]'), img = a && (a.querySelector("img") || a.closest(".hero")?.querySelector("img"));
  if (!img) return;
  $$(".k-hero img").forEach((i) => (i.style.viewTransitionName = "none"));
  img.style.viewTransitionName = "k-hero";
});
addEventListener("pageshow", () => $$("img").forEach((i) => (i.style.viewTransitionName = ""))); // back/forward cache
// back to top: past 1.5 screens, shown while scrolling UP or at the footer, so reading down never puts it over content
// (html scroll-behavior makes the trip smooth)
const toTop = $(".to-top");
if (toTop) {
  let lastY = scrollY;
  const t = () => {
    const y = scrollY, atEnd = y + innerHeight >= document.documentElement.scrollHeight - 240;
    if (Math.abs(y - lastY) < 8 && !atEnd) return; // ignore jitter
    toTop.classList.toggle("on", y > innerHeight * 1.5 && (y < lastY || atEnd));
    lastY = y;
  };
  addEventListener("scroll", t, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0 }));
}
