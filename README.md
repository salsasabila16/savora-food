# SAVORA - Aplikasi Pemesanan Makanan

SAVORA adalah aplikasi web pemesanan makanan yang dibangun dengan Laravel sebagai backend dan React sebagai frontend. Pengguna dapat menjelajahi restoran, melihat menu, menambahkan item ke keranjang, checkout, serta melacak dan melihat riwayat pesanan. Tersedia juga dashboard admin untuk mengelola data operasional.

## Gambaran Umum

SAVORA dirancang sebagai aplikasi pemesanan makanan responsif dengan antarmuka berbahasa Indonesia. Frontend menggunakan React 19 dan Tailwind CSS 4, sedangkan backend menggunakan Laravel 13 dengan basis data SQLite secara default. Data menu dan kategori dimuat dari API backend, sedangkan data keranjang, favorit, dan sesi pengguna disimpan di sisi klien melalui context React.


### Sisi Customer

- Halaman beranda dengan hero, restoran unggulan, kategori makanan, hidangan populer, penawaran spesial, ulasan pelanggan, cara kerja, dan ajakan bertindak.
- Halaman `/restaurants` untuk daftar restoran lengkap.
- Halaman `/explore` untuk menjelajahi menu dan hidangan dengan filter kategori, pencarian, dan pengurutan.
- Halaman `/offers` untuk penawaran spesial.
- Keranjang belanja (`/cart`) dengan ringkasan pesanan, kuantitas, dan total.
- Halaman login/register (`/login`) dengan mode masuk dan daftar.
- Dashboard customer (`/dashboard`) dengan:
  - Salam dan ringkasan akun.
  - Kartu saldo/total.
  - Menu pesanan terbaru.
  - Kategori dengan gambar asli.
  - Sidebar navigasi tetap.
  - Area tengah yang dapat di-scroll.
- Pelacakan pesanan dan riwayat pesanan (antarmuka dashboard).
- Profil pengguna (antarmuka dashboard).

### Sisi Admin

- Dashboard admin (`/admin`) dengan sidebar navigasi tetap.
- Overview dengan statistik produk, kategori, pelanggan, dan total harga.
- Kelola pesanan (antarmuka awal, siap dihubungkan ke API pesanan).
- Kelola menu (daftar produk dari API).
- Kategori (daftar kategori dari API).
- Promosi (antarmuka awal).
- Pelanggan (daftar contoh pelanggan).
- Laporan (antarmuka awal).

### Umum

- Tata letak responsif untuk desktop dan mobile.
- Navigasi berbasis React Router.
- Ikon dari Lucide React.
- Warna utama oranye SAVOR dengan aksen hangat.

## Peran Pengguna

Aplikasi mendukung dua peran:

- **Customer**: mengakses dashboard customer di `/dashboard`.
- **Admin**: mengakses dashboard admin di `/admin`.

Pada halaman login, pengguna dapat memilih peran sebelum masuk. Setelah masuk, sistem mengarahkan ke dashboard yang sesuai. Jika pengguna belum masuk, akses ke dashboard diarahkan ke halaman login. Jika peran tidak sesuai, pengguna diarahkan ke dashboard yang benar.

Data pengguna disimpan di `localStorage` dengan kunci `savora:user`.

## Teknologi

- **Backend:** Laravel 13, PHP 8.3+
- **Frontend:** React 19, React Router 7, Tailwind CSS 4
- **Build tool:** Vite 8
- **Database:** SQLite (bawaan) / dapat diganti ke MySQL atau PostgreSQL
- **Ikon:** Lucide React
- **Testing backend:** PHPUnit

## Persyaratan Sistem

- PHP >= 8.3
- Composer
- Node.js >= 18 dan npm
- SQLite (bawaan) atau basis data lain
- Git (opsional, untuk klon repositori)

## Instalasi Lengkap

1. Klon repositori:
   ```bash
   git clone https://github.com/salsasabila16/savora-food.git
   cd savora-food
   ```

