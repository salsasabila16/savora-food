import React from 'react';
import { Smartphone, CheckCircle2, Star } from 'lucide-react';

export default function DownloadApp() {
    return (
        <section id="download" className="bg-white pb-16 lg:pb-24">
            <div className="max-w-[1240px] mx-auto px-6">
                <div className="rounded-[28px] bg-[#FFF7EF] border border-[#F36B16]/15 overflow-hidden">
                    <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12 p-8 sm:p-12 lg:px-14 lg:py-14">
                        {/* Left Column */}
                        <div className="w-full lg:w-[54%]">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#F36B16] text-[12px] font-bold uppercase tracking-[0.08em] border border-[#F36B16]/15">
                                <Smartphone className="w-3.5 h-3.5" />
                                <span>Aplikasi Mobile SAVORA</span>
                            </span>

                            <h2 className="mt-4 text-[32px] sm:text-[40px] font-extrabold text-[#202020] leading-[1.14] tracking-tight">
                                Makanan Lezat Hanya dengan Satu Ketukan.
                            </h2>

                            <p className="mt-4 text-[16px] text-[#777777] leading-[1.65] max-w-[460px]">
                                Temukan restoran, pesan makanan favorit Anda, dan lacak pengiriman dengan aplikasi SAVORA.
                            </p>

                            {/* Store Buttons */}
                            <div className="mt-8 flex flex-wrap items-center gap-3.5">
                                <a
                                    href="#home"
                                    className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-[#202020] hover:bg-[#F36B16] text-white transition-colors duration-200 shadow-xs"
                                >
                                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.16-.53 2.83-1.34" />
                                    </svg>
                                    <div className="text-left leading-tight">
                                        <div className="text-[10px] font-medium text-white/80">Unduh di</div>
                                        <div className="text-[15px] font-bold">App Store</div>
                                    </div>
                                </a>

                                <a
                                    href="#home"
                                    className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white hover:bg-[#FFF0E5] text-[#202020] border border-[#EEEEEE] transition-colors duration-200 shadow-xs"
                                >
                                    <svg className="w-6 h-6" viewBox="0 0 24 24" aria-hidden="true">
                                        <path fill="#F36B16" d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.334V3.148c0-.517.224-.993.61-1.334z" />
                                        <path fill="#FF914D" d="M17.225 8.568L13.793 12l3.432 3.432 3.877-2.208c.862-.491.862-1.957 0-2.448l-3.877-2.208z" />
                                        <path fill="#202020" d="M3.61 22.186L13.793 12l3.432 3.432-12.426 7.078c-.43.245-.885.207-1.189-.324z" />
                                        <path fill="#777777" d="M17.225 8.568L4.799 1.49C4.369 1.245 3.914 1.283 3.61 1.814L13.793 12l3.432-3.432z" />
                                    </svg>
                                    <div className="text-left leading-tight">
                                        <div className="text-[10px] font-medium text-[#777777]">Dapatkan di</div>
                                        <div className="text-[15px] font-bold">Google Play</div>
                                    </div>
                                </a>
                            </div>
                        </div>

                        {/* Right Column: Realistic Smartphone Mockup in Cream & Orange */}
                        <div className="w-full lg:w-[46%] flex justify-center">
                            <div className="relative w-full max-w-[300px] rounded-[36px] bg-[#202020] p-2.5 shadow-[0_24px_60px_rgba(32,32,32,0.16)]">
                                <div className="rounded-[28px] bg-white overflow-hidden">
                                    {/* Top Orange Banner inside App */}
                                    <div className="bg-[#F36B16] px-5 pt-4 pb-5 text-white">
                                        <div className="w-14 h-1.5 bg-white/30 rounded-full mx-auto mb-4" />
                                        <div className="flex items-center justify-between">
                                            <span className="text-[12px] font-semibold text-white/90">
                                                Status Pesanan Langsung
                                            </span>
                                            <span className="text-[11px] font-bold bg-white/20 px-2.5 py-0.5 rounded-full">
                                                Dalam perjalanan
                                            </span>
                                        </div>
                                        <div className="mt-2 text-[22px] font-extrabold">
                                            Tiba dalam 14 menit
                                        </div>
                                    </div>

                                    {/* Order Details */}
                                    <div className="p-4 space-y-3">
                                        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FFF7EF] border border-[#EEEEEE]">
                                            <img
                                                src="/images/dishes/classic-beef-burger.jpg"
                                                alt="Classic Beef Burger"
                                                className="w-14 h-14 rounded-xl object-cover shrink-0"
                                            />
                                            <div className="min-w-0 flex-1">
                                                <div className="text-[13px] font-bold text-[#202020] truncate">
                                                    Classic Beef Burger
                                                </div>
                                                <div className="text-[11px] text-[#777777]">
                                                    Ember Burger House • 1x
                                                </div>
                                                <div className="mt-1 text-[12px] font-extrabold text-[#F36B16]">
                                                    $12.90
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between px-2 py-1 text-[12px]">
                                            <span className="inline-flex items-center gap-1.5 font-semibold text-[#202020]">
                                                <CheckCircle2 className="w-4 h-4 text-[#F36B16]" />
                                                Dikemas segar
                                            </span>
                                            <span className="inline-flex items-center gap-1 font-bold text-[#202020]">
                                                <Star className="w-3.5 h-3.5 text-[#F36B16] fill-[#F36B16]" />
                                                4.9
                                            </span>
                                        </div>

                                        <div className="w-full h-2 rounded-full bg-[#FFF0E5] overflow-hidden">
                                            <div className="w-3/4 h-full rounded-full bg-[#F36B16]" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
