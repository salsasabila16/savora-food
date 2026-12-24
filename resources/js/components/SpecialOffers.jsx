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
                            className="group bg-white rounded-[20px] border border-[#EEEEEE] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-[0_14px_34px_rgba(32,32,32,0.07)]"
                        >
                            {/* Top Image */}
                            <div className="relative aspect-[16/10] overflow-hidden bg-[#FFF0E5]">
                                <img
                                    src={offer.image}
                                    alt={`${offer.headline} ${offer.subline}`}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                                />
                                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#F36B16] text-[11px] font-extrabold tracking-[0.06em] uppercase shadow-xs">
                                    {offer.badge}
                                </span>
                            </div>

                            {/* Promotional Copy */}
                            <div className="p-6 flex flex-col flex-1 justify-between">
                                <div>
                                    <div className="text-[24px] sm:text-[26px] font-extrabold text-[#F36B16] leading-tight">
                                        {offer.headline}
                                    </div>
                                    <h3 className="mt-1 text-[18px] font-bold text-[#202020]">
                                        {offer.subline}
                                    </h3>
                                    <p className="mt-2 text-[14px] text-[#777777] leading-relaxed">
                                        {offer.description}
                                    </p>
                                </div>

                                <div className="mt-6">
                                    <Link
                                        to="/offers"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFF0E5] hover:bg-[#F36B16] text-[#F36B16] hover:text-white text-[14px] font-semibold transition-colors duration-200"
                                    >
                                        <span>{offer.cta}</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
