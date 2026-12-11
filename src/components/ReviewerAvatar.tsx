import React, { useState } from 'react';
import { LanguageCode } from '../i18n/translations';

interface ReviewerAvatarProps {
  name: string;
  avatarUrl?: string;
  lang?: LanguageCode;
  sizeClass?: string;
  textClass?: string;
}

export function getInitialLetter(name: string, lang: LanguageCode = 'az'): string {
  const trimmed = name.trim();
  if (!trimmed) return '?';
  const firstChar = Array.from(trimmed)[0] ?? '?';
  const locale =
    lang === 'tr' ? 'tr-TR' : lang === 'az' ? 'az-AZ' : lang === 'ru' ? 'ru-RU' : 'en-US';
  return firstChar.toLocaleUpperCase(locale);
}

export const ReviewerAvatar: React.FC<ReviewerAvatarProps> = ({
  name,
  avatarUrl,
  lang = 'az',
  sizeClass = 'w-11 h-11',
  textClass = 'text-base',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(avatarUrl) && !imgFailed;
  const initial = getInitialLetter(name, lang);

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-full border border-white/25 bg-gradient-to-br from-white/15 via-[#181a20] to-[#08090c] overflow-hidden flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]`}
    >
      {showImage ? (
        <img
          src={avatarUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span
          className={`font-display font-medium metallic-text select-none leading-none ${textClass}`}
        >
          {initial}
        </span>
      )}
    </div>
  );
};
