import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Store, Clock } from 'lucide-react';

export default function HeroSection() {
    return (
        <section id="home" className="bg-white">
            <div className="max-w-[1240px] mx-auto px-6 py-10 lg:py-12">
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12 lg:min-h-[500px]">
                    {/* Left Column (48%) */}
                    <div className="w-full lg:w-[48%] flex flex-col items-start">
                        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#FFF0E5] text-[#F36B16] text-[12px] font-bold tracking-[0.08em] uppercase mb-5">
                            Makanan Segar, Diantar Setiap Hari
                        </span>

                        <h1 className="text-[40px] sm:text-[52px] lg:text-[58px] font-extrabold text-[#202020] leading-[1.08] tracking-[-0.025em]">
                            Temukan Makanan Lezat.
                            <br />
                            <span className="text-[#F36B16]">Nikmati Setiap Momen.</span>
                        </h1>

                        <p className="mt-5 text-[16px] sm:text-[18px] text-[#777777] leading-[1.6] max-w-[490px]">
                            Jelajahi restoran favorit Anda dan nikmati makanan lezat yang diantar segar ke pintu Anda.
                        </p>

                        {/* CTAs */}
                        <div className="mt-8 flex flex-wrap items-center gap-3.5">
                            <Link
                                to="/restaurants"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#F36B16] hover:bg-[#DF5D0C] text-white text-[15px] font-semibold shadow-sm transition-colors duration-200"
                            >
                                <span>Jelajahi Restoran</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/explore"
                                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-white hover:bg-[#FFF7EF] text-[#202020] border border-[#EEEEEE] hover:border-[#FF914D]/40 text-[15px] font-semibold transition-colors duration-200"
                            >
                                Temukan Menu
                            </Link>
                        </div>

                        {/* Trust Indicators */}
                        <div className="mt-10 pt-7 border-t border-[#EEEEEE] w-full grid grid-cols-3 gap-4 sm:gap-6 max-w-[490px]">
                            <div className="flex items-start gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-[#FFF0E5] flex items-center justify-center shrink-0 mt-0.5">
                                    <Star className="w-4 h-4 text-[#F36B16] fill-[#F36B16]" />
                                </div>
                                <div>
                                    <div className="text-[15px] font-bold text-[#202020]">4.9/5</div>
                                    <div className="text-[12px] text-[#777777] leading-tight">Kepuasan pelanggan</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-[#FFF0E5] flex items-center justify-center shrink-0 mt-0.5">
                                    <Store className="w-4 h-4 text-[#F36B16]" />
                                </div>
                                <div>
                                    <div className="text-[15px] font-bold text-[#202020]">500+</div>
                                    <div className="text-[12px] text-[#777777] leading-tight">Pilihan restoran</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-[#FFF0E5] flex items-center justify-center shrink-0 mt-0.5">
                                    <Clock className="w-4 h-4 text-[#F36B16]" />
                                </div>
                                <div>
                                    <div className="text-[15px] font-bold text-[#202020]">25 min</div>
                                    <div className="text-[12px] text-[#777777] leading-tight">Pengiriman cepat</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column (52%) */}
                    <div className="w-full lg:w-[52%]">
                        <div className="relative rounded-[28px] bg-[#FFF7EF] p-4 sm:p-6 border border-[#F36B16]/10 overflow-hidden">
                            <img
                                src="/images/hero/hero-feast.jpg"
                                alt="Gourmet burger, crispy fries, and fresh garden salad feast"
                                className="w-full h-[320px] sm:h-[420px] lg:h-[450px] object-cover rounded-[20px]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