2. Instal dependensi PHP:
   ```bash
   composer install
   ```

3. Salin file environment dan buat kunci aplikasi:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. Buat basis data SQLite (jika menggunakan SQLite):
   ```bash
   touch database/database.sqlite
   ```

5. Jalankan migrasi:
   ```bash
   php artisan migrate
   ```

6. (Opsional) Isi data awal:
   ```bash
   php artisan db:seed
   ```

7. Instal dependensi JavaScript:
   ```bash
   npm install
   ```

8. Bangun aset frontend:
   ```bash
   npm run build
   ```

   Atau untuk pengembangan dengan hot reload:
   ```bash
   npm run dev
   ```

### Instalasi Cepat dengan Composer

Proyek menyediakan skrip setup:
```bash
composer run setup
```
Skrip ini menjalankan instalasi dependensi, migrasi, instalasi npm, dan build aset.

## Menjalankan Aplikasi

Jalankan server Laravel:
```bash
php artisan serve
```
Aplikasi tersedia di `http://127.0.0.1:8000`.

Untuk pengembangan penuh (server + Vite + antrean + log):
```bash
composer run dev
```

Untuk pengembangan frontend saja:
```bash
npm run dev
```

## Variabel Environment

Variabel utama pada `.env`:

- `APP_NAME`: nama aplikasi (default SAVORA).
- `APP_ENV`: environment (local/production).
- `APP_KEY`: kunci aplikasi (dibuat otomatis).
- `APP_DEBUG`: mode debug.
- `APP_URL`: URL aplikasi.
- `DB_CONNECTION`: koneksi basis data (sqlite/mysql/pgsql).
- `DB_DATABASE`: path atau nama basis data.
- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`: kredensial basis data (untuk MySQL/PostgreSQL).
- `CACHE_STORE`, `SESSION_DRIVER`, `QUEUE_CONNECTION`: pengaturan cache, sesi, dan antrean.

Untuk SQLite, cukup atur:
```env
DB_CONNECTION=sqlite
DB_DATABASE=/absolute/path/to/database/database.sqlite
```

## Basis Data dan Seed

Tabel utama:

- `users`: data pengguna (id, name, email, password, timestamps).
- `categories`: kategori makanan (id, name, slug, image, description, timestamps).
- `products`: produk/hidangan (id, category_id, name, slug, description, price, image, is_available, timestamps).
- `password_reset_tokens`: token reset kata sandi.
- `sessions`: sesi pengguna.

Data seed berasal dari file JSON:
- `database/data/categories.json`
- `database/data/products.json`

Seeder menggunakan `updateOrCreate` berdasarkan slug, sehingga aman dijalankan berulang.

## Endpoint API

Base URL: `/api`

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/categories` | Daftar semua kategori. |
| GET | `/api/products` | Daftar semua produk. |
| GET | `/api/products?category={slug}` | Daftar produk berdasarkan slug kategori. |
| GET | `/api/products/{product}` | Detail satu produk. |

Contoh respons kategori:
```json
[
  {
    "id": 1,
    "name": "Burger",
    "slug": "burger",
    "image": "/images/categories/burger.jpg",
    "description": null
  }
]
```

Contoh respons produk:
```json
[
  {
    "id": 1,
    "category_id": 1,
    "name": "Classic Beef Burger",
    "slug": "classic-beef-burger",
    "description": "Burger daging sapi klasik",
    "price": "12.90",
    "image": "/images/dishes/classic-beef-burger.jpg",
    "is_available": true
  }
]
```

## Rute Frontend

| Path | Halaman | Akses |
|------|---------|-------|
| `/` | Beranda | Publik |
| `/explore` | Jelajahi Menu | Publik |
| `/restaurants` | Daftar Restoran | Publik |
| `/offers` | Penawaran Spesial | Publik |
| `/cart` | Keranjang | Publik |
| `/login` | Login/Register | Publik |
| `/dashboard` | Dashboard Customer | Customer |
| `/admin` | Dashboard Admin | Admin |

## Struktur Proyek

