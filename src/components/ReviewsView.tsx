import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ImagePlus,
  LogOut,
  MessageSquarePlus,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  Timestamp,
  where,
} from 'firebase/firestore';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { CONTACT_WHATSAPP } from '../data/categories';
import { LanguageCode, TranslationBundle } from '../i18n/translations';
import { resizeLogoToDataUrl } from '../utils/resizeLogo';
import { ArefLogo } from './ArefLogo';
import { FlagIcon } from './FlagIcon';
import { HeroBackdrop } from './HeroBackdrop';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ReviewerAvatar } from './ReviewerAvatar';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ReviewDoc {
  id: string;
  authorUid: string;
  authorName: string;
  authorAvatar?: string;
  rating: number;
  projectDomain:
    | 'barberwebmenu.vercel.app'
    | 'barberwebmenu2.vercel.app'
    | 'rockrollsushi-az.surge.sh'
    | 'japonikasushi-az.vercel.app'
    | 'restaurantwebmenu.vercel.app'
    | 'arefwebmenu';
  comment: string;
  language: LanguageCode;
  status: 'published';
  createdAtMs: number;
}

interface ReviewsViewProps {
  lang: LanguageCode;
  t: TranslationBundle;
  onChangeLang: (lang: LanguageCode) => void;
  onBack: () => void;
}

const PROJECT_OPTIONS = [
  'arefwebmenu',
  'barberwebmenu.vercel.app',
  'barberwebmenu2.vercel.app',
  'rockrollsushi-az.surge.sh',
  'japonikasushi-az.vercel.app',
  'restaurantwebmenu.vercel.app',
] as const;

