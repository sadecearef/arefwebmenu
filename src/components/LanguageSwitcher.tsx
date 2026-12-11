import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANGUAGES, LanguageCode } from '../i18n/translations';
import { FlagIcon } from './FlagIcon';

interface LanguageSwitcherProps {
  lang: LanguageCode;
  onChange: (lang: LanguageCode) => void;
  variant?: 'dropdown' | 'grid';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  lang,
  onChange,
  variant = 'dropdown',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (variant === 'grid') {
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {LANGUAGES.map((item) => {
          const active = item.code === lang;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => onChange(item.code)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-white/65 bg-white/12 text-white'
                  : 'border-white/15 bg-white/[0.03] text-white/70 hover:text-white hover:border-white/35'
              }`}
            >
              <FlagIcon lang={item.code} className="w-5 h-3.5" />
              <span className="text-xs font-medium truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select language"
        className="h-9 sm:h-10 px-2.5 sm:px-3 rounded-full border border-white/30 bg-black/50 backdrop-blur-md hover:border-white/60 text-white inline-flex items-center gap-1.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <FlagIcon lang={current.code} className="w-4 h-3 sm:w-5 sm:h-3.5" />
        <span className="text-[11px] sm:text-xs font-medium tracking-wider">
          {current.shortLabel}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-white/70 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Languages"
          className="absolute right-0 mt-2 w-44 rounded-2xl border border-white/25 bg-[#0a0b0e]/95 backdrop-blur-xl shadow-2xl p-1.5 z-50"
        >
          {LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(item.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-white/15 text-white font-medium'
                    : 'text-white/75 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FlagIcon lang={item.code} className="w-5 h-3.5" />
                  <span>{item.label}</span>
                </span>
                <span className="text-[10px] tracking-wider text-white/45">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