```
savora-food/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       ├── Controller.php
│   │       └── Api/
│   │           └── ProductController.php
│   └── Models/
│       ├── User.php
│       ├── Category.php
│       └── Product.php
├── bootstrap/
├── config/
├── database/
│   ├── data/
│   │   ├── categories.json
│   │   └── products.json
│   ├── migrations/
│   └── seeders/
│       └── DatabaseSeeder.php
├── public/
│   ├── images/
│   └── build/
├── resources/
│   ├── css/
│   │   └── app.css
│   └── js/
│       ├── App.jsx
│       ├── components/
│       ├── context/
│       ├── data/
│       └── pages/
├── routes/
│   ├── api.php
│   ├── web.php
│   └── console.php
├── tests/
├── composer.json
├── package.json
├── vite.config.js
└── README.md
```

## Komponen Utama

### Frontend

- `resources/js/App.jsx`: konfigurasi router dan provider.
- `resources/js/context/SavoraContext.jsx`: state global (user, keranjang, favorit, bahasa).
- `resources/js/pages/HomePage.jsx`: halaman beranda.
- `resources/js/pages/ExplorePage.jsx`: jelajahi menu.
- `resources/js/pages/CartPage.jsx`: keranjang.
- `resources/js/pages/LoginPage.jsx`: login/register dengan pilihan peran.
- `resources/js/pages/DashboardPage.jsx`: dashboard customer.
- `resources/js/pages/AdminDashboardPage.jsx`: dashboard admin.
- `resources/js/components/dashboard/`: komponen dashboard customer.
- `resources/js/components/Navbar.jsx`, `Footer.jsx`: navigasi dan footer.

### Backend

- `app/Http/Controllers/Api/ProductController.php`: endpoint kategori dan produk.
- `app/Models/Category.php`, `Product.php`: model Eloquent.
- `database/seeders/DatabaseSeeder.php`: pengisian data awal.

## Skrip yang Tersedia

### NPM

- `npm run dev`: menjalankan server pengembangan Vite.
- `npm run build`: membangun aset untuk produksi.

### Composer

- `composer run setup`: instalasi lengkap.
- `composer run dev`: menjalankan server Laravel, Vite, antrean, dan log.
- `composer run test`: menjalankan pengujian.

### Artisan

- `php artisan serve`: menjalankan server pengembangan.
- `php artisan migrate`: menjalankan migrasi.
- `php artisan db:seed`: mengisi data awal.
- `php artisan test`: menjalankan pengujian.

## Build Produksi

1. Bangun aset frontend:
   ```bash
   npm run build
   ```
2. Optimasi autoloader (opsional):
   ```bash
   composer install --optimize-autoloader --no-dev
   ```
3. Cache konfigurasi dan rute (opsional):
   ```bash
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

## Pengujian

Jalankan pengujian backend:
```bash
php artisan test
```

Atau melalui Composer:
```bash
composer run test
```

Untuk pengujian frontend, saat ini belum ada suite test otomatis. Verifikasi dilakukan dengan build:
```bash
npm run build
```

## Pemecahan Masalah

- **Aset tidak termuat**: pastikan sudah menjalankan `npm run build` atau `npm run dev`.
- **Basis data kosong**: jalankan `php artisan migrate` dan `php artisan db:seed`.
- **Gambar tidak muncul**: periksa path di `public/images` dan data JSON.
- **Error kunci aplikasi**: jalankan `php artisan key:generate`.
- **Port 8000 terpakai**: gunakan `php artisan serve --port=8080`.
- **Node version terlalu lama**: gunakan Node.js >= 18.

## Kontribusi

1. Fork repositori.
2. Buat branch fitur: `git checkout -b fitur/nama-fitur`.
3. Commit perubahan: `git commit -m "Menambahkan fitur ..."`.
4. Push ke branch: `git push origin fitur/nama-fitur`.
5. Buat Pull Request.

Pastikan kode mengikuti standar proyek dan build berhasil sebelum mengirim PR.


