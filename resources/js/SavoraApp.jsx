import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FoodCategories from './components/FoodCategories';
import FeaturedRestaurants from './components/FeaturedRestaurants';
import PopularDishes from './components/PopularDishes';
import SpecialOffers from './components/SpecialOffers';
import WhyChooseSavora from './components/WhyChooseSavora';
import HowItWorks from './components/HowItWorks';
import CustomerReviews from './components/CustomerReviews';
import DownloadApp from './components/DownloadApp';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

export default function SavoraApp() {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [favorites, setFavorites] = useState(['ember-burger-house']);
    const [cartItems, setCartItems] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [addedDishId, setAddedDishId] = useState(null);
    const [language, setLanguage] = useState('EN');

    const handleToggleFavorite = (restaurantId) => {
        setFavorites((prev) =>
            prev.includes(restaurantId)
                ? prev.filter((id) => id !== restaurantId)
                : [...prev, restaurantId]
        );
    };

    const handleAddToCart = (dish) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === dish.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...dish, quantity: 1 }];
        });
        setAddedDishId(dish.id);
        setTimeout(() => setAddedDishId(null), 1200);
    };

    const handleUpdateQuantity = (id, delta) => {
        setCartItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity + delta } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const handleRemoveItem = (id) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="min-h-screen flex flex-col bg-white text-[#202020]">
            <Navbar
                cartCount={totalCartCount}
                onOpenCart={() => setCartOpen(true)}
                language={language}
                onChangeLanguage={setLanguage}
            />

            <main className="flex-1">
                <HeroSection />
                <FoodCategories
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />
                <FeaturedRestaurants
                    favorites={favorites}
                    onToggleFavorite={handleToggleFavorite}
                    selectedCategory={selectedCategory}
                />
                <PopularDishes
                    onAddToCart={handleAddToCart}
                    addedDishId={addedDishId}
                />
                <SpecialOffers />
                <WhyChooseSavora />
                <HowItWorks />
                <CustomerReviews />
                <DownloadApp />
            </main>

            <Footer />

            <CartDrawer
                isOpen={cartOpen}
                onClose={() => setCartOpen(false)}
                items={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
            />
        </div>
    );
}
