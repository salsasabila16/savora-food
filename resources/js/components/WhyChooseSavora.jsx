import React from 'react';

export default function WhyChooseSavora() {
    return (
        <section className="py-12 lg:py-16 bg-transparent">
            <div className="max-w-[1240px] mx-auto px-6">
                <div
                    className="relative overflow-hidden rounded-[32px] shadow-[0_20px_50px_rgba(32,32,32,0.06)]"
                    style={{ height: 480 }}
                >
                    {/* Left background: warm white */}
                    <div className="absolute inset-0 bg-[#FFFEFC]" />

                    {/* Right background: soft peach with organic curved left edge */}
                    <div
                        className="absolute top-0 right-0 h-full"
                        style={{
                            width: '48%',
                            background: 'linear-gradient(135deg, #FFF0E2 0%, #FFE0C2 100%)',
                            borderTopLeftRadius: '50% 50%',
                            borderBottomLeftRadius: '50% 50%',
                        }}
                    />

                    {/* Limited orange accent */}
                    <div className="pointer-events-none absolute top-12 right-16 w-24 h-24 rounded-full bg-[#F97316]/10 blur-2xl" />
                    <div className="pointer-events-none absolute bottom-16 right-1/3 w-16 h-16 rounded-full bg-[#F97316]/8 blur-xl" />

                    <div className="relative z-10 flex h-full flex-col lg:flex-row items-center px-8 sm:px-12 lg:px-16">
                        {/* Left: Text */}
                        <div className="w-full lg:w-[55%] py-10 lg:py-0">
                            <h2
                                className="font-extrabold text-left"
                                style={{
                                    fontSize: 'clamp(30px, 4vw, 50px)',
                                    lineHeight: 1.1,
                                    letterSpacing: '-2px',
                                    maxWidth: 650,
                                    color: '#252525',
                                }}
                            >
                                Makanan Lezat.
                                <br />
                                <span style={{ color: '#F97316' }}>
                                    Pengalaman Lebih Baik.
                                </span>
                            </h2>

                            <p
                                className="text-left"
                                style={{
                                    fontSize: 17,
                                    lineHeight: 1.7,
                                    maxWidth: 530,
                                    marginTop: 18,
                                    color: '#777777',
                                }}
                            >
                                Dari menemukan restoran favorit Anda hingga menerima makanan
                                segar di pintu, SAVORA membuat setiap pesanan mudah dan
                                menyenangkan.
                            </p>
                        </div>

                        {/* Right: Person photo */}
                        <div className="w-full lg:w-[45%] h-full flex items-end justify-end">
                            <img
                                src="/assets/restorant/poto-promosi-savora.png"
                                alt="Pelanggan SAVORA memesan makanan lewat smartphone"
                                className="h-full w-auto max-w-full object-contain"
                                style={{ objectPosition: 'center right', transform: 'scale(1.25) translateY(16px)', transformOrigin: 'bottom right' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}