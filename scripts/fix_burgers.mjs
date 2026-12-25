import fs from 'fs';
import path from 'path';

const outDir = 'public/images/products';
const slugs = ['classic-beef-burger','truffle-double-smash','smoky-bbq-burger','cheeseburger-deluxe','double-bacon-burger','spicy-jalapeno-burger','mushroom-swiss-burger','bbq-ranch-burger','avocado-burger','teriyaki-burger'];
const urls = [
 'https://images.pexels.com/photos/33502810/pexels-photo-33502810.jpeg?cs=srgb&dl=pexels-mehmetography-2153058108-33502810.jpg&fm=jpg',
 'https://images.pexels.com/photos/36007382/pexels-photo-36007382.jpeg?cs=srgb&dl=pexels-hacihuseyinerol-36007382.jpg&fm=jpg',
 'https://images.pexels.com/photos/15010285/pexels-photo-15010285.jpeg?cs=srgb&dl=pexels-natan-machado-fotografia-gastronomica-162809799-15010285.jpg&fm=jpg',
 'https://images.pexels.com/photos/12325102/pexels-photo-12325102.jpeg?cs=srgb&dl=pexels-thegoodburger-12325102.jpg&fm=jpg',
 'https://images.pexels.com/photos/12325094/pexels-photo-12325094.jpeg?cs=srgb&dl=pexels-thegoodburger-12325094.jpg&fm=jpg',
 'https://images.pexels.com/photos/12325098/pexels-photo-12325098.jpeg?cs=srgb&dl=pexels-thegoodburger-12325098.jpg&fm=jpg',
 'https://images.pexels.com/photos/18796078/pexels-photo-18796078.jpeg?cs=srgb&dl=pexels-foodphotography-18796078.jpg&fm=jpg',
 'https://images.pexels.com/photos/18796075/pexels-photo-18796075.jpeg?cs=srgb&dl=pexels-foodphotography-18796075.jpg&fm=jpg',
 'https://images.pexels.com/photos/15076700/pexels-photo-15076700.jpeg?cs=srgb&dl=pexels-nshakya-15076700.jpg&fm=jpg',
 'https://images.pexels.com/photos/7764700/pexels-photo-7764700.jpeg?cs=srgb&dl=pexels-tahaasamett-7764700.jpg&fm=jpg',
];

async function download(url, dest) {
    const r = await fetch(url);
    const buf = Buffer.from(await r.arrayBuffer());
    fs.writeFileSync(dest, buf);
}
for (let i=0;i<slugs.length;i++) {
    await download(urls[i], path.join(outDir, slugs[i]+'.jpg'));
    console.log('burger', slugs[i]);
}
console.log('done');
