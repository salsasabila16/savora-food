import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    MessageSquare,
    ReceiptText,
    CheckCircle2,
    User,
    Mail,
    Phone,
    MapPin,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import RecentOrders from './RecentOrders';
import { bills, recentOrders } from '../../data/dashboardData';
import { useSavora } from '../../context/SavoraContext';

function EmptyState({ icon: Icon, title, text, actionLabel, actionTo }) {
    return (
        <div className="rounded-[24px] bg-white p-10 text-center shadow-[0_6px_24px_rgba(23,36,59,0.04)]">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF3E8] text-[#F47716]">
                <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-[17px] font-extrabold text-[#17243B]">{title}</h3>
            <p className="mx-auto mt-1.5 max-w-[360px] text-[13.5px] leading-relaxed text-[#8A94A6]">
                {text}
            </p>
            {actionLabel && (
                <Link
                    to={actionTo}
                    className="mt-5 inline-flex h-10 items-center rounded-full bg-[#F47716] px-5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#DE640D]"
                >
                    {actionLabel}
                </Link>
            )}
        </div>
    );
}

function SettingsView() {
    const { user, login } = useSavora();
    const [form, setForm] = useState({
        name: user?.name || 'Salsa Ramadhani',
        email: user?.email || 'salsa@savora.app',
        phone: '+62 812 3456 7890',
        address: 'Jl. Kemang Raya No. 12, Jakarta Selatan',
    });
    const [saved, setSaved] = useState(false);

    const update = (key) => (e) => {
        setForm((prev) => ({ ...prev, [key]: e.target.value }));
        setSaved(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        login({ name: form.name, email: form.email });
        setSaved(true);
    };

    const fieldClass =
        'h-11 w-full rounded-full border border-[#F1E7DC] bg-[#FFF9F4] px-4 text-[13.5px] font-medium text-[#17243B] placeholder:text-[#A0A8B5] focus:border-[#F47716] focus:bg-white focus:outline-none';

    return (
        <div className="rounded-[24px] bg-white p-5 shadow-[0_6px_24px_rgba(23,36,59,0.04)] sm:p-6">
            <SectionHeading
                title="Settings"
                subtitle="Kelola informasi profil dan alamat pengirimanmu."
            />
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="settings-name" className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#17243B]">
                        <User className="h-3.5 w-3.5 text-[#F47716]" /> Full Name
                    </label>
                    <input id="settings-name" value={form.name} onChange={update('name')} className={fieldClass} required />
                </div>
                <div>
                    <label htmlFor="settings-email" className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#17243B]">
                        <Mail className="h-3.5 w-3.5 text-[#F47716]" /> Email
                    </label>
                    <input id="settings-email" type="email" value={form.email} onChange={update('email')} className={fieldClass} required />
                </div>
                <div>
                    <label htmlFor="settings-phone" className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#17243B]">
                        <Phone className="h-3.5 w-3.5 text-[#F47716]" /> Phone
                    </label>
                    <input id="settings-phone" value={form.phone} onChange={update('phone')} className={fieldClass} />
                </div>
                <div>
                    <label htmlFor="settings-address" className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#17243B]">
                        <MapPin className="h-3.5 w-3.5 text-[#F47716]" /> Address
                    </label>
                    <input id="settings-address" value={form.address} onChange={update('address')} className={fieldClass} />
                </div>
                <div className="flex items-center gap-3 sm:col-span-2">
                    <button
                        type="submit"
                        className="inline-flex h-11 cursor-pointer items-center rounded-full bg-[#F47716] px-6 text-[13.5px] font-bold text-white transition-colors hover:bg-[#DE640D]"
                    >
                        Save Changes
                    </button>
                    {saved && (
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1E9E5A]" role="status">
                            <CheckCircle2 className="h-4 w-4" /> Perubahan tersimpan
                        </span>
                    )}
                </div>
            </form>
        </div>
    );
}

export default function DashboardSecondaryView({ view, onReorder }) {
    if (view === 'orders') {
        return (
            <RecentOrders
                orders={recentOrders}
                title="Order History"
                subtitle="Pesanan terakhirmu di SAVORA."
                showViewAll={false}
                onReorder={onReorder}
            />
        );
    }

    if (view === 'messages') {
        return (
            <EmptyState
                icon={MessageSquare}
                title="Belum ada pesan baru"
                text="Pesan dari restoran dan kurir akan muncul di sini saat pesananmu sedang diproses."
                actionLabel="Pesan Makanan"
                actionTo="/explore"
            />
        );
    }

    if (view === 'bills') {
        return (
            <section>
                <SectionHeading title="Bills" subtitle="Riwayat pembayaran pesananmu." />
                <div className="divide-y divide-[#F5EDE4] rounded-[24px] bg-white px-5 shadow-[0_6px_24px_rgba(23,36,59,0.04)]">
                    {bills.map((bill) => (
                        <div key={bill.id} className="flex items-center gap-3 py-4">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF3E8] text-[#F47716]">
                                <ReceiptText className="h-[18px] w-[18px]" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-[14px] font-bold text-[#17243B]">{bill.title}</p>
                                <p className="mt-0.5 text-[12px] text-[#8A94A6]">
                                    {bill.id} &bull; {bill.date}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-[14.5px] font-extrabold text-[#17243B]">
                                    ${bill.amount.toFixed(2)}
                                </p>
                                <span className="mt-0.5 inline-block rounded-full bg-[#EAF7EF] px-2 py-0.5 text-[10.5px] font-bold text-[#1E9E5A]">
                                    {bill.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        );
    }

    if (view === 'settings') {
        return <SettingsView />;
    }

    return null;
}
