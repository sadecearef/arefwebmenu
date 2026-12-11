import React, { useEffect, useState } from 'react';
import { ExternalLink, Monitor, Smartphone, X } from 'lucide-react';
import { ProjectSite } from '../data/categories';
import { TranslationBundle } from '../i18n/translations';

interface PreviewModalProps {
  project: ProjectSite | null;
  t: TranslationBundle;
  onClose: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({
  project,
  t,
  onClose,
}) => {
  const [viewport, setViewport] = useState<'mobile' | 'desktop'>('desktop');

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.domain} ${t.livePreviewLabel}`}
      className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-md p-3 sm:p-6"
    >
      {/* Top Control Bar */}
      <div className="mx-auto w-full max-w-6xl flex flex-wrap items-center justify-between gap-3 pb-3 sm:pb-4 border-b border-white/15">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/50">
            {t.livePreviewLabel}
          </p>
          <h3 className="text-sm sm:text-base font-medium text-white truncate">
            {project.domain}
          </h3>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg bg-white/[0.06] border border-white/15">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                viewport === 'desktop'
                  ? 'bg-white text-black'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              {t.desktopLabel}
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                viewport === 'mobile'
                  ? 'bg-white text-black'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              {t.mobileLabel}
            </button>
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white text-black hover:bg-white/90 transition-colors whitespace-nowrap shrink-0"
          >
            {t.openSite}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closePreview}
            className="w-10 h-10 rounded-lg border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Iframe Preview Stage */}
      <div className="flex-1 min-h-0 pt-4 flex items-center justify-center">
        <div
          className={`h-full transition-all duration-300 rounded-2xl overflow-hidden border border-white/20 bg-[#090a0d] shadow-2xl ${
            viewport === 'mobile' ? 'w-full max-w-[390px]' : 'w-full max-w-6xl'
          }`}
        >
          <iframe
            src={project.url}
            title={project.domain}
            className="w-full h-full border-0 bg-white"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};
