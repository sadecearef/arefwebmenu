import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Eye, Globe, Menu } from 'lucide-react';
import { CategoryItem, CONTACT_WHATSAPP, ProjectSite } from '../data/categories';
import { LanguageCode, TranslationBundle } from '../i18n/translations';
import { ArefLogo } from './ArefLogo';
import { CategoryIcon } from './CategoryIcons';
import { HeroBackdrop } from './HeroBackdrop';
import { LanguageSwitcher } from './LanguageSwitcher';
import { PreviewModal } from './PreviewModal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CategoryDetailViewProps {
  category: CategoryItem;
  lang: LanguageCode;
  t: TranslationBundle;
  visualUrl?: string;
  onChangeLang: (lang: LanguageCode) => void;
  onOpenMenu: () => void;
  onBack: () => void;
  onSwitchCategory: (id: CategoryItem['id']) => void;
}

export const CategoryDetailView: React.FC<CategoryDetailViewProps> = ({
  category,
  lang,
  t,
  visualUrl,
  onChangeLang,
  onOpenMenu,
  onBack,
  onSwitchCategory,
}) => {
  const [previewProject, setPreviewProject] = useState<ProjectSite | null>(null);
  const catCopy = t.categories[category.id];

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#F2F2F5] flex flex-col">
      <HeroBackdrop />

      {/* Clean Sub-View Header */}
      <header className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-3 border-b border-white/10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/40 text-xs sm:text-sm font-medium text-white transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.backToMenu}</span>
        </button>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageSwitcher lang={lang} onChange={onChangeLang} />
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={t.menuTitle}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/35 bg-black/50 backdrop-blur-md hover:border-white/70 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Category Hero Banner */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 pt-8 pb-7">
        <div className="relative rounded-[20px] border border-white/20 menu-card-surface overflow-hidden p-6 sm:p-10">
          {visualUrl && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[58%] opacity-35 sm:opacity-55"
            >
              <img
                src={visualUrl}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #0b0c0e 0%, rgba(11,12,14,0.85) 35%, rgba(9,10,12,0.55) 100%)',
                }}
              />
            </div>
          )}

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-white/20 bg-black/60 flex items-center justify-center shrink-0">
              <CategoryIcon id={category.id} className="w-10 h-10 sm:w-11 sm:h-11" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/55 tracking-wide">
                <span>AREF Web Menu</span>
                <span aria-hidden="true">·</span>
                <span>
                  {catCopy.subtitleLine1} {catCopy.subtitleLine2}
                </span>
                {category.projects.length > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-white/80">
                      {t.liveWebsitesLabel(category.projects.length)}
                    </span>
                  </>
                )}
              </div>

              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-wide metallic-text">
                {catCopy.title}
              </h1>

              <p className="mt-2.5 max-w-xl text-sm sm:text-[15px] text-white/70 leading-relaxed">
                {catCopy.tagline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 pb-16">
        {category.projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {category.projects.map((project) => {
              const pCopy = t.barberProjects[project.id] ?? {
                title: project.title,
                description: project.description,
                highlights: project.highlights,
              };
              return (
                <article
                  key={project.id}
                  className="group relative rounded-[20px] border border-white/20 hover:border-white/40 menu-card-surface p-6 sm:p-7 flex flex-col justify-between transition-all duration-200"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium tracking-[0.2em] text-white/45 tabular-nums">
                        {project.edition}.
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-white/55">
                        <Globe className="w-3.5 h-3.5 text-white/45" />
                        {t.vercelLive}
                      </span>
                    </div>

                    <h2 className="mt-4 text-xl sm:text-2xl font-semibold tracking-tight text-white break-all">
                      {project.domain}
                    </h2>

                    <p className="mt-1 text-xs text-white/50">{pCopy.title}</p>

                    <p className="mt-4 text-sm text-white/70 leading-relaxed">
                      {pCopy.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/55">
                      {pCopy.highlights.map((item, idx) => (
                        <React.Fragment key={item}>
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <span>{item}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full chrome-pill-btn border border-white/35 hover:border-white/70 text-sm font-medium text-white transition-all duration-200 whitespace-nowrap"
                    >
                      <span>{t.visitWebsite}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/[0.12] hover:border-white/40 text-sm font-medium text-white/85 hover:text-white transition-all duration-200 whitespace-nowrap cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>{t.preview}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[20px] border border-white/15 menu-card-surface p-8 sm:p-12 text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl border border-white/15 bg-white/[0.03] flex items-center justify-center">
              <CategoryIcon id={category.id} className="w-8 h-8 opacity-80" />
            </div>
            <h2 className="mt-5 font-display text-2xl text-white">
              {t.emptyCategoryTitle(catCopy.title)}
            </h2>
            <p className="mt-2.5 max-w-md mx-auto text-sm text-white/60 leading-relaxed">
              {t.emptyCategoryBody}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onSwitchCategory('barber')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full chrome-pill-btn border border-white/35 text-sm font-medium text-white transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{t.viewBarberWebsites}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/[0.1] text-sm font-medium text-white/80 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{t.allCategories}</span>
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 pb-10 flex flex-col items-center gap-3.5">
        <ArefLogo variant="header" className="opacity-70" />
        <a
          href={CONTACT_WHATSAPP.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/[0.03] hover:border-emerald-400/50 hover:bg-emerald-500/[0.08] text-xs text-white/80 transition-all duration-150 tabular-nums"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
          <span>{t.contactHeading} · {t.whatsappContactLabel}:</span>
          <span className="font-medium text-white">{CONTACT_WHATSAPP.display}</span>
        </a>
        <div className="w-full flex items-center justify-center gap-5 sm:gap-8">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/25" />
          <span className="text-[11px] sm:text-xs tracking-[0.36em] uppercase text-white/55 font-light whitespace-nowrap">
            {t.footerText}
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/25" />
        </div>
      </footer>

      <PreviewModal
        project={previewProject}
        t={t}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  );
};
