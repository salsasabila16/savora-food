import React, { useState } from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function BalanceCard() {
    const [balance, setBalance] = useState(86.5);
    const [note, setNote] = useState('');

    const handleTopUp = () => {
        setBalance((prev) => Math.round((prev + 25) * 100) / 100);
        setNote('Top up $25.00 berhasil ditambahkan.');
    };

    const handleTransfer = () => {
        setNote('Transfer ke rekening bank belum tersedia untuk akun demo.');
    };

    return (
        <div className="relative overflow-hidden rounded-[24px] bg-[#17243B] p-5 text-white shadow-[0_10px_30px_rgba(23,36,59,0.16)]">
            <div
                className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#F47716]/25"
                aria-hidden="true"
            />

            <div className="relative flex items-start justify-between gap-3">
                <div>
                    <p className="text-[12.5px] font-medium text-white/60">Your Balance</p>
                    <p className="mt-1.5 text-[28px] font-extrabold leading-none tracking-tight">
                        ${balance.toFixed(2)}
                    </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FFB37A]">
                    <Wallet className="h-5 w-5" />
                </span>
            </div>

            <p className="relative mt-2.5 text-[12px] tracking-[0.14em] text-white/45">
                &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; 4821
            </p>

            <div className="relative mt-4 grid grid-cols-2 gap-2.5">
                <button
                    type="button"
                    onClick={handleTopUp}
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#F47716] text-[13px] font-bold text-white transition-colors hover:bg-[#DE640D]"
                >
                    <ArrowUpRight className="h-4 w-4" />
                    Top Up
                </button>
                <button
                    type="button"
                    onClick={handleTransfer}
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 text-[13px] font-bold text-white transition-colors hover:bg-white/10"
                >
                    <ArrowDownLeft className="h-4 w-4" />
                    Transfer
                </button>
            </div>

            {note && (
                <p className="relative mt-2.5 text-[11.5px] leading-snug text-white/70" role="status">
                    {note}
                </p>
            )}
        </div>
    );
}
