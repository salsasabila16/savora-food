import fs from 'fs';
import path from 'path';

const outDir = 'public/images/products';
const pizzaSlugs = ['margherita-pizza','diavola-pizza','pepperoni-pizza','quattro-formaggi','hawaiian-pizza','veggie-supreme','meat-lovers','truffle-pizza','bbq-chicken-pizza','carbonara-pizza'];
const drinkSlugs = ['iced-matcha-and-citrus','lemon-iced-tea','mango-smoothie','iced-latte','fresh-orange-juice','green-tea','strawberry-milkshake','cold-brew-coffee','sparkling-water','chocolate-milkshake'];

const pizzaUrls = [
 'https://images.pexels.com/photos/6068717/pexels-photo-6068717.jpeg?cs=srgb&dl=pexels-dariogarcia-6068717.jpg&fm=jpg',
 'https://images.pexels.com/photos/5903382/pexels-photo-5903382.jpeg?cs=srgb&dl=pexels-roman-odintsov-5903382.jpg&fm=jpg',
 'https://images.pexels.com/photos/9685264/pexels-photo-9685264.jpeg?cs=srgb&dl=pexels-matreding-9685264.jpg&fm=jpg',
 'https://images.pexels.com/photos/31596394/pexels-photo-31596394.jpeg?cs=srgb&dl=pexels-sonali-mehta-1514525371-31596394.jpg&fm=jpg',
 'https://images.pexels.com/photos/20882533/pexels-photo-20882533.jpeg?cs=srgb&dl=pexels-renestrgar-20882533.jpg&fm=jpg',
 'https://images.pexels.com/photos/30478775/pexels-photo-30478775.jpeg?cs=srgb&dl=pexels-rodrigo-ortega-2044210904-30478775.jpg&fm=jpg',
 'https://images.pexels.com/photos/16890470/pexels-photo-16890470.jpeg?cs=srgb&dl=pexels-renestrgar-16890470.jpg&fm=jpg',
 'https://images.pexels.com/photos/35759997/pexels-photo-35759997.jpeg?cs=srgb&dl=pexels-willians-huerta-2157111846-35759997.jpg&fm=jpg',
 'https://images.pexels.com/photos/35760010/pexels-photo-35760010.jpeg?cs=srgb&dl=pexels-willians-huerta-2157111846-35760010.jpg&fm=jpg',
 'https://images.pexels.com/photos/36430039/pexels-photo-36430039.jpeg?cs=srgb&dl=pexels-willians-huerta-2157111846-36430039.jpg&fm=jpg',
];

const drinkUrls = [
 'https://www.thecocktaildb.com/images/media/drink/2x8thr1504816928.jpg',
 'https://www.thecocktaildb.com/images/media/drink/l3cd7f1504818306.jpg',
 'https://www.thecocktaildb.com/images/media/drink/tqpvqp1472668328.jpg',
 'https://www.thecocktaildb.com/images/media/drink/xuxpxt1479209317.jpg',
 'https://www.thecocktaildb.com/images/media/drink/v0at4i1582478473.jpg',
 'https://www.thecocktaildb.com/images/media/drink/rhhwmp1493067619.jpg',
 'https://www.thecocktaildb.com/images/media/drink/l74qo91582480316.jpg',
 'https://www.thecocktaildb.com/images/media/drink/808mxk1487602471.jpg',
 'https://www.thecocktaildb.com/images/media/drink/xwtptq1441247579.jpg',
 'https://www.thecocktaildb.com/images/media/drink/1mvjxg1504348579.jpg',
];

async function download(url, dest) {
    const r = await fetch(url);
    const buf = Buffer.from(await r.arrayBuffer());
    fs.writeFileSync(dest, buf);
}

for (let i=0;i<pizzaSlugs.length;i++) {
    await download(pizzaUrls[i], path.join(outDir, pizzaSlugs[i]+'.jpg'));
    console.log('pizza', pizzaSlugs[i]);
}
for (let i=0;i<drinkSlugs.length;i++) {
    await download(drinkUrls[i], path.join(outDir, drinkSlugs[i]+'.jpg'));
    console.log('drink', drinkSlugs[i]);
}
console.log('done');
