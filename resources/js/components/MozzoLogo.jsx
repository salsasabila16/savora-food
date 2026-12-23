import React from 'react';
import { Link } from 'react-router-dom';

export default function MozzoLogo({ compact = false }) {
    return (
        <Link to="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
            <div className="w-9 h-9 rounded-xl bg-[#F36B16] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                >
                    <path
                        d="M4.5 16.5C4.5 12.0817 7.85786 8.5 12 8.5C16.1421 8.5 19.5 12.0817 19.5 16.5H4.5Z"
                        fill="white"
                    />
                    <circle cx="12" cy="6.25" r="1.75" fill="white" />
                    <path
                        d="M3.5 18.5H20.5"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                </svg>
            </div>
            <div className="flex flex-col leading-none">
                <span className="text-[19px] font-extrabold tracking-tight text-[#202020]">
                    SAVORA
                </span>
            </div>
        </Link>
    );
}
