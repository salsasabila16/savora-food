import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
    LayoutDashboard,
    ShoppingBag,
    UtensilsCrossed,
    Tags,
    Megaphone,
    Users,
    BarChart3,
    LogOut,
} from 'lucide-react';
import { useSavora } from '../context/SavoraContext';
import SavoraLogo from '../components/SavoraLogo';

const adminNavItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'Manage orders', icon: ShoppingBag },
    { id: 'menu', label: 'Manage menu', icon: UtensilsCrossed },
    { id: 'categories', label: 'Categories', icon: Tags },
    { id: 'promotions', label: 'Promotions', icon: Megaphone },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
];

const mockCustomers = [
    { id: 1, name: 'Salsa Ramadhani', email: 'salsa@example.com', orders: 12, spent: 186.4 },
    { id: 2, name: 'Clara Wijaya', email: 'clara@example.com', orders: 8, spent: 124.2 },
    { id: 3, name: 'Daniel Hartono', email: 'daniel@example.com', orders: 5, spent: 78.5 },
    { id: 4, name: 'Nadia Kusuma', email: 'nadia@example.com', orders: 15, spent: 230.1 },
];

export default function AdminDashboardPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const view = searchParams.get('view') || 'overview';
    const navigate = useNavigate();
    const { user, logout } = useSavora();

    useEffect(() => {
        if (!user) navigate('/login');
        else if (user.role !== 'admin') navigate('/dashboard');
    }, [user, navigate]);
    const goTo = (v) => setSearchParams(v === 'overview' ? {} : { view: v });

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        Promise.all([
            fetch('/api/categories').then((r) => r.json()).catch(() => []),
            fetch('/api/products').then((r) => r.json()).catch(() => []),
        ])
            .then(([cats, prods]) => {
                setCategories(Array.isArray(cats) ? cats : []);
                setProducts(Array.isArray(prods) ? prods : []);
            })
            .finally(() => setLoading(false));
    }, []);

    const stats = useMemo(() => {
        const revenue = products.reduce((s, p) => s + Number(p.price || 0), 0);
        return {
            products: products.length,
            categories: categories.length,
            customers: mockCustomers.length,
            revenue,
        };
    }, [products, categories]);

    return (
        <div className="relative min-h-screen bg-[#FFF7EF] text-[#17243B] lg:h-screen lg:overflow-hidden">
            <div className="relative mx-auto flex h-auto w-full gap-3 px-3 py-4 sm:px-4 lg:h-full xl:px-5">
                <aside className="hidden h-full w-[240px] shrink-0 flex-col rounded-[28px] bg-white p-4 shadow-[0_8px_30px_rgba(23,36,59,0.05)] lg:flex">
                    <div className="px-2 pb-5 pt-2">
                        <SavoraLogo />
                        <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#F47716]">
                            Admin Panel
                        </p>
                    </div>
                    <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto" aria-label="Admin">
                        {adminNavItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = item.id === view;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => goTo(item.id)}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                                        isActive
                                            ? 'bg-[#F47716] text-white shadow-[0_6px_16px_rgba(244,119,22,0.26)]'
                                            : 'text-[#6B778C] hover:bg-[#FFF7EF] hover:text-[#17243B]'
                                    }`}
                                >
                                    <Icon className="h-[18px] w-[18px]" />
                                    <span>{item.label}</span>
                                </button>
                            );
                        })}
                    </nav>
                    <div className="mt-4 flex items-center gap-2.5 rounded-[18px] bg-[#FFF7EF] px-3 py-2.5">
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-bold text-[#17243B]">{user?.name || 'Admin'}</p>
                            <p className="truncate text-[11.5px] text-[#8A94A6]">{user?.email}</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => {
                                logout();
                                window.location.href = '/';
                            }}
                            aria-label="Log out"
                            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#8A94A6] transition-colors hover:bg-white hover:text-[#F47716]"
                        >
                            <LogOut className="h-4 w-4" />
                        </button>
                    </div>
                </aside>

                <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                    <header className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] bg-white px-4 py-4 shadow-[0_6px_24px_rgba(23,36,59,0.04)] sm:px-5">
                        <div>
                            <p className="text-[12.5px] font-medium text-[#8A94A6]">Admin Dashboard</p>
                            <h1 className="mt-0.5 text-[24px] font-extrabold tracking-tight text-[#17243B] sm:text-[26px]">
                                {adminNavItems.find((i) => i.id === view)?.label || 'Overview'}
                            </h1>
                        </div>
                    </header>

                    <div className="mt-5 flex-1 overflow-y-auto pr-1">
                        {view === 'overview' && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    {[
                                        { label: 'Products', value: stats.products },
                                        { label: 'Categories', value: stats.categories },
                                        { label: 'Customers', value: stats.customers },
                                        { label: 'Revenue (sum prices)', value: `$${stats.revenue.toFixed(2)}` },
                                    ].map((s) => (
                                        <div key={s.label} className="rounded-[22px] bg-white p-5 shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                                            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8A94A6]">{s.label}</p>
                                            <p className="mt-2 text-[24px] font-extrabold text-[#17243B]">{s.value}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="rounded-[22px] bg-white p-5 shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                                    <h2 className="text-[16px] font-extrabold text-[#17243B]">Recent activity</h2>
                                    <p className="mt-2 text-[13px] text-[#6B778C]">Admin panel is ready. Manage orders, menu, categories, promotions, customers and reports from the sidebar.</p>
                                </div>
                            </div>
                        )}

                        {view === 'orders' && (
                            <div className="rounded-[22px] bg-white p-5 shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                                <h2 className="text-[16px] font-extrabold text-[#17243B]">Manage orders</h2>
                                <p className="mt-2 text-[13px] text-[#6B778C]">Order management will list all customer orders. Connect to your orders API to populate this table.</p>
                            </div>
                        )}

                        {view === 'menu' && (
                            <div className="rounded-[22px] bg-white p-5 shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                                <h2 className="text-[16px] font-extrabold text-[#17243B]">Manage menu</h2>
                                {loading ? (
                                    <p className="mt-3 text-[13px] text-[#6B778C]">Loading...</p>
                                ) : (
                                    <ul className="mt-3 divide-y divide-[#F5EDE4]">
                                        {products.slice(0, 20).map((p) => (
                                            <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                                                <div className="min-w-0">
                                                    <p className="text-[13px] font-bold text-[#17243B] truncate">{p.name}</p>
                                                    <p className="text-[12px] text-[#6B778C]">{p.category?.name || p.category}</p>
                                                </div>
                                                <span className="text-[13px] font-bold text-[#F47716]">${Number(p.price).toFixed(2)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}

                        {view === 'categories' && (
                            <div className="rounded-[22px] bg-white p-5 shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                                <h2 className="text-[16px] font-extrabold text-[#17243B]">Categories</h2>
                                {loading ? (
                                    <p className="mt-3 text-[13px] text-[#6B778C]">Loading...</p>
                                ) : (
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {categories.map((c) => (
                                            <span key={c.id || c.slug} className="rounded-full bg-[#FFF3E8] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#F47716]">
                                                {c.name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {view === 'promotions' && (
                            <div className="rounded-[22px] bg-white p-5 shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                                <h2 className="text-[16px] font-extrabold text-[#17243B]">Promotions</h2>
                                <p className="mt-2 text-[13px] text-[#6B778C]">Manage promotional offers and discount codes here.</p>
                            </div>
                        )}

                        {view === 'customers' && (
                            <div className="rounded-[22px] bg-white p-5 shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                                <h2 className="text-[16px] font-extrabold text-[#17243B]">Customers</h2>
                                <ul className="mt-3 divide-y divide-[#F5EDE4]">
                                    {mockCustomers.map((c) => (
                                        <li key={c.id} className="flex items-center justify-between gap-3 py-3">
                                            <div className="min-w-0">
                                                <p className="text-[13px] font-bold text-[#17243B] truncate">{c.name}</p>
                                                <p className="text-[12px] text-[#6B778C]">{c.email}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[12px] text-[#6B778C]">{c.orders} orders</p>
                                                <p className="text-[13px] font-bold text-[#F47716]">${c.spent.toFixed(2)}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {view === 'reports' && (
                            <div className="rounded-[22px] bg-white p-5 shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                                <h2 className="text-[16px] font-extrabold text-[#17243B]">Reports</h2>
                                <p className="mt-2 text-[13px] text-[#6B778C]">Sales and performance reports will appear here once analytics are connected.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

