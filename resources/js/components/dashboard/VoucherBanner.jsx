import React, { useState } from 'react';
import { BadgePercent, TicketPercent } from 'lucide-react';
import { foodCutouts } from '../../data/dashboardData';

const VOUCHER_CODE = 'SAVORA10';

export default function VoucherBanner() {
    const [claimed, setClaimed] = useState(false);

    const handleClaim = async () => {
        try {
            await navigator.clipboard?.writeText(VOUCHER_CODE);
        } catch {
            // clipboard not available, still show the code
        }
        setClaimed(true);
        window.setTimeout(() => setClaimed(false), 2200);
    };

    return (
        <section className="relative overflow-hidden rounded-[26px] bg-[#F47716] px-6 py-6 text-white sm:px-8 sm:py-7">
            <div
                className="pointer-events-none absolute -left-12 -top-16 h-44 w-44 rounded-full bg-[#FF8B35]"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -bottom-24 left-[38%] h-44 w-44 rounded-full bg-white/10"
                aria-hidden="true"
            />

            <div className="relative z-10 max-w-[430px] sm:max-w-[54%]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]">
                    <BadgePercent className="h-3.5 w-3.5" />
                    Promo Spesial
                </span>
                <h2 className="mt-3 text-[24px] font-extrabold leading-[1.15] tracking-tight sm:text-[28px]">
                    Diskon 40% untuk pesanan pertamamu
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">
                    Pakai kode <span className="font-bold text-white">{VOUCHER_CODE}</span> saat checkout
                    dan hemat untuk semua menu pilihan.
                </p>
                <button
                    type="button"
                    onClick={handleClaim}
                    className="mt-4 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-white px-5 text-[13.5px] font-bold text-[#F47716] transition-colors hover:bg-[#FFF3E8]"
                >
                    <TicketPercent className="h-4 w-4" />
                    {claimed ? `Kode ${VOUCHER_CODE} disalin` : 'Klaim Voucher'}
                </button>
            </div>

            <div
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block"
                aria-hidden="true"
            >
                <div className="absolute right-6 top-1/2 h-[186px] w-[186px] -translate-y-1/2 rounded-full bg-[#FFA35C]" />
                <img
                    src={foodCutouts.burger}
                    alt=""
                    draggable={false}
                    className="absolute right-[96px] top-1/2 w-[205px] max-w-none -translate-y-1/2 rotate-[-6deg] drop-shadow-[0_18px_20px_rgba(120,45,0,0.3)]"
                />
                <img
                    src={foodCutouts.juice}
                    alt=""
                    draggable={false}
                    className="absolute bottom-[-34px] right-[24px] w-[92px] max-w-none rotate-[8deg] drop-shadow-[0_14px_16px_rgba(120,45,0,0.28)]"
                />
            </div>
        </section>
    );
}
