import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import SideDecorations from '../components/SideDecorations';
import FoodCategories from '../components/FoodCategories';
import FeaturedRestaurants from '../components/FeaturedRestaurants';
import PopularDishes from '../components/PopularDishes';
import SpecialOffers from '../components/SpecialOffers';
import WhyChooseSavora from '../components/WhyChooseSavora';
import HowItWorks from '../components/HowItWorks';
import CustomerReviews from '../components/CustomerReviews';
import OrderCTA from '../components/OrderCTA';
import { useSavora } from '../context/SavoraContext';

export default function HomePage() {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const { favorites, toggleFavorite, addToCart, addedDishId } = useSavora();

    return (
        <>
            <HeroSection />
            <div className="relative overflow-hidden">
                <SideDecorations />

                <div className="relative z-10">
                    <FoodCategories
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />
                    <FeaturedRestaurants
                        favorites={favorites}
                        onToggleFavorite={toggleFavorite}
                        selectedCategory={selectedCategory}
                    />
                    <PopularDishes
                        onAddToCart={addToCart}
                        addedDishId={addedDishId}
                    />
                    <SpecialOffers />
                    <WhyChooseSavora />
                    <HowItWorks />
                    <CustomerReviews />
                    <OrderCTA />
                </div>
            </div>
        </>
    );
}
