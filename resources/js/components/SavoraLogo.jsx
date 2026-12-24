import React from 'react';
import { Link } from 'react-router-dom';

export default function SavoraLogo({ compact = false }) {
    return (
        <Link to="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
            <img
                src="/logo-savora.png"
                alt="SAVORA"
                className="w-9 h-9 rounded-xl object-contain shadow-sm transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <div className="flex flex-col leading-none">
                <span className="text-[19px] font-extrabold tracking-tight text-[#202020]">
                    SAVORA
                </span>
            </div>
        </Link>
    );
}
