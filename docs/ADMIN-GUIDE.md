# Panduan admin Nera — mengelola konten di Shopify (draf v2, 2026-12-11)

> **Sebagian sudah tidak berlaku sejak 2026-12-30.** NERA kini fokus pada tiga kursi dan temanya dibangun ulang.
> Bagian tentang seri, set ruangan, perencana ruang dan ukuran meja tidak berlaku lagi. Acuan terbaru:
> [CONTENT-MODEL.md](CONTENT-MODEL.md) v3.

Untuk tim Rexus yang mengisi dan merawat isi situs Nera setelah peluncuran.
Nama field mengikuti `docs/CONTENT-MODEL.md`; jika keduanya berbeda, CONTENT-MODEL yang benar.

> **Status: draf.** Tema belum dibangun dan toko Shopify belum ada. Langkah di sini adalah rancangan,
> dan baru final setelah dicoba di toko dev (fase 1). Label menu ditulis dalam bahasa Inggris
> seperti di admin Shopify. Jika admin diatur ke Bahasa Indonesia, labelnya bisa sedikit berbeda.

---

## Bagian A. Rencana

### A1. Siapa mengerjakan apa

| Peran | Siapa | Tugas |
|---|---|---|
| Admin produk | Rexus | produk, harga, stok, ukuran, foto, dokumen |
| Admin konten | Rexus | beranda, koleksi, set ruangan, promo, menu, formulir |
| Pengembang | tim Nera | tema, aturan rekomendasi, perencana, perbaikan bug |

Satu orang boleh memegang dua peran admin. Akun staf dibuat oleh pemilik toko (Rexus) di
**Settings › Users**, dengan izin sebatas yang dibutuhkan.

### A2. Jadwal

| Kapan | Apa | Hasil |
|---|---|---|
| Fase 1 (14–23 Des) | Pengembang membuat definisi metafield dan metaobject di toko dev | semua field di Bagian B sudah ada di admin |
| Fase 2 | Rexus mengisi data produk (lihat A3). Pengembang menguji panduan ini di toko dev dan memperbaikinya | panduan v2, sudah teruji |
| Sebelum peluncuran | Pelatihan admin, sekitar 2 jam, langsung di toko dev | setiap admin sudah sekali menambah produk dan mengganti promo sendiri |
| Masa garansi (14 hari) | Admin bekerja sendiri, pengembang siaga | daftar pertanyaan → bagian FAQ panduan ini |

### A3. Data yang harus disiapkan Rexus sebelum peluncuran

Tanpa data ini, fitur terkait tidak tampil. Fitur tidak rusak, hanya tersembunyi.

- [ ] Untuk setiap produk: lebar × dalam (cm), tinggi min–maks (cm), dan untuk kursi rentang tinggi badan pengguna. Tanpa ini, perencana ruang, gambar ukuran dan Rekomendasi Produk tidak bisa memakai produk tersebut.
- [ ] Untuk setiap produk: foto packshot dan foto suasana, milik Rexus (foto demo dari Unsplash harus diganti semua).
- [ ] PDF buku manual dan panduan perakitan (opsional per produk).
- [ ] Teks tagline, pernyataan, dan cerita per produk. Teks di prototipe masih draf.
- [ ] Daftar seri/koleksi dengan foto kampanye.
- [ ] Foto ruangan nyata untuk set ruangan (Inspirasi).
- [ ] File 3D (GLB + USDZ). Opsional, fase 2.
- [ ] Video (opsional per produk). Film promosi: unggah ke Media produk atau tempel tautan YouTube; video pertama tampil sebagai bagian "Film", judulnya diambil dari teks alt video. Video latar hero: klip pendek tanpa suara (6–15 detik) di metafield `hero_video`. Semua video diputar tanpa suara; pengunjung menyalakan suara sendiri.

---

## Bagian B. Peta: apa diubah di mana

| Yang ingin diubah | Tempatnya di admin |
|---|---|
| Nama, harga, harga coret, stok, foto, varian warna/ukuran | **Products** › pilih produk |
| Ukuran, tinggi, data rekomendasi, spesifikasi, dokumen | **Products** › pilih produk › bagian **Metafields** di bawah halaman |
| Seri (Lumo, Orbe…), ruang (Area kerja…), kategori | **Products › Collections** |
| Set ruangan (halaman Inspirasi dan halaman ruangan) | **Content › Metaobjects › Room set** |
| Langkah cerita produk | **Content › Metaobjects › Story step** |
| Bar promo, beranda, tombol dan teks halaman, field formulir B2B, templat perencana | **Online Store › Themes › Customize** |
| Menu atas dan bawah | **Online Store › Navigation** |
| Filter di halaman produk | aplikasi **Search & Discovery** |
| Pembayaran, ongkir | **Settings › Payments** (Xendit), **Settings › Shipping and delivery** (Biteship) |

