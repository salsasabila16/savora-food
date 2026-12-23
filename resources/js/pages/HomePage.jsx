import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import FoodCategories from '../components/FoodCategories';
import FeaturedRestaurants from '../components/FeaturedRestaurants';
import PopularDishes from '../components/PopularDishes';
import SpecialOffers from '../components/SpecialOffers';
import WhyChooseMozzo from '../components/WhyChooseMozzo';
import HowItWorks from '../components/HowItWorks';
import CustomerReviews from '../components/CustomerReviews';
import DownloadApp from '../components/DownloadApp';
import { useMozzo } from '../context/MozzoContext';

export default function HomePage() {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const { favorites, toggleFavorite, addToCart, addedDishId } = useMozzo();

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
            <WhyChooseMozzo />
            <HowItWorks />
            <CustomerReviews />
            <DownloadApp />
        </>
    );
}
