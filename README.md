# cafeweb.id — Website Demo Kafe & Restoran UMKM

Website demo satu halaman (*one-page scroll*) berbahasa Indonesia yang dibangun dengan **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS**. Seluruh data contoh (nama usaha, menu, harga, jam buka, alamat, nomor WhatsApp, tautan GoFood, dan Instagram) dikelola dari **satu file konfigurasi** tanpa database sehingga cepat disesuaikan untuk klien UMKM.

> **Catatan:** Website ini adalah **Website Demo** dengan data contoh fiktif dan tanpa testimoni atau rating palsu.

## Fitur Utama

- **Satu Halaman Terstruktur & Mobile-First:** Navigasi atas ke bagian **Beranda**, **Menu**, **Reservasi**, **Galeri**, dan **Lokasi**.
- **Pemesanan ke WhatsApp:** Pelanggan dapat memilih kategori menu (*Kopi*, *Non-kopi*, *Makanan berat*, *Camilan*, *Paket hemat*), menambah/mengubah jumlah di keranjang, melihat total Rupiah, lalu menekan **Kirim pesanan** untuk membuka WhatsApp dengan rincian pesanan, total, nama, dan catatan.
- **Validasi Status & Keranjang:** Item berlabel **Habis** tidak dapat ditambahkan ke keranjang, dan keranjang kosong tidak dapat dikirim.
- **Tombol GoFood Terpisah:** Tersedia tombol khusus **Pesan antar lewat GoFood**.
- **Reservasi & Acara ke WhatsApp:** Formulir nama, tanggal, jam, jumlah orang, dan catatan yang langsung membentuk pesan WhatsApp terformat.
- **SEO Dasar:** Judul, meta description, Open Graph, serta data terstruktur JSON-LD (`Restaurant`).

---

## 1. Cara Menjalankan Secara Lokal

Pastikan **Node.js** (versi 20 atau terbaru) dan **npm** sudah terpasang.

```bash
# 1. Masuk ke folder proyek
cd cafeweb

# 2. Pasang dependensi (jika belum)
npm install

# 3. Jalankan server pengembangan
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Untuk memeriksa kualitas kode dan build produksi:

```bash
npm run lint
npm run build
npm run start
```

---

## 2. Cara Mengganti Data untuk Klien Lain

Semua data website berada di **satu file**:

- [src/config/cafe.ts](src/config/cafe.ts)

Buka file tersebut lalu ubah bagian `CAFE_CONFIG`:

1. **`brand`**: Ubah `name` (nama kafe klien), `demoLabel` / `demoBannerText` (bisa diubah/dihapus teks demonya saat live untuk klien), `tagline`, `heroHeadline`, `heroDescription`, `heroImage`, dan `siteUrl`.
2. **`hours`**: Ubah `summary`, daftar `details`, dan `openingHoursSchema` (format Schema.org seperti `"Mo-Fr 08:00-22:00"`).
3. **`contact`**:
   - `whatsappNumber`: gunakan format internasional **tanpa `+` atau spasi**, misalnya `"6281234567890"`.
   - `whatsappDisplay`: format tampilan nomor untuk pengunjung.
   - `gofoodUrl`: tautan halaman toko di GoFood.
   - `instagramHandle` & `instagramUrl`: akun Instagram kafe.
4. **`location`**: Ubah `addressLine`, `city`, `region`, `postalCode`, `latitude`, `longitude`, `googleMapsUrl`, dan `googleMapsEmbedUrl`.
5. **`categories` & `menuItems`**: Tambah/ubah menu, deskripsi, harga (angka Rupiah tanpa titik, misalnya `24000`), path gambar, dan `badge` (`"Favorit"`, `"Habis"`, atau hapus properti `badge` jika stok normal).
6. **`facilities` & `gallery`**: Sesuaikan fasilitas dan foto suasana tempat.
7. **`seo`**: Ubah `title`, `description`, `keywords`, `servesCuisine`, dan `priceRange`.

### Mengganti Foto

Simpan foto kafe & menu klien (format `.jpg`, `.png`, atau `.webp`) ke folder `public/images/` (atau `public/images/menu/`), lalu sesuaikan path-nya di `src/config/cafe.ts`. Komponen `next/image` akan mengoptimalkan ukuran dan format gambar secara otomatis.

---

## 3. Cara Deploy ke Vercel

### Opsi A: Lewat Dashboard Vercel (Disarankan)

1. Unggah proyek ini ke repositori **GitHub**, **GitLab**, atau **Bitbucket**.
2. Masuk ke [vercel.com](https://vercel.com) dan klik **Add New... → Project**.
3. Pilih repositori proyek Anda; Vercel otomatis mendeteksi framework **Next.js**.
4. *(Opsional)* Tambahkan Environment Variable:
   - `NEXT_PUBLIC_SITE_URL` = `https://domain-kafe-anda.com` (agar canonical & Open Graph mengarah ke domain produksi).
5. Klik **Deploy** dan tunggu proses build selesai.

### Opsi B: Lewat Vercel CLI

```bash
npm i -g vercel
vercel
# Untuk deploy produksi:
vercel --prod
```
