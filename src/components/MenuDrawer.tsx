import React, { useEffect } from 'react';
import { ArrowUpRight, ChevronRight, MessageSquareText, X } from 'lucide-react';
import { CATEGORIES, CategoryId, CONTACT_WHATSAPP } from '../data/categories';
import { LanguageCode, TranslationBundle } from '../i18n/translations';
import { ArefLogo } from './ArefLogo';
import { CategoryIcon } from './CategoryIcons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppIcon } from './WhatsAppIcon';

interface MenuDrawerProps {
  open: boolean;
  lang: LanguageCode;
  t: TranslationBundle;
  onClose: () => void;
  onChangeLang: (lang: LanguageCode) => void;
  onOpenReviews: () => void;
  onSelectCategory: (id: CategoryId) => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  open,
  lang,
  t,
  onClose,
  onChangeLang,
  onOpenReviews,
  onSelectCategory,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.menuTitle}
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm h-full bg-[#090a0d]/95 backdrop-blur-xl border-l border-white/15 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/12">
            <ArefLogo variant="header" />
            <button
              type="button"
              onClick={onClose}
              aria-label={t.menuClose}
              className="w-10 h-10 rounded-full border border-white/25 bg-white/[0.04] hover:bg-white/[0.12] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Primary Menu Item: Customer Reviews */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenReviews();
              }}
              className="w-full rounded-2xl border border-white/30 hover:border-white/60 chrome-pill-btn p-4 flex items-center justify-between gap-3 text-left transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl border border-white/20 bg-white/[0.06] flex items-center justify-center shrink-0 text-white">
                  <MessageSquareText className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">
                    {t.menuReviews}
                  </div>
                  <div className="text-xs text-white/60 truncate">
                    {t.menuReviewsSubtitle}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-white/75 shrink-0" />
            </button>
          </div>

          {/* Categories Navigation */}
          <div className="mt-7">
            <h2 className="text-[11px] uppercase tracking-[0.26em] text-white/45 font-medium px-1">
              {t.menuCategoriesHeading}
            </h2>
            <div className="mt-2.5 flex flex-col gap-2">
              {CATEGORIES.map((cat) => {
                const catCopy = t.categories[cat.id];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectCategory(cat.id);
                    }}
                    className="w-full px-3.5 py-3 rounded-xl border border-white/12 hover:border-white/35 bg-white/[0.02] hover:bg-white/[0.07] flex items-center justify-between gap-3 text-left transition-all duration-150 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CategoryIcon id={cat.id} className="w-6 h-6 shrink-0" />
                      <span className="text-sm text-white/90 font-medium truncate">
                        {catCopy.title}
                      </span>
                    </div>
                    <span className="text-xs text-white/45 tabular-nums">
                      {cat.projects.length > 0 ? `0${cat.projects.length}` : '—'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Language Selector */}
          <div className="mt-7">
            <h2 className="text-[11px] uppercase tracking-[0.26em] text-white/45 font-medium px-1 mb-2.5">
              {t.menuLanguageHeading}
            </h2>
            <LanguageSwitcher
              lang={lang}
              onChange={onChangeLang}
              variant="grid"
            />
          </div>

          {/* Contact — WhatsApp */}
          <div className="mt-7">
            <h2 className="text-[11px] uppercase tracking-[0.26em] text-white/45 font-medium px-1 mb-2.5">
              {t.contactHeading}
            </h2>
            <a
              href={CONTACT_WHATSAPP.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-3.5 py-3 rounded-xl border border-white/20 hover:border-emerald-400/50 bg-white/[0.03] hover:bg-emerald-500/[0.08] flex items-center justify-between gap-3 transition-all duration-150"
            >
              <span className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-lg border border-emerald-400/35 bg-emerald-500/15 text-emerald-300 flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] text-white/55">
                    {t.whatsappContactLabel}
                  </span>
                  <span className="block text-sm font-medium text-white tabular-nums truncate">
                    {CONTACT_WHATSAPP.display}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/60 shrink-0" />
            </a>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="pt-6 mt-6 border-t border-white/10 text-center">
          <span className="text-[10px] tracking-[0.32em] uppercase text-white/45">
            {t.footerText}
          </span>
        </div>
      </div>
    </div>
  );
};
