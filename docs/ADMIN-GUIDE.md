# Panduan admin NERA: mengelola isi toko di Shopify (v3, 2027-01-02)

Untuk tim Rexus yang mengisi dan merawat toko NERA. Berlaku untuk tema `nera-theme` (tiga kursi ergonomis
untuk rumah). Versi lama (seri, set ruangan, perencana ruang) sudah tidak berlaku; ada di riwayat git.

Label menu ditulis seperti di admin Shopify berbahasa Inggris (**Products**, **Content**, **Online Store**).
Nama teknis tiap field ada di [CONTENT-MODEL.md](CONTENT-MODEL.md); bila berbeda, CONTENT-MODEL yang benar.
Daftar konten yang harus disiapkan sebelum toko dibuka: [CONTENT-CHECKLIST.md](CONTENT-CHECKLIST.md).

**Aturan umum:** field yang kosong menyembunyikan bagiannya, tanpa pesan galat. Jika sesuatu tidak muncul di
situs, periksa dulu field-nya.

---

## A. Siapa mengerjakan apa

| Peran | Siapa | Tugas |
|---|---|---|
| Admin produk | Rexus | kursi, harga, stok, foto, model 3D, unduhan |
| Admin konten | Rexus | banner, beranda, halaman, aturan rekomendasi, garansi, chat |
| Pengembang | tim NERA | tema, tampilan baru, perbaikan |

Satu orang boleh memegang kedua peran admin. Akun staf dibuat pemilik toko di **Settings › Users**, dengan
izin sebatas yang dibutuhkan. Sebelum peluncuran: pelatihan sekitar 2 jam langsung di toko, sampai setiap admin
sudah sekali mengisi satu kursi dan mengganti banner sendiri.

## B. Peta: apa diubah di mana

| Yang ingin diubah | Tempatnya |
|---|---|
| Nama, harga, stok, foto, warna dan pilihan lain, deskripsi (= "Ukuran dan detail") | **Products** › pilih kursi |
| Foto ruang, pembuka, tagline, sorotan, foto 360°, unduhan | **Products** › pilih kursi › **Product metafields** (bernomor 1–6) |
| Isi sorotan (judul, teks, foto) | **Content › Metaobjects › Sorotan kursi** |
| Aturan Find your NERA | **Content › Metaobjects › Aturan rekomendasi** |
| Banner, beranda, halaman, teks pengiriman/garansi di halaman kursi, formulir bisnis | **Online Store › Themes › Customize** |
| Logo, WhatsApp, Instagram, TikTok, warna, huruf, fitur yang dinyalakan | **Customize › Theme settings** (ikon roda gigi) |
| Menu atas dan bawah | **Online Store › Navigation** (`main-menu`, `footer-layanan`, `footer-bantuan`, `footer-legal`) |
| Pelengkap di keranjang | aplikasi **Search & Discovery** › Complementary products |
| Jawaban dan kontak di chat | **Agentic › Knowledge base** (lihat C8) |
| Pembayaran, ongkir | **Settings › Payments**, **Settings › Shipping and delivery** |

---

## C. Tugas rutin

### C1. Menambah atau mengisi kursi

1. **Products › Add product.** Isi nama, harga, dan **deskripsi**: ukuran (cm), tinggi dudukan, tinggi dan
   berat badan pengguna yang cocok, beban maksimum, bahan. Deskripsi tampil sebagai "Ukuran dan detail".
2. **Opsi Warna harus opsi PERTAMA.** Hubungkan opsi Warna ke daftar warna Shopify (metafield **Color**) agar
   titik warnanya berwarna benar; nama bebas, mis. "Putih Gading". Opsi lain (mis. **Sandaran kepala**:
   Dengan / Tanpa) boleh ditambah, paling banyak dua. Tiap kombinasi punya harga, SKU, stok, dan **berat serta
   ukuran kemasan** sendiri (dipakai untuk ongkir di checkout). Kombinasi yang tidak dibuat tampil pudar
   dengan tulisan "Kombinasi ini tidak tersedia".
3. **Foto produk** (latar polos, persegi): di **teks alt** sebut warnanya, mis. `SOREN Hijau, samping`. Foto
   itu hanya tampil saat Hijau dipilih; foto tanpa nama warna selalu tampil. Beri tiap warna satu **gambar
   varian**: tiap warna yang punya gambar varian mendapat kartu sendiri di halaman toko.
4. **Product metafields**, urut sesuai halaman kursi (klik nama field untuk petunjuk ukuran):

