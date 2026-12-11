import React from 'react';
import { LanguageCode } from '../i18n/translations';

interface FlagIconProps {
  lang: LanguageCode;
  className?: string;
}

export const FlagIcon: React.FC<FlagIconProps> = ({
  lang,
  className = 'w-5 h-3.5',
}) => {
  switch (lang) {
    case 'az':
      return (
        <svg viewBox="0 0 36 24" className={`${className} rounded-[3px] shrink-0`} aria-hidden="true">
          <rect width="36" height="8" y="0" fill="#0092BC" />
          <rect width="36" height="8" y="8" fill="#E4002B" />
          <rect width="36" height="8" y="16" fill="#00AF66" />
          <circle cx="17" cy="12" r="3" fill="#FFFFFF" />
          <circle cx="17.8" cy="12" r="2.4" fill="#E4002B" />
          <polygon
            points="21,9.7 21.55,11.1 23,10.7 22.1,12 23,13.3 21.55,12.9 21,14.3 20.45,12.9 19,13.3 19.9,12 19,10.7 20.45,11.1"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'tr':
      return (
        <svg viewBox="0 0 36 24" className={`${className} rounded-[3px] shrink-0`} aria-hidden="true">
          <rect width="36" height="24" fill="#E30A17" />
          <circle cx="14.5" cy="12" r="5.5" fill="#FFFFFF" />
          <circle cx="15.9" cy="12" r="4.4" fill="#E30A17" />
          <polygon
            points="22.5,9.4 23.2,11.4 25.3,11.4 23.6,12.6 24.2,14.6 22.5,13.4 20.8,14.6 21.4,12.6 19.7,11.4 21.8,11.4"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'en':
      return (
        <svg viewBox="0 0 36 24" className={`${className} rounded-[3px] shrink-0`} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0,0 L36,24 M36,0 L0,24" stroke="#FFFFFF" strokeWidth="4.5" />
          <path d="M0,0 L36,24 M36,0 L0,24" stroke="#C8102E" strokeWidth="2.4" />
          <path d="M18,0 V24 M0,12 H36" stroke="#FFFFFF" strokeWidth="6.5" />
          <path d="M18,0 V24 M0,12 H36" stroke="#C8102E" strokeWidth="3.8" />
        </svg>
      );

    case 'ru':
      return (
        <svg viewBox="0 0 36 24" className={`${className} rounded-[3px] shrink-0`} aria-hidden="true">
          <rect width="36" height="8" y="0" fill="#FFFFFF" />
          <rect width="36" height="8" y="8" fill="#0039A6" />
          <rect width="36" height="8" y="16" fill="#D52B1E" />
        </svg>
      );
  }
};
