import React from 'react';
import { Link } from 'react-router-dom';
import SavoraLogo from './SavoraLogo';

export default function Footer() {
    return (
        <footer className="bg-[#FFF7EF] border-t border-[#EEEEEE]">
            <div className="max-w-[1240px] mx-auto px-6 py-14 lg:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {/* Column 1: Brand */}
                    <div>
                        <SavoraLogo />
                        <p className="mt-4 text-[14px] font-bold text-[#202020]">
                            Makanan Lezat. Momen Lebih Baik.
                        </p>
                        <p className="mt-2 text-[13px] text-[#777777] leading-relaxed max-w-[260px]">
                            Pasar pengantaran makanan modern yang menghubungkan Anda dengan restoran pilihan dan makanan segar setiap hari.
                        </p>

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
