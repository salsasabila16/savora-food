import fs from 'fs';
import path from 'path';

const outDir = 'public/images/products';
fs.mkdirSync(outDir, { recursive: true });

const products = JSON.parse(fs.readFileSync('database/data/products.json', 'utf8'));

// category slug -> search keyword
const catKeyword = {
    'burger': 'burger',
    'pizza': 'pizza',
    'sushi': 'sushi',
    'rice-bowls': 'rice',
    'pasta': 'pasta',
    'drinks': 'cocktail',
    'desserts': 'cake',
};

async function searchTitles(keyword, limit = 15) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=intitle:${encodeURIComponent(keyword)}&srnamespace=6&srlimit=${limit}&format=json`;
    const res = await fetch(url, { headers: { 'User-Agent': 'SAVORA/1.0 (food images)' } });
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { throw new Error(text.slice(0,100)); }
    return (data.query?.search || []).map(x => x.title);
}

async function getImageUrls(titles) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&titles=${titles.map(t=>encodeURIComponent(t)).join('|')}&prop=imageinfo&iiprop=url&format=json`;
    const res = await fetch(url, { headers: { 'User-Agent': 'SAVORA/1.0 (food images)' } });
    const data = await res.json();
    const pages = data.query?.pages || {};
    return Object.values(pages).map(p => p.imageinfo?.[0]?.url).filter(Boolean);
}

function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

for (const [slug, keyword] of Object.entries(catKeyword)) {
    const catProducts = products.filter(p => p.category === slug);
    console.log('Category', slug, catProducts.length);
    let urls = [];
    try {
        const titles = await searchTitles(keyword, 15);
        await sleep(2000);
        urls = await getImageUrls(titles);
        await sleep(2000);
    } catch (e) {
        console.error('fetch error', slug, e.message);
    }
    // download first N
    let i = 0;
    for (const p of catProducts) {
        const url = urls[i % urls.length];
        i++;
        if (!url) { console.log('no url for', p.id); continue; }
        try {
            const r = await fetch(url, { headers: { 'User-Agent': 'SAVORA/1.0' } });
            const buf = Buffer.from(await r.arrayBuffer());
            fs.writeFileSync(path.join(outDir, `${p.id}.jpg`), buf);
            console.log('saved', p.id);
        } catch (e) {
            console.error('download fail', p.id, e.message);
        }
        await sleep(500);
    }
}
console.log('done');
