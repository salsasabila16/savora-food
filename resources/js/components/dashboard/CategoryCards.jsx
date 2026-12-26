import React from 'react';
import { dashboardCategories } from '../../data/dashboardData';

export default function CategoryCards({ selected, onSelect }) {
    return (
        <section aria-label="Food categories">
            <div className="no-scrollbar -mx-3 flex gap-2.5 overflow-x-auto px-3 pb-1 sm:mx-0 sm:grid sm:grid-cols-7 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0">
                {dashboardCategories.map((cat) => {
                    const isActive = selected === cat.id;
                    return (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => onSelect(cat.id)}
                            aria-pressed={isActive}
                            className="group flex w-[88px] shrink-0 cursor-pointer flex-col items-center gap-2 sm:w-auto sm:shrink"
                        >
                            <div
                                className={`h-16 w-16 overflow-hidden rounded-2xl border bg-[#FFF7EF] p-1 transition-all duration-200 sm:h-[72px] sm:w-[72px] ${
                                    isActive
                                        ? 'border-[#F47716] ring-2 ring-[#F47716]/20'
                                        : 'border-[#EEEEEE] group-hover:border-[#FF914D] group-hover:-translate-y-0.5'
                                }`}
                            >
                                <img
                                    src={cat.image}
                                    alt={cat.label}
                                    className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <span
                                className={`text-[12.5px] font-semibold transition-colors ${
                                    isActive ? 'text-[#F47716]' : 'text-[#17243B] group-hover:text-[#F47716]'
                                }`}
                            >
                                {cat.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}