import fs from 'fs';
import path from 'path';

const products = JSON.parse(fs.readFileSync('database/data/products.json', 'utf8'));
const outDir = 'public/images/products';
fs.mkdirSync(outDir, { recursive: true });

const categoryMap = {
    'burger': 'Beef',
    'pizza': 'Miscellaneous',
    'sushi': 'Seafood',
    'rice-bowls': 'Chicken',
    'pasta': 'Pasta',
    'drinks': 'Side',
    'desserts': 'Dessert',
};

async function fetchMeals(mc) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(mc)}`);
    const data = await res.json();
    return (data.meals || []).map(m => m.strMealThumb);
}

for (const [slug, mc] of Object.entries(categoryMap)) {
    const images = await fetchMeals(mc);
    const catProducts = products.filter(p => p.category === slug);
    let i = 0;
    for (const p of catProducts) {
        let url = images[i % images.length];
        i++;
        const dest = path.join(outDir, `${p.id}.jpg`);
        try {
            const r = await fetch(url);
            const buf = Buffer.from(await r.arrayBuffer());
            fs.writeFileSync(dest, buf);
            console.log('saved', dest);
        } catch (e) {
            console.error('fail', p.id, e.message);
        }
    }
}
console.log('done');
