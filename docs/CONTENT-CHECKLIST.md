# Daftar konten untuk NERA (2027-01-01)

Semua yang masih contoh di toko draf (`nera-theme`) dan perlu diganti dengan konten NERA sendiri. Tiap baris: apa
yang dikirim, bentuknya, dan di mana dipasang di Shopify. **W** = wajib sebelum toko dibuka, **N** = boleh menyusul.
Foto, teks dan harga yang sekarang tampil adalah contoh (foto stok Unsplash, harga karangan) dan harus diganti semua.

Cara kirim: satu folder per kursi (`SOREN/`, `ELIO/`, `ARDEN/`) berisi foto dan file, plus satu dokumen teks.
Nama file bebas; yang penting teks alt (keterangan) per foto, karena tema memakainya.
Di halaman produk Shopify, keenam metafield NERA bernomor sesuai urutan di halaman kursi; klik nama metafield untuk melihat petunjuk ukuran dan isinya.

## 1. Per kursi (SOREN, ELIO, ARDEN)

### Foto

| | Apa | Bentuk | Dipasang di |
|---|---|---|---|
| **W** | Foto produk (galeri di samping harga) | persegi 1:1, min. 1400 px, latar polos terang, cahaya dan jarak sama untuk semua kursi. Per warna: depan, samping, belakang, satu detail | Produk › Media. Teks alt menyebut warnanya, mis. `SOREN Hijau, samping`: foto itu hanya tampil saat Hijau dipilih. Foto tanpa nama warna selalu tampil |
| **W** | Foto per warna untuk kartu toko | satu foto depan per warna (dari set di atas) | Produk › Varian › gambar varian. Tiap warna yang punya foto dapat kartu sendiri di halaman toko |
| **W** | Foto besar pembuka halaman kursi | kursi di ruangan nyata, siang hari. Lanskap 3:2 atau 16:9, lebar min. 2400 px. **Kursi di tengah foto**: di ponsel foto dipotong tegak dari tengah | Produk › Metafield **1. Foto ruang**, foto pertama |
| **W** | 4 foto "Di rumah" | min. 1600 px. Foto ke-2 tegak (±3:4), ke-3 dan ke-4 lanskap (±4:3), ke-5 lanskap lebar (±8:3). Tema memotong foto agar pas, jadi kursi sebaiknya di tengah | **1. Foto ruang**, foto ke-2 sampai ke-5. Teks alt jadi keterangan di foto, mis. `SOREN di kamar tidur` |
| **W** | 3 foto sorotan | sorotan 1: lanskap lebar, min. 2400 px (tampil selebar layar). Sorotan 2 dan 3: lanskap 4:3, min. 1200 px | lihat Sorotan di bawah |
| N | Model 3D | satu file **GLB, maks. 5 MB**. Warna kain sebagai varian material (KHR_materials_variants) **dinamai persis seperti nama warna di Shopify** (`Putih`, `Hijau`). Sumber: CAD pabrik yang dioptimalkan, atau jasa 3D | Produk › Media (unggah GLB). Versi iPhone dibuat Shopify sendiri. SOREN sekarang memakai model UJI (Sheen Chair): hapus saat model NERA datang |
| N | Alternatif 3D: foto putar 360° | 24–36 foto satu putaran penuh di meja putar, cahaya dan potongan sama | Produk › Metafield **5. Foto 360°** |
| N | Video | file video atau tautan YouTube | Produk › Media. Diputar tanpa suara saat terlihat |

### Teks

| | Apa | Bentuk | Dipasang di |
|---|---|---|---|
| **W** | Tagline | maks. ±8 kata (contoh sekarang: "Ringan, terbuka, nyaman untuk bersandar.") | Metafield **3. Tagline**. Tampil di kartu, halaman kursi, hasil rekomendasi |
| **W** | Pembuka | satu paragraf, 25–45 kata | Metafield **2. Pembuka** |
| **W** | 3 sorotan | tiap sorotan: judul maks. ±6 kata + 1–2 kalimat + fotonya | Konten › Metaobjek › **Sorotan kursi** (buat 3 entri; isi **Nama** seperti `SOREN 1 · judulnya` agar mudah dicari), lalu pilih di Produk › Metafield **4. Sorotan**, urutan = urutan tampil |
| **W** | Spesifikasi | ukuran (lebar × dalam × tinggi, tinggi dudukan min–maks, cm), tinggi dan berat badan pengguna yang cocok, beban maksimum, bahan rangka / dudukan / sandaran / roda | Produk › Deskripsi. Tampil tertutup di bagian "Spesifikasi" |
| **W** | Harga per varian | harga final; harga coret opsional (Produk › Harga perbandingan) | Produk › Varian |
| **W** | SKU, berat dan ukuran kemasan | kg dan cm per varian | Produk › Varian › Pengiriman. **Dipakai untuk menghitung ongkir di checkout** |
| **W** | Pilihan (opsi) | nama warna dan kode warnanya (hex, mis. `#3E5F4F`); opsi lain bila ada (mis. Sandaran kepala: Dengan / Tanpa) | Produk › Varian. Warna = opsi pertama, hubungkan ke daftar warna Shopify |
| N | Unduhan untuk arsitek | Revit, SketchUp, AutoCAD 2D, AutoCAD 3D per kursi | Produk › Metafield **6. Unduhan arsitek**. Nama tautan = teks alt file (mis. `Revit`). Tampil di "Spesifikasi" dan halaman Untuk Bisnis |

