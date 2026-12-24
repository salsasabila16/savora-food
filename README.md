# SAVORA - Food Ordering App

SAVORA is a food delivery web app built with Laravel (backend) and React (frontend). Users can browse restaurants, view menus, add items to the cart, and check out.

## Features

- Home page with featured restaurants, food categories, popular dishes, and special offers.
- `/restaurants` page with the full restaurant list.
- `/explore` page to browse menus and dishes.
- `/offers` page for special offers.
- Shopping cart (`/cart`) with order summary.
- Login page (`/login`).
- Responsive layout with Indonesian UI text.
- Three simple ordering steps in a zigzag layout.

## Tech Stack

- **Backend:** Laravel 13, PHP 8.3+
- **Frontend:** React 19, React Router 7, Tailwind CSS 4
- **Build tool:** Vite 8
- **Database:** SQLite (default) / can be switched to MySQL or PostgreSQL
- **Icons:** Lucide React

## Requirements

- PHP >= 8.3
- Composer
- Node.js >= 18 and npm
- SQLite (built in) or another database

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/salsasabila16/savora-food.git
   cd savora-food
   ```

2. Install PHP dependencies:
   ```bash
   composer install
   ```

3. Copy the environment file and generate the key:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. Create the SQLite database (if using SQLite):
   ```bash
   touch database/database.sqlite
   ```

5. Run migrations:
   ```bash
   php artisan migrate
   ```

6. Install JavaScript dependencies:
   ```bash
   npm install
   ```

7. Build frontend assets:
   ```bash
   npm run build
   ```

   Or for development with hot reload:
   ```bash
   npm run dev
   ```

## Running the App

```bash
php artisan serve
```

The app is available at `http://127.0.0.1:8000`.

For full development (server + Vite + queue + logs):
```bash
composer run dev
```

## Frontend Structure

```
resources/js/
├── App.jsx
├── SavoraApp.jsx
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
│   ├── WhyChooseSavora.jsx
│   ├── DownloadApp.jsx
│   ├── CartDrawer.jsx
│   └── SavoraLogo.jsx
├── pages/
│   ├── ExplorePage.jsx
│   ├── RestaurantsPage.jsx
│   ├── OffersPage.jsx
│   ├── CartPage.jsx
│   └── LoginPage.jsx
├── context/
│   └── SavoraContext.jsx
└── data/
    └── savoraData.js
```

## Available Scripts

- `npm run dev` - Run the Vite dev server.
- `npm run build` - Build assets for production.
- `composer run dev` - Run the Laravel server, Vite, queue, and logs together.
- `php artisan test` - Run tests.

## License

This project is licensed under the MIT License.
```