import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface PillButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  variant?: 'outline' | 'filled' | 'dark-outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const PillButton: React.FC<PillButtonProps> = ({
  children,
  to,
  onClick,
  variant = 'outline',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  // Base classes according to specification
  const baseClasses = `
    inline-flex items-center justify-between gap-3 rounded-full 
    font-heading font-extrabold uppercase tracking-wider 
    transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] 
    group select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2
    active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100
  `;

  // Size variations
  const sizeClasses = {
    sm: 'px-5 py-2.5 text-xs gap-2.5',
    md: 'px-7 py-3.5 text-xs gap-3',
    lg: 'px-9 py-4 text-sm gap-4',
  }[size];

  // Variant styling
  // Default state: Light/outlined with thin border. On hover: Smooth dark/filled transition with arrow glide.
  const variantClasses = {
    outline: `
      bg-white text-slate-900 border border-slate-300 shadow-sm
      hover:bg-[#090606] hover:text-white hover:border-[#090606] hover:shadow-lg
    `,
    'dark-outline': `
      bg-white/10 text-white border border-white/40 backdrop-blur-sm shadow-md
      hover:bg-[#0077C8] hover:text-white hover:border-[#0077C8] hover:shadow-xl hover:shadow-sky-500/20
    `,
    filled: `
      bg-[#0077C8] text-white border border-sky-400/40 shadow-md shadow-sky-900/30
      hover:bg-[#005FA3] hover:border-sky-300 hover:shadow-xl hover:shadow-sky-500/30
    `,
  }[variant];

  const content = (
    <>
      <span className="transition-colors duration-400">{children}</span>
      <ArrowRight className="w-4 h-4 text-current transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 flex-shrink-0" />
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
};

export default PillButton;
