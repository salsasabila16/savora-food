import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Bell, MessageSquare, ShoppingBag } from 'lucide-react';

const iconButton =
    'relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F1E7DC] bg-white text-[#17243B] transition-colors hover:border-[#FFD2AE] hover:text-[#F47716]';

export default function DashboardHeader({
    userName,
    search,
    onSearchChange,
    onOpenSummary,
    cartCount,
}) {
    return (
        <header className="flex flex-wrap items-center gap-3 rounded-[24px] bg-white px-4 py-4 shadow-[0_6px_24px_rgba(23,36,59,0.04)] sm:px-5 lg:flex-nowrap lg:justify-between">
            <div className="order-1 min-w-0 flex-1 lg:flex-none">
                <p className="text-[12.5px] font-medium text-[#8A94A6]">Selamat datang kembali</p>
                <h1 className="mt-0.5 truncate text-[24px] font-extrabold tracking-tight text-[#17243B] sm:text-[26px]">
                    Hello, {userName}
                </h1>
            </div>

            <div className="order-2 flex items-center gap-2 sm:gap-2.5 lg:order-3">
                <button type="button" aria-label="Notifications" className={iconButton}>
                    <Bell className="h-[18px] w-[18px]" />
                    <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-[#F47716] ring-2 ring-white" />
                </button>

                <Link to="/dashboard?view=messages" aria-label="Messages" className={`${iconButton} hidden sm:flex`}>
                    <MessageSquare className="h-[18px] w-[18px]" />
                </Link>

                <button
                    type="button"
                    onClick={onOpenSummary}
                    aria-label={`Open order summary, ${cartCount} items`}
                    className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFF3E8] text-[#F47716] transition-colors hover:bg-[#FFE7D3] xl:hidden"
                >
                    <ShoppingBag className="h-[18px] w-[18px]" />
                    {cartCount > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F47716] px-1 text-[11px] font-bold text-white ring-2 ring-white">
                            {cartCount}
                        </span>
                    )}
                </button>

                <Link
                    to="/dashboard?view=settings"
                    aria-label="Profile"
                    className="shrink-0 rounded-full ring-2 ring-[#FFF1E4] transition hover:ring-[#FFD2AE]"
                >
                    <img
                        src="/images/avatars/avatar-1.jpg"
                        alt={userName}
                        className="h-11 w-11 rounded-full object-cover"
                    />
                </Link>
            </div>

            <div className="relative order-3 w-full lg:order-2 lg:ml-auto lg:w-[230px] xl:w-[280px]">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A94A6]" />
                <input
                    type="search"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search food or restaurant..."
                    aria-label="Search food or restaurant"
                    className="h-11 w-full rounded-full border border-[#F1E7DC] bg-[#FFF9F4] pl-10 pr-4 text-[13.5px] font-medium text-[#17243B] placeholder:text-[#A0A8B5] focus:border-[#F47716] focus:bg-white focus:outline-none"
                />
            </div>
        </header>
    );
}
