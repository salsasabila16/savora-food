import fs from 'fs';

const products = JSON.parse(fs.readFileSync('database/data/products.json', 'utf8'));

const urls = {
  burger: [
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
    'https://images.pexels.com/photos/31119082/pexels-photo-31119082.jpeg?cs=srgb&dl=pexels-augustocarneirojr-31119082.jpg&fm=jpg',
    'https://images.pexels.com/photos/19055681/pexels-photo-19055681.jpeg?cs=srgb&dl=pexels-arjunn-la-1561931-19055681.jpg&fm=jpg',
  ],
  pizza: [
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
    'https://images.pexels.com/photos/3731422/pexels-photo-3731422.jpeg?cs=srgb&dl=pexels-horizon-content-2100060-3731422.jpg&fm=jpg',
    'https://images.pexels.com/photos/27582714/pexels-photo-27582714.jpeg?cs=srgb&dl=pexels-collab-media-173741945-27582714.jpg&fm=jpg',
  ],
  sushi: [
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
    'https://images.pexels.com/photos/28291553/pexels-photo-28291553.jpeg?cs=srgb&dl=pexels-valeriya-28291553.jpg&fm=jpg',
    'https://images.pexels.com/photos/36317035/pexels-photo-36317035.jpeg?cs=srgb&dl=pexels-davegarcia-36317035.jpg&fm=jpg',
  ],
  'rice-bowls': [
    'https://images.pexels.com/photos/35267281/pexels-photo-35267281.jpeg?cs=srgb&dl=pexels-miltonphotography-35267281.jpg&fm=jpg',
    'https://images.pexels.com/photos/5604829/pexels-photo-5604829.png?cs=srgb&dl=pexels-cphbythea-5604829.jpg&fm=jpg',
    'https://images.pexels.com/photos/1306548/pexels-photo-1306548.jpeg?cs=srgb&dl=pexels-suzyhazelwood-1306548.jpg&fm=jpg',
    'https://images.pexels.com/photos/10294598/pexels-photo-10294598.jpeg?cs=srgb&dl=pexels-maydawin-10294598.jpg&fm=jpg',
    'https://images.pexels.com/photos/8108020/pexels-photo-8108020.jpeg?cs=srgb&dl=pexels-mart-production-8108020.jpg&fm=jpg',
    'https://images.pexels.com/photos/8108069/pexels-photo-8108069.jpeg?cs=srgb&dl=pexels-mart-production-8108069.jpg&fm=jpg',
    'https://images.pexels.com/photos/17424346/pexels-photo-17424346.jpeg?cs=srgb&dl=pexels-bphet-17424346.jpg&fm=jpg',
    'https://images.pexels.com/photos/15387051/pexels-photo-15387051.jpeg?cs=srgb&dl=pexels-yesehoon-15387051.jpg&fm=jpg',
    'https://images.pexels.com/photos/8956718/pexels-photo-8956718.jpeg?cs=srgb&dl=pexels-makafood-82669418-8956718.jpg&fm=jpg',
    'https://images.pexels.com/photos/5850339/pexels-photo-5850339.jpeg?cs=srgb&dl=pexels-fox-58267-5850339.jpg&fm=jpg',
    'https://images.pexels.com/photos/31346219/pexels-photo-31346219.jpeg?cs=srgb&dl=pexels-tugba-31346219.jpg&fm=jpg',
    'https://images.pexels.com/photos/11668705/pexels-photo-11668705.jpeg?cs=srgb&dl=pexels-markus-winkler-1430818-11668705.jpg&fm=jpg',
  ],
  pasta: [
    'https://images.pexels.com/photos/31637793/pexels-photo-31637793.jpeg?cs=srgb&dl=pexels-gu-ko-2150570603-31637793.jpg&fm=jpg',
    'https://images.pexels.com/photos/31637792/pexels-photo-31637792.jpeg?cs=srgb&dl=pexels-gu-ko-2150570603-31637792.jpg&fm=jpg',
    'https://images.pexels.com/photos/31637791/pexels-photo-31637791.jpeg?cs=srgb&dl=pexels-gu-ko-2150570603-31637791.jpg&fm=jpg',
    'https://images.pexels.com/photos/546945/pexels-photo-546945.jpeg?cs=srgb&dl=pexels-maurijn-pach-166875-546945.jpg&fm=jpg',
    'https://images.pexels.com/photos/14070585/pexels-photo-14070585.jpeg?cs=srgb&dl=pexels-vasilis-michalopoulos-342800152-14070585.jpg&fm=jpg',
    'https://images.pexels.com/photos/30622085/pexels-photo-30622085.jpeg?cs=srgb&dl=pexels-shootsaga-30622085.jpg&fm=jpg',
    'https://images.pexels.com/photos/19098022/pexels-photo-19098022.png?cs=srgb&dl=pexels-saif-allah-dawoud-576915631-19098022.jpg&fm=jpg',
    'https://images.pexels.com/photos/14930762/pexels-photo-14930762.jpeg?cs=srgb&dl=pexels-shameel-mukkath-3421394-14930762.jpg&fm=jpg',
    'https://images.pexels.com/photos/5640019/pexels-photo-5640019.jpeg?cs=srgb&dl=pexels-shameel-mukkath-3421394-5640019.jpg&fm=jpg',
    'https://images.pexels.com/photos/5640048/pexels-photo-5640048.jpeg?cs=srgb&dl=pexels-shameel-mukkath-3421394-5640048.jpg&fm=jpg',
    'https://images.pexels.com/photos/5640046/pexels-photo-5640046.jpeg?cs=srgb&dl=pexels-shameel-mukkath-3421394-5640046.jpg&fm=jpg',
    'https://images.pexels.com/photos/31269842/pexels-photo-31269842.jpeg?cs=srgb&dl=pexels-bon-appetit-2097728995-31269842.jpg&fm=jpg',
  ],
  drinks: [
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
    'https://www.thecocktaildb.com/images/media/drink/h5za6y1582477994.jpg',
    'https://www.thecocktaildb.com/images/media/drink/xz8igv1504888995.jpg',
  ],
  desserts: [
    'https://images.pexels.com/photos/31868442/pexels-photo-31868442.jpeg?cs=srgb&dl=pexels-uri-cherni-1893873001-31868442.jpg&fm=jpg',
    'https://images.pexels.com/photos/39240989/pexels-photo-39240989.jpeg?cs=srgb&dl=pexels-vi-t-anh-nguy-n-2150409023-39240989.jpg&fm=jpg',
    'https://images.pexels.com/photos/12927170/pexels-photo-12927170.jpeg?cs=srgb&dl=pexels-enginakyurt-12927170.jpg&fm=jpg',
    'https://images.pexels.com/photos/14996603/pexels-photo-14996603.jpeg?cs=srgb&dl=pexels-sylwester-ficek-154797634-14996603.jpg&fm=jpg',
    'https://images.pexels.com/photos/16544183/pexels-photo-16544183.jpeg?cs=srgb&dl=pexels-bernhard-hagen-45078018-16544183.jpg&fm=jpg',
    'https://images.pexels.com/photos/11745425/pexels-photo-11745425.jpeg?cs=srgb&dl=pexels-alex-kad-196942-11745425.jpg&fm=jpg',
    'https://images.pexels.com/photos/11745450/pexels-photo-11745450.jpeg?cs=srgb&dl=pexels-alex-kad-196942-11745450.jpg&fm=jpg',
    'https://images.pexels.com/photos/11745423/pexels-photo-11745423.jpeg?cs=srgb&dl=pexels-alex-kad-196942-11745423.jpg&fm=jpg',
    'https://images.pexels.com/photos/8176299/pexels-photo-8176299.jpeg?cs=srgb&dl=pexels-danikprihodko-8176299.jpg&fm=jpg',
    'https://images.pexels.com/photos/8753563/pexels-photo-8753563.jpeg?cs=srgb&dl=pexels-picsfast-8753563.jpg&fm=jpg',
    'https://images.pexels.com/photos/13760716/pexels-photo-13760716.jpeg?cs=srgb&dl=pexels-huseyin-fatih-ozden-83497050-13760716.jpg&fm=jpg',
    'https://images.pexels.com/photos/18560660/pexels-photo-18560660.jpeg?cs=srgb&dl=pexels-anna-krupa-510283934-18560660.jpg&fm=jpg',
  ],
};

const byCat = {};
for (const p of products) {
  (byCat[p.category] ||= []).push(p);
}

for (const [cat, list] of Object.entries(byCat)) {
  const u = urls[cat];
  list.forEach((p, i) => {
    p.image = u[i % u.length];
  });
}

fs.writeFileSync('database/data/products.json', JSON.stringify(products, null, 2));
console.log('assigned', products.length);