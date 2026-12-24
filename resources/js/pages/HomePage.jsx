import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import FoodCategories from '../components/FoodCategories';
import FeaturedRestaurants from '../components/FeaturedRestaurants';
import PopularDishes from '../components/PopularDishes';
import SpecialOffers from '../components/SpecialOffers';
import WhyChooseSavora from '../components/WhyChooseSavora';
import HowItWorks from '../components/HowItWorks';
import CustomerReviews from '../components/CustomerReviews';
import DownloadApp from '../components/DownloadApp';
import { useSavora } from '../context/SavoraContext';

export default function HomePage() {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const { favorites, toggleFavorite, addToCart, addedDishId } = useSavora();

    return (
        <>
            <HeroSection />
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
            <DownloadApp />
        </>
    );
}
