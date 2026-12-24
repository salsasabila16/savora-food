import React, { useMemo, useState } from 'react';
import { Search, Star, Clock, Bike, Heart } from 'lucide-react';
import { restaurants } from '../data/mozzoData';
import { useMozzo } from '../context/MozzoContext';

const cuisineFilters = ['Semua', 'Burger', 'Italian', 'Jepang', 'Mangkuk Sehat'];

export default function RestaurantsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCuisine, setSelectedCuisine] = useState('Semua');
    const [freeDeliveryOnly, setFreeDeliveryOnly] = useState(false);
    const { favorites, toggleFavorite } = useMozzo();

    const filteredRestaurants = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return restaurants.filter((restaurant) => {
            const matchesCuisine =
                selectedCuisine === 'Semua' || restaurant.cuisineTag === selectedCuisine;
            const matchesDelivery =
                !freeDeliveryOnly || restaurant.deliveryFeeValue === 0;
            const matchesQuery =
                !query ||
                restaurant.name.toLowerCase().includes(query) ||
                restaurant.cuisine.toLowerCase().includes(query);
            return matchesCuisine && matchesDelivery && matchesQuery;
        });
    }, [searchQuery, selectedCuisine, freeDeliveryOnly]);

    return (
        <div className="bg-white">
            {/* Page Header */}
            <section className="relative bg-cover bg-center bg-no-repeat border-b border-[#EEEEEE] min-h-[360px]" style={{ backgroundImage: "url('/assets/restorant/savora-restorant.png')" }}>
                <div className="max-w-[1240px] mx-auto px-6 py-12 lg:py-16">
                    <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#F36B16] mb-2">
                        Dapur Mitra
                    </span>
                    <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#202020] tracking-tight">
                        Jelajahi Restoran
                    </h1>
                    <p className="mt-2 text-[16px] text-[#777777] max-w-[540px]">
                        Temukan bistro unggulan, pizzeria panggang kayu, dan dapur segar yang mengantar ke pintu Anda.
                    </p>

                    {/* Search Bar */}
                    <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-[#777777] absolute left-4 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari restoran atau masakan..."
                                className="w-full h-12 pl-11 pr-4 rounded-xl bg-white border border-[#EEEEEE] text-[14px] text-[#202020] placeholder:text-[#777777] focus:outline-none focus:border-[#F36B16]"
                            />
                        </div>

                        <button
                            type="button"
                            onClick={() => setFreeDeliveryOnly(!freeDeliveryOnly)}
                            className={`h-12 px-5 rounded-xl text-[14px] font-semibold border transition-colors cursor-pointer ${
                                freeDeliveryOnly
                                    ? 'bg-[#F36B16] text-white border-[#F36B16]'
                                    : 'bg-white text-[#202020] border-[#EEEEEE] hover:border-[#FF914D]'
                            }`}
                        >
                            Hanya Gratis Ongkir
                        </button>
                    </div>
                </div>
            </section>

            {/* Cuisine Filters & Grid */}
            <section className="max-w-[1240px] mx-auto px-6 py-12">
                <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-3 mb-8">
                    {cuisineFilters.map((cuisine) => (
                        <button
                            key={cuisine}
                            type="button"
                            onClick={() => setSelectedCuisine(cuisine)}
                            className={`px-4 py-2 rounded-full text-[13px] font-semibold shrink-0 transition-colors cursor-pointer ${
                                selectedCuisine === cuisine
                                    ? 'bg-[#F36B16] text-white'
                                    : 'bg-[#FFF7EF] text-[#202020] border border-[#EEEEEE] hover:border-[#FF914D]'
                            }`}
                        >
                            {cuisine}
                        </button>
                    ))}
                </div>

                {filteredRestaurants.length === 0 ? (
                    <div className="rounded-2xl border border-[#EEEEEE] bg-[#FFF7EF]/50 p-12 text-center">
                        <p className="text-[16px] font-bold text-[#202020]">Tidak ada restoran ditemukan</p>
                        <p className="mt-1 text-[14px] text-[#777777]">
                            Coba sesuaikan pencarian atau filter masakan Anda.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredRestaurants.map((restaurant) => {
                            const isFav = favorites.includes(restaurant.id);
                            return (
                                <article
                                    key={restaurant.id}
                                    className="group bg-white rounded-[16px] border border-[#EEEEEE] overflow-hidden transition-all duration-200 hover:shadow-[0_12px_30px_rgba(32,32,32,0.06)] hover:border-[#FF914D]/40 flex flex-col"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF7EF]">
                                        <img
                                            src={restaurant.image}
                                            alt={restaurant.name}
                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => toggleFavorite(restaurant.id)}
                                            aria-label={`Favorite ${restaurant.name}`}
                                            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#EEEEEE] flex items-center justify-center shadow-xs hover:scale-105 transition-transform cursor-pointer"
                                        >
                                            <Heart
                                                className={`w-4 h-4 transition-colors ${
                                                    isFav
                                                        ? 'fill-[#F36B16] text-[#F36B16]'
                                                        : 'text-[#202020]'
                                                }`}
                                            />
                                        </button>
                                    </div>

                                    <div className="p-5 flex flex-col flex-1 justify-between">
                                        <div>
                                            <div className="flex items-start justify-between gap-2">
                                                <h2 className="text-[17px] font-bold text-[#202020] leading-snug group-hover:text-[#F36B16] transition-colors">
                                                    {restaurant.name}
                                                </h2>
                                                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FFF0E5] shrink-0">
                                                    <Star className="w-3.5 h-3.5 text-[#F36B16] fill-[#F36B16]" />
                                                    <span className="text-[12px] font-bold text-[#202020]">
                                                        {restaurant.rating}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="mt-1 text-[13px] text-[#777777]">
                                                {restaurant.cuisine} • {restaurant.reviewsCount} ulasan
                                            </p>
                                        </div>

                                        <div className="mt-4 pt-3.5 border-t border-[#EEEEEE] flex items-center justify-between text-[13px] font-medium text-[#777777]">
                                            <span className="inline-flex items-center gap-1.5">
                                                <Clock className="w-4 h-4 text-[#F36B16]" />
                                                {restaurant.deliveryTime}
                                            </span>
                                            <span className="inline-flex items-center gap-1.5">
                                                <Bike className="w-4 h-4 text-[#777777]" />
                                                {restaurant.deliveryFee === 'Free'
                                                    ? 'Gratis ongkir'
                                                    : `${restaurant.deliveryFee} ongkir`}
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}
