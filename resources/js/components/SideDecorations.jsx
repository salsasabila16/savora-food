import React from 'react';

// Left-side flowing curves (SVG)
const LeftCurves = () => (
    <svg
        className="absolute top-0 left-0 h-full w-[260px] lg:w-[320px] pointer-events-none select-none"
        viewBox="0 0 320 1200"
        preserveAspectRatio="none"
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="leftGrad1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F47721" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#FFB37A" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="leftGrad2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF5E9" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FFE0C2" stopOpacity="0.6" />
            </linearGradient>
        </defs>
        {/* Wide soft peach band flowing down the left edge */}
        <path
            d="M0,0 C90,120 40,260 120,400 C180,520 60,640 130,780 C190,900 70,1020 150,1200 L0,1200 Z"
            fill="url(#leftGrad2)"
        />
        {/* Orange flowing ribbon */}
        <path
            d="M0,80 C70,200 30,340 110,470 C170,580 50,700 120,840 C175,960 60,1080 140,1200"
            fill="none"
            stroke="#F47721"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.55"
        />
        {/* Soft peach secondary curve */}
        <path
            d="M0,200 C60,320 20,460 95,590 C150,700 40,820 105,950 C160,1070 50,1160 120,1200"
            fill="none"
            stroke="#FFB37A"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
        />
        {/* Cream accent band */}
        <path
            d="M0,400 C80,520 30,660 115,790 C175,900 55,1020 135,1200 L0,1200 Z"
            fill="url(#leftGrad1)"
            opacity="0.7"
        />
        {/* Small orange short strokes */}
        <line x1="40" y1="260" x2="95" y2="250" stroke="#F47721" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <line x1="55" y1="620" x2="105" y2="610" stroke="#F47721" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <line x1="45" y1="980" x2="100" y2="970" stroke="#F47721" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </svg>
);

const RightCurves = () => (
    <svg
        className="absolute top-0 right-0 h-full w-[260px] lg:w-[320px] pointer-events-none select-none"
        viewBox="0 0 320 1200"
        preserveAspectRatio="none"
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="rightGrad1" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F47721" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#FFB37A" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="rightGrad2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF5E9" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FFE0C2" stopOpacity="0.6" />
            </linearGradient>
        </defs>
        <path
            d="M320,0 C230,120 280,260 200,400 C140,520 260,640 190,780 C130,900 250,1020 170,1200 L320,1200 Z"
            fill="url(#rightGrad2)"
        />
        <path
            d="M320,80 C250,200 290,340 210,470 C150,580 270,700 200,840 C145,960 260,1080 180,1200"
            fill="none"
            stroke="#F47721"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.55"
        />
        <path
            d="M320,200 C260,320 300,460 225,590 C170,700 280,820 215,950 C160,1070 270,1160 200,1200"
            fill="none"
            stroke="#FFB37A"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
        />
        <path
            d="M320,400 C240,520 290,660 205,790 C145,900 265,1020 185,1200 L320,1200 Z"
            fill="url(#rightGrad1)"
            opacity="0.7"
        />
        <line x1="280" y1="260" x2="225" y2="250" stroke="#F47721" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <line x1="265" y1="620" x2="215" y2="610" stroke="#F47721" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <line x1="275" y1="980" x2="220" y2="970" stroke="#F47721" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </svg>
);

// Minimal SVG tomato slice illustration (fallback for missing image)
const TomatoSlice = ({ className }) => (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="52" fill="#F47721" opacity="0.9" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="#C94A0A" strokeWidth="3" />
        <circle cx="60" cy="60" r="34" fill="#FF6B5A" />
        <g fill="#FFF5E9" opacity="0.85">
            <circle cx="46" cy="48" r="5" />
            <circle cx="60" cy="44" r="5" />
            <circle cx="74" cy="48" r="5" />
            <circle cx="50" cy="62" r="5" />
            <circle cx="70" cy="62" r="5" />
            <circle cx="60" cy="76" r="5" />
        </g>
        <path d="M60,8 C68,2 76,6 74,18 C72,26 64,24 60,18 Z" fill="#2E8B3A" />
    </svg>
);

// Minimal culinary line illustration (fork + spoon outline)
const CulinaryOutline = ({ className }) => (
    <svg className={className} viewBox="0 0 80 80" fill="none" stroke="#F47721" strokeWidth="1.5" aria-hidden="true">
        <path d="M20,10 L20,70 M14,10 L14,26 Q14,32 20,32 Q26,32 26,26 L26,10" strokeLinecap="round" />
        <path d="M52,10 C46,10 44,20 44,28 C44,34 48,38 52,38 L52,70" strokeLinecap="round" />
        <ellipse cx="52" cy="24" rx="8" ry="14" />
    </svg>
);

export default function SideDecorations() {
    return (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
            {/* Left curves - visible on md+ */}
            <div className="hidden md:block">
                <LeftCurves />
            </div>
            {/* Right curves */}
            <div className="hidden md:block">
                <RightCurves />
            </div>

            {/* Floating food images - left side */}
            <img
                src="/decor/basil.jpg"
                alt=""
                className="hidden lg:block absolute top-[6%] left-[2%] w-24 h-24 object-cover rounded-full shadow-[0_12px_30px_rgba(32,32,32,0.12)] ring-4 ring-white/70 rotate-[-12deg] opacity-90"
            />
            <img
                src="/decor/pizza.jpg"
                alt=""
                className="hidden lg:block absolute top-[42%] left-[1%] w-28 h-28 object-cover rounded-2xl shadow-[0_12px_30px_rgba(32,32,32,0.12)] ring-4 ring-white/70 rotate-[8deg] opacity-90"
            />
            <TomatoSlice className="hidden lg:block absolute top-[72%] left-[3%] w-20 h-20 drop-shadow-[0_8px_18px_rgba(32,32,32,0.15)] rotate-[15deg] opacity-90" />

            {/* Floating food images - right side */}
            <img
                src="/decor/pizza.jpg"
                alt=""
                className="hidden lg:block absolute top-[12%] right-[2%] w-24 h-24 object-cover rounded-full shadow-[0_12px_30px_rgba(32,32,32,0.12)] ring-4 ring-white/70 rotate-[10deg] opacity-90"
            />
            <img
                src="/decor/basil.jpg"
                alt=""
                className="hidden lg:block absolute top-[48%] right-[1%] w-28 h-28 object-cover rounded-2xl shadow-[0_12px_30px_rgba(32,32,32,0.12)] ring-4 ring-white/70 rotate-[-8deg] opacity-90"
            />
            <TomatoSlice className="hidden lg:block absolute top-[78%] right-[3%] w-20 h-20 drop-shadow-[0_8px_18px_rgba(32,32,32,0.15)] rotate-[-15deg] opacity-90" />

            {/* Minimal culinary outline accents */}
            <CulinaryOutline className="hidden lg:block absolute top-[28%] left-[6%] w-14 h-14 opacity-40" />
            <CulinaryOutline className="hidden lg:block absolute top-[62%] right-[6%] w-14 h-14 opacity-40" />

            {/* Small orange accent dots */}
            <div className="hidden md:block absolute top-[20%] left-[9%] w-3 h-3 rounded-full bg-[#F47721]/60" />
            <div className="hidden md:block absolute top-[55%] right-[9%] w-2.5 h-2.5 rounded-full bg-[#FF914D]/70" />
            <div className="hidden md:block absolute top-[88%] left-[8%] w-2 h-2 rounded-full bg-[#F47721]/50" />
        </div>
    );
}
