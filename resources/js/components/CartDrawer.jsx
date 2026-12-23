import React from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem }) {
    if (!isOpen) return null;

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-[#202020]/35 backdrop-blur-xs"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Drawer */}
            <aside className="relative z-10 w-full max-w-[400px] bg-white h-full shadow-2xl flex flex-col">
                <div className="px-6 py-5 border-b border-[#EEEEEE] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <ShoppingBag className="w-5 h-5 text-[#F36B16]" />
                        <h2 className="text-[18px] font-bold text-[#202020]">Pesanan Anda</h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-9 h-9 rounded-xl border border-[#EEEEEE] flex items-center justify-center text-[#202020] hover:bg-[#FFF7EF] cursor-pointer"
                        aria-label="Close cart"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-12">
                            <div className="w-16 h-16 rounded-2xl bg-[#FFF0E5] flex items-center justify-center mb-4">
                                <ShoppingBag className="w-7 h-7 text-[#F36B16]" />
                            </div>
                            <h3 className="text-[16px] font-bold text-[#202020]">Keranjang Anda kosong</h3>
                            <p className="mt-1.5 text-[14px] text-[#777777] max-w-[240px]">
                                Tambahkan hidangan lezat dari Menu Populer untuk memulai pesanan Anda.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-3.5 p-3 rounded-2xl border border-[#EEEEEE] bg-white"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <h4 className="text-[14px] font-bold text-[#202020] truncate">
                                            {item.name}
                                        </h4>
                                        <p className="text-[12px] text-[#777777]">{item.restaurant}</p>
                                        <div className="mt-2 flex items-center justify-between">
                                            <span className="text-[14px] font-extrabold text-[#F36B16]">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </span>
                                            <div className="flex items-center gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => onUpdateQuantity(item.id, -1)}
                                                    className="w-7 h-7 rounded-lg border border-[#EEEEEE] flex items-center justify-center hover:bg-[#FFF7EF] cursor-pointer"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus className="w-3.5 h-3.5" />
                                                </button>
                                                <span className="w-6 text-center text-[13px] font-bold">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => onUpdateQuantity(item.id, 1)}
                                                    className="w-7 h-7 rounded-lg border border-[#EEEEEE] flex items-center justify-center hover:bg-[#FFF7EF] cursor-pointer"
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => onRemoveItem(item.id)}
                                                    className="w-7 h-7 rounded-lg text-[#777777] hover:text-[#F36B16] flex items-center justify-center ml-1 cursor-pointer"
                                                    aria-label="Remove item"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {items.length > 0 && (
                    <div className="p-6 border-t border-[#EEEEEE] bg-[#FFF7EF]">
                        <div className="flex items-center justify-between text-[15px] mb-4">
                            <span className="font-medium text-[#777777]">Subtotal</span>
                            <span className="text-[20px] font-extrabold text-[#202020]">
                                ${subtotal.toFixed(2)}
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full py-3.5 rounded-xl bg-[#F36B16] hover:bg-[#DF5D0C] text-white text-[15px] font-bold transition-colors cursor-pointer"
                        >
                            Lanjut ke Pembayaran
                        </button>
                    </div>
                )}
            </aside>
        </div>
    );
}
