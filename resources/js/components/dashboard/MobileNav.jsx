import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Home } from 'lucide-react';
import SavoraLogo from '../SavoraLogo';
import { dashboardNavItems } from './DashboardSidebar';

export default function MobileNav() {
    const [searchParams] = useSearchParams();
    const view = searchParams.get('view') || 'dashboard';

    return (
        <div className="lg:hidden">
            <div className="flex items-center justify-between rounded-[22px] bg-white px-4 py-3 shadow-[0_6px_22px_rgba(23,36,59,0.05)]">
                <SavoraLogo />
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] px-3.5 py-2 text-[12.5px] font-bold text-[#F47716]"
                >
                    <Home className="h-3.5 w-3.5" />
                    <span>Home</span>
                </Link>
            </div>

            <nav
                className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1"
                aria-label="Dashboard sections"
            >
                {dashboardNavItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = item.view === view;
                    return (
                        <Link
                            key={item.id}
                            to={item.to}
                            aria-current={isActive ? 'page' : undefined}
                            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                                isActive
                                    ? 'bg-[#F47716] text-white'
                                    : 'bg-white text-[#6B778C] hover:text-[#17243B]'
                            }`}
                        >
                            <Icon className="h-4 w-4" />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