## 2. Seluruh toko

| | Apa | Bentuk | Dipasang di |
|---|---|---|---|
| **W** | Nomor WhatsApp bisnis | nomor dengan kode negara (62…) | Tema › Sesuaikan › Pengaturan tema › Tautan WhatsApp (sekarang nomor palsu `wa.me/6280000000000`) |
| **W** | Instagram, TikTok | tautan profil | Pengaturan tema, footer |
| **W** | Email layanan pelanggan dan penerima formulir bisnis | alamat email | Pengaturan › Detail toko (email pengirim ke pelanggan) dan email pemberitahuan staf |
| **W** | Garansi | berapa tahun, apa yang ditanggung, cara klaim | Halaman Garansi dan bagian "Perawatan dan garansi" di halaman kursi (sekarang "Masa garansi menyusul") |
| **W** | Pengembalian | ketentuan retur | Pengaturan › Kebijakan › Pengembalian dana |
| **W** | Pengiriman | gratis antar dan rakit: Jadetabek saja, **Bogor termasuk?**; antar di hari yang sama: toko dan area mana | Beranda › Layanan, halaman kursi › "Pengiriman dan perakitan", tarif di Pengaturan › Pengiriman |
| **W** | Cara bayar | transfer bank / bayar di showroom / Xendit: yang mana saja | Beranda › Layanan |
| **W** | Showroom | alamat, jam buka, tautan Google Maps | Halaman Lokasi (sekarang "Alamat: menyusul") |
| N | Pop-up store | lokasi dan tanggal | Halaman Lokasi |
| **W** | Marketplace | tautan toko Shopee, Tokopedia, TikTok Shop | Halaman Lokasi (sekarang "tautan menyusul") |
| **W** | Sertifikasi | **konfirmasi bahwa semua kursi lulus BIFMA X5.1** (teks sorotan sudah menyebutnya); file sertifikat BIFMA dan izin usaha (PDF atau gambar) | Halaman Cerita kami › Sertifikasi kami |
| **W** | Aturan rekomendasi | tabel Excel: tinggi badan, panjang torso, berat, lama duduk, cara duduk → kursi dan variannya | Konten › Metaobjek › Aturan rekomendasi (satu baris Excel = satu entri). Sekarang berisi contoh |
| N | Cicilan 0% | berapa bulan, lewat penyedia apa, syaratnya | Beranda › Layanan (sekarang "Hingga (menyusul) bulan") |

## 3. Foto beranda dan halaman lain

Semua foto di bawah sekarang foto stok. Satu foto boleh dipakai di beberapa tempat.

| | Apa | Bentuk | Dipasang di |
|---|---|---|---|
| **W** | Banner promo / peluncuran | foto lanskap min. 1600 px, label kecil (mis. `Kursi baru · Januari 2027`), judul, 1–2 kalimat, teks tombol dan tujuannya | Tema › Sesuaikan › Beranda › Banner promo. Bisa dimatikan (ikon mata). Sekarang contoh "ARDEN sudah tiba." dengan tanggal karangan |
| **W** | 2 foto slide beranda | lanskap lebar, min. 2400 px, dengan kalimat pendek per slide | Beranda › Slide |
| **W** | 4 foto "Lihat di rumah" | ruangan nyata dengan kursi NERA, keterangan per foto (mis. `ELIO di kamar tidur`) | Beranda › Lihat di rumah |
| **W** | 2 foto layanan, 1 foto showroom | lanskap, min. 1600 px | Beranda › Layanan; pita "Temukan showroom" di bawah halaman |
| N | Foto halaman Cerita kami dan Untuk Bisnis | lanskap, min. 1600 px | Tema › Sesuaikan › halaman terkait |

## 4. Gaya foto (dari blueprint, slide 31)

Ruangan nyata di siang hari, dengan tanda kehidupan. Kursi berdiri wajar di ruangan, bukan di panggung. Orang yang
santai: membaca, membuat sketsa, bersandar. Tanpa panah menyala, ikon melayang, atau potongan 3D.
