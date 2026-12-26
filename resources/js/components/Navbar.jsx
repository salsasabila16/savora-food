import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ShoppingBag, Globe, Menu, X, ChevronDown } from 'lucide-react';
import SavoraLogo from './SavoraLogo';
import { useSavora } from '../context/SavoraContext';

const navLinks = [
    { label: 'Beranda', to: '/', end: true },
    { label: 'Jelajahi', to: '/explore' },
    { label: 'Restoran', to: '/restaurants' },
    { label: 'Promo', to: '/offers' },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { totalCartCount, language, setLanguage, user } = useSavora();

    return (
        <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#EEEEEE]">
            <div className="max-w-[1240px] mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
                {/* Left: Brand */}
                <SavoraLogo />

                {/* Center: Navigation Links */}
                <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.label}
                            to={link.to}
                            end={link.end}
                            className={({ isActive }) =>
                                `relative py-1 text-[15px] transition-colors duration-150 ${
                                    isActive
                                        ? 'font-bold text-[#F36B16]'
                                        : 'font-medium text-[#202020] hover:text-[#F36B16]'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <span>{link.label}</span>
                                    {isActive && (
                                        <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-[#F36B16]" />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Right: Actions */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                    {/* Shopping Cart */}
                    <NavLink
                        to="/cart"
                        className={({ isActive }) =>
                            `relative inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors ${
                                isActive
                                    ? 'border-[#F36B16] bg-[#FFF0E5] text-[#F36B16]'
                                    : 'border-[#EEEEEE] bg-white hover:bg-[#FFF7EF] hover:border-[#FF914D]/40 text-[#202020]'
                            }`
                        }
                        aria-label="Go to shopping cart"
                    >
                        <ShoppingBag className="w-[18px] h-[18px]" />
                        {totalCartCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] px-1 rounded-full bg-[#F36B16] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                                {totalCartCount}
                            </span>
                        )}
                    </NavLink>

                    {/* Masuk Button / Dashboard when logged in */}
                    {user ? (
                        <NavLink
                            to="/dashboard"
                            className="hidden sm:inline-flex items-center gap-2 pl-1.5 pr-4 h-10 rounded-xl bg-[#202020] hover:bg-[#F36B16] text-white text-[14px] font-semibold transition-colors duration-200"
                        >
                            <img
                                src="/images/avatars/avatar-1.jpg"
                                alt=""
                                className="w-7 h-7 rounded-lg object-cover"
                            />
                            <span>Dashboard</span>
                        </NavLink>
                    ) : (
                        <NavLink
                            to="/login"
                            className={({ isActive }) =>
                                `hidden sm:inline-flex items-center justify-center px-5 h-10 rounded-xl text-[14px] font-semibold transition-colors duration-200 ${
                                    isActive
                                        ? 'bg-[#F36B16] text-white'
                                        : 'bg-[#202020] hover:bg-[#F36B16] text-white'
                                }`
                            }
                        >
                            Masuk
                        </NavLink>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#EEEEEE] text-[#202020]"
                        aria-label="Toggle navigation menu"
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {mobileOpen && (
                <div className="md:hidden bg-white border-t border-[#EEEEEE] px-6 py-4 space-y-2">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.label}
                            to={link.to}
                            end={link.end}
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) =>
                                `block py-2 text-[15px] ${
                                    isActive
                                        ? 'font-bold text-[#F36B16]'
                                        : 'font-medium text-[#202020] hover:text-[#F36B16]'
                                }`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                    <div className="pt-3 border-t border-[#EEEEEE] flex items-center justify-end gap-3">
                        <Link
                            to={user ? '/dashboard' : '/login'}
                            onClick={() => setMobileOpen(false)}
                            className="flex-1 text-center py-2.5 rounded-xl bg-[#202020] hover:bg-[#F36B16] text-white text-[14px] font-semibold transition-colors"
                        >
                            {user ? 'Dashboard' : 'Masuk'}
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
