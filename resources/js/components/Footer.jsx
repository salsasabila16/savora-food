import React from 'react';
import { Link } from 'react-router-dom';
import SavoraLogo from './SavoraLogo';

const socialLinks = [
    {
        label: 'Instagram',
        icon: (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
        ),
    },
    {
        label: 'Twitter',
        icon: (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
            </svg>
        ),
    },
    {
        label: 'Facebook',
        icon: (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <footer className="bg-[#FFF7EF] border-t border-[#EEEEEE]">
            <div className="max-w-[1240px] mx-auto px-6 py-14 lg:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Column 1: Brand */}
                    <div>
                        <SavoraLogo />
                        <p className="mt-4 text-[14px] font-bold text-[#202020]">
                            Makanan Lezat. Momen Lebih Baik.
                        </p>
                        <p className="mt-2 text-[13px] text-[#777777] leading-relaxed max-w-[260px]">
                            Pasar pengantaran makanan modern yang menghubungkan Anda dengan restoran pilihan dan makanan segar setiap hari.
                        </p>

                        <div className="mt-5 flex items-center gap-2.5">
                            {socialLinks.map(({ label, icon }) => (
                                <a
                                    key={label}
                                    href="#top"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-xl bg-white border border-[#EEEEEE] flex items-center justify-center text-[#202020] hover:text-[#F36B16] hover:border-[#FF914D]/50 transition-colors"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Tautan Cepat */}
                    <div>
                        <h3 className="text-[14px] font-bold text-[#202020] mb-4">
                            Tautan Cepat
                        </h3>
                        <ul className="space-y-2.5 text-[14px] text-[#777777]">
                            <li><Link to="/" className="hover:text-[#F36B16] transition-colors">Beranda</Link></li>
                            <li><Link to="/explore" className="hover:text-[#F36B16] transition-colors">Jelajahi</Link></li>
                            <li><Link to="/restaurants" className="hover:text-[#F36B16] transition-colors">Restoran</Link></li>
                            <li><Link to="/offers" className="hover:text-[#F36B16] transition-colors">Promo</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Bantuan */}
                    <div>
                        <h3 className="text-[14px] font-bold text-[#202020] mb-4">
                            Bantuan
                        </h3>
                        <ul className="space-y-2.5 text-[14px] text-[#777777]">
                            <li><Link to="/explore" className="hover:text-[#F36B16] transition-colors">Pusat Bantuan</Link></li>
                            <li><Link to="/restaurants" className="hover:text-[#F36B16] transition-colors">Hubungi Kami</Link></li>
                            <li><Link to="/offers" className="hover:text-[#F36B16] transition-colors">Kebijakan Privasi</Link></li>
                            <li><Link to="/login" className="hover:text-[#F36B16] transition-colors">Syarat &amp; Ketentuan</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Unduh Aplikasi Kami */}
                    <div>
                        <h3 className="text-[14px] font-bold text-[#202020] mb-4">
                            Unduh Aplikasi Kami
                        </h3>
                        <div className="space-y-3">
                            <Link
                                to="/offers"
                                className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-[#EEEEEE] hover:border-[#F36B16]/40 transition-colors"
                            >
                                <svg className="w-5 h-5 fill-[#202020] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.16-.53 2.83-1.34" />
                                </svg>
                                <div className="leading-tight">
                                    <div className="text-[10px] text-[#777777]">Unduh di</div>
                                    <div className="text-[13px] font-bold text-[#202020]">App Store</div>
                                </div>
                            </Link>

                            <Link
                                to="/offers"
                                className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-[#EEEEEE] hover:border-[#F36B16]/40 transition-colors"
                            >
                                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fill="#F36B16" d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.334V3.148c0-.517.224-.993.61-1.334z" />
                                    <path fill="#FF914D" d="M17.225 8.568L13.793 12l3.432 3.432 3.877-2.208c.862-.491.862-1.957 0-2.448l-3.877-2.208z" />
                                    <path fill="#202020" d="M3.61 22.186L13.793 12l3.432 3.432-12.426 7.078c-.43.245-.885.207-1.189-.324z" />
                                    <path fill="#777777" d="M17.225 8.568L4.799 1.49C4.369 1.245 3.914 1.283 3.61 1.814L13.793 12l3.432-3.432z" />
                                </svg>
                                <div className="leading-tight">
                                    <div className="text-[10px] text-[#777777]">Dapatkan di</div>
                                    <div className="text-[13px] font-bold text-[#202020]">Google Play</div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright */}
                <div className="mt-12 pt-6 border-t border-[#EEEEEE] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#777777]">
                    <p>© 2026 SAVORA. Hak cipta dilindungi.</p>
                    <p className="text-[12px]">Dibuat untuk pengiriman segar setiap hari.</p>
                </div>
            </div>
        </footer>
    );
}
