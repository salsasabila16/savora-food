<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $categoriesData = json_decode(file_get_contents(database_path('data/categories.json')), true);
        $productsData = json_decode(file_get_contents(database_path('data/products.json')), true);

        $categoryMap = [];
        foreach ($categoriesData as $cat) {
            $category = Category::updateOrCreate(
                ['slug' => $cat['id']],
                [
                    'name' => $cat['name'],
                    'image' => $cat['image'],
                    'description' => null,
                ]
            );
            $categoryMap[$cat['id']] = $category->id;
        }

        foreach ($productsData as $item) {
            $slug = $item['id'];
            $categoryId = $categoryMap[$item['category']] ?? null;
            if (!$categoryId) {
                continue;
            }

            Product::updateOrCreate(
                ['slug' => $slug],
                [
                    'category_id' => $categoryId,
                    'name' => $item['name'],
                    'description' => $item['description'] ?? null,
                    'price' => round(((float) $item['price']) * 15000, 2),
                    'image' => $item['image'] ?? null,
                    'is_available' => true,
                ]
            );
        }
    }
}
