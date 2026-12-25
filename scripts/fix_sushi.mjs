import fs from 'fs';
import path from 'path';

const outDir = 'public/images/products';
const slugs = ['salmon-nigiri-platter','dragon-roll','shoyu-ramen','tuna-sashimi','california-roll','spicy-tuna-roll','ebi-tempura','rainbow-roll','unagi-don','miso-soup'];
const urls = [
 'https://images.pexels.com/photos/11463204/pexels-photo-11463204.jpeg?cs=srgb&dl=pexels-moises-ribeiro-121009898-11463204.jpg&fm=jpg',
 'https://images.pexels.com/photos/11064614/pexels-photo-11064614.jpeg?cs=srgb&dl=pexels-natan-machado-fotografia-gastronomica-162809799-11064614.jpg&fm=jpg',
 'https://images.pexels.com/photos/28291554/pexels-photo-28291554.jpeg?cs=srgb&dl=pexels-valeriya-28291554.jpg&fm=jpg',
 'https://images.pexels.com/photos/7719911/pexels-photo-7719911.jpeg?cs=srgb&dl=pexels-panerai-7719911.jpg&fm=jpg',
 'https://images.pexels.com/photos/17584442/pexels-photo-17584442.jpeg?cs=srgb&dl=pexels-rasul70-17584442.jpg&fm=jpg',
 'https://images.pexels.com/photos/11176614/pexels-photo-11176614.jpeg?cs=srgb&dl=pexels-natan-machado-fotografia-gastronomica-162809799-11176614.jpg&fm=jpg',
 'https://images.pexels.com/photos/13869852/pexels-photo-13869852.jpeg?cs=srgb&dl=pexels-bertellifotografia-13869852.jpg&fm=jpg',
 'https://images.pexels.com/photos/10295769/pexels-photo-10295769.jpeg?cs=srgb&dl=pexels-valeriya-10295769.jpg&fm=jpg',
 'https://images.pexels.com/photos/9210/food-japanese-food-photography-sushi.jpg?cs=srgb&dl=pexels-clickerhappy-9210.jpg&fm=jpg',
 'https://images.pexels.com/photos/31286666/pexels-photo-31286666.jpeg?cs=srgb&dl=pexels-luisa-andalecio-2150540126-31286666.jpg&fm=jpg',
];

async function download(url, dest) {
    const r = await fetch(url);
    const buf = Buffer.from(await r.arrayBuffer());
    fs.writeFileSync(dest, buf);
}
for (let i=0;i<slugs.length;i++) {
    await download(urls[i], path.join(outDir, slugs[i]+'.jpg'));
    console.log('sushi', slugs[i]);
}
console.log('done');
