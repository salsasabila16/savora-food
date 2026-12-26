import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSavora } from '../context/SavoraContext';
import { popularDishes, recentOrders } from '../data/dashboardData';
import DashboardDecor from '../components/dashboard/DashboardDecor';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import MobileNav from '../components/dashboard/MobileNav';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import VoucherBanner from '../components/dashboard/VoucherBanner';
import CategoryCards from '../components/dashboard/CategoryCards';
import SectionHeading from '../components/dashboard/SectionHeading';
import PopularDishCard from '../components/dashboard/PopularDishCard';
import RecentOrders from '../components/dashboard/RecentOrders';
import BalanceCard from '../components/dashboard/BalanceCard';
import OrderSummaryPanel from '../components/dashboard/OrderSummaryPanel';
import OrderDrawer from '../components/dashboard/OrderDrawer';
import DashboardSecondaryView from '../components/dashboard/DashboardSecondaryView';

export default function DashboardPage() {
    const [searchParams] = useSearchParams();
    const view = searchParams.get('view') || 'dashboard';

    const {
        user,
        favorites,
        toggleFavorite,
        addToCart,
        addedDishId,
        totalCartCount,
    } = useSavora();

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [summaryOpen, setSummaryOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) navigate('/login');
        else if (user.role === 'admin') navigate('/admin');
    }, [user, navigate]);

    const userName = user?.name || 'Salsa';

    const visibleDishes = useMemo(() => {
        const query = search.trim().toLowerCase();
        return popularDishes
            .filter((dish) => category === 'all' || dish.category === category)
            .filter(
                (dish) =>
                    !query ||
                    dish.name.toLowerCase().includes(query) ||
                    dish.restaurant.toLowerCase().includes(query)
            )
            .slice(0, 8);
    }, [search, category]);

    const handleReorder = (order) => {
        const dish = popularDishes.find((d) => d.id === order.dishId);
        if (dish) addToCart(dish);
    };

    return (
        <div className="relative min-h-screen bg-[#FFF7EF] text-[#17243B] lg:h-screen lg:overflow-hidden">
            <DashboardDecor />

            <div className="relative mx-auto flex h-auto w-full gap-3 px-3 py-4 sm:px-4 lg:h-full xl:px-5">
                <DashboardSidebar />

                <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                    <MobileNav />

                    <div className="mt-4 lg:mt-0">
                        <DashboardHeader
                            userName={userName}
                            search={search}
                            onSearchChange={setSearch}
                            onOpenSummary={() => setSummaryOpen(true)}
                            cartCount={totalCartCount}
                        />
                    </div>

                    <div className="mt-5 flex min-h-0 flex-1 items-start gap-5 overflow-y-auto pr-1">
                        <main className="min-w-0 flex-1 space-y-6 pb-8">
                            {view === 'dashboard' ? (
                                <>
                                    <VoucherBanner />

                                    <CategoryCards selected={category} onSelect={setCategory} />

                                    <section aria-label="Popular dishes">
                                        <SectionHeading
                                            title="Popular Dishes"
                                            subtitle="Hidangan favorit pelanggan SAVORA minggu ini."
                                        />
                                        {visibleDishes.length === 0 ? (
                                            <div className="rounded-[22px] bg-white px-5 py-10 text-center shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                                                <p className="text-[14px] font-bold text-[#17243B]">
                                                    Tidak ada hidangan yang cocok
                                                </p>
                                                <p className="mt-1 text-[13px] text-[#8A94A6]">
                                                    Coba kata kunci lain atau pilih kategori All Food.
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 wide:grid-cols-4!">
                                                {visibleDishes.map((dish) => (
                                                    <PopularDishCard
                                                        key={dish.id}
                                                        dish={dish}
                                                        isFavorite={favorites.includes(dish.id)}
                                                        onToggleFavorite={toggleFavorite}
                                                        onAdd={addToCart}
                                                        isAdded={addedDishId === dish.id}
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </section>

                                    <RecentOrders orders={recentOrders} onReorder={handleReorder} />
                                </>
                            ) : (
                                <DashboardSecondaryView view={view} onReorder={handleReorder} />
                            )}
                        </main>

                        <aside className="hidden w-[310px] shrink-0 xl:block">
                            <div className="space-y-4">
                                <BalanceCard />
                                <OrderSummaryPanel />
                            </div>
                        </aside>
                    </div>
                </div>
            </div>

            <OrderDrawer open={summaryOpen} onClose={() => setSummaryOpen(false)} />
        </div>
    );
}
