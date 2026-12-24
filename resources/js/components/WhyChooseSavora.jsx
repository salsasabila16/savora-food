import React from 'react';
import {
    Zap,
    ShieldCheck,
    CreditCard,
    MapPin,
    Search,
    Star,
} from 'lucide-react';

const benefits = [
    {
        icon: Zap,
        title: 'Pengiriman Cepat',
        desc: 'Makanan panas dalam waktu kurang dari 30 menit',
    },
    {
        icon: ShieldCheck,
        title: 'Restoran Terpercaya',
        desc: 'Kurasi dapur lokal & terbaik',
    },
    {
        icon: CreditCard,
        title: 'Pembayaran Aman',
        desc: 'Pembayaran lancar & terenkripsi',
    },
    {
        icon: MapPin,
        title: 'Pelacakan Real-Time',
        desc: 'Pembaruan rute kurir langsung',
    },
];

export default function WhyChooseSavora() {
    return (
        <section className="bg-white py-16 lg:py-24">
            <div className="max-w-[1240px] mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    {/* Left Column */}
                    <div className="w-full lg:w-[46%]">
                        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#FFF0E5] text-[#F36B16] text-[12px] font-bold tracking-[0.08em] uppercase">
                            Mengapa Memilih SAVORA?
                        </span>
                        <h2 className="mt-4 text-[32px] sm:text-[40px] font-extrabold text-[#202020] leading-[1.15] tracking-tight">
                            Makanan Lezat.
                            <br />
                            Pengalaman Lebih Baik.
                        </h2>
                        <p className="mt-4 text-[16px] text-[#777777] leading-[1.65] max-w-[460px]">
                            Dari menemukan restoran favorit Anda hingga menerima makanan segar di pintu, SAVORA membuat setiap pesanan mudah dan menyenangkan.
                        </p>

                        {/* 4 Compact Service Benefits */}
                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {benefits.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.title}
                                        className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FFF7EF]/70 border border-[#EEEEEE]"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-white border border-[#EEEEEE] flex items-center justify-center shrink-0">
                                            <Icon className="w-5 h-5 text-[#F36B16]" />
                                        </div>
                                        <div>
                                            <h3 className="text-[14px] font-bold text-[#202020]">
                                                {item.title}
                                            </h3>
                                            <p className="mt-0.5 text-[12px] text-[#777777]">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Column: Cream Backdrop + Smartphone Mockup */}
                    <div className="w-full lg:w-[54%]">
                        <div className="relative rounded-[28px] bg-[#FFF7EF] border border-[#F36B16]/10 p-6 sm:p-10 flex items-center justify-center">
                            {/* Smartphone Frame */}
                            <div className="w-full max-w-[310px] rounded-[36px] bg-[#202020] p-2.5 shadow-[0_24px_60px_rgba(32,32,32,0.16)]">
                                <div className="rounded-[28px] bg-white overflow-hidden">
                                    {/* Phone Status & Top Bar */}
                                    <div className="px-4 pt-3.5 pb-3 border-b border-[#EEEEEE]">
                                        <div className="w-16 h-1.5 bg-[#EEEEEE] rounded-full mx-auto mb-3" />
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-lg bg-[#F36B16] flex items-center justify-center text-white text-[11px] font-extrabold">
                                                    S
                                                </div>
                                                <span className="text-[14px] font-extrabold text-[#202020]">
                                                    SAVORA
                                                </span>
                                            </div>
                                            <span className="text-[11px] font-semibold text-[#F36B16] bg-[#FFF0E5] px-2 py-0.5 rounded-full">
                                                25 min
                                            </span>
                                        </div>

                                        {/* Search Input Mock */}
                                        <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFF7EF] border border-[#EEEEEE]">
                                            <Search className="w-3.5 h-3.5 text-[#777777]" />
                                            <span className="text-[11px] text-[#777777]">
                                                Cari burger, sushi, pasta...
                                            </span>
                                        </div>
                                    </div>

                                    {/* Mini Kategori */}
                                    <div className="px-4 pt-3 pb-2">
                                        <div className="text-[11px] font-bold text-[#202020] mb-2">
                                            Kategori
                                        </div>
                                        <div className="grid grid-cols-4 gap-2">
                                            {[
                                                { label: 'Burger', img: '/images/categories/burger.jpg' },
                                                { label: 'Pizza', img: '/images/categories/pizza.jpg' },
                                                { label: 'Sushi', img: '/images/categories/sushi.jpg' },
                                                { label: 'Pasta', img: '/images/categories/pasta.jpg' },
                                            ].map((c) => (
                                                <div key={c.label} className="text-center">
                                                    <div className="aspect-square rounded-xl bg-[#FFF7EF] p-1 border border-[#EEEEEE] overflow-hidden">
                                                        <img
                                                            src={c.img}
                                                            alt={c.label}
                                                            className="w-full h-full object-cover rounded-lg"
                                                        />
                                                    </div>
                                                    <span className="block mt-1 text-[10px] font-semibold text-[#202020]">
                                                        {c.label}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Restoran Populer inside App */}
                                    <div className="px-4 pt-2 pb-4">
                                        <div className="text-[11px] font-bold text-[#202020] mb-2">
                                            Restoran Populer
                                        </div>
                                        <div className="space-y-2.5">
                                            <div className="flex items-center gap-2.5 p-2 rounded-xl border border-[#EEEEEE] bg-white">
                                                <img
                                                    src="/images/restaurants/restaurant-1.jpg"
                                                    alt="Ember Burger House"
                                                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                                                />
                                                <div className="min-w-0 flex-1">
                                                    <div className="text-[12px] font-bold text-[#202020] truncate">
                                                        Ember Burger House
                                                    </div>
                                                    <div className="text-[10px] text-[#777777]">
                                                        Burger Artisan • 20–30 menit
                                                    </div>
                                                </div>
                                                <div className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#202020]">
                                                    <Star className="w-3 h-3 text-[#F36B16] fill-[#F36B16]" />
                                                    4.9
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2.5 p-2 rounded-xl border border-[#EEEEEE] bg-white">
                                                <img
                                                    src="/images/restaurants/restaurant-2.jpg"
                                                    alt="Forno di Roma"
                                                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                                                />
                                                <div className="min-w-0 flex-1">
                                                    <div className="text-[12px] font-bold text-[#202020] truncate">
                                                        Forno di Roma
                                                    </div>
                                                    <div className="text-[10px] text-[#777777]">
                                                        Italian Panggang Kayu • Gratis
                                                    </div>
                                                </div>
                                                <div className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#202020]">
                                                    <Star className="w-3 h-3 text-[#F36B16] fill-[#F36B16]" />
                                                    4.8
                                                </div>
                                            </div>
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