| Field | Isi | Tampil di |
|---|---|---|
| **1. Foto ruang** | foto 1: kursi di ruangan, lanskap, lebar min. 2400 px, kursi di tengah. Foto 2–5: bagian Di rumah; teks alt = keterangannya | foto besar di atas halaman, lalu mosaik "Di rumah" |
| **2. Pembuka** | satu paragraf 25–45 kata | di bawah foto besar |
| **3. Tagline** | maks. ±8 kata | kartu toko, di bawah nama kursi, hasil rekomendasi |
| **4. Sorotan** | pilih 3 entri Sorotan kursi (C2); urutan = urutan tampil | cerita setelah tombol beli |
| **5. Foto 360°** | opsional: 24–36 foto satu putaran, bila tak ada model 3D | penampil kursi |
| **6. Unduhan arsitek** | file Revit, SketchUp, AutoCAD, PDF; teks alt file = nama tautannya (mis. `Revit`) | "Spesifikasi" di halaman kursi, dan halaman Untuk bisnis |

   Tanpa foto ruang, halaman kursi langsung dimulai dari bagian beli (seperti Kursi Lounge Beludru).
5. **Model 3D** (opsional, terbaik): unggah file **GLB maks. ±5 MB** di Media produk. Versi iPhone dibuat
   Shopify sendiri. Warna kain di dalam file harus **dinamai persis seperti nilai Warna** (`Putih`, `Hijau`)
   agar ikut berganti saat titik warna dipilih.
6. **Tag fitur** untuk filter toko: `fitur:sandaran-kepala` (tampil sebagai "Sandaran kepala").
7. **Status: Active**, publikasikan ke **Online Store** dan **Inbox** (chat hanya merekomendasikan produk yang ada
   di Inbox). Buka halaman kursinya dan cek: foto besar, pembuka, sorotan, dan titik warna.

### C2. Sorotan kursi

1. **Content › Metaobjects › Sorotan kursi › Add entry.**
2. **Nama**: hanya untuk daftar di admin, mis. `SOREN 1 · Pas di kamar tidur`. Tidak tampil di toko.
3. **Judul** (maks. ±6 kata), **Teks** (1–2 kalimat), **Foto**. Sorotan pertama sebuah kursi tampil selebar layar
   (lanskap lebar, min. 2400 px); lainnya lanskap 4:3, min. 1200 px.
4. Di kursinya, **4. Sorotan** › tambahkan entri itu. Di halaman entri, kotak **References** menunjukkan kursi
   mana yang memakainya.

### C3. Banner promo / peluncuran di beranda

**Customize › Home page › Banner promo.** Isi label kecil (mis. `Kursi baru · Januari 2027`, boleh kosong),
judul, teks, tombol dan tautannya, foto (lanskap, min. 1600 px), dan warna panel (gelap/terang). Foto ikut
menuju tautan tombol. Untuk mematikan banner: klik ikon mata pada bagian itu. Lalu **Save**.

Bar pengumuman paling atas: **Customize › Pengumuman**; kosongkan teks untuk menyembunyikannya.

### C4. Beranda dan halaman lain

Di **Customize**, pilih halaman dari menu di tengah atas. Setiap bagian bisa diubah teks dan fotonya,
diurutkan ulang (seret), atau disembunyikan (ikon mata). Setiap pemilih foto menyebut ukuran yang dibutuhkan.

| Halaman | Bagian |
|---|---|
| Beranda | Banner promo, Foto ruangan (geser), Ruangan (mosaik), Layanan, Kursi |
| Halaman kursi | Pembuka kursi, Produk: utama, Cerita kursi, Kursi (judul "Kursi lainnya"; kursi yang sedang dibuka tidak ikut tampil), Ajakan |
| Cerita kami (`cerita`) | Cerita, Teks dan foto (Visi / Misi / Keyakinan), Kartu (sertifikat) |
| Pilih per ruang (`ruang`) | Ruangan (mosaik), Ajakan |
| Untuk bisnis (`b2b`) | Untuk bisnis (formulir), Model 3D |
| Tempat membeli (`lokasi`) | Lokasi (nama, detail, alamat untuk Google Maps), Kartu |
| Garansi (`garansi`) | Garansi (alamat sistem garansi, tanya jawab) |

**Teks di halaman kursi** yang sama untuk semua kursi (Pengiriman dan perakitan, Perawatan dan garansi,
Pengembalian, Coba sebelum beli): **Customize › halaman kursi › Produk: utama** › blok **Rincian**. Diubah sekali,
berlaku untuk semua kursi. Blok **Spesifikasi** menampilkan deskripsi produk dan unduhannya.

