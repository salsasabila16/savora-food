import React from 'react';
import { Heart, Star, Plus, Check } from 'lucide-react';

export default function PopularDishCard({ dish, isFavorite, onToggleFavorite, onAdd, isAdded }) {
    return (
        <article className="group flex flex-col rounded-[22px] bg-white p-3 shadow-[0_6px_22px_rgba(23,36,59,0.05)] transition-transform duration-200 hover:-translate-y-0.5">
            <div className="relative flex h-[128px] items-center justify-center rounded-[16px] bg-[#FFF7EF]">
                {dish.discount > 0 && (
                    <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-[#F47716] px-2.5 py-1 text-[11px] font-bold leading-none text-white">
                        -{dish.discount}%
                    </span>
                )}
                <button
                    type="button"
                    onClick={() => onToggleFavorite(dish.id)}
                    aria-label={isFavorite ? `Remove ${dish.name} from favorites` : `Add ${dish.name} to favorites`}
                    aria-pressed={isFavorite}
                    className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-[#17243B] shadow-[0_4px_10px_rgba(23,36,59,0.08)] transition-colors hover:text-[#F47716]"
                >
                    <Heart className={`h-4 w-4 ${isFavorite ? 'fill-[#F47716] text-[#F47716]' : ''}`} />
                </button>
                <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    draggable={false}
                    className="h-[104px] w-[80%] object-contain drop-shadow-[0_10px_10px_rgba(23,36,59,0.14)] transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            <div className="mt-3 flex flex-1 flex-col px-1 pb-1">
                <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[12px] font-medium text-[#8A94A6]">
                        {dish.restaurant}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-bold text-[#17243B]">
                        <Star className="h-3.5 w-3.5 fill-[#F47716] text-[#F47716]" />
                        {dish.rating}
                    </span>
                </div>
                <h3 className="mt-1 truncate text-[15px] font-bold text-[#17243B]">{dish.name}</h3>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-baseline gap-1.5">
                        <span className="text-[16px] font-extrabold text-[#F47716]">
                            ${dish.price.toFixed(2)}
                        </span>
                        {dish.oldPrice && (
                            <span className="truncate text-[12px] font-medium text-[#A0A8B5] line-through">
                                ${dish.oldPrice.toFixed(2)}
                            </span>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={() => onAdd(dish)}
                        aria-label={`Add ${dish.name} to order`}
                        className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-all active:scale-95 ${
                            isAdded ? 'bg-[#17243B]' : 'bg-[#F47716] hover:bg-[#DE640D]'
                        }`}
                    >
                        {isAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                </div>
            </div>
        </article>
    );
}
