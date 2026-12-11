import React from 'react';
import { HERO_BG_URL } from '../data/categories';

export const HeroBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050507] select-none"
    >
      <img
        src={HERO_BG_URL}
        alt=""
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-center opacity-95"
      />

      {/* Subtle radial & vertical vignette for crisp contrast behind typography and cards */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 28%, rgba(5, 5, 7, 0.48) 0%, rgba(5, 5, 7, 0.22) 60%, rgba(5, 5, 7, 0.72) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
    </div>
  );
};
