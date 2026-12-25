import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
    return (
        <section id="home" className="relative overflow-hidden bg-[#FFF9F2]">
            {/* Warm cream decorative background */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute -top-40 -left-40 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-[#FFD9B8]/70 to-transparent blur-2xl" />
                <div className="absolute -top-28 -left-28 h-[320px] w-[320px] rounded-full border-[42px] border-[#FFE2C6]/70" />
                <div className="absolute -right-40 top-0 h-[720px] w-[720px] rounded-bl-full bg-gradient-to-bl from-[#FFE4CC] via-[#FFF1E3] to-transparent" />
                <div className="absolute -right-20 -bottom-40 h-[420px] w-[420px] rounded-full bg-[#F97316]/10 blur-3xl" />
                <div className="absolute -bottom-32 left-[22%] h-[360px] w-[360px] rounded-full bg-[#FF9B45]/10 blur-3xl" />
            </div>

            <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 px-6 py-12 sm:py-14 lg:grid-cols-2 lg:gap-10 lg:py-16">
                {/* Left Column (Content) */}
                <div className="w-full flex flex-col items-start">
                    <h1 className="text-[40px] sm:text-[52px] lg:text-[60px] font-extrabold text-[#202020] leading-[1.05] tracking-[-0.025em]">
                        Temukan Makanan
                        <br />
                        Lezat.
                        <br />
                        <span className="text-[#F97316]">Nikmati Setiap Momen.</span>
                    </h1>

                    <p className="mt-6 text-[16px] sm:text-[18px] text-[#777777] leading-[1.6] max-w-[490px]">
                        Jelajahi restoran favorit Anda dan nikmati makanan lezat yang diantar segar ke pintu Anda.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <Link
                            to="/restaurants"
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-[15px] font-semibold shadow-sm transition-colors duration-200"
                        >
                            <span>Jelajahi Restoran</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            to="/explore"
                            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-white hover:bg-[#FFF4E8] text-[#202020] border border-[#EEEEEE] hover:border-[#F97316]/40 text-[15px] font-semibold transition-colors duration-200"
                        >
                            Temukan Menu
                        </Link>
                    </div>
                </div>

                {/* Right Column (Chef Visual) */}
                <div className="relative w-full">
                    <div className="relative mx-auto h-[400px] w-full max-w-[460px] sm:h-[500px] sm:max-w-[520px] lg:h-[600px] lg:max-w-none">
                        {/* Soft peach arch backdrop behind chef */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-10 bottom-0 top-10 rounded-t-full rounded-b-[44px] bg-gradient-to-b from-[#FFD7B5] via-[#FFE5CE] to-[#FFF3E7] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] sm:inset-x-14 sm:top-8 lg:inset-x-12"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-16 bottom-6 top-16 rounded-t-full border-2 border-white/70 sm:inset-x-20 sm:top-14 lg:inset-x-20"
                        />

                        {/* Subtle floating accents */}
                        <div
                            aria-hidden="true"
                            className="absolute -left-2 bottom-16 h-20 w-20 rounded-full border-[8px] border-[#F97316]/20 sm:left-0 lg:-left-2"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute right-0 top-12 h-14 w-14 rounded-full bg-[#F97316]/15 blur-md sm:right-2"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute bottom-0 right-1/4 h-24 w-24 rounded-full bg-[#FF9B45]/25 blur-2xl"
                        />

                        {/* Floating trust badges */}
                        <div className="absolute left-0 top-24 z-20 flex items-center gap-1.5 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(124,45,18,0.12)] backdrop-blur-sm sm:left-2 sm:top-28 lg:left-0 lg:top-[64%]">
                            <span className="text-[15px] font-bold text-[#202020]">4.9/5</span>
                            <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                        </div>
                        <div className="absolute right-0 top-10 z-20 flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 px-4 py-2 shadow-[0_12px_30px_rgba(124,45,18,0.12)] backdrop-blur-sm sm:right-2 lg:top-28 lg:right-8">
                            <ShieldCheck className="h-4 w-4 text-[#F97316]" />
                            <span className="text-[13px] font-semibold text-[#202020]">Awarded</span>
                        </div>

                        {/* Transparent chef portrait */}
                        <img
                            src="/images/hero/chef-savora.webp"
                            alt="Chef profesional SAVORA dengan seragam putih dan topi chef tersenyum ramah"
                            className="absolute bottom-0 right-8 z-10 h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_26px_36px_rgba(124,45,18,0.18)] sm:right-10 lg:right-16 lg:origin-bottom lg:scale-105"
                            loading="eager"
                            decoding="async"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
