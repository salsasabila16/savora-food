import React from 'react';

export default function SectionHeading({ title, subtitle, action }) {
    return (
        <div className="mb-4 flex items-end justify-between gap-4">
            <div className="min-w-0">
                <h2 className="text-[19px] font-extrabold tracking-tight text-[#17243B]">{title}</h2>
                {subtitle && <p className="mt-0.5 text-[13px] text-[#8A94A6]">{subtitle}</p>}
            </div>
            {action}
        </div>
    );
}
