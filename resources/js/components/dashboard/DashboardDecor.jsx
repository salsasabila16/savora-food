import React from 'react';

export default function DashboardDecor() {
    return (
        <div
            className="pointer-events-none fixed inset-0 overflow-hidden"
            aria-hidden="true"
        >
            <div className="absolute -left-28 -top-32 h-[420px] w-[420px] rounded-full bg-[#FFE8D5]" />
            <div className="absolute left-20 top-52 h-[220px] w-[220px] rounded-[46%_54%_60%_40%/48%_42%_58%_52%] bg-[#FFDDC2] opacity-70" />
            <div className="absolute -right-28 -top-24 h-[380px] w-[380px] rounded-[54%_46%_42%_58%/46%_56%_44%_54%] bg-[#FFE4CE]" />
            <div className="absolute -bottom-40 -right-24 h-[540px] w-[540px] rounded-full bg-[#FFD9BA] opacity-70" />
            <div className="absolute -bottom-28 left-[12%] h-[300px] w-[300px] rounded-[52%_48%_44%_56%/50%_46%_54%_50%] bg-[#FFE9D8] opacity-80" />
        </div>
    );
}
