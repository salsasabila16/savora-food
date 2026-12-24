import React from 'react';
import { Star, Plus, Check } from 'lucide-react';
import { popularDishes } from '../data/savoraData';

export default function PopularDishes({ onAddToCart, addedDishId }) {
    return (
        <section id="popular-dishes" className="bg-white py-14 lg:py-16 border-t border-[#EEEEEE]/70">
            <div className="max-w-[1240px] mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                    <div>
                        <h2 className="text-[28px] sm:text-[32px] font-bold text-[#202020] tracking-tight">
                            Hidangan Populer
                        </h2>
                        <p className="mt-1.5 text-[15px] text-[#777777]">
                            Makanan lezat pilihan untuk Anda.
                        </p>
                    </div>
                </div>

                {/* 4-column Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {popularDishes.map((dish) => {
                        const isJustDitambahkan = addedDishId === dish.id;
                        return (
                            <article
                                key={dish.id}
                                className="group bg-white rounded-[16px] border border-[#EEEEEE] overflow-hidden transition-all duration-200 hover:shadow-[0_12px_30px_rgba(32,32,32,0.06)] hover:border-[#FF914D]/40 flex flex-col"
                            >
                                {/* Food Photo */}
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

                                {/* Product Info */}
                                <div className="p-4 flex flex-col flex-1 justify-between">
                                    <div>
                                        <h3 className="text-[16px] font-bold text-[#202020] leading-snug line-clamp-2 min-h-[2.5rem]">
                                            {dish.name}
                                        </h3>
                                        <p className="mt-1 text-[13px] text-[#777777] line-clamp-1">
                                            {dish.restaurant}
                                        </p>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between gap-3">
                                        <span className="text-[18px] font-extrabold text-[#202020] whitespace-nowrap">
                                            ${dish.price.toFixed(2)}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => onAddToCart(dish)}
                                            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                                                isJustDitambahkan
                                                    ? 'bg-[#202020] text-white'
                                                    : 'bg-[#F36B16] hover:bg-[#DF5D0C] text-white shadow-xs'
                                            }`}
                                        >
                                            {isJustDitambahkan ? (
                                                <>
                                                    <Check className="w-4 h-4 shrink-0" />
                                                    <span>Ditambahkan</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Plus className="w-4 h-4 shrink-0" />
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
            </div>
        </section>
    );
}