### C5. Formulir untuk bisnis

**Customize › Untuk bisnis.** Setiap kolom formulir adalah satu blok **Kolom**: tambah, hapus, ubah nama, seret
untuk mengubah urutan, centang wajib. Kolom berjenis email dikirim sebagai email pengirim. Kiriman masuk ke
email toko dengan tag `b2b`. Nama kolom menjadi label di email masuk; jika diubah, filter email yang memakai
nama lama perlu disesuaikan.

### C6. Find your NERA (rekomendasi kursi)

Halaman `rekomendasi` **mati** sampai **Theme settings › Fitur › Tampilkan Find your NERA** dinyalakan. Selama mati,
bagian Ajakan yang bertanda "hanya dengan Find your NERA" ikut tersembunyi.

- **Pertanyaan dan jawabannya**: **Customize › halaman rekomendasi › Find your NERA** › blok **Pertanyaan**.
- **Aturan**: **Content › Metaobjects › Aturan rekomendasi**, satu baris tabel Excel = satu entri. Isi
  **Urutan**, jawaban per pertanyaan (pilih dari daftar; kosong = semua jawaban), **Kursi**, dan bila perlu
  **Varian** (mis. ARDEN · Hitam / Dengan). Aturan dibaca dari urutan terkecil; yang pertama cocok menang.
- **Selalu sisakan satu aturan terakhir dengan semua jawaban kosong** sebagai cadangan. Tanpa itu, pengunjung
  yang jawabannya tidak cocok dengan aturan mana pun tidak mendapat rekomendasi.
- Sekarang isinya **contoh**; ganti dengan tabel Excel NERA.

### C7. Pelengkap di keranjang

"Bikin makin nyaman" (mis. bantal untuk kursi tertentu) tampil di keranjang hanya bila **Theme settings › Fitur ›
Tampilkan pelengkap di keranjang** menyala. Pasangannya diatur per kursi di aplikasi **Search & Discovery ›
Complementary products**.

### C8. Chat (Shopify Inbox)

Gelembung chat di pojok kanan bawah menggantikan tombol "Hubungi kami". Chat menjawab otomatis dan bisa diambil
alih staf dari aplikasi Inbox. Nomor WhatsApp dan kontak lain untuk jawaban otomatis diisi di
**Agentic › Knowledge base › Contact Details** (sekarang nomor palsu `6280000000000`). Ganti juga
**Theme settings › Tautan WhatsApp** dengan nomor yang sama.

### C9. Garansi

**Customize › Garansi**: judul, teks, **alamat sistem garansi** Rexus, dan tanya jawab (satu blok per
pertanyaan). Klaim tetap diproses di sistem garansi Rexus; situs ini hanya meneruskan pengunjung ke sana.

---

## D. Yang membutuhkan pengembang

- Tampilan atau bagian baru yang belum ada di Customize.
- Mengubah cara kerja Find your NERA (pertanyaan baru di luar 5 kolom: tinggi, torso, berat, jam, posisi).
- Tampilan checkout (di luar paket Plus, hanya logo dan warna yang bisa diubah).
- Model 3D dari CAD pabrik (konversi dan pengecilan file).

## E. Jebakan yang perlu diketahui

1. **Warna harus opsi pertama**, dan nama warna di teks alt foto serta di model 3D harus sama persis dengan nilai
   Warna. "Hijau" ≠ "Hijau Tua".
2. **Pilihan jawaban di Aturan rekomendasi** hanya menerima nilai dari daftar; salah ketik ditolak admin. Ini
   sengaja.
3. **Warna "Teks pelan"** di Theme settings jangan dibuat lebih terang dari `#5C5C5C`: di atas Sage teksnya jadi
   sulit dibaca.
4. **Produk contoh** (vendor `NERA (SAMPLE)`, tag `sample`: SOREN, ELIO, ARDEN, Kursi Lounge Beludru) dan isinya
   (harga, foto stok, model 3D uji di SOREN) harus diganti atau dihapus sebelum peluncuran.
5. **Uji perubahan besar di salinan tema:** **Themes › … › Duplicate**, ubah salinannya, pratinjau, lalu
   publikasikan.

## F. Pertanyaan terbuka (untuk Rexus)

- Siapa admin produk dan admin konten? Apakah satu orang?
- Admin dipakai dalam Bahasa Indonesia atau Inggris? Panduan ini menyesuaikan labelnya.
- Ke mana kiriman formulir bisnis diteruskan (email siapa, CRM/Sheet)?
