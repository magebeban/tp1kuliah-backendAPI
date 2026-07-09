# RIMBA API

RESTful API produk untuk toko online perlengkapan outdoor, menggunakan
Node.js, Express, dan MongoDB (Mongoose).

## Cara menjalankan

1. Pastikan MongoDB sudah berjalan (lokal atau Atlas).
2. Salin `.env.example` menjadi `.env` dan sesuaikan `MONGODB_URI`.
3. Install dependensi:

   ```bash
   npm install
   ```

4. (Opsional) Isi database dengan 6 produk contoh:

   ```bash
   npm run seed
   ```

5. Jalankan server:

   ```bash
   npm run dev      # dengan nodemon (auto-restart)
   # atau
   npm start
   ```

Server berjalan di `http://localhost:5000`.

## Struktur

```
server.js                    Entry point Express
config/db.js                 Koneksi Mongoose ke MongoDB
models/Product.js            Skema produk
controllers/productController.js   Logika CRUD
routes/productRoutes.js      Definisi endpoint
middleware/errorMiddleware.js  Penanganan 404 & error terpusat
seed.js                      Script isi data contoh
```

## Skema Produk

| Field     | Tipe    | Keterangan                                       |
|-----------|---------|---------------------------------------------------|
| name      | String  | Nama produk (wajib)                                |
| category  | String  | `Tenda & Shelter`, `Tas & Carrier`, `Alas Kaki`, `Pakaian`, `Perlengkapan Masak`, `Navigasi & Safety` |
| material  | String  | Bahan/material utama (wajib)                       |
| capacity  | String  | Kapasitas atau ukuran, mis. "60 liter", "S – XXL"  |
| weight    | Number  | Berat dalam gram (wajib)                           |
| price     | Number  | Harga dalam rupiah (wajib)                         |
| stock     | Number  | Jumlah stok tersedia, default `0`                  |
| notes     | [String]| Fitur/keunggulan singkat                           |
| specs     | Object  | `{ durability, waterproof, portability, warmth }` (0–10) |
| hue       | String  | Kode warna hex untuk UI                            |
| desc      | String  | Deskripsi produk                                   |

## Endpoint API

Base URL: `/api/products`

| Method | Endpoint              | Keterangan                                        |
|--------|------------------------|------------------------------------------------------|
| GET    | `/api/products`        | Ambil semua produk. Query opsional: `?category=Pakaian`, `?search=tenda` |
| GET    | `/api/products/:id`    | Ambil satu produk berdasarkan ID                    |
| POST   | `/api/products`        | Buat produk baru                                    |
| PUT    | `/api/products/:id`    | Perbarui produk (partial update didukung)           |
| DELETE | `/api/products/:id`    | Hapus produk                                        |

### Contoh request

**Buat produk (POST /api/products)**

```json
{
  "name": "Headlamp UltraBeam",
  "category": "Navigasi & Safety",
  "material": "Polikarbonat, LED 300 lumens",
  "capacity": "3x baterai AAA",
  "weight": 95,
  "price": 175000,
  "stock": 60,
  "notes": ["Tahan air IPX6", "3 mode cahaya"],
  "specs": { "durability": 7, "waterproof": 6, "portability": 9, "warmth": 0 },
  "hue": "#E8622C",
  "desc": "Headlamp ringan dengan 300 lumens untuk penerangan malam saat berkemah atau summit attack."
}
```

**Respons sukses**

```json
{
  "success": true,
  "data": {
    "_id": "666f1b2e...",
    "name": "Headlamp UltraBeam",
    "...": "..."
  }
}
```

**Format error**

```json
{
  "success": false,
  "message": "Produk tidak ditemukan"
}
```

## Menghubungkan ke frontend React

Di proyek frontend (`rimba-outdoor`), ganti pemakaian data statis
`src/data/products.js` dengan `fetch('http://localhost:5000/api/products')`
di dalam `useEffect`, lalu simpan hasilnya ke state. Field yang dipakai
sudah cocok satu-satu dengan komponen `ProductCard`, `ProductDetail`,
dan `SpecBar` yang sudah dibuat sebelumnya.
