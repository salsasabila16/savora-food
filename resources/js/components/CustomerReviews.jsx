import React from 'react';
import { Star } from 'lucide-react';
import { reviews } from '../data/savoraData';

export default function CustomerReviews() {
    return (
        <section className="bg-transparent py-16 lg:py-20">
            <div className="max-w-[1240px] mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-[540px] mx-auto mb-12">
                    <h2 className="text-[28px] sm:text-[34px] font-bold text-[#202020] tracking-tight">
                        Kata Pelanggan Kami
                    </h2>
                    <p className="mt-2 text-[15px] text-[#777777]">
                        Pengalaman nyata dari orang yang menyukai makanan enak.
                    </p>
                </div>

                {/* 3 Horizontal Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {reviews.map((review) => (
                        <article
                            key={review.id}
                            className="bg-white rounded-[16px] border border-[#EEEEEE] p-6 flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(32,32,32,0.05)]"
                        >
                            <div>
                                {/* Five-star rating */}
                                <div className="flex items-center gap-1 mb-4">
                                    {Array.from({ length: review.rating }).map((_, idx) => (
                                        <Star
                                            key={idx}
                                            className="w-4 h-4 text-[#F36B16] fill-[#F36B16]"
                                        />
                                    ))}
                                </div>

                                {/* Short review */}
                                <p className="text-[14px] text-[#202020] leading-[1.65]">
                                    "{review.quote}"
                                </p>
                            </div>

                            {/* Customer Avatar + Name */}
                            <div className="mt-6 pt-4 border-t border-[#EEEEEE] flex items-center gap-3">
                                <img
                                    src={review.avatar}
                                    alt={review.name}
                                    className="w-10 h-10 rounded-full object-cover border border-[#EEEEEE]"
                                />
                                <div>
                                    <div className="text-[14px] font-bold text-[#202020]">
                                        {review.name}
                                    </div>
                                    <div className="text-[12px] text-[#777777]">
                                        {review.role}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
