import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function OrderCTA() {
    return (
        <section className="py-12 lg:py-16 bg-white">
            <div className="max-w-[1240px] mx-auto px-6">
                <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#F36B16] via-[#E85D04] to-[#D94F00] shadow-[0_20px_50px_rgba(243,107,22,0.25)]">
                    {/* Subtle decorative shapes */}
                    <div className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
                    <div className="pointer-events-none absolute bottom-0 right-1/3 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
                    <div className="pointer-events-none absolute top-6 right-10 w-3 h-3 rounded-full bg-white/40" />
                    <div className="pointer-events-none absolute top-16 right-24 w-2 h-2 rounded-full bg-white/30" />
                    <div className="pointer-events-none absolute bottom-10 right-1/2 w-2.5 h-2.5 rounded-full bg-white/30" />

                    <div className="relative z-10 flex flex-col items-center gap-4 px-8 pt-10 text-center sm:px-12 sm:pt-12 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-0 lg:pl-16 lg:pr-10 lg:text-left">
                        {/* Left: Text + CTA */}
                        <div className="w-full lg:w-[55%]">
                            <h2 className="text-[24px] sm:text-[28px] lg:text-[34px] font-extrabold text-white leading-[1.15] tracking-tight">
                                Siap Memesan?
                            </h2>
                            <p className="mt-2.5 text-[14px] sm:text-[15px] text-white/85 leading-relaxed">
                                Makanan lezat hanya berjarak satu ketukan!
                            </p>
                            <Link
                                to="/explore"
                                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#202020] text-[14px] font-bold shadow-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
                            >
                                <span>Mulai Pesan</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Right: Food visual */}
                        <div className="flex w-full justify-center lg:w-[45%] lg:justify-end lg:self-end">
                            <img
                                src="/assets/restorant/makanan-buat-banner.png"
                                alt="Burger, kentang goreng, dan cola"
                                className="w-full max-w-[340px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.25)] sm:max-w-[420px] lg:h-[230px] lg:w-full lg:max-w-none lg:object-right"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
