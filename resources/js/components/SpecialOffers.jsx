import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { specialOffers } from '../data/savoraData';

export default function SpecialOffers() {
    return (
        <section id="offers" className="bg-[#FFF7EF] py-16 lg:py-20">
            <div className="max-w-[1240px] mx-auto px-6">
                {/* Header */}
                <div className="max-w-[540px] mb-10">
                    <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#F36B16] mb-2">
                        Penawaran Eksklusif
                    </span>
                    <h2 className="text-[28px] sm:text-[34px] font-bold text-[#202020] tracking-tight">
                        Promo Spesial
                    </h2>
                    <p className="mt-2 text-[15px] text-[#777777]">
                        Nikmati lebih banyak makanan favorit Anda dengan penawaran eksklusif.
                    </p>
                </div>

                {/* 3 Promotional Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {specialOffers.map((offer) => (
                        <article
                            key={offer.id}
                            className="group bg-white rounded-[20px] border border-[#EEEEEE] overflow-hidden flex flex-col transition-all duration-200 hover:shadow-[0_14px_34px_rgba(32,32,32,0.07)]"
                        >
                            {/* Image with Promo Overlay */}
                            <div className="relative overflow-hidden bg-[#FFF0E5]" style={{ aspectRatio: '1146 / 604' }}>
                                <img
                                    src={offer.image}
                                    alt={`${offer.headline} ${offer.subline}`}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/80 via-[#202020]/15 to-transparent" />

                                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#F36B16] text-[11px] font-extrabold tracking-[0.06em] uppercase shadow-xs">
                                    {offer.badge}
                                </span>

                                <div className="absolute inset-x-0 bottom-0 p-4">
                                    <div className="text-[20px] sm:text-[22px] font-extrabold text-white leading-tight">
                                        {offer.headline}
                                    </div>
                                    <div className="mt-0.5 text-[13px] font-medium text-white/85">
                                        {offer.subline}
                                    </div>
                                </div>
                            </div>

                            {/* Price + Action */}
                            <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
                                <div className="text-left leading-none">
                                    <div className="text-[12px] font-medium text-[#999999] line-through">
                                        ${offer.originalPrice.toFixed(2)}
                                    </div>
                                    <div className="mt-1 text-[18px] font-extrabold text-[#F36B16]">
                                        ${offer.price.toFixed(2)}
                                    </div>
                                </div>

                                <Link
                                    to="/explore"
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F36B16] hover:bg-[#DF5D0C] text-white text-[12px] font-bold transition-colors duration-200 whitespace-nowrap"
                                >
                                    <span>Pesan Sekarang</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
