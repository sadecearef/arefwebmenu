import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronRight, Menu } from 'lucide-react';
import { CATEGORIES, CategoryId, CategoryItem, CONTACT_WHATSAPP } from './data/categories';
import { LanguageCode, TRANSLATIONS } from './i18n/translations';
import { CardVisualMap, extractCardVisuals } from './utils/extractCardVisuals';
import { ArefLogo } from './components/ArefLogo';
import { HeroBackdrop } from './components/HeroBackdrop';
import { CategoryCard } from './components/CategoryCard';
import { CategoryDetailView } from './components/CategoryDetailView';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { MenuDrawer } from './components/MenuDrawer';
import { ReviewsView } from './components/ReviewsView';
import { WhatsAppIcon } from './components/WhatsAppIcon';

type ActiveRoute =
  | { view: 'home' }
  | { view: 'category'; id: CategoryId }
  | { view: 'reviews' };

function parseHashRoute(): ActiveRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (
    hash === 'barber' ||
    hash === 'sushi' ||
    hash === 'restaurant' ||
    hash === 'fitness' ||
    hash === 'internet-club'
  ) {
    return { view: 'category', id: hash };
  }
  if (hash === 'reviews') {
    return { view: 'reviews' };
  }
  return { view: 'home' };
}

function getInitialLang(): LanguageCode {
  try {
    const saved = window.localStorage.getItem('aref_lang');
    if (saved === 'az' || saved === 'tr' || saved === 'en' || saved === 'ru') {
      return saved;
    }
  } catch {
    // ignore storage access issues
  }
  return 'az';
}

