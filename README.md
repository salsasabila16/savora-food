# SAVORA - Aplikasi Pemesanan Makanan

SAVORA adalah aplikasi web pemesanan makanan (food delivery) yang dibangun dengan Laravel (backend) dan React (frontend). Pengguna dapat menjelajahi restoran, melihat menu, menambahkan pesanan ke keranjang, dan melakukan checkout.

## Fitur

- Beranda dengan restoran unggulan, kategori makanan, hidangan populer, dan penawaran spesial.
- Halaman `/restaurants` dengan daftar restoran lengkap.
- Halaman `/explore` untuk menjelajahi menu dan hidangan.
- Halaman `/offers` untuk penawaran spesial.
- Keranjang belanja (`/cart`) dengan ringkasan pesanan.
- Halaman login (`/login`).
- Tata letak responsif dengan navigasi bahasa Indonesia.
- Proses pemesanan dalam tiga langkah sederhana (zigzag).

## Teknologi

- **Backend:** Laravel 13, PHP 8.3+
- **Frontend:** React 19, React Router 7, Tailwind CSS 4
- **Build tool:** Vite 8
- **Database:** SQLite (default) / dapat diganti ke MySQL/PostgreSQL
- **Ikon:** Lucide React

## Persyaratan

- PHP >= 8.3
- Composer
- Node.js >= 18 dan npm
- SQLite (bawaan) atau database lain

## Instalasi

1. Klon repositori:
   ```bash
   git clone https://github.com/salsasabila16/savora-food.git
   cd savora-food
   ```

2. Instal dependensi PHP:
   ```bash
   composer install
   ```

3. Salin file environment dan generate key:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. Buat database SQLite (jika menggunakan SQLite):
   ```bash
   touch database/database.sqlite
   ```

5. Jalankan migrasi:
   ```bash
   php artisan migrate
   ```

6. Instal dependensi JavaScript:
   ```bash
   npm install
   ```

7. Build aset frontend:
   ```bash
   npm run build
   ```

   Atau untuk pengembangan dengan hot reload:
   ```bash
   npm run dev
   ```

## Menjalankan Aplikasi

```bash
php artisan serve
```

Aplikasi tersedia di `http://127.0.0.1:8000`.

Untuk pengembangan penuh (server + Vite + queue + log):
```bash
composer run dev
```

## Struktur Direktori (Frontend)

```
resources/js/
├── App.jsx
├── MozzoApp.jsx
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── FoodCategories.jsx
│   ├── FeaturedRestaurants.jsx
│   ├── PopularDishes.jsx
│   ├── SpecialOffers.jsx
│   ├── CustomerReviews.jsx
│   ├── HowItWorks.jsx
│   ├── WhyChooseMozzo.jsx
│   ├── DownloadApp.jsx
│   ├── CartDrawer.jsx
│   └── MozzoLogo.jsx
├── pages/
│   ├── ExplorePage.jsx
│   ├── RestaurantsPage.jsx
│   ├── OffersPage.jsx
│   ├── CartPage.jsx
│   └── LoginPage.jsx
├── context/
│   └── MozzoContext.jsx
└── data/
    └── mozzoData.js
```

## Skrip yang Tersedia

- `npm run dev` - Menjalankan Vite dev server.
- `npm run build` - Build aset untuk produksi.
- `composer run dev` - Menjalankan server Laravel, Vite, queue, dan log sekaligus.
- `php artisan test` - Menjalankan test.

## Lisensi

Proyek ini menggunakan lisensi MIT.
```