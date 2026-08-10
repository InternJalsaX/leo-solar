import React from 'react';

interface LogoProps {
  variant?: 'full' | 'icon' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'full', className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* SVG Icon derived from LEO ENTERPRISES emblem */}
      <svg className="w-9 h-9 flex-shrink-0 overflow-visible" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sun Rays Background */}
        <g id="sun-rays">
          <path d="M50 5 L55 20 L50 15 L45 20 Z" fill="#F5A623" />
          <path d="M82 18 L73 30 L76 24 L69 22 Z" fill="#F5A623" />
          <path d="M95 50 L80 55 L85 50 L80 45 Z" fill="#F5A623" />
          <path d="M18 18 L31 22 L24 24 L27 30 Z" fill="#F5A623" />
          <path d="M5 50 L20 45 L15 50 L20 55 Z" fill="#F5A623" />
          <polygon points="40,10 50,2 60,10 50,16" fill="#FFB800" />
          <polygon points="70,18 88,12 80,28 74,22" fill="#FFB800" />
          <polygon points="12,28 30,18 26,22 20,12" fill="#FFB800" />
        </g>
        
        {/* Globe / Solar Cell Grid */}
        <circle cx="50" cy="52" r="34" fill="#0077C8" />
        
        {/* Solar Panel Lines (Longitude & Latitude Grid) */}
        <path d="M50 18 A34 34 0 0 1 50 86" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="none" />
        <path d="M30 25 Q42 52 30 79" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
        <path d="M70 25 Q58 52 70 79" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
        <line x1="18" y1="40" x2="82" y2="40" stroke="#FFFFFF" strokeWidth="2" opacity="0.85" />
        <line x1="16" y1="52" x2="84" y2="52" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="18" y1="64" x2="82" y2="64" stroke="#FFFFFF" strokeWidth="2" opacity="0.85" />

        {/* Eco Leaf Accent at bottom left */}
        <path d="M18 64 C 15 82, 38 88, 50 86 C 36 84, 25 76, 18 64 Z" fill="#2E7D32" />
        <path d="M22 68 C 30 74, 40 78, 48 80" stroke="#81C784" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {variant !== 'icon' && (
        <div className="flex flex-col justify-center leading-none">
          <span className="font-extrabold text-xl md:text-2xl tracking-wider text-[#0B192C] font-heading">
            LEO <span className="text-[#0077C8] font-bold">SOLAR</span>
          </span>
          <span className="text-[10px] md:text-[11px] font-semibold text-slate-500 tracking-[0.25em] uppercase font-mono mt-0.5">
            ENGINEERING & POWER
          </span>
        </div>
      )}
    </div>
  );
};
