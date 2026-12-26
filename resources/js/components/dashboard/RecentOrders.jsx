import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';

const STATUS_STYLES = {
    Delivered: 'bg-[#EAF7EF] text-[#1E9E5A]',
    'On the way': 'bg-[#FFF1E4] text-[#F47716]',
    Preparing: 'bg-[#EEF2F8] text-[#4A5A78]',
};

export default function RecentOrders({ orders, title = 'Recent Orders', subtitle, showViewAll = true, onReorder }) {
    return (
        <section>
            <SectionHeading
                title={title}
                subtitle={subtitle}
                action={
                    showViewAll ? (
                        <Link
                            to="/dashboard?view=orders"
                            className="shrink-0 text-[13px] font-bold text-[#F47716] hover:underline"
                        >
                            View all
                        </Link>
                    ) : null
                }
            />

            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {orders.map((order) => (
                    <article
                        key={order.id}
                        className="flex flex-col rounded-[22px] bg-white p-3.5 shadow-[0_6px_22px_rgba(23,36,59,0.05)]"
                    >
                        <div className="flex items-start justify-between gap-2">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#FFF7EF]">
                                <img
                                    src={order.image}
                                    alt=""
                                    loading="lazy"
                                    draggable={false}
                                    className="h-9 w-9 object-contain"
                                />
                            </div>
                            <span
                                className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-bold leading-none ${
                                    STATUS_STYLES[order.status] || STATUS_STYLES.Preparing
                                }`}
                            >
                                {order.status}
                            </span>
                        </div>

                        <h3 className="mt-3 truncate text-[14px] font-bold text-[#17243B]">
                            {order.restaurant}
                        </h3>
                        <p className="mt-0.5 truncate text-[12px] text-[#8A94A6]">
                            {order.items} &bull; {order.time}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                            <span className="text-[14.5px] font-extrabold text-[#17243B]">
                                ${order.total.toFixed(2)}
                            </span>
                            <button
                                type="button"
                                onClick={() => onReorder(order)}
                                className="cursor-pointer text-[12px] font-bold text-[#F47716] hover:underline"
                            >
                                Order again
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