---

## Bagian C. Tugas rutin

### C1. Menambah produk baru

1. **Products › Add product.** Isi judul, deskripsi, harga, foto (foto pertama = packshot latar polos).
2. Varian: buat opsi **Warna**. Jika ukurannya berbeda-beda, tambahkan juga opsi **Ukuran**.
3. Di **Metafields** (bawah halaman), isi sesuai jenisnya:

| Field | Kursi | Meja | Lainnya |
|---|---|---|---|
| Jenis (`kind`) | task / exec / meeting / lounge | desk / table | coffee / storage / lamp |
| Lebar, dalam (cm) | ✔ | ✔ | ✔ (kecuali lampu) |
| Tinggi min / maks (cm) | tinggi dudukan | tinggi permukaan | tinggi barang |
| Bisa diatur tingginya | — | ✔ jika elektrik | — |
| Tinggi badan pengguna min / maks | ✔ | — | — |
| Rekomendasi: slot | chair | desk | kosongkan |
| Rekomendasi: gaya | mesh / kulit / kain | — | — |
| Rekomendasi: urutan | 1 = dipilih pertama | 1 = dipilih pertama | — |
| Tagline, pernyataan, catatan ukuran | ✔ | ✔ | ✔ |
| Spesifikasi | satu baris per spesifikasi: `Rangka: Baja 2 mm` | | |
| Dokumen | unggah PDF; isi **alt text** file dengan nama yang tampil, mis. "Panduan perakitan" | | |

4. **Tag** ruang: `ruang:area-kerja`, `ruang:ruang-rapat`, `ruang:eksekutif`, atau `ruang:lobi`. Dengan tag ini produk masuk otomatis ke koleksi ruang. Handle (URL) koleksi ruang harus sama dengan bagian setelah `ruang:`, mis. koleksi `area-kerja`.
5. Tambahkan ke koleksi seri jika produk termasuk satu seri.
6. Catatan pengiriman dan garansi di halaman produk sama untuk semua produk: diatur sekali di **Customize › Product › Spesifikasi** (blok accordion), bukan per produk.
7. **Status: Active.** Buka halaman produknya di situs dan cek: gambar ukuran muncul, dan tombol Rekomendasi muncul (hanya pada kursi dan meja).

> Field yang kosong menyembunyikan bagiannya, tanpa pesan galat. Jika sebuah bagian tidak muncul,
> periksa dulu field-nya.

### C2. Promo dan harga coret

- **Harga coret:** di varian, isi **Compare-at price** dengan harga lama. Situs otomatis menampilkan harga dicoret dan "Hemat Rp X". Kosongkan field itu untuk mengakhiri promo.
- **Bar promo** (paling atas): **Customize › Announcement** › isi teks dan tautan. Kosongkan teks untuk menyembunyikan bar.
- Situs tidak memakai pop-up promo. Ini keputusan desain.

### C3. Koleksi seri baru

1. **Collections › Create collection**, jenis **Manual**. Judul = nama seri, deskripsi = cerita singkat, gambar = foto utama.
2. **Theme template:** `series`. **Wajib.** Situs mengenali seri dari templat ini; tanpa templat ini koleksi tidak muncul di "Koleksi lainnya" dan "Dari koleksi" pada halaman produk.
3. Metafields: **Tagline**, **Produk utama**, dan **Galeri** (1, 2, 3 atau 6 foto; jumlah lain membuat galeri tidak penuh).
4. Tambahkan produk ke koleksi.
5. Agar seri tampil di beranda: **Customize › Beranda › Seri** › tambahkan koleksinya.

### C4. Set ruangan (Inspirasi)

1. **Content › Metaobjects › Room set › Add entry.**
2. Isi nama, jenis ruang, foto, galeri, cerita, dan lebar × dalam ruangan (cm).
3. **Denah (`plan`):** jangan diketik manual. Buka **Customize**, pilih halaman **Perencana ruang**, lalu susun denahnya di pratinjau. Di bawah pilihan templat, di atas daftar item, muncul kotak **"Admin: salin ke Room set"**. Kotak ini hanya tampil di editor tema, tidak untuk pengunjung. Klik **Salin** di setiap baris (Panjang, Lebar, Denah, Barang tambahan) dan tempel ke field yang namanya sama di Room set.
   - Jika tombol menampilkan "Tekan Ctrl+C", teksnya sudah terpilih: tekan Ctrl+C (Mac: ⌘+C).
   - Kolom dan area tertutup tidak ikut tersimpan. Set ruangan selalu persegi panjang.
