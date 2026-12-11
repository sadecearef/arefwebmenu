import React from 'react';
import { CategoryId } from '../data/categories';

interface CategoryIconProps {
  id: CategoryId;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  id,
  className = 'w-10 h-10',
}) => {
  switch (id) {
    case 'barber':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="silver-barber" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="55%" stopColor="#A9AFB9" />
              <stop offset="100%" stopColor="#E1E4EB" />
            </linearGradient>
          </defs>
          {/* Crossed barber scissors */}
          <path
            d="M21 44 L45 14"
            stroke="url(#silver-barber)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M43 44 L19 14"
            stroke="url(#silver-barber)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="17" cy="49" r="5.5" stroke="url(#silver-barber)" strokeWidth="2.3" />
          <circle cx="47" cy="49" r="5.5" stroke="url(#silver-barber)" strokeWidth="2.3" />
          <circle cx="32" cy="30" r="2" fill="#E6E9EF" />
        </svg>
      );

    case 'sushi':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="silver-sushi" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#9FA5B0" />
              <stop offset="100%" stopColor="#E5E8EE" />
            </linearGradient>
          </defs>
          {/* Chopsticks */}
          <path d="M29 31 L50 11" stroke="url(#silver-sushi)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M35 32 L54 17" stroke="url(#silver-sushi)" strokeWidth="2.2" strokeLinecap="round" />
          {/* Bowl rim & body */}
          <ellipse cx="30" cy="32" rx="18" ry="6" stroke="url(#silver-sushi)" strokeWidth="2.1" />
          <path
            d="M12 32 C12 45 20 51 30 51 C40 51 48 45 48 32"
            fill="url(#silver-sushi)"
            fillOpacity="0.24"
            stroke="url(#silver-sushi)"
            strokeWidth="2.1"
          />
          <path d="M22 51 L38 51 L36 55 L24 55 Z" fill="url(#silver-sushi)" fillOpacity="0.55" />
          {/* Subtle rice highlight inside bowl */}
          <path
            d="M19 32 C22 28 38 28 41 32"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'restaurant':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="silver-cloche" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#A6ACB7" />
              <stop offset="100%" stopColor="#5D626C" />
            </linearGradient>
          </defs>
          {/* Top knob */}
          <circle cx="32" cy="18" r="3" stroke="url(#silver-cloche)" strokeWidth="2.2" />
          {/* Dome cloche */}
          <path
            d="M13 41 C13 28 21.5 21 32 21 C42.5 21 51 28 51 41 Z"
            fill="url(#silver-cloche)"
            fillOpacity="0.35"
            stroke="url(#silver-cloche)"
            strokeWidth="2.2"
          />
          {/* Specular dome curve */}
          <path
            d="M21 35 C22 29 26 25.5 31 24.5"
            stroke="#FFFFFF"
            strokeOpacity="0.75"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Serving tray */}
          <path d="M8 42.5 L56 42.5" stroke="url(#silver-cloche)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 46 L52 46" stroke="url(#silver-cloche)" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'fitness':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="silver-dumbbell" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#9FA5B0" />
              <stop offset="100%" stopColor="#4F545E" />
            </linearGradient>
          </defs>
          {/* Tilted 3D metallic dumbbell matching mockup */}
          <g transform="rotate(-14 32 32)">
            {/* Center bar */}
            <rect x="20" y="29.5" width="24" height="5" rx="2" fill="url(#silver-dumbbell)" />
            {/* Left plates */}
            <rect x="14" y="20" width="6" height="24" rx="2.5" fill="url(#silver-dumbbell)" stroke="#15171B" strokeWidth="1" />
            <rect x="8.5" y="23" width="5.5" height="18" rx="2" fill="url(#silver-dumbbell)" stroke="#15171B" strokeWidth="1" />
            {/* Right plates */}
            <rect x="44" y="20" width="6" height="24" rx="2.5" fill="url(#silver-dumbbell)" stroke="#15171B" strokeWidth="1" />
            <rect x="50" y="23" width="5.5" height="18" rx="2" fill="url(#silver-dumbbell)" stroke="#15171B" strokeWidth="1" />
          </g>
        </svg>
      );

    case 'internet-club':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="silver-gamepad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="52%" stopColor="#A2A8B4" />
              <stop offset="100%" stopColor="#585D68" />
            </linearGradient>
          </defs>
          {/* Sleek metallic gaming controller */}
          <path
            d="M21 21 H43 C49.5 21 54 26 55.5 34.5 L57 42.5 C57.6 46 54.5 49 51 47.5 L43.5 43 C42.2 42.2 40.7 41.8 39.2 41.8 H24.8 C23.3 41.8 21.8 42.2 20.5 43 L13 47.5 C9.5 49 6.4 46 7 42.5 L8.5 34.5 C10 26 14.5 21 21 21 Z"
            fill="url(#silver-gamepad)"
            fillOpacity="0.22"
            stroke="url(#silver-gamepad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* D-pad */}
          <path d="M18.5 29 V36 M15 32.5 H22" stroke="#EEF1F6" strokeWidth="2.2" strokeLinecap="round" />
          {/* Action buttons */}
          <circle cx="44" cy="29.5" r="1.7" fill="#FFFFFF" />
          <circle cx="47.5" cy="33" r="1.7" fill="#D2D6DF" />
          <circle cx="40.5" cy="33" r="1.7" fill="#D2D6DF" />
          <circle cx="44" cy="36.5" r="1.7" fill="#FFFFFF" />
          {/* Center bar */}
          <path d="M29 29 H35" stroke="url(#silver-gamepad)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};
