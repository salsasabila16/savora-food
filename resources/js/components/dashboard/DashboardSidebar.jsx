import React from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
    LayoutDashboard,
    UtensilsCrossed,
    Heart,
    MessageSquare,
    History,
    ReceiptText,
    Settings,
    LogOut,
} from 'lucide-react';
import SavoraLogo from '../SavoraLogo';
import { useSavora } from '../../context/SavoraContext';

export const dashboardNavItems = [
    { id: 'dashboard', view: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, to: '/dashboard' },
    { id: 'food-order', view: null, label: 'Food Order', icon: UtensilsCrossed, to: '/explore' },
    { id: 'favorite', view: null, label: 'Favorite', icon: Heart, to: '/restaurants' },
    { id: 'message', view: 'messages', label: 'Message', icon: MessageSquare, to: '/dashboard?view=messages' },
    { id: 'orders', view: 'orders', label: 'Order History', icon: History, to: '/dashboard?view=orders' },
    { id: 'bills', view: 'bills', label: 'Bills', icon: ReceiptText, to: '/dashboard?view=bills' },
    { id: 'settings', view: 'settings', label: 'Settings', icon: Settings, to: '/dashboard?view=settings' },
];

export default function DashboardSidebar() {
    const [searchParams] = useSearchParams();
    const view = searchParams.get('view') || 'dashboard';
    const { user, logout } = useSavora();
    const navigate = useNavigate();

    return (
        <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] w-[235px] shrink-0 flex-col rounded-[28px] bg-white p-4 shadow-[0_8px_30px_rgba(23,36,59,0.05)] lg:flex">
            <div className="px-2 pb-5 pt-2">
                <SavoraLogo />
            </div>

            <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto" aria-label="Dashboard">
                {dashboardNavItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = item.view === view;
                    return (
                        <Link
                            key={item.id}
                            to={item.to}
                            aria-current={isActive ? 'page' : undefined}
                            className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                                isActive
                                    ? 'bg-[#F47716] text-white shadow-[0_6px_16px_rgba(244,119,22,0.26)]'
                                    : 'text-[#6B778C] hover:bg-[#FFF7EF] hover:text-[#17243B]'
                            }`}
                        >
                            <Icon className="h-[18px] w-[18px]" />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-4 space-y-3">
                {user && (
                    <div className="flex items-center gap-2.5 rounded-[18px] bg-[#FFF7EF] px-3 py-2.5">
                        <img
                            src="/images/avatars/avatar-1.jpg"
                            alt=""
                            className="h-9 w-9 rounded-full object-cover"
                        />
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-bold text-[#17243B]">{user.name}</p>
                            <p className="truncate text-[11.5px] text-[#8A94A6]">{user.email}</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => {
                                logout();
                                navigate('/');
                            }}
                            aria-label="Log out"
                            title="Log out"
                            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#8A94A6] transition-colors hover:bg-white hover:text-[#F47716]"
                        >
                            <LogOut className="h-4 w-4" />
                        </button>
                    </div>
                )}

            </div>
        </aside>
    );
}
