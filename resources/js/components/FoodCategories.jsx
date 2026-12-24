import React from 'react';
import { categories } from '../data/savoraData';

export default function FoodCategories({ selectedCategory, onSelectCategory }) {
    return (
        <section id="categories" className="bg-white mt-4 lg:mt-6 py-14 lg:py-16 border-t border-[#EEEEEE]/70">
            <div className="max-w-[1240px] mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                    <div>
                        <h2 className="text-[28px] sm:text-[32px] font-bold text-[#202020] tracking-tight">
                            Jelajahi Kategori Kami
                        </h2>
                        <p className="mt-1.5 text-[15px] text-[#777777]">
                            Temukan sesuatu yang lezat untuk setiap selera.
                        </p>
                    </div>
                    {selectedCategory && (
                        <button
                            type="button"
                            onClick={() => onSelectCategory(null)}
                            className="self-start sm:self-auto text-[14px] font-semibold text-[#F36B16] hover:text-[#DF5D0C] cursor-pointer"
                        >
                            Hapus filter
                        </button>
                    )}
                </div>

                {/* Horizontal Category Strip */}
                <div className="flex items-start gap-5 lg:grid lg:grid-cols-7 lg:gap-6 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
                    {categories.map((cat) => {
                        const isActive = selectedCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => onSelectCategory(isActive ? null : cat.id)}
                                className="group flex flex-col items-center shrink-0 w-[104px] lg:w-auto cursor-pointer focus:outline-none"
                            >
                                <div
                                    className={`w-[88px] h-[88px] sm:w-[92px] sm:h-[92px] rounded-2xl p-1.5 bg-[#FFF7EF] border transition-all duration-200 overflow-hidden ${
                                        isActive
                                            ? 'border-[#F36B16] ring-2 ring-[#F36B16]/20 shadow-sm'
                                            : 'border-[#EEEEEE] group-hover:border-[#FF914D] group-hover:-translate-y-0.5 group-hover:shadow-sm'
                                    }`}
                                >
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <span
                                    className={`mt-3 text-[14px] font-semibold transition-colors ${
                                        isActive
                                            ? 'text-[#F36B16]'
                                            : 'text-[#202020] group-hover:text-[#F36B16]'
                                    }`}
                                >
                                    {cat.name}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