4. **Barang tambahan (`extras`):** barang yang ikut dibeli tetapi tidak digambar di denah, mis. lampu meja. Masukkan barang itu ke keranjang sebelum menyalin: aksesori di keranjang otomatis menjadi isi baris ini.
5. Set ini otomatis tampil di blok **"Di berbagai ruang"** pada halaman setiap produk yang ada di denah atau barang tambahannya. Blok itu tidak punya isian sendiri: fotonya berasal dari koleksi ruang (tag `ruang:…`) dan dari Room set. Untuk menambah foto di sana, tambahkan Room set.
6. Aktifkan **Web page** agar set ini punya halaman sendiri (alamatnya diawali `/pages/ruang/…` ⚠ belum dicek di toko).

### C5. Formulir pengadaan (B2B)

**Customize › halaman B2B › Formulir.** Setiap field adalah satu blok:
tambah, hapus, ubah nama, dan seret untuk mengubah urutan. Jenis field: teks, email, telepon,
pilihan (isi opsinya satu per baris), centang, atau teks panjang. Centang **Wajib** jika perlu.

Field berjenis email selalu dikirim sebagai alamat email pengirim (syarat Shopify). Isi keranjang atau denah ruangan pengunjung ikut terlampir otomatis sebagai "Lampiran". Bila ada denah, Lampiran memuat tautan "Lihat denah": klik untuk membuka denah persis seperti yang disusun pengunjung di halaman Perencana ruang (Shopify tidak bisa melampirkan gambar). Email diberi tag `b2b-konsultasi`. Judul, teks, foto dan pesan terima kasih formulir diatur di bagian yang sama.

Nama field menjadi label di email masuk. Jika namanya diubah, filter email atau aturan otomatis
yang memakai nama lama perlu disesuaikan.

### C6. Templat perencana ruang

**Customize › halaman Perencana › Templat.** Setiap templat adalah satu blok berisi nama, lebar dan
dalam ruangan, serta daftar barang (satu baris per barang: `meja-elektrik-dual × 4`).

### C7. Beranda dan menu

- **Beranda:** **Customize › Home page.** Setiap blok (hero, seri, Rekomendasi Produk, ruang, Inspirasi, B2B, garansi) bisa diubah teks dan fotonya, diurutkan ulang, atau disembunyikan.
- **Menu:** **Online Store › Navigation › Main menu.** Kartu "Rekomendasi Produk" dan "Perencana ruang" diatur di **Customize › Header** sebagai blok; setiap blok memilih di bawah menu atas mana ia tampil.
- **Tujuan tombol "Minta penawaran"** di seluruh situs: **Customize › Theme settings › halaman B2B**.

### C8. Garansi

**Customize › halaman Garansi:** teks, alamat sistem garansi Rexus, dan tanya-jawab (satu blok per pertanyaan). Klaim garansi tetap diproses
di sistem Rexus yang sudah ada. Situs ini hanya meneruskan pengunjung ke sana.

---

## Bagian D. Hal yang membutuhkan pengembang

- Pertanyaan dan aturan Rekomendasi Produk: lebar meja per kebutuhan, kapan meja duduk-berdiri disarankan, rasio tinggi tubuh.
- Cara kerja perencana ruang, misalnya ruang gerak 90 cm di depan meja.
- Tampilan baru yang belum ada sebagai blok di Customize.
- Tampilan halaman checkout (di bawah paket Plus hanya logo dan warna yang bisa diubah).

---

## Bagian E. Jebakan yang perlu diketahui

1. **Jangan mengganti handle (URL) produk** yang sudah dipakai di set ruangan atau templat perencana. Denah menyimpan produk berdasarkan handle, jadi barang dengan handle lama akan hilang dari denah tanpa pesan galat. Jika handle harus diganti, cari dulu handle lama di semua Room set dan templat perencana.
2. **Pilihan (choices) harus persis sama.** Field seperti jenis dan gaya hanya menerima nilai dari daftar. Admin akan menolak nilai lain. Ini sengaja, agar salah ketik tidak merusak situs.
3. **Ukuran dalam cm, bilangan bulat.** Isi `140`, bukan `1,4 m` atau `140 cm`.
4. **Produk tanpa slot rekomendasi** tidak akan pernah disarankan oleh Rekomendasi Produk. Ini benar untuk aksesori, tetapi keliru untuk kursi kerja baru.
5. **Uji di tema cadangan dulu** untuk perubahan besar di Customize: **Themes › … › Duplicate**, ubah salinannya, pratinjau, lalu publikasikan.

---

## Bagian F. Pertanyaan terbuka (untuk Rexus)

- Siapa admin produk dan admin konten? Apakah satu orang?
- Admin dipakai dalam Bahasa Indonesia atau Inggris? Panduan v2 akan menyesuaikan labelnya.
- Bagaimana nama di email formulir B2B diteruskan ke CRM/Sheet? (fase 2)
