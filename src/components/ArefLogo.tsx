import React from 'react';

interface ArefLogoProps {
  variant?: 'header' | 'hero';
  className?: string;
}

export const ArefLogo: React.FC<ArefLogoProps> = ({
  variant = 'header',
  className = '',
}) => {
  const isHero = variant === 'hero';

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${
        isHero ? 'gap-[0.5dvh]' : 'gap-0.5'
      } ${className}`}
    >
      {/* Signature ΛREF metallic lockup */}
      <div className="inline-flex items-baseline justify-center leading-none">
        <svg
          viewBox="0 0 64 52"
          aria-hidden="true"
          className={
            isHero
              ? 'w-[clamp(36px,6.4dvh,64px)] h-[clamp(29px,5.2dvh,52px)] -mr-0.5 translate-y-[2px]'
              : 'w-[clamp(22px,2.8dvh,28px)] h-[clamp(18px,2.3dvh,23px)] -mr-0.5 translate-y-[1px]'
          }
        >
          <defs>
            <linearGradient id={`aref-a-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="42%" stopColor="#E3E6EC" />
              <stop offset="76%" stopColor="#979CA7" />
              <stop offset="100%" stopColor="#D7DBE3" />
            </linearGradient>
          </defs>
          <path
            d="M32 3 L58 49 L49.5 49 L32 16.5 L14.5 49 L6 49 Z"
            fill={`url(#aref-a-${variant})`}
          />
          <rect x="3" y="47.5" width="14" height="2" fill={`url(#aref-a-${variant})`} />
          <rect x="47" y="47.5" width="14" height="2" fill={`url(#aref-a-${variant})`} />
        </svg>
        <span
          className={`font-display font-medium tracking-[0.14em] metallic-text ${
            isHero
              ? 'text-[clamp(32px,5.9dvh,60px)] drop-shadow-[0_6px_28px_rgba(0,0,0,0.92)]'
              : 'text-[clamp(19px,2.5dvh,25px)]'
          }`}
        >
          REF
        </span>
      </div>

      {/* WEB MENU subtitle */}
      <span
        className={`font-sans uppercase text-[#D8DCE4]/90 ${
          isHero
            ? 'text-[clamp(10px,1.55dvh,16px)] tracking-[0.46em] font-light pl-[0.46em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]'
            : 'text-[clamp(7.5px,0.95dvh,9.5px)] tracking-[0.42em] font-normal pl-[0.42em]'
        }`}
      >
        WEB MENU
      </span>
    </div>
  );
};
