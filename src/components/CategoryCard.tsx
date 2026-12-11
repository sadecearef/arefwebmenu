import React from 'react';
import { ChevronRight } from 'lucide-react';
import { CategoryItem } from '../data/categories';
import { TranslationBundle } from '../i18n/translations';
import { CategoryIcon } from './CategoryIcons';

interface CategoryCardProps {
  category: CategoryItem;
  copy: TranslationBundle['categories'][CategoryItem['id']];
  visualUrl?: string;
  highlighted?: boolean;
  onSelect: (category: CategoryItem) => void;
}

const InternetClubBackdropSvg: React.FC = () => (
  <svg
    viewBox="0 0 360 140"
    preserveAspectRatio="xMidYMid slice"
    className="w-full h-full opacity-90"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ic-desk" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1c1f26" />
        <stop offset="100%" stopColor="#07080a" />
      </linearGradient>
      <linearGradient id="ic-screen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2f3542" />
        <stop offset="50%" stopColor="#14171d" />
        <stop offset="100%" stopColor="#090a0d" />
      </linearGradient>
      <linearGradient id="ic-glow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="rgba(255,255,255,0)" />
        <stop offset="50%" stopColor="rgba(225,232,245,0.65)" />
        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
      </linearGradient>
    </defs>

    {/* Atmospheric vertical light bars (echoing Barber studio light vibe) */}
    <rect x="65" y="10" width="3" height="120" rx="1.5" fill="rgba(255,255,255,0.22)" />
    <rect x="295" y="10" width="3" height="120" rx="1.5" fill="rgba(255,255,255,0.22)" />

    {/* Curved ultrawide gaming monitor */}
    <rect
      x="96"
      y="22"
      width="176"
      height="74"
      rx="6"
      fill="url(#ic-screen)"
      stroke="rgba(255,255,255,0.38)"
      strokeWidth="1.5"
    />
    {/* Subtle chrome specular lines inside display */}
    <path
      d="M110 82 Q184 44 258 68"
      fill="none"
      stroke="url(#ic-glow)"
      strokeWidth="2"
    />
    <path
      d="M126 36 L236 36"
      stroke="rgba(255,255,255,0.14)"
      strokeWidth="1"
    />

    {/* Monitor stand */}
    <path d="M174 96 L194 96 L202 114 L166 114 Z" fill="url(#ic-desk)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />

    {/* Gaming desk surface + mechanical keyboard rim */}
    <polygon points="30,114 340,114 360,140 10,140" fill="url(#ic-desk)" />
    <rect x="132" y="118" width="104" height="10" rx="2" fill="#0d0f14" stroke="rgba(255,255,255,0.3)" strokeWidth="0.9" />
    <line x1="138" y1="123" x2="230" y2="123" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="4 3" />
  </svg>
);

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  copy,
  visualUrl,
  highlighted = false,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      className={`group relative w-full h-full min-h-0 rounded-[14px] sm:rounded-[18px] border menu-card-surface overflow-hidden text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] cursor-pointer ${
        highlighted
          ? 'border-white/60 shadow-[0_0_24px_-4px_rgba(255,255,255,0.28)]'
          : 'border-white/22 hover:border-white/50'
      }`}
    >
      {/* Right-side atmospheric photo or bespoke SVG visual */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[56%] sm:w-[58%] overflow-hidden"
        aria-hidden="true"
      >
        {visualUrl ? (
          <img
            src={visualUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
          />
        ) : category.id === 'internet-club' ? (
          <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300">
            <InternetClubBackdropSvg />
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent" />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0b0c0e 0%, rgba(11,12,14,0.82) 26%, rgba(11,12,14,0.08) 65%, rgba(9,10,12,0.8) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />
      </div>

      {/* Subtle top specular rim highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-200"
      />

      {/* Foreground Content Row */}
      <div className="relative z-10 h-full flex items-center justify-between px-3.5 sm:px-6 gap-2.5 sm:gap-3">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          {/* Left Category Icon */}
          <div className="shrink-0 w-[clamp(28px,3.6dvh,42px)] flex items-center justify-center">
            <CategoryIcon
              id={category.id}
              className="w-[clamp(24px,3.2dvh,38px)] h-[clamp(24px,3.2dvh,38px)] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-200"
            />
          </div>

          {/* Vertical Hairline Divider */}
          <div
            aria-hidden="true"
            className="shrink-0 w-px h-[60%] max-h-[50px] bg-gradient-to-b from-transparent via-white/35 to-transparent"
          />

          {/* Title & 2-Line Description */}
          <div className="min-w-0">
            <h3 className="text-[clamp(14px,1.85dvh,19px)] font-medium tracking-tight text-white leading-tight">
              {copy.title}
            </h3>
            <p className="mt-0.5 text-[clamp(9.5px,1.15dvh,12px)] font-light text-white/65 leading-[1.2]">
              <span className="block truncate">{copy.subtitleLine1}</span>
              <span className="block truncate">{copy.subtitleLine2}</span>
            </p>
          </div>
        </div>

        {/* Far-right Circular Arrow Button */}
        <span
          aria-hidden="true"
          className="shrink-0 w-[clamp(26px,3.2dvh,36px)] h-[clamp(26px,3.2dvh,36px)] rounded-full border border-white/45 bg-black/55 backdrop-blur-sm flex items-center justify-center text-white/90 group-hover:border-white group-hover:bg-white/15 transition-all duration-200"
        >
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
        </span>
      </div>
    </button>
  );
};
