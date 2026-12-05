// ==============================================================================
// Clean-Room Top Rankers Insights (4 Strategy Cards) + Live Student Website Reviews
// Backed by public.site_reviews (1 review per signed-in student · zero XSS/HTML)
// ==============================================================================

import React, { useCallback, useEffect, useState } from 'react';
import { rankerStrategyInsights } from '../data/siteData';
import { useAuth } from '../context/AuthContext';
import { studentStorage } from '../utils/studentStorage';
import { SiteReviewItem, SiteReviewTarget } from '../types';
import { Tilt3DCard } from './ui/Tilt3DCard';

const TARGET_TRACK_OPTIONS: SiteReviewTarget[] = ['JEE 2027', 'Class 12', 'Dropper', 'Class 11', 'JEE 2028'];

const RATING_LABELS: Record<number, string> = {
  1: 'Needs Work',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Outstanding'
};

function formatRelativeDate(iso?: string): string {
  if (!iso) return 'Recently';
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return 'Recently';
  const diffMs = Date.now() - ts;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 2) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const Testimonials: React.FC = () => {
  const { user, openAuthModal } = useAuth();
  const [reviews, setReviews] = useState<SiteReviewItem[]>([]);
  const [loadingReviews, setLoadingReviews] = useState<boolean>(true);
  const [reviewsError, setReviewsError] = useState<string | null>(null);
  const [myReview, setMyReview] = useState<SiteReviewItem | null>(null);

  const [composerOpen, setComposerOpen] = useState<boolean>(false);
  const [draftName, setDraftName] = useState<string>('');
  const [draftTarget, setDraftTarget] = useState<SiteReviewTarget>('JEE 2027');
  const [draftRating, setDraftRating] = useState<number>(5);
  const [draftComment, setDraftComment] = useState<string>('');
  const [savingReview, setSavingReview] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    setLoadingReviews(true);
    setReviewsError(null);
    try {
      const [publicList, mine] = await Promise.all([
        studentStorage.getPublicSiteReviews(),
        user?.id ? studentStorage.getMySiteReview(user.id) : Promise.resolve(null)
      ]);
      setReviews(publicList || []);
      setMyReview(mine || null);
    } catch (err: any) {
      setReviewsError(err?.message || 'Unable to load student reviews right now.');
    } finally {
      setLoadingReviews(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadReviews();
    const handleUpdated = () => loadReviews();
    window.addEventListener('nelov_site_reviews_updated', handleUpdated);
    window.addEventListener('nelov:site-reviews-updated', handleUpdated);
    return () => {
      window.removeEventListener('nelov_site_reviews_updated', handleUpdated);
      window.removeEventListener('nelov:site-reviews-updated', handleUpdated);
    };
  }, [loadReviews]);

  const openComposerWithPrefill = useCallback(() => {
    if (!user) {
      try {
        sessionStorage.setItem('nelov_open_review_after_login', 'true');
      } catch {}
      openAuthModal('login', '#/#reviews', 'Sign in once for free to submit a verified student review.');
      return;
    }
    setDraftName(myReview?.studentName || user.name || 'JEE Aspirant');
    setDraftTarget(myReview?.targetExam || 'JEE 2027');
    setDraftRating(myReview?.rating || 5);
    setDraftComment(myReview?.comment || '');
    setFormError(null);
    setComposerOpen(true);
  }, [user, myReview, openAuthModal]);

  useEffect(() => {
    if (user) {
      try {
        if (sessionStorage.getItem('nelov_open_review_after_login') === 'true') {
          sessionStorage.removeItem('nelov_open_review_after_login');
          setDraftName(myReview?.studentName || user.name || 'JEE Aspirant');
          setDraftTarget(myReview?.targetExam || 'JEE 2027');
          setDraftRating(myReview?.rating || 5);
          setDraftComment(myReview?.comment || '');
          setFormError(null);
          setComposerOpen(true);
        }
      } catch {}
    }
  }, [user, myReview]);

  useEffect(() => {
    if (!composerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setComposerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [composerOpen]);

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / reviews.length).toFixed(1)
      : null;

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingReview || !user) return;
    setFormError(null);
    const trimmed = draftComment.trim();
    if (trimmed.length < 10) {
      setFormError('Please write at least 10 characters in your review.');
      return;
    }
    if (trimmed.length > 600) {
      setFormError('Review must be 600 characters or fewer.');
      return;
    }
    setSavingReview(true);
    try {
      const saved = await studentStorage.upsertMySiteReview(user, {
        studentName: draftName,
        targetExam: draftTarget,
        rating: draftRating,
        comment: trimmed
      });
      setMyReview(saved);
      setComposerOpen(false);
      setToastMsg(myReview ? 'Your review was updated live!' : 'Thank you! Your review is now live.');
      setTimeout(() => setToastMsg(null), 5000);
      await loadReviews();
      window.dispatchEvent(new CustomEvent('nelov:site-reviews-updated'));
    } catch (err: any) {
      setFormError(err?.message || 'Failed to save your review.');
    } finally {
      setSavingReview(false);
    }
  };

  const handleDeleteOwnReview = async () => {
    if (!user?.id || savingReview) return;
    setSavingReview(true);
    setFormError(null);
    try {
      await studentStorage.deleteMySiteReview(user.id);
      setMyReview(null);
      setComposerOpen(false);
      setToastMsg('Your review has been removed.');
      setTimeout(() => setToastMsg(null), 4000);
      await loadReviews();
      window.dispatchEvent(new CustomEvent('nelov:site-reviews-updated'));
    } catch (err: any) {
      setFormError(err?.message || 'Could not delete your review.');
    } finally {
      setSavingReview(false);
    }
  };

  return (
    <section
      id="results"
      data-testid="top-rankers-insights-section"
      className="scroll-mt-24 py-16 sm:py-24 bg-slate-100/70 dark:bg-[#0B101D] border-y border-slate-200/80 dark:border-white/5 relative"
    >
      <div id="reviews" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Sub-block 1: Top Rankers Strategy Insights (3D Cards) */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-[11px] font-extrabold uppercase tracking-wider">
              Proven CBT Execution Playbook
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Top Rankers Insights
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
              Repeatable exam-hall execution habits paired with verified feedback from students using this portal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" style={{ perspective: '1200px' }}>
            {rankerStrategyInsights.map((item) => (
              <Tilt3DCard
                key={item.id}
                maxTilt={5}
                perspective={1200}
                className="rounded-3xl border border-slate-200/90 dark:border-[#F5C451]/20 bg-white/95 dark:bg-[#0D1426]/90 backdrop-blur-xl p-6 shadow-md hover:shadow-xl transition-[border-color,box-shadow] duration-200 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/70 text-[10px] font-extrabold text-indigo-700 dark:text-indigo-300 uppercase">
                      {item.tag}
                    </span>
                    <span className="text-[11px] font-bold text-amber-600 dark:text-[#F5C451]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-[11px]">
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-400">{item.metric}</span>
                  <span className="text-slate-400 font-semibold">CBT Strategy</span>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>

        {/* Sub-block 2: Live Student Website Reviews & Modal */}
        <div className="space-y-6 pt-6 border-t border-slate-200/80 dark:border-white/10" data-testid="student-reviews-section">
          <div className="rounded-3xl border border-slate-200/90 dark:border-[#F5C451]/25 bg-white/95 dark:bg-[#0D1426]/90 backdrop-blur-xl p-6 sm:p-7 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-[border-color,box-shadow] duration-200">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Student Portal Reviews
                </h3>
                <span
                  data-testid="reviews-summary-badge"
                  className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-100 dark:bg-[#F5C451]/15 text-amber-800 dark:text-[#F5C451] border border-amber-300 dark:border-[#F5C451]/40"
                >
                  {avgRating ? `★ ${avgRating} / 5` : '★ No Ratings Yet'} · {reviews.length} Verified {reviews.length === 1 ? 'Review' : 'Reviews'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
                100% authentic reviews posted directly by signed-in aspirants (one review per student account).
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                data-testid="write-review-btn"
                onClick={openComposerWithPrefill}
                className="px-5 py-2.5 rounded-xl bg-[#F5C451] hover:bg-amber-300 text-[#080B14] font-black text-xs sm:text-sm shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {myReview ? 'Edit My Review ★' : 'Write a Review ★'}
              </button>
            </div>
          </div>

          {toastMsg && (
            <div data-testid="review-toast-success" className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-300">
              ✓ {toastMsg}
            </div>
          )}

          {reviewsError && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-800 dark:text-amber-200">
              Live student reviews could not be fetched yet ({reviewsError}).
            </div>
          )}

          {loadingReviews ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[1, 2, 3].map((k) => (
                <div key={k} className="h-44 rounded-3xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 animate-pulse" />
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div data-testid="reviews-empty-state" className="rounded-3xl border border-dashed border-slate-300 dark:border-[#F5C451]/30 bg-white/85 dark:bg-[#0D1426]/80 p-10 text-center space-y-3">
              <h4 className="text-base font-black text-slate-900 dark:text-white">
                No reviews yet — be the first JEE 2027 aspirant to share your feedback!
              </h4>
              <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-md mx-auto">
                Tried PARTH 2027 mocks, Crowd Benchmarks, or the Chapterwise Vaults? Leave an honest rating to guide fellow aspirants.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" style={{ perspective: '1200px' }} data-testid="reviews-list-grid">
              {reviews.map((rev) => (
                <Tilt3DCard
                  key={rev.id}
                  maxTilt={4}
                  perspective={1200}
                  data-testid={`site-review-card-${rev.id}`}
                  className={`rounded-3xl border p-6 shadow-md flex flex-col justify-between gap-4 bg-white/95 dark:bg-[#0D1426]/90 backdrop-blur-xl transition-[border-color,box-shadow] duration-200 ${
                    rev.isFeatured
                      ? 'border-amber-400 dark:border-[#F5C451]/70 ring-1 ring-[#F5C451]/35'
                      : 'border-slate-200/90 dark:border-white/15'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-amber-400 text-sm tracking-tight" aria-label={`${rev.rating} out of 5 stars`}>
                        {'★'.repeat(rev.rating)}
                        <span className="text-slate-300 dark:text-zinc-700">{'★'.repeat(Math.max(0, 5 - rev.rating))}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {rev.isFeatured && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 dark:bg-[#F5C451]/20 text-amber-800 dark:text-[#F5C451] border border-amber-300 dark:border-[#F5C451]/40">
                            Featured
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          Verified Student
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-200 leading-relaxed break-words">
                      {rev.comment}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-extrabold text-slate-900 dark:text-white truncate">{rev.studentName}</span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 shrink-0">
                        {rev.targetExam}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0">{formatRelativeDate(rev.updatedAt)}</span>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          )}

          {/* 3D Glass Composer Modal */}
          {composerOpen && (
            <div
              className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
              onClick={() => setComposerOpen(false)}
            >
              <form
                onSubmit={handleSubmitReview}
                onClick={(e) => e.stopPropagation()}
                data-testid="student-review-modal"
                className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-[#F5C451]/35 bg-white/95 dark:bg-[#0D1426]/95 backdrop-blur-2xl p-6 sm:p-7 shadow-2xl space-y-5 text-slate-900 dark:text-white"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-black">{myReview ? 'Update Your Review' : 'Write a Verified Student Review'}</h4>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">Share honest feedback on mock tests, analytics, or vaults.</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Close review modal"
                    onClick={() => setComposerOpen(false)}
                    className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-zinc-300 flex items-center justify-center font-bold"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400">Display Name</label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    data-testid="review-name-input"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#080B14] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#F5C451]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400">Target Track / Class</label>
                  <div className="flex flex-wrap gap-2">
                    {TARGET_TRACK_OPTIONS.map((tOpt) => (
                      <button
                        key={tOpt}
                        type="button"
                        onClick={() => setDraftTarget(tOpt)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                          draftTarget === tOpt
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'border-slate-300 dark:border-white/15 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5'
                        }`}
                      >
                        {tOpt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400">Your Rating</label>
                    <span className="text-xs font-black text-amber-500 dark:text-[#F5C451]">{draftRating}/5 · {RATING_LABELS[draftRating]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        data-testid={`review-star-${star}`}
                        onClick={() => setDraftRating(star)}
                        className={`w-10 h-10 rounded-xl text-xl border transition-colors flex items-center justify-center ${
                          draftRating >= star
                            ? 'bg-amber-400/20 border-amber-400 text-amber-400 shadow-sm'
                            : 'border-slate-200 dark:border-white/10 text-slate-300 dark:text-zinc-700'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400">Review Comment</label>
                    <span className="text-[11px] font-mono text-slate-400">{draftComment.trim().length}/600</span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    maxLength={600}
                    data-testid="review-comment-input"
                    value={draftComment}
                    onChange={(e) => setDraftComment(e.target.value)}
                    placeholder="Share what helped you most (CBT accuracy, PARTH syllabi, Crowd Benchmarks, Chapterwise Vaults...)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#080B14] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F5C451]"
                  />
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 text-xs font-bold text-rose-700 dark:text-rose-300">
                    {formError}
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  {myReview ? (
                    <button
                      type="button"
                      data-testid="review-delete-btn"
                      disabled={savingReview}
                      onClick={handleDeleteOwnReview}
                      className="px-4 py-2.5 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs font-bold hover:bg-rose-50 dark:hover:bg-rose-950/30"
                    >
                      Delete My Review
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="submit"
                    disabled={savingReview}
                    data-testid="review-submit-btn"
                    className="px-6 py-2.5 rounded-xl bg-[#F5C451] hover:bg-amber-300 text-[#080B14] font-black text-xs sm:text-sm shadow-md disabled:opacity-60"
                  >
                    {savingReview ? 'Saving...' : myReview ? 'Update Review' : 'Submit Review'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
