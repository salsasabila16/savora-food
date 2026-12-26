import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import BalanceCard from './BalanceCard';
import OrderSummaryPanel from './OrderSummaryPanel';

export default function OrderDrawer({ open, onClose }) {
    const closeRef = useRef(null);

    useEffect(() => {
        if (!open) return undefined;

        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKey);
        closeRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKey);
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Order summary">
            <button
                type="button"
                aria-label="Close order summary"
                onClick={onClose}
                className="absolute inset-0 cursor-default bg-[#17243B]/45"
            />
            <div className="absolute right-0 top-0 flex h-full w-[min(360px,92vw)] flex-col bg-[#FFF7EF] shadow-[-12px_0_40px_rgba(23,36,59,0.18)]">
                <div className="flex items-center justify-between px-4 pb-1 pt-4">
                    <h2 className="text-[16px] font-extrabold tracking-tight text-[#17243B]">
                        Your Order
                    </h2>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Close order summary"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#17243B] transition-colors hover:text-[#F47716]"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
                <div className="flex-1 space-y-4 overflow-y-auto px-4 pb-6 pt-3">
                    <BalanceCard />
                    <OrderSummaryPanel />
                </div>
            </div>
        </div>
    );
}
