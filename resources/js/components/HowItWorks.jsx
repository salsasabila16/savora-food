import React from 'react';

const steps = [
    {
        number: '01',
        title: 'Jelajahi Restoran',
        description: 'Buka aplikasi SAVORA dan temukan berbagai restoran terdekat di sekitar Anda. Lihat menu lengkap, foto hidangan, harga, dan ulasan pelanggan untuk membantu Anda memilih tempat makan favorit dengan mudah dan cepat.',
        image: '/images/restaurants/Jelajahi Restoran.png',
        imageSide: 'left',
        imageSize: 'lg',
    },
    {
        number: '02',
        title: 'Buat Pesanan',
        description: 'Pilih makanan dan minuman favorit Anda, tambahkan ke keranjang, lalu selesaikan pembayaran dengan metode yang aman dan nyaman. Anda juga dapat menambahkan catatan khusus untuk restoran sebelum pesanan dikirim.',
        image: '/images/restaurants/Buat-pesanan.png',
        imageSide: 'right',
        imageSize: 'lg',
    },
    {
        number: '03',
        title: 'Nikmati Makanan',
        description: 'Pantau status pengiriman secara real-time hingga pesanan tiba di depan pintu Anda. Makanan disiapkan segar dan dikirim dengan cepat agar Anda dapat menikmati hidangan favorit tanpa perlu keluar rumah.',
        image: '/images/restaurants/Nikmati Makanan.png',
        imageSide: 'left',
    },
];

export default function HowItWorks() {
    return (
        <section className="bg-transparent py-16 lg:py-20">
            <div className="max-w-[1240px] mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#F36B16] mb-2">
                        Proses Sederhana
                    </span>
                    <h2 className="text-[22px] sm:text-[28px] lg:text-[34px] font-bold text-[#202020] tracking-tight whitespace-nowrap">
                        Makanan Favorit Anda dalam Tiga Langkah Sederhana
                    </h2>
                </div>

                {/* Zigzag Rows */}
                <div className="space-y-10 lg:space-y-14">
                    {steps.map((step) => {
                        const imageOnLeft = step.imageSide === 'left';
                        return (
                            <div
                                key={step.number}
                                className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center"
                            >
                                {/* Image */}
                                <div className={imageOnLeft ? 'lg:order-1' : 'lg:order-2'}>
                                    <div className="rounded-[20px] overflow-hidden bg-transparent">
                                        <img
                                            src={step.image}
                                            alt={step.title}
                                            className={`w-full h-auto object-contain mx-auto ${step.imageSize === 'lg' ? 'max-w-[560px]' : 'max-w-[480px]'}`}
                                        />
                                    </div>
                                </div>

                                {/* Text */}
                                <div className={imageOnLeft ? 'lg:order-2' : 'lg:order-1'}>
                                    <div className="p-2">
                                        <div>
                                            <h3 className="text-[22px] font-bold text-[#F36B16]">
                                                {step.title}
                                            </h3>
                                            <p className="mt-3 text-[15px] text-[#555555] leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
