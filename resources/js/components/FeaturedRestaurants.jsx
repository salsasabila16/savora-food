import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Heart, ArrowUpRight, Bike, Plus, Check, ShoppingBag } from 'lucide-react';
import { restaurants, allDishes, categories } from '../data/savoraData';
import { useSavora } from '../context/SavoraContext';

export default function FeaturedRestaurants({ favorites, onToggleFavorite, selectedCategory }) {
    const { addToCart, addedDishId } = useSavora();

    const activeCategory = categories.find((c) => c.id === selectedCategory);

    const displayedRestaurants = useMemo(() => {
        if (!selectedCategory) return restaurants;
        const filtered = restaurants.filter((r) => r.category === selectedCategory);
        return filtered.length > 0 ? filtered : restaurants;
    }, [selectedCategory]);

    const displayedProducts = useMemo(() => {
        if (!selectedCategory) return [];
        return allDishes.filter((d) => d.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <section id="restaurants" className="bg-white py-14 lg:py-16">
            <div className="max-w-[1240px] mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                    <div>
                        <h2 className="text-[28px] sm:text-[32px] font-bold text-[#202020] tracking-tight">
                            {selectedCategory ? activeCategory?.name : 'Restoran Populer'}
                        </h2>
                        <p className="mt-1.5 text-[15px] text-[#777777]">
                            {selectedCategory
                                ? `Menampilkan ${displayedProducts.length} produk`
                                : 'Temukan tempat yang disukai semua orang.'}
                        </p>
                    </div>
                    <Link
                        to="/restaurants"
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#F36B16] hover:text-[#DF5D0C] transition-colors"
                    >
                        <span>Lihat Semua Restoran</span>
                        <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

                {selectedCategory ? (
                    displayedProducts.length === 0 ? (
                        <div className="rounded-2xl border border-[#EEEEEE] bg-[#FFF7EF]/50 p-12 text-center">
                            <ShoppingBag className="w-10 h-10 text-[#F36B16] mx-auto mb-3" />
                            <p className="text-[16px] font-bold text-[#202020]">Tidak ada produk ditemukan</p>
                            <p className="mt-1 text-[14px] text-[#777777]">
                                Coba pilih kategori lain atau hapus filter.
                            </p>
                        </div>
                    ) : (
                        <div className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-2">
                            {displayedProducts.map((dish) => {
                                const isJustDitambahkan = addedDishId === dish.id;
                                return (
                                    <article
                                        key={dish.id}
                                        className="group bg-white rounded-[16px] border border-[#EEEEEE] overflow-hidden transition-all duration-200 hover:shadow-[0_12px_30px_rgba(32,32,32,0.06)] hover:border-[#FF914D]/40 flex flex-col shrink-0 w-[280px] sm:w-[300px] snap-start"
                                    >
                                        <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF7EF]">
                                            <img
                                                src={dish.image}
                                                alt={dish.name}
                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                            />
                                            <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#EEEEEE] shadow-xs">
                                                <Star className="w-3.5 h-3.5 text-[#F36B16] fill-[#F36B16]" />
                                                <span className="text-[12px] font-bold text-[#202020]">
                                                    {dish.rating}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-4 flex flex-col flex-1 justify-between">
                                            <div>
                                                <h3 className="text-[16px] font-bold text-[#202020] leading-snug group-hover:text-[#F36B16] transition-colors line-clamp-2 min-h-[2.5rem]">
                                                    {dish.name}
                                                </h3>
                                                <p className="mt-1 text-[13px] text-[#777777] line-clamp-2">
                                                    {dish.description}
                                                </p>
                                            </div>

                                            <div className="mt-4 pt-3 border-t border-[#EEEEEE] flex items-center justify-between">
                                                <span className="text-[16px] font-extrabold text-[#202020] whitespace-nowrap">
                                                    ${dish.price.toFixed(2)}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => addToCart(dish)}
                                                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                                                        isJustDitambahkan
                                                            ? 'bg-[#202020] text-white'
                                                            : 'bg-[#F36B16] hover:bg-[#DF5D0C] text-white shadow-xs'
                                                    }`}
                                                >
                                                    {isJustDitambahkan ? (
                                                        <>
                                                            <Check className="w-3.5 h-3.5 shrink-0" />
                                                            <span>Ditambahkan</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Plus className="w-3.5 h-3.5 shrink-0" />
                                                            <span>Tambah</span>
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )
                ) : (
                    <div className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-2">
                        {displayedRestaurants.map((restaurant) => {
                            const isFav = favorites.includes(restaurant.id);
                            return (
                                <article
                                    key={restaurant.id}
                                    className="group bg-white rounded-[16px] border border-[#EEEEEE] overflow-hidden transition-all duration-200 hover:shadow-[0_12px_30px_rgba(32,32,32,0.06)] hover:border-[#FF914D]/40 flex flex-col shrink-0 w-[280px] sm:w-[300px] snap-start"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF7EF]">
                                        <img
                                            src={restaurant.image}
                                            alt={restaurant.name}
                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => onToggleFavorite(restaurant.id)}
                                            aria-label={`Favorite ${restaurant.name}`}
                                            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs border border-[#EEEEEE] flex items-center justify-center shadow-xs hover:scale-105 transition-transform cursor-pointer"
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

                                    <div className="p-4 flex flex-col flex-1 justify-between">
                                        <div>
                                            <div className="flex items-start justify-between gap-2">
                                                <h3 className="text-[16px] font-bold text-[#202020] leading-snug group-hover:text-[#F36B16] transition-colors">
                                                    {restaurant.name}
                                                </h3>
                                                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E5] shrink-0">
                                                    <Star className="w-3.5 h-3.5 text-[#F36B16] fill-[#F36B16]" />
                                                    <span className="text-[12px] font-bold text-[#202020]">
                                                        {restaurant.rating}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="mt-1 text-[13px] text-[#777777]">
                                                {restaurant.cuisine}
                                            </p>
                                        </div>

                                        <div className="mt-4 pt-3 border-t border-[#EEEEEE] flex items-center justify-between text-[12px] font-medium text-[#777777]">
                                            <span className="inline-flex items-center gap-1.5">
                                                <Clock className="w-3.5 h-3.5 text-[#F36B16]" />
                                                {restaurant.deliveryTime}
                                            </span>
                                            <span className="inline-flex items-center gap-1.5">
                                                <Bike className="w-3.5 h-3.5 text-[#777777]" />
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
            </div>
        </section>
    );
}
