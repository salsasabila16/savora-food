import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useSavora } from '../context/SavoraContext';

export default function CartPage() {
    const { cartItems, updateQuantity, removeItem, clearCart, subtotal } = useSavora();
    const [orderPlaced, setOrderPlaced] = useState(false);

    const deliveryFee = cartItems.length === 0 ? 0 : subtotal >= 25 ? 0 : 2.50;
    const total = subtotal + deliveryFee;

    const handleCheckout = () => {
        setOrderPlaced(true);
        clearCart();
    };

    return (
        <div className="bg-white">
            <section className="bg-[#FFF7EF] border-b border-[#EEEEEE]">
                <div className="max-w-[1240px] mx-auto px-6 py-10">
                    <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#F36B16] mb-1.5">
                        Pembayaran
                    </span>
                    <h1 className="text-[30px] sm:text-[38px] font-extrabold text-[#202020] tracking-tight">
                        Keranjang Belanja Anda
                    </h1>
                </div>
            </section>

            <section className="max-w-[1240px] mx-auto px-6 py-12">
                {orderPlaced ? (
                    <div className="max-w-[540px] mx-auto rounded-[24px] border border-[#EEEEEE] bg-[#FFF7EF] p-10 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-white border border-[#EEEEEE] flex items-center justify-center mx-auto mb-5">
                            <CheckCircle2 className="w-8 h-8 text-[#F36B16]" />
                        </div>
                        <h2 className="text-[24px] font-extrabold text-[#202020]">
                            Pesanan Dikonfirmasi!
                        </h2>
                        <p className="mt-2 text-[15px] text-[#777777] leading-relaxed">
                            Makanan segar Anda sedang disiapkan oleh dapur dan akan segera dikirim.
                        </p>
                        <Link
                            to="/explore"
                            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F36B16] hover:bg-[#DF5D0C] text-white text-[14px] font-semibold transition-colors"
                        >
                            <span>Pesan Makanan Lagi</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                ) : cartItems.length === 0 ? (
                    <div className="max-w-[540px] mx-auto rounded-[24px] border border-[#EEEEEE] bg-white p-12 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-[#FFF0E5] flex items-center justify-center mx-auto mb-4">
                            <ShoppingBag className="w-7 h-7 text-[#F36B16]" />
                        </div>
                        <h2 className="text-[20px] font-bold text-[#202020]">
                            Keranjang Anda kosong
                        </h2>
                        <p className="mt-2 text-[14px] text-[#777777]">
                            Jelajahi restoran dan hidangan kami untuk menambahkan makanan lezat ke pesanan Anda.
                        </p>
                        <Link
                            to="/explore"
                            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F36B16] hover:bg-[#DF5D0C] text-white text-[14px] font-semibold transition-colors"
                        >
                            <span>Jelajahi Menu</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left: Cart Items */}
                        <div className="lg:col-span-8 space-y-4">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-[16px] border border-[#EEEEEE] bg-white"
                                >
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#FFF7EF]"
                                        />
                                        <div>
                                            <h3 className="text-[16px] font-bold text-[#202020]">
                                                {item.name}
                                            </h3>
                                            <p className="text-[13px] text-[#777777]">
                                                {item.restaurant}
                                            </p>
                                            <p className="mt-1.5 text-[14px] font-bold text-[#F36B16]">
                                                ${item.price.toFixed(2)} per item
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between sm:justify-end gap-5">
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="w-8 h-8 rounded-lg border border-[#EEEEEE] flex items-center justify-center hover:bg-[#FFF7EF] cursor-pointer"
                                                aria-label="Decrease quantity"
                                            >
                                                <Minus className="w-3.5 h-3.5" />
                                            </button>
                                            <span className="w-8 text-center text-[14px] font-bold text-[#202020]">
                                                {item.quantity}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="w-8 h-8 rounded-lg border border-[#EEEEEE] flex items-center justify-center hover:bg-[#FFF7EF] cursor-pointer"
                                                aria-label="Increase quantity"
                                            >
                                                <Plus className="w-3.5 h-3.5" />
                                            </button>
                                        </div>

                                        <div className="text-right min-w-[76px]">
                                            <div className="text-[16px] font-extrabold text-[#202020]">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeItem(item.id)}
                                            className="w-8 h-8 rounded-lg text-[#777777] hover:text-[#F36B16] flex items-center justify-center cursor-pointer"
                                            aria-label="Remove item"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Right: Payment Summary */}
                        <aside className="lg:col-span-4 rounded-[20px] border border-[#EEEEEE] bg-[#FFF7EF] p-6">
                            <h2 className="text-[18px] font-bold text-[#202020] mb-5">
                                Ringkasan Pesanan
                            </h2>

                            <div className="space-y-3 text-[14px]">
                                <div className="flex items-center justify-between text-[#777777]">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-[#202020]">
                                        ${subtotal.toFixed(2)}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-[#777777]">
                                    <span>Ongkos kirim</span>
                                    <span className="font-semibold text-[#202020]">
                                        {deliveryFee === 0 ? 'Gratis' : `$${deliveryFee.toFixed(2)}`}
                                    </span>
                                </div>
                                {subtotal < 25 && (
                                    <p className="text-[12px] text-[#F36B16] font-medium">
                                        Tambahkan ${(25 - subtotal).toFixed(2)} lagi untuk gratis ongkir.
                                    </p>
                                )}
                            </div>

                            <div className="my-5 pt-4 border-t border-[#EEEEEE] flex items-center justify-between">
                                <span className="text-[16px] font-bold text-[#202020]">
                                    Total Pembayaran
                                </span>
                                <span className="text-[22px] font-extrabold text-[#F36B16]">
                                    ${total.toFixed(2)}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={handleCheckout}
                                className="w-full py-3.5 rounded-xl bg-[#F36B16] hover:bg-[#DF5D0C] text-white text-[15px] font-bold transition-colors cursor-pointer"
                            >
                                Bayar
                            </button>
                        </aside>
                    </div>
                )}
            </section>
        </div>
    );
}
