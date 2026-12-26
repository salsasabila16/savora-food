// Remote transparent food cut-outs (HTTPS, no local downloads).
const CDN = 'https://pngimg.com/uploads';

export const foodCutouts = {
    burger: `${CDN}/burger_sandwich/burger_sandwich_PNG96722.png`,
    chickenBurger: `${CDN}/burger_sandwich/burger_sandwich_PNG4124.png`,
    margherita: `${CDN}/pizza/pizza_PNG7133.png`,
    pizzaBoard: `${CDN}/pizza/pizza_PNG43996.png`,
    pasta: `${CDN}/pasta/pasta_PNG101.png`,
    sushiSet: `${CDN}/sushi/sushi_PNG98829.png`,
    nigiri: `${CDN}/sushi/sushi_PNG9242.png`,
    juice: `${CDN}/juice/juice_PNG7160.png`,
    mojito: `${CDN}/cocktail/cocktail_PNG36.png`,
    cake: `${CDN}/cake/cake_PNG96930.png`,
};

export const dashboardCategories = [
    { id: 'all', label: 'All Food', image: '/images/hero/hero-feast.jpg' },
    { id: 'burger', label: 'Burger', image: '/images/categories/burger.jpg' },
    { id: 'pizza', label: 'Pizza', image: '/images/categories/pizza.jpg' },
    { id: 'pasta', label: 'Pasta', image: '/images/categories/pasta.jpg' },
    { id: 'sushi', label: 'Sushi', image: '/images/categories/sushi.jpg' },
    { id: 'drinks', label: 'Drinks', image: '/images/categories/drinks.jpg' },
    { id: 'dessert', label: 'Dessert', image: '/images/categories/desserts.jpg' },
];

export const popularDishes = [
    {
        id: 'dash-classic-beef-burger',
        name: 'Classic Beef Burger',
        restaurant: 'Ember Burger House',
        category: 'burger',
        rating: 4.9,
        price: 12.9,
        oldPrice: 16.1,
        discount: 20,
        image: foodCutouts.burger,
    },
    {
        id: 'dash-grilled-chicken-burger',
        name: 'Grilled Chicken Burger',
        restaurant: 'Brioche & Co.',
        category: 'burger',
        rating: 4.7,
        price: 11.5,
        oldPrice: 13.5,
        discount: 15,
        image: foodCutouts.chickenBurger,
    },
    {
        id: 'dash-margherita-pizza',
        name: 'Margherita Pizza',
        restaurant: 'Forno di Roma',
        category: 'pizza',
        rating: 4.8,
        price: 15.2,
        oldPrice: 17.9,
        discount: 15,
        image: foodCutouts.margherita,
    },
    {
        id: 'dash-pepperoni-feast',
        name: 'Pepperoni Feast Pizza',
        restaurant: 'Forno di Roma',
        category: 'pizza',
        rating: 4.8,
        price: 16.4,
        oldPrice: 18.2,
        discount: 10,
        image: foodCutouts.pizzaBoard,
    },
    {
        id: 'dash-aglio-e-olio',
        name: 'Spaghetti Aglio e Olio',
        restaurant: 'Trattoria Bella',
        category: 'pasta',
        rating: 4.8,
        price: 14.5,
        oldPrice: 16.1,
        discount: 10,
        image: foodCutouts.pasta,
    },
    {
        id: 'dash-sushi-party-set',
        name: 'Sushi Party Set',
        restaurant: 'Kuro Sushi Bar',
        category: 'sushi',
        rating: 4.9,
        price: 18.4,
        oldPrice: 24.5,
        discount: 25,
        image: foodCutouts.sushiSet,
    },
    {
        id: 'dash-salmon-nigiri',
        name: 'Salmon Nigiri',
        restaurant: 'Kuro Sushi Bar',
        category: 'sushi',
        rating: 4.9,
        price: 9.8,
        oldPrice: 12.2,
        discount: 20,
        image: foodCutouts.nigiri,
    },
    {
        id: 'dash-strawberry-juice',
        name: 'Strawberry Fresh Juice',
        restaurant: 'Verde Kitchen & Co.',
        category: 'drinks',
        rating: 4.7,
        price: 4.9,
        oldPrice: 5.4,
        discount: 10,
        image: foodCutouts.juice,
    },
    {
        id: 'dash-berry-cream-cake',
        name: 'Berry Cream Cake',
        restaurant: 'Dolce Vita',
        category: 'dessert',
        rating: 4.9,
        price: 6.5,
        oldPrice: 7.6,
        discount: 15,
        image: foodCutouts.cake,
    },
    {
        id: 'dash-mint-mojito',
        name: 'Mint Mojito',
        restaurant: 'Verde Kitchen & Co.',
        category: 'drinks',
        rating: 4.6,
        price: 5.5,
        oldPrice: 6.8,
        discount: 20,
        image: foodCutouts.mojito,
    },
];

export const recentOrders = [
    {
        id: 'SV-2481',
        restaurant: 'Ember Burger House',
        items: '2 items',
        time: '24 Dec, 19:40',
        total: 25.8,
        status: 'Delivered',
        image: foodCutouts.burger,
        dishId: 'dash-classic-beef-burger',
    },
    {
        id: 'SV-2476',
        restaurant: 'Forno di Roma',
        items: '1 item',
        time: '26 Dec, 12:15',
        total: 15.2,
        status: 'On the way',
        image: foodCutouts.margherita,
        dishId: 'dash-margherita-pizza',
    },
    {
        id: 'SV-2470',
        restaurant: 'Kuro Sushi Bar',
        items: '3 items',
        time: '26 Dec, 12:02',
        total: 37.4,
        status: 'Preparing',
        image: foodCutouts.sushiSet,
        dishId: 'dash-sushi-party-set',
    },
];

export const deliveryAddresses = [
    {
        label: 'Home',
        line: 'Jl. Kemang Raya No. 12, Bangka, Mampang Prapatan, Jakarta Selatan',
    },
    {
        label: 'Office',
        line: 'Menara Sentraya, Jl. Iskandarsyah Raya No. 1A, Kebayoran Baru, Jakarta Selatan',
    },
];

export const coupons = {
    SAVORA10: 0.1,
    SAVORA20: 0.2,
};

export const bills = [
    { id: 'INV-2481', title: 'Ember Burger House', date: '24 Dec 2026', amount: 25.8, status: 'Paid' },
    { id: 'INV-2468', title: 'Forno di Roma', date: '18 Dec 2026', amount: 15.2, status: 'Paid' },
    { id: 'INV-2455', title: 'Kuro Sushi Bar', date: '11 Dec 2026', amount: 37.4, status: 'Paid' },
    { id: 'INV-2441', title: 'Verde Kitchen & Co.', date: '04 Dec 2026', amount: 19.9, status: 'Paid' },
];