export default function App() {
  const [cardVisuals, setCardVisuals] = useState<CardVisualMap>({});
  const [highlightMenu, setHighlightMenu] = useState(false);
  const highlightTimerRef = useRef<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<LanguageCode>(() => getInitialLang());
  const [route, setRoute] = useState<ActiveRoute>(() => parseHashRoute());

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('aref_lang', lang);
    } catch {
      // ignore storage access issues
    }
  }, [lang]);

  useEffect(() => {
    let mounted = true;
    extractCardVisuals().then((map) => {
      if (mounted) setCardVisuals(map);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const navigateCategory = (id: CategoryId) => {
    window.location.hash = id;
    setRoute({ view: 'category', id });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectCategory = (category: CategoryItem) => {
    navigateCategory(category.id);
  };

  const navigateReviews = () => {
    window.location.hash = 'reviews';
    setRoute({ view: 'reviews' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackToMenu = () => {
    window.history.pushState(null, '', window.location.pathname);
    setRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const triggerMenuSpotlight = () => {
    setHighlightMenu(true);
    if (highlightTimerRef.current) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightMenu(false);
    }, 900);

    const firstCard = document.querySelector<HTMLButtonElement>(
      '#projects-menu button'
    );
    if (firstCard) {
      firstCard.focus({ preventScroll: true });
    }
  };

  const activeCategory =
    route.view === 'category'
      ? CATEGORIES.find((c) => c.id === route.id) ?? null
      : null;

  return (
    <>
      {route.view === 'reviews' ? (
        <ReviewsView
          lang={lang}
          t={t}
          onChangeLang={setLang}
          onBack={handleBackToMenu}
        />
      ) : activeCategory ? (
        <CategoryDetailView
          category={activeCategory}
          lang={lang}
          t={t}
          visualUrl={cardVisuals[activeCategory.id]}
          onChangeLang={setLang}
          onOpenMenu={() => setMenuOpen(true)}
          onBack={handleBackToMenu}
          onSwitchCategory={navigateCategory}
        />
      ) : (
        <div className="relative h-dvh w-full overflow-hidden bg-[#050507] text-[#F2F2F5] flex flex-col">
          <HeroBackdrop />

          {/* Edge-to-edge on mobile, generous centered width on desktop */}
          <div className="relative z-10 h-full w-full max-w-2xl mx-auto px-3.5 sm:px-6 flex flex-col justify-between">
            {/* Top Header — Brand Lockup Top-Left + Language Switcher & 3-Line Menu Top-Right */}
            <header className="shrink-0 pt-[1.6dvh] sm:pt-[2dvh] flex items-center justify-between gap-3">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  triggerMenuSpotlight();
                }}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
                aria-label="AREF Web Menu"
              >
                <ArefLogo variant="header" />
              </a>

              <div className="flex items-center gap-2 sm:gap-2.5">
                <LanguageSwitcher lang={lang} onChange={setLang} />
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label={t.menuTitle}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/35 bg-black/50 backdrop-blur-md hover:border-white/75 text-white flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <Menu className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                </button>
              </div>
            </header>

            {/* Hero Centerpiece */}
            <section className="shrink-0 flex flex-col items-center text-center pt-[0.6dvh] pb-[0.5dvh]">
              <ArefLogo variant="hero" />

              {/* — BY AREFWEBMENU — */}
              <div className="mt-[1.1dvh] flex items-center justify-center gap-3 w-full max-w-[260px] sm:max-w-[320px]">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/35" />
                <span className="text-[clamp(8px,1.05dvh,11px)] tracking-[0.34em] uppercase text-white/75 font-light whitespace-nowrap">
                  BY AREFWEBMENU
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/35" />
              </div>

              {/* Tagline */}
              <p className="mt-[1dvh] text-[clamp(11.5px,1.5dvh,16px)] font-light tracking-[0.04em] text-white/85 leading-[1.3] text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                {t.heroTaglineLine1}
                <br />
                {t.heroTaglineLine2}
              </p>

              {/* Primary Pill CTA Button */}
              <button
                type="button"
                onClick={triggerMenuSpotlight}
                className="group mt-[1.4dvh] inline-flex items-center justify-between gap-5 pl-[clamp(18px,2.8dvh,28px)] pr-2 py-[clamp(4px,0.65dvh,8px)] rounded-full chrome-pill-btn border border-white/45 hover:border-white/80 text-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 whitespace-nowrap"
              >
                <span className="text-[clamp(11.5px,1.45dvh,15px)] font-normal tracking-wide text-white/95">
                  {t.exploreProjects}
                </span>
                <span
                  aria-hidden="true"
                  className="w-[clamp(22px,2.8dvh,32px)] h-[clamp(22px,2.8dvh,32px)] rounded-full border border-white/55 bg-black/40 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all duration-200"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 transition-transform duration-200" />
                </span>
              </button>

              {/* Downward Indicator Capsule */}
              <button
                type="button"
                onClick={triggerMenuSpotlight}
                aria-label={t.exploreProjects}
                className="mt-[1.1dvh] flex flex-col items-center gap-0.5 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full p-0.5"
              >
                <span className="w-[clamp(15px,1.9dvh,20px)] h-[clamp(22px,2.8dvh,30px)] rounded-full border border-white/50 group-hover:border-white/85 flex flex-col items-center justify-center gap-0.5 transition-colors duration-200">
                  <span className="w-[1.5px] h-1 rounded-full bg-white/75" />
                  <ArrowDown className="w-2.5 h-2.5 text-white/85 animate-float-slow" />
                </span>
                <span
                  aria-hidden="true"
                  className="w-px h-[0.7dvh] bg-gradient-to-b from-white/45 to-transparent"
                />
              </button>
            </section>

            {/* 5 Single-Column Category Cards */}
            <main
              id="projects-menu"
              className="flex-1 min-h-0 w-full grid grid-rows-5 gap-[clamp(5px,0.9dvh,12px)] py-[clamp(4px,0.8dvh,12px)]"
            >
              {CATEGORIES.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  copy={t.categories[category.id]}
                  visualUrl={cardVisuals[category.id]}
                  highlighted={highlightMenu}
                  onSelect={handleSelectCategory}
                />
              ))}
            </main>

            {/* Footer */}
            <footer className="shrink-0 pt-[0.4dvh] pb-[1.1dvh] sm:pb-[1.4dvh] flex flex-col items-center gap-[0.4dvh]">
              <div className="w-full flex items-center justify-center gap-4">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/25" />
                <span className="text-[clamp(8.5px,1.05dvh,11.5px)] tracking-[0.34em] uppercase text-white/60 font-light whitespace-nowrap">
                  {t.footerText}
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/25" />
              </div>
              <a
                href={CONTACT_WHATSAPP.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[clamp(10px,1.25dvh,12.5px)] text-white/75 hover:text-emerald-300 transition-colors tabular-nums"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.whatsappContactLabel}:</span>
                <span className="font-medium text-white">{CONTACT_WHATSAPP.display}</span>
              </a>
            </footer>
          </div>
        </div>
      )}

      <MenuDrawer
        open={menuOpen}
        lang={lang}
        t={t}
        onClose={() => setMenuOpen(false)}
        onChangeLang={setLang}
        onOpenReviews={navigateReviews}
        onSelectCategory={navigateCategory}
      />
    </>
  );
}