export const ReviewsView: React.FC<ReviewsViewProps> = ({
  lang,
  t,
  onChangeLang,
  onBack,
}) => {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);

  const [reviews, setReviews] = useState<ReviewDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [authorAvatar, setAuthorAvatar] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [projectDomain, setProjectDomain] =
    useState<(typeof PROJECT_OPTIONS)[number]>('barberwebmenu.vercel.app');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser?.displayName) {
        setAuthorName((prev) => prev || currentUser.displayName || '');
      }
    });
    return unsubscribe;
  }, []);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    const path = 'reviews';
    try {
      const q = query(
        collection(db, path),
        where('status', '==', 'published'),
        limit(50)
      );
      const snapshot = await getDocs(q);
      const items: ReviewDoc[] = snapshot.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | undefined;
        return {
          id: d.id,
          authorUid: String(data.authorUid ?? ''),
          authorName: String(data.authorName ?? ''),
          authorAvatar:
            typeof data.authorAvatar === 'string' && data.authorAvatar.length > 0
              ? data.authorAvatar
              : undefined,
          rating: Number(data.rating ?? 5),
          projectDomain:
            data.projectDomain === 'barberwebmenu.vercel.app' ||
            data.projectDomain === 'barberwebmenu2.vercel.app' ||
            data.projectDomain === 'rockrollsushi-az.surge.sh' ||
            data.projectDomain === 'japonikasushi-az.vercel.app' ||
            data.projectDomain === 'restaurantwebmenu.vercel.app'
              ? data.projectDomain
              : 'arefwebmenu',
          comment: String(data.comment ?? ''),
          language:
            data.language === 'az' ||
            data.language === 'tr' ||
            data.language === 'en' ||
            data.language === 'ru'
              ? data.language
              : 'az',
          status: 'published',
          createdAtMs: ts ? ts.toMillis() : 0,
        };
      });
      items.sort((a, b) => b.createdAtMs - a.createdAtMs);
      setReviews(items);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes('permission')
      ) {
        handleFirestoreError(error, OperationType.LIST, path);
      }
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchReviews();
  }, [fetchReviews]);

  const handleGoogleSignIn = async () => {
    if (signingIn) return;
    setFeedbackMsg(null);
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        setFeedbackMsg({
          type: 'error',
          text: t.signInPopupClosed,
        });
      } else if (code === 'auth/popup-blocked') {
        setFeedbackMsg({
          type: 'error',
          text: t.signInPopupBlocked,
        });
      } else if (code === 'auth/unauthorized-domain') {
        setFeedbackMsg({
          type: 'error',
          text: t.signInUnauthorizedDomain(window.location.hostname),
        });
      } else {
        setFeedbackMsg({
          type: 'error',
          text: code ? `${t.reviewErrorGeneric} (${code})` : t.reviewErrorGeneric,
        });
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedbackMsg(null);
    try {
      const compressed = await resizeLogoToDataUrl(file);
      setAuthorAvatar(compressed);
    } catch {
      setFeedbackMsg({ type: 'error', text: t.logoUploadError });
    } finally {
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMsg(null);

    if (!user) return;

    const cleanName = authorName.trim().slice(0, 80);
    const cleanComment = comment.trim().slice(0, 500);

    if (cleanName.length < 2) {
      setFeedbackMsg({ type: 'error', text: t.reviewValidationName });
      return;
    }
    if (cleanComment.length < 3) {
      setFeedbackMsg({ type: 'error', text: t.reviewValidationComment });
      return;
    }

    setSubmitting(true);
    const path = 'reviews';
    try {
      const payload: Record<string, unknown> = {
        authorUid: user.uid,
        authorName: cleanName,
        rating: Math.min(5, Math.max(1, Math.round(rating))),
        projectDomain,
        comment: cleanComment,
        language: lang,
        status: 'published',
        createdAt: serverTimestamp(),
      };

      if (authorAvatar && authorAvatar.length <= 45000) {
        payload.authorAvatar = authorAvatar;
      }

      await addDoc(collection(db, path), payload);
      setComment('');
      setRating(5);
      setFeedbackMsg({ type: 'success', text: t.reviewSubmittedSuccess });
      await fetchReviews();
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes('permission')
      ) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
      setFeedbackMsg({ type: 'error', text: t.reviewErrorGeneric });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (reviewId: string) => {
    const path = `reviews/${reviewId}`;
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
      setReviews((prev) => prev.filter((item) => item.id !== reviewId));
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes('permission')
      ) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
      console.error('Failed to delete review:', error);
    }
  };

  const isAdmin =
    user?.email === 'arefvozz@gmail.com' && user?.emailVerified === true;

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#F2F2F5] flex flex-col">
      <HeroBackdrop />

      {/* Top Header */}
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
            onClick={onBack}
            aria-label={t.backToMenu}
            className="hidden sm:inline-flex cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
          >
            <ArefLogo variant="header" />
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-8">
        {/* Page Banner */}
        <section className="rounded-[20px] border border-white/20 menu-card-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/55">
            <span>AREF Web Menu</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-white/80">
              {t.reviewsCount(reviews.length)}
            </span>
          </div>
          <h1 className="mt-2 font-display text-2xl sm:text-4xl font-medium tracking-wide metallic-text">
            {t.reviewsTitle}
          </h1>
          <p className="mt-2 text-sm text-white/70 max-w-2xl leading-relaxed">
            {t.reviewsSubtitle}
          </p>
        </section>

        {/* Two-column layout: Review Form + Published Reviews */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Write a Review Form */}
          <section className="lg:col-span-5 rounded-[20px] border border-white/20 menu-card-surface p-6">
            <div className="flex items-center gap-2.5">
              <MessageSquarePlus className="w-5 h-5 text-white/80" />
              <h2 className="text-lg font-medium text-white">
                {t.writeReviewHeading}
              </h2>
            </div>

            {!authReady ? (
              <p className="mt-4 text-sm text-white/60">{t.loadingReviews}</p>
            ) : !user ? (
              <div className="mt-5 space-y-4">
                <p className="text-sm text-white/70 leading-relaxed">
                  {t.signInToReviewHint}
                </p>
                {feedbackMsg && (
                  <p
                    className={`text-xs ${
                      feedbackMsg.type === 'success'
                        ? 'text-emerald-300'
                        : 'text-amber-200/90'
                    }`}
                  >
                    {feedbackMsg.text}
                  </p>
                )}
                <button
                  type="button"
                  disabled={signingIn}
                  onClick={handleGoogleSignIn}
                  className="w-full py-3 px-5 rounded-full chrome-pill-btn border border-white/40 hover:border-white/75 disabled:opacity-50 text-sm font-medium text-white transition-all duration-200 cursor-pointer"
                >
                  {signingIn ? t.signingIn : t.signInWithGoogle}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10 text-xs text-white/60">
                  <span className="truncate">
                    {t.signedInAs}{' '}
                    <strong className="text-white font-medium">
                      {user.displayName || user.email}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1 text-white/65 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t.signOut}</span>
                  </button>
                </div>

                {/* Live Profile Avatar & Name Preview */}
                <div className="rounded-xl border border-white/15 bg-black/35 p-3.5 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <ReviewerAvatar
                        name={authorName || user.displayName || 'A'}
                        avatarUrl={authorAvatar || undefined}
                        lang={lang}
                        sizeClass="w-11 h-11"
                        textClass="text-lg"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] text-white/45">
                          {t.profilePreviewLabel}
                        </p>
                        <p className="text-sm font-medium text-white truncate">
                          {authorName.trim() || t.yourNamePlaceholder}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Logo / Initial Avatar Controls */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/25 bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-white transition-colors cursor-pointer"
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                      <span>{t.uploadLogoLabel}</span>
                    </button>

                    {user.photoURL && (
                      <button
                        type="button"
                        onClick={() => setAuthorAvatar(user.photoURL || '')}
                        className={`px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                          authorAvatar === user.photoURL
                            ? 'border-white/60 bg-white/15 text-white'
                            : 'border-white/15 bg-white/[0.03] text-white/70 hover:text-white'
                        }`}
                      >
                        {t.useGooglePhotoLabel}
                      </button>
                    )}

                    {authorAvatar && (
                      <button
                        type="button"
                        onClick={() => setAuthorAvatar('')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-xs text-white/70 hover:text-white transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{t.useInitialLabel}</span>
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-white/45 leading-snug">
                    {t.logoHintText}
                  </p>
                </div>

                {/* Author / Brand Name */}
                <div>
                  <label
                    htmlFor="review-author"
                    className="block text-xs text-white/70 mb-1.5"
                  >
                    {t.yourNameLabel}
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder={t.yourNamePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-black/50 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white/60"
                  />
                </div>

                {/* Project Domain */}
                <div>
                  <label
                    htmlFor="review-project"
                    className="block text-xs text-white/70 mb-1.5"
                  >
                    {t.projectLabel}
                  </label>
                  <select
                    id="review-project"
                    value={projectDomain}
                    onChange={(e) =>
                      setProjectDomain(
                        e.target.value as (typeof PROJECT_OPTIONS)[number]
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-[#0b0c10] text-sm text-white focus:outline-none focus:border-white/60"
                  >
                    <option value="arefwebmenu">{t.projectGeneralOption}</option>
                    <option value="barberwebmenu.vercel.app">
                      barberwebmenu.vercel.app
                    </option>
                    <option value="barberwebmenu2.vercel.app">
                      barberwebmenu2.vercel.app
                    </option>
                    <option value="rockrollsushi-az.surge.sh">
                      rockrollsushi-az.surge.sh
                    </option>
                    <option value="japonikasushi-az.vercel.app">
                      japonikasushi-az.vercel.app
                    </option>
                    <option value="restaurantwebmenu.vercel.app">
                      restaurantwebmenu.vercel.app
                    </option>
                  </select>
                </div>

                {/* Star Rating */}
                <div>
                  <span className="block text-xs text-white/70 mb-1.5">
                    {t.ratingLabel}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const active = starValue <= rating;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() => setRating(starValue)}
                          aria-label={`${starValue} / 5`}
                          className="p-1.5 rounded-lg hover:bg-white/[0.08] transition-colors cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              active
                                ? 'text-amber-300 fill-amber-300'
                                : 'text-white/25'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Comment */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="review-comment"
                      className="text-xs text-white/70"
                    >
                      {t.commentLabel}
                    </label>
                    <span className="text-[11px] text-white/40 tabular-nums">
                      {comment.length}/500
                    </span>
                  </div>
                  <textarea
                    id="review-comment"
                    required
                    minLength={3}
                    maxLength={500}
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t.commentPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-black/50 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white/60 resize-none"
                  />
                </div>

                {feedbackMsg && (
                  <p
                    className={`text-xs ${
                      feedbackMsg.type === 'success'
                        ? 'text-emerald-300'
                        : 'text-rose-300'
                    }`}
                  >
                    {feedbackMsg.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 px-5 rounded-full chrome-pill-btn border border-white/40 hover:border-white/75 disabled:opacity-50 text-sm font-medium text-white transition-all duration-200 cursor-pointer"
                >
                  {submitting ? t.submittingReview : t.submitReview}
                </button>
              </form>
            )}
          </section>

          {/* Reviews List */}
          <section className="lg:col-span-7 space-y-4">
            {loading ? (
              <div className="rounded-[20px] border border-white/15 menu-card-surface p-8 text-center text-sm text-white/60">
                {t.loadingReviews}
              </div>
            ) : reviews.length === 0 ? (
              <div className="rounded-[20px] border border-white/15 menu-card-surface p-8 sm:p-10 text-center">
                <p className="text-sm text-white/65">{t.noReviewsYet}</p>
              </div>
            ) : (
              reviews.map((rev) => {
                const canDelete =
                  user && (rev.authorUid === user.uid || isAdmin);
                const formattedDate = rev.createdAtMs
                  ? new Date(rev.createdAtMs).toLocaleDateString()
                  : '';

                return (
                  <article
                    key={rev.id}
                    className="rounded-[20px] border border-white/18 menu-card-surface p-5 sm:p-6 space-y-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <ReviewerAvatar
                          name={rev.authorName}
                          avatarUrl={rev.authorAvatar}
                          lang={rev.language}
                          sizeClass="w-11 h-11"
                          textClass="text-lg"
                        />

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-medium text-white truncate">
                              {rev.authorName}
                            </h3>
                            <FlagIcon lang={rev.language} className="w-4 h-2.5" />
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-white/50">
                            <span>
                              {rev.projectDomain === 'arefwebmenu'
                                ? 'AREF Web Menu'
                                : rev.projectDomain}
                            </span>
                            {formattedDate && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">{formattedDate}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div
                          className="flex items-center gap-0.5"
                          aria-label={`${rev.rating} / 5`}
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              className={`w-3.5 h-3.5 ${
                                n <= rev.rating
                                  ? 'text-amber-300 fill-amber-300'
                                  : 'text-white/20'
                              }`}
                            />
                          ))}
                        </div>

                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => handleDelete(rev.id)}
                            aria-label={t.deleteReview}
                            className="p-1.5 rounded-lg border border-white/15 hover:border-rose-400/50 text-white/55 hover:text-rose-300 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-white/80 leading-relaxed whitespace-pre-line">
                      {rev.comment}
                    </p>
                  </article>
                );
              })
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 pb-10 flex flex-col items-center gap-3.5">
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
    </div>
  );
};
