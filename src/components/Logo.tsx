import React from 'react';

interface LogoProps {
  variant?: 'full' | 'icon';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'full', className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official LEO SOLAR Sunburst & Globe Emblem Logo */}
      <img 
        src="/leo-solar-logo.jpg" 
        alt="LEO SOLAR Logo" 
        className="w-10 h-10 object-contain rounded-lg flex-shrink-0"
      />

      {variant !== 'icon' && (
        <div className="flex flex-col justify-center leading-none">
          {/* LEO in deep solid navy blue */}
          <span className="font-black text-2xl md:text-3xl tracking-tight text-[#00205B] font-heading">
            LEO
          </span>
          {/* SOLAR in dark green tracking below */}
          <span className="text-[11px] md:text-[12px] font-extrabold text-[#235C2B] tracking-[0.2em] uppercase font-mono mt-0.5">
            SOLAR
          </span>
        </div>
      )}
    </div>
  );
};
