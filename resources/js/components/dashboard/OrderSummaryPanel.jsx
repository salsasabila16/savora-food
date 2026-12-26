import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    MapPin,
    Plus,
    Minus,
    TicketPercent,
    ShoppingBag,
    CheckCircle2,
    X,
} from 'lucide-react';
import { useSavora } from '../../context/SavoraContext';
import { coupons, deliveryAddresses } from '../../data/dashboardData';

export default function OrderSummaryPanel() {
    const { cartItems, updateQuantity, subtotal, totalCartCount, clearCart } = useSavora();
    const [addressIndex, setAddressIndex] = useState(0);
    const [couponInput, setCouponInput] = useState('');
    const [coupon, setCoupon] = useState(null);
    const [couponError, setCouponError] = useState('');
    const [placed, setPlaced] = useState(false);

    const address = deliveryAddresses[addressIndex];
    const serviceFee = cartItems.length === 0 ? 0 : subtotal >= 25 ? 0 : 2.5;
    const discount = coupon ? Math.round(subtotal * coupon.rate * 100) / 100 : 0;
    const total = Math.max(0, subtotal + serviceFee - discount);

    useEffect(() => {
        if (placed && cartItems.length > 0) setPlaced(false);
    }, [placed, cartItems.length]);

    const handleApplyCoupon = (e) => {
        e.preventDefault();
        const code = couponInput.trim().toUpperCase();
        if (coupons[code]) {
            setCoupon({ code, rate: coupons[code] });
            setCouponError('');
            setCouponInput('');
        } else {
            setCoupon(null);
            setCouponError('Kode kupon tidak valid. Coba SAVORA10 atau SAVORA20.');
        }
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) return;
        setPlaced(true);
        setCoupon(null);
        setCouponError('');
        clearCart();
    };

    return (
        <>
            {/* Delivery address */}
            <div className="rounded-[24px] bg-white p-5 shadow-[0_6px_24px_rgba(23,36,59,0.04)]">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF3E8] text-[#F47716]">
                            <MapPin className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#8A94A6]">
                                Delivery Address
                            </p>
                            <p className="mt-1 text-[14px] font-bold text-[#17243B]">{address.label}</p>
                            <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#6B778C]">
                                {address.line}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setAddressIndex((i) => (i + 1) % deliveryAddresses.length)}
                        className="shrink-0 cursor-pointer text-[12.5px] font-bold text-[#F47716] hover:underline"
                    >
                        Change
                    </button>
                </div>
            </div>

            {/* Order menu + totals + coupon + checkout */}
            <div className="rounded-[24px] bg-white p-5 shadow-[0_6px_24px_rgba(23,36,59,0.04)]">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-[16px] font-extrabold tracking-tight text-[#17243B]">
                        Order Menu
                    </h2>
                    <span className="rounded-full bg-[#FFF3E8] px-2.5 py-1 text-[11.5px] font-bold text-[#F47716]">
                        {totalCartCount} {totalCartCount === 1 ? 'item' : 'items'}
                    </span>
                </div>

                {placed && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-[16px] bg-[#EAF7EF] px-3.5 py-3 text-[#1E7E4B]" role="status">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        <div className="text-[12.5px] leading-snug">
                            <p className="font-bold">Pesanan berhasil dibuat!</p>
                            <p className="mt-0.5 text-[#3D8F63]">
                                Kurir akan segera menjemput pesananmu.{' '}
                                <Link to="/dashboard?view=orders" className="font-bold underline">
                                    Lihat riwayat
                                </Link>
                            </p>
                        </div>
                    </div>
                )}

                {cartItems.length === 0 ? (
                    <div className="mt-4 rounded-[18px] bg-[#FFF7EF] px-4 py-6 text-center">
                        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#F47716]">
                            <ShoppingBag className="h-5 w-5" />
                        </span>
                        <p className="mt-3 text-[13.5px] font-bold text-[#17243B]">
                            Belum ada pesanan
                        </p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#8A94A6]">
                            Tambahkan hidangan dari menu untuk mulai memesan.
                        </p>
                    </div>
                ) : (
                    <ul className="mt-3 divide-y divide-[#F5EDE4]">
                        {cartItems.map((item) => (
                            <li key={item.id} className="flex items-center gap-3 py-3">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-[#FFF7EF]">
                                    <img
                                        src={item.image}
                                        alt=""
                                        draggable={false}
                                        className="h-10 w-10 object-contain"
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[13px] font-bold leading-snug text-[#17243B]">
                                        {item.name}
                                    </p>
                                    <p className="mt-0.5 text-[12.5px] font-semibold text-[#F47716]">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#F1E7DC] bg-[#FFF9F4] p-1">
                                    <button
                                        type="button"
                                        onClick={() => updateQuantity(item.id, -1)}
                                        aria-label={
                                            item.quantity === 1
                                                ? `Remove ${item.name}`
                                                : `Decrease ${item.name} quantity`
                                        }
                                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white text-[#17243B] transition-colors hover:text-[#F47716]"
                                    >
                                        {item.quantity === 1 ? (
                                            <X className="h-3.5 w-3.5" />
                                        ) : (
                                            <Minus className="h-3.5 w-3.5" />
                                        )}
                                    </button>
                                    <span className="w-4 text-center text-[12.5px] font-bold text-[#17243B]">
                                        {item.quantity}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => updateQuantity(item.id, 1)}
                                        aria-label={`Increase ${item.name} quantity`}
                                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[#F47716] text-white transition-colors hover:bg-[#DE640D]"
                                    >
                                        <Plus className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                {/* Totals */}
                <dl className="mt-2 space-y-2 border-t border-[#F5EDE4] pt-3.5 text-[13px]">
                    <div className="flex items-center justify-between">
                        <dt className="text-[#6B778C]">Subtotal</dt>
                        <dd className="font-semibold text-[#17243B]">${subtotal.toFixed(2)}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt className="text-[#6B778C]">Service Fee</dt>
                        <dd className="font-semibold text-[#17243B]">
                            {serviceFee === 0 ? (
                                <span className="text-[#1E9E5A]">Free</span>
                            ) : (
                                `$${serviceFee.toFixed(2)}`
                            )}
                        </dd>
                    </div>
                    {coupon && (
                        <div className="flex items-center justify-between">
                            <dt className="text-[#6B778C]">
                                Discount{' '}
                                <button
                                    type="button"
                                    onClick={() => setCoupon(null)}
                                    aria-label={`Remove coupon ${coupon.code}`}
                                    className="ml-1 cursor-pointer font-bold text-[#F47716] hover:underline"
                                >
                                    ({coupon.code} &times;)
                                </button>
                            </dt>
                            <dd className="font-semibold text-[#1E9E5A]">
                                -${discount.toFixed(2)}
                            </dd>
                        </div>
                    )}
                    <div className="flex items-center justify-between border-t border-[#F5EDE4] pt-3">
                        <dt className="text-[14px] font-bold text-[#17243B]">Total</dt>
                        <dd className="text-[20px] font-extrabold tracking-tight text-[#17243B]">
                            ${total.toFixed(2)}
                        </dd>
                    </div>
                </dl>

                {/* Coupon */}
                <form onSubmit={handleApplyCoupon} className="mt-4">
                    <label htmlFor="dashboard-coupon" className="sr-only">
                        Coupon code
                    </label>
                    <div className="flex items-center gap-2 rounded-full border border-[#F1E7DC] bg-[#FFF9F4] p-1 pl-3.5">
                        <TicketPercent className="h-4 w-4 shrink-0 text-[#F47716]" />
                        <input
                            id="dashboard-coupon"
                            type="text"
                            value={couponInput}
                            onChange={(e) => {
                                setCouponInput(e.target.value);
                                if (couponError) setCouponError('');
                            }}
                            placeholder="Coupon code (SAVORA10)"
                            autoComplete="off"
                            className="h-9 min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#17243B] placeholder:text-[#A0A8B5] focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="h-9 shrink-0 cursor-pointer rounded-full bg-[#17243B] px-4 text-[12.5px] font-bold text-white transition-colors hover:bg-[#24365A]"
                        >
                            Apply
                        </button>
                    </div>
                    {couponError && (
                        <p className="mt-2 px-2 text-[12px] font-medium text-[#D9534F]" role="alert">
                            {couponError}
                        </p>
                    )}
                </form>

                {/* Checkout */}
                {placed ? (
                    <button
                        type="button"
                        onClick={() => setPlaced(false)}
                        className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center rounded-full border border-[#F1E7DC] text-[14px] font-bold text-[#17243B] transition-colors hover:bg-[#FFF7EF]"
                    >
                        Tutup Notifikasi
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={handleCheckout}
                        disabled={cartItems.length === 0}
                        className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F47716] text-[14.5px] font-bold text-white transition-colors hover:bg-[#DE640D] disabled:cursor-not-allowed disabled:bg-[#F6C39C]"
                    >
                        Checkout
                        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[13px] font-extrabold">
                            ${total.toFixed(2)}
                        </span>
                    </button>
                )}
            </div>
        </>
    );
}
