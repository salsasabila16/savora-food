import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, Tag, ArrowRight } from 'lucide-react';
import { specialOffers } from '../data/mozzoData';

export default function OffersPage() {
    const [copiedCode, setDisalinCode] = useState(null);

    const handleCopyCode = (code) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(code).catch(() => {});
        }
        setDisalinCode(code);
        setTimeout(() => setDisalinCode(null), 1800);
    };

    return (
        <div className="bg-white">
            {/* Promotional Hero Banner */}
            <section className="relative bg-cover bg-center bg-no-repeat border-b border-[#EEEEEE] min-h-[360px]" style={{ backgroundImage: "url('/assets/restorant/savora-restorant.png')" }}>
                <div className="max-w-[1240px] mx-auto px-6 py-12 lg:py-16">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
                        <div className="max-w-[560px]">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#F36B16] text-[12px] font-bold uppercase tracking-[0.08em] border border-[#F36B16]/15">
                                <Tag className="w-3.5 h-3.5" />
                                <span>Promo Eksklusif SAVORA</span>
                            </span>
                            <h1 className="mt-4 text-[34px] sm:text-[44px] font-extrabold text-[#202020] leading-[1.12] tracking-tight">
                                Hemat Lebih Banyak untuk Setiap Selera.
                            </h1>
                            <p className="mt-3 text-[16px] text-[#777777] leading-relaxed">
                                Buka promo restoran harian, penawaran beli satu gratis satu akhir pekan, dan diskon makanan pilihan.
                            </p>
                            <div className="mt-7">
                                <Link
                                    to="/explore"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F36B16] hover:bg-[#DF5D0C] text-white text-[14px] font-semibold transition-colors"
                                >
                                    <span>Jelajahi Hidangan yang Berlaku</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        <div className="w-full lg:w-[44%]">
                            <div className="rounded-[24px] overflow-hidden border border-[#EEEEEE] bg-white p-3 shadow-sm">
                                <img
                                    src="/images/offers/offer-meals.jpg"
                                    alt="SAVORA special meal promotions"
                                    className="w-full h-[250px] sm:h-[280px] object-cover rounded-[16px]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Available Discount Cards & Promo Codes */}
            <section className="max-w-[1240px] mx-auto px-6 py-14 lg:py-16">
                <div className="mb-9">
                    <h2 className="text-[26px] sm:text-[32px] font-bold text-[#202020] tracking-tight">
                        Promo &amp; Kode Diskon yang Tersedia
                    </h2>
                    <p className="mt-1.5 text-[15px] text-[#777777]">
                        Salin kode promo di bawah atau langsung ke restoran unggulan.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {specialOffers.map((offer) => {
                        const isDisalin = copiedCode === offer.code;
                        return (
                            <article
                                key={offer.id}
                                className="group bg-white rounded-[20px] border border-[#EEEEEE] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-[0_14px_34px_rgba(32,32,32,0.07)]"
                            >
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

                                <div className="p-6 flex flex-col flex-1 justify-between">
                                    <div>
                                        <div className="text-[24px] font-extrabold text-[#F36B16] leading-tight">
                                            {offer.headline}
                                        </div>
                                        <h3 className="mt-1 text-[18px] font-bold text-[#202020]">
                                            {offer.subline}
                                        </h3>
                                        <p className="mt-1 text-[12px] font-semibold text-[#777777]">
                                            Mitra Unggulan: {offer.restaurant}
                                        </p>
                                        <p className="mt-2.5 text-[14px] text-[#777777] leading-relaxed">
                                            {offer.description}
                                        </p>
                                    </div>

                                    {/* Promo Code Box */}
                                    <div className="mt-6 pt-4 border-t border-[#EEEEEE] space-y-3">
                                        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FFF7EF] border border-dashed border-[#F36B16]/40">
                                            <span className="text-[13px] font-extrabold tracking-[0.08em] text-[#202020]">
                                                {offer.code}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => handleCopyCode(offer.code)}
                                                className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#F36B16] hover:text-[#DF5D0C] cursor-pointer"
                                            >
                                                {isDisalin ? (
                                                    <>
                                                        <Check className="w-3.5 h-3.5" />
                                                        <span>Disalin</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy className="w-3.5 h-3.5" />
                                                        <span>Salin Kode</span>
                                                    </>
                                                )}
                                            </button>
                                        </div>

                                        <Link
                                            to="/explore"
                                            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#202020] hover:bg-[#F36B16] text-white text-[14px] font-semibold transition-colors"
                                        >
                                            <span>{offer.cta}</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
