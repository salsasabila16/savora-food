import fs from 'fs';

const data = {
  burger: [
    ['Classic Beef Burger','https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85'],
    ['Cheese Burger','https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=800&q=85'],
    ['Double Beef Burger','https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=85'],
    ['Crispy Chicken Burger','https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800&q=85'],
    ['BBQ Beef Burger','https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=85'],
    ['Mushroom Swiss Burger','https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&q=85'],
    ['Spicy Chicken Burger','https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800&q=85'],
    ['Bacon Cheese Burger','https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=800&q=85'],
    ['Black Pepper Beef Burger','https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800&q=85'],
    ['Fish Fillet Burger','https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=85'],
    ['Double Chicken Burger','https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&q=85'],
    ['Premium Signature Burger','https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85'],
  ],
  pizza: [
    ['Margherita Pizza','https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=85'],
    ['Pepperoni Pizza','https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=85'],
    ['Cheese Lovers Pizza','https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=85'],
    ['Meat Lovers Pizza','https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=85'],
    ['BBQ Chicken Pizza','https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800&q=85'],
    ['Hawaiian Pizza','https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800&q=85'],
    ['Supreme Pizza','https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800&q=85'],
    ['Mushroom Pizza','https://images.unsplash.com/photo-1573821663912-569905455b1c?w=800&q=85'],
    ['Veggie Pizza','https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=800&q=85'],
    ['Four Cheese Pizza','https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&q=85'],
    ['Beef Sausage Pizza','https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800&q=85'],
    ['Truffle Pizza','https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=800&q=85'],
  ],
  sushi: [
    ['Salmon Nigiri','https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=85'],
    ['Salmon Sashimi','https://images.unsplash.com/photo-1534482421-64566f976cfa?w=800&q=85'],
    ['California Roll','https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=85'],
    ['Spicy Tuna Roll','https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=85'],
    ['Dragon Roll','https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&q=85'],
    ['Philadelphia Roll','https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=800&q=85'],
    ['Rainbow Roll','https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=85'],
    ['Ebi Nigiri','https://images.unsplash.com/photo-1563612116625-3012372fccce?w=800&q=85'],
    ['Unagi Roll','https://images.unsplash.com/photo-1615361200141-f45040f367be?w=800&q=85'],
    ['Tempura Roll','https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=800&q=85'],
    ['Tobiko Sushi','https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=85'],
    ['Salmon Aburi','https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=85'],
  ],
  'rice-bowls': [
    ['Chicken Teriyaki Rice Bowl','https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=85'],
    ['Beef Yakiniku Rice Bowl','https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=85'],
    ['Chicken Katsu Rice Bowl','https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=85'],
    ['Spicy Korean Chicken Bowl','https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=85'],
    ['Beef Bulgogi Rice Bowl','https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=85'],
    ['Japanese Curry Chicken Bowl','https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=85'],
    ['Honey Garlic Chicken Bowl','https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=85'],
    ['Black Pepper Beef Bowl','https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=85'],
    ['Salted Egg Chicken Bowl','https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=800&q=85'],
    ['Crispy Chicken Sambal Matah Bowl','https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=85'],
    ['Grilled Salmon Rice Bowl','https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=85'],
    ['Beef Sambal Bowl','https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=85'],
  ],
  pasta: [
    ['Spaghetti Bolognese','https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&q=85'],
    ['Fettuccine Alfredo','https://images.unsplash.com/photo-1645112411341-6c4fd023882c?w=800&q=85'],
    ['Creamy Carbonara','https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=85'],
    ['Spaghetti Aglio e Olio','https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=85'],
    ['Penne Arrabbiata','https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=85'],
    ['Lasagna Beef','https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&q=85'],
    ['Mac and Cheese','https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=800&q=85'],
    ['Pesto Pasta','https://images.unsplash.com/photo-1516100882582-96c3a05fe590?w=800&q=85'],
    ['Seafood Spaghetti','https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800&q=85'],
    ['Creamy Mushroom Pasta','https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=85'],
    ['Spaghetti Marinara','https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=800&q=85'],
    ['Truffle Cream Pasta','https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&q=85'],
  ],
  drinks: [
    ['Iced Latte','https://media-assets.swiggy.com/swiggy/image/upload/f_auto%2Cq_auto%2Cfl_lossy/nujzidihhyg0x9l9ozri'],
    ['Strawberry Milkshake','https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2024/10/4/f90111e4-f0f4-435e-9bf5-e7b4e73c2499_2f1f245c-2cdf-4435-920c-db24ef688c17.jpg'],
    ['Chocolate Milkshake','https://lessaveursdematante.com/cdn/shop/files/f7b9f6f9-1837-49e6-9333-08b92508031a.jpg?v=1752170822'],
    ['Mango Smoothie','https://b.zmtcdn.com/data/pictures/chains/2/21141022/1163a56b36aed1bf1d85db5106dac586.jpg'],
    ['Peach Iced Tea','https://catalogue.bikanervala.com/cdn/shop/files/PeachIceTea.jpg?v=1776850460&width=1020'],
    ['Fresh Orange Juice','https://www.naturesgardencrafts.com/cdn/shop/files/26244-fresh-squeezed-orange-fragrance-oil-thumbnail.jpg?v=1773496821'],
    ['Blueberry Smoothie','https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2024/6/13/3e15ef83-84ad-4ce2-a92f-0bcf328f6b65_4393ba06-8c63-4cbe-9a80-b75e343b93e5.jpg'],
    ['Iced Caramel Macchiato','https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/iced_caramel_macchiato_venti_size.jpg'],
    ['Strawberry Lemonade','https://images.deliveryhero.io/image/fd-my/LH/vge8-listing.jpg'],
    ['Lemon Iced Tea','https://ik.warmlyyours.com/img/from-iced-tea-to-winter-ice-porches-protect-your-home-part-1-design-krsnhp.jpeg?tr=w-1200%3Adpr-auto'],
    ['Strawberry Iced Tea','https://images.unsplash.com/photo-1771962525063-bffd5f4b0b25?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000'],
    ['Watermelon Juice','https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI2LTAxL3Jhd3BpeGVsX29mZmljZV8zMV91bHRyYS1yZWFsaXN0aWNfc3RvY2tfcGhvdG9fb2Zfd2F0ZXJtZWxvbl9qdV9jMmU5ZGU3Mi02YmFjLTQ5ZDUtYjI4Ni0zYmMwNGZiMjRmYmRfMS5qcGc.jpg'],
  ],
  desserts: [
    ['Chocolate Lava Cake','https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=85'],
    ['Strawberry Cheesecake','https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=85'],
    ['Tiramisu','https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=85'],
    ['Red Velvet Cake','https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=800&q=85'],
    ['Chocolate Brownies','https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=800&q=85'],
    ['Panna Cotta','https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=85'],
    ['Belgian Waffle','https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800&q=85'],
    ['Pancake with Maple Syrup','https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&q=85'],
    ['Strawberry Ice Cream','https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=85'],
    ['Churros Chocolate','https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=800&q=85'],
    ['Mango Pudding','https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=85'],
    ['Blueberry Muffin','https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&q=85'],
  ],
};

const products = [];
let id = 1;
for (const [cat, items] of Object.entries(data)) {
  items.forEach(([name, image], idx) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    products.push({
      id: slug,
      name,
      restaurant: 'SAVORA Kitchen',
      category: cat,
      rating: +(4.5 + Math.random() * 0.4).toFixed(1),
      price: +(Math.random() * 8 + 4).toFixed(2),
      image,
      description: `Nikmati ${name} segar dari SAVORA.`,
    });
  });
}

fs.writeFileSync('database/data/products.json', JSON.stringify(products, null, 2));
console.log('generated', products.length);