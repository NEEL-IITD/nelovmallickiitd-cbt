import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  EXAM_CALENDAR_2027,
  OFFICIAL_TIMELINE_MILESTONES,
  COUNSELLING_PORTALS_2027,
  CALENDAR_LAST_UPDATED,
  ExamCalendarEntry,
  ExamCategory,
  getDaysRemaining,
  formatReadableDate,
  buildGoogleCalendarUrl,
} from '../../data/examCalendar2027';
import { ExamLogoBadge } from './ExamLogos';
import { ExamDiagrams } from './ExamDiagrams';

interface ExamCalendarPageProps {
  onNavigate: (hash: string) => void;
}

const STORAGE_WATCHLIST_KEY = 'nelov_shortlisted_exams_2027';

/**
 * Hardware-accelerated 3D tilt wrapper for desktop hover pointers; automatically disabled on touch / reduced-motion.
 */
const TiltExamCard: React.FC<{
  id?: string;
  accentHex?: string;
  highlighted?: boolean;
  className?: string;
  children: React.ReactNode;
}> = ({ id, accentHex = '#22D3EE', highlighted = false, className = '', children }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const canTilt = () => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 9;
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`,
      transition: 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
    setGlarePos({ x: Math.round(px * 100), y: Math.round(py * 100), active: true });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
    setGlarePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      id={id}
      ref={cardRef}
      data-highlighted={highlighted ? 'true' : 'false'}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`relative rounded-2xl border backdrop-blur-xl transition-shadow duration-300 ${
        highlighted
          ? 'ring-2 ring-amber-400 border-amber-400/70 shadow-2xl shadow-amber-500/20'
          : 'border-slate-200/90 dark:border-white/12 shadow-lg hover:shadow-2xl'
      } ${className}`}
    >
      {/* Dynamic specular glare sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: glarePos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${glarePos.x}% ${glarePos.y}%, ${accentHex}22, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
};

export const ExamCalendarPage: React.FC<ExamCalendarPageProps> = ({ onNavigate }) => {
  const [statusTab, setStatusTab] = useState<'all' | 'open' | 'dates-out' | 'expected' | 'shortlisted'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ExamCategory>('All');
  const [modeFilter, setModeFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showCompletedMilestones, setShowCompletedMilestones] = useState<boolean>(false);
  const [highlightedExamId, setHighlightedExamId] = useState<string | null>(null);
  const [heroSpotlightIdx, setHeroSpotlightIdx] = useState<number>(0);

  const [shortlistedIds, setShortlistedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_WATCHLIST_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) ? parsed : ['jee-main-2027', 'jee-advanced-2027'];
    } catch {
      return ['jee-main-2027', 'jee-advanced-2027'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WATCHLIST_KEY, JSON.stringify(shortlistedIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [shortlistedIds]);

  const toggleShortlist = (examId: string) => {
    setShortlistedIds((prev) =>
      prev.includes(examId) ? prev.filter((id) => id !== examId) : [...prev, examId]
    );
  };

  const readDeepExamId = useCallback((): string | null => {
    try {
      const hashParts = (window.location.hash || '').split('?');
      const hashQuery = hashParts.length > 1 ? new URLSearchParams(hashParts.slice(1).join('?')).get('exam') : null;
      const searchQueryParam = new URLSearchParams(window.location.search || '').get('exam');
      const raw = (hashQuery || searchQueryParam || '').trim().toLowerCase();
      if (!raw) return null;
      const found = EXAM_CALENDAR_2027.find((e) => e.id.toLowerCase() === raw);
      return found ? found.id : null;
    } catch {
      return null;
    }
  }, []);

  const handleJumpToExam = useCallback((examId: string) => {
    setStatusTab('all');
    setCategoryFilter('All');
    setModeFilter('All');
    setSearchQuery('');
    setHighlightedExamId(examId);
    setTimeout(() => {
      const el = document.getElementById(`exam-card-${examId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 150);
    setTimeout(() => setHighlightedExamId(null), 3600);
  }, []);

  // Failsafe entrance choreography lock after 2 rAFs & ?exam=<id> deep-link jump
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const deepExam = readDeepExamId();
    if (!deepExam) {
      window.scrollTo(0, 0);
    }
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const nodes = stageRef.current?.querySelectorAll('.ec-appear');
        nodes?.forEach((el) => {
          const anims = typeof el.getAnimations === 'function' ? el.getAnimations() : [];
          const active = anims.some((a) => a.playState === 'running' || a.playState === 'finished');
          if (!active) el.classList.add('ec-is-in');
        });
      });
    });
    if (deepExam) {
      handleJumpToExam(deepExam);
    }
    const onHashOrPop = () => {
      const nextExam = readDeepExamId();
      if (nextExam) handleJumpToExam(nextExam);
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, [readDeepExamId, handleJumpToExam]);

  const openRegistrationExams = useMemo(
    () => EXAM_CALENDAR_2027.filter((e) => e.statusType === 'open'),
    []
  );

  const sortedMilestones = useMemo(() => {
    const withDiff = OFFICIAL_TIMELINE_MILESTONES.map((ms) => ({
      ...ms,
      daysLeft: getDaysRemaining(ms.dateISO),
      readable: formatReadableDate(ms.dateISO),
    })).sort((a, b) => a.dateISO.localeCompare(b.dateISO));

    return {
      upcoming: withDiff.filter((m) => m.daysLeft >= 0),
      completed: withDiff.filter((m) => m.daysLeft < 0),
    };
  }, []);

  const heroSpotlights = useMemo(() => {
    const firstUpcoming = sortedMilestones.upcoming.slice(0, 3);
    if (firstUpcoming.length > 0) return firstUpcoming;
    return OFFICIAL_TIMELINE_MILESTONES.slice(0, 2).map((ms) => ({
      ...ms,
      daysLeft: getDaysRemaining(ms.dateISO),
      readable: formatReadableDate(ms.dateISO),
    }));
  }, [sortedMilestones]);

  const activeSpotlight = heroSpotlights[heroSpotlightIdx % heroSpotlights.length] || heroSpotlights[0];

  const jeeMainS1DaysLeft = Math.max(0, getDaysRemaining('2027-01-20'));
  const datesOutCount = useMemo(
    () => EXAM_CALENDAR_2027.filter((e) => e.certainty === 'Official dates' || e.certainty === 'Partly official').length,
    []
  );
  const expectedCount = EXAM_CALENDAR_2027.length - datesOutCount;

  const filteredExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXAM_CALENDAR_2027.filter((exam) => {
      if (statusTab === 'open' && exam.statusType !== 'open') return false;
      if (statusTab === 'dates-out' && exam.certainty === 'Expected') return false;
      if (statusTab === 'expected' && exam.certainty !== 'Expected') return false;
      if (statusTab === 'shortlisted' && !shortlistedIds.includes(exam.id)) return false;
      if (categoryFilter !== 'All' && exam.category !== categoryFilter) return false;
      if (modeFilter !== 'All') {
        const m = exam.mode.toLowerCase();
        if (modeFilter === 'CBT' && !m.includes('cbt')) return false;
        if (modeFilter === 'OMR / Pen-Paper' && !m.includes('omr') && !m.includes('pen')) return false;
        if (modeFilter === 'Remote Proctored' && !m.includes('remote')) return false;
        if (modeFilter === 'Via JEE Rank' && !m.includes('jee')) return false;
      }
      if (q) {
        const hay = `${exam.name} ${exam.shortName} ${exam.conductingBody} ${exam.category} ${exam.mode} ${exam.updates}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [statusTab, categoryFilter, modeFilter, searchQuery, shortlistedIds]);

  const certaintyBadgeClass = (certainty: ExamCalendarEntry['certainty']) => {
    if (certainty === 'Official dates') {
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35';
    }
    if (certainty === 'Partly official') {
      return 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/35';
    }
    return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/35';
  };

  return (
    <div
      id="exam-calendar-root"
      ref={stageRef}
      className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#060913] text-slate-900 dark:text-[#F8FAFC] overflow-x-clip transition-colors duration-200"
    >
      {/* Scoped MotionSites-inspired animation styles + prefers-reduced-motion compliance */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap');
        #exam-calendar-root .ec-serif-italic {
          font-family: "Instrument Serif", Georgia, serif;
          font-style: italic;
          font-weight: 400;
        }
        #exam-calendar-root .ec-appear {
          opacity: 1;
          animation-duration: 0.9s;
          animation-fill-mode: both;
          animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
          animation-delay: var(--ec-d, 0.05s);
        }
        #exam-calendar-root .ec-appear.ec-is-in {
          animation: none !important;
          opacity: 1;
          transform: none;
        }
        @keyframes ec-rise {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes ec-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ec-orbit-rev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        #exam-calendar-root .ec-rise { animation-name: ec-rise; }
        #exam-calendar-root .ec-orbit-slow { animation: ec-orbit 42s linear infinite; }
        #exam-calendar-root .ec-orbit-rev { animation: ec-orbit-rev 28s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          #exam-calendar-root .ec-appear,
          #exam-calendar-root .ec-orbit-slow,
          #exam-calendar-root .ec-orbit-rev {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Subtle SVG Fractal Noise Texture (Dark Mode Atmospheric Depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.025] dark:opacity-[0.045]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 space-y-12">
        {/* Top Utility Navigation Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 ec-appear ec-rise" style={{ ['--ec-d' as string]: '0.02s' }}>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('#/')}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 bg-white/90 dark:bg-[#0E1529]/80 border border-slate-200 dark:border-white/15 px-3.5 py-2 rounded-full shadow-xs transition-colors"
            >
              ← Back to Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/schedule')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-amber-300 bg-indigo-50 dark:bg-amber-400/10 border border-indigo-200 dark:border-amber-400/30 px-3.5 py-2 rounded-full hover:bg-indigo-100 dark:hover:bg-amber-400/20 transition-colors"
            >
              <span>PTM Mock Planner (20 Tests)</span>
              <span>→</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-[#0E1529]/80 border border-slate-200 dark:border-white/12 text-[11px] font-mono text-slate-600 dark:text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{CALENDAR_LAST_UPDATED}</span>
          </div>
        </div>

        {/* HERO STAGE (MotionSites 3D Perspective Architecture) */}
        <section
          aria-label="Exam Calendar Hero"
          className="relative rounded-[28px] border border-slate-200/90 dark:border-white/15 bg-gradient-to-br from-slate-900 via-[#0E1529] to-[#060913] text-white p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl"
        >
          {/* Ambient Top Edge Light (Restraint over Heavy Blobs) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-64 opacity-70"
            style={{
              background: 'radial-gradient(ellipse 65% 80% at 50% 0%, rgba(34,211,238,0.16), rgba(245,196,81,0.06) 45%, transparent 75%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-100 ec-appear ec-rise"
                style={{ ['--ec-d' as string]: '0.08s' }}
              >
                <span className="shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider">
                  2026–27
                </span>
                <span>100% Free Portal · Curated by Nelov Mallick (IIT Delhi)</span>
              </div>

              <h1
                className="text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.035em] leading-[1.04] text-white ec-appear ec-rise"
                style={{ ['--ec-d' as string]: '0.16s' }}
              >
                Every Engineering <br className="hidden sm:inline" />
                Entrance <span className="ec-serif-italic text-slate-300 text-[1.12em]">Calendar</span>
                <span className="text-amber-400">.</span>
              </h1>

              <p
                className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed ec-appear ec-rise"
                style={{ ['--ec-d' as string]: '0.24s' }}
              >
                Verified application windows, revised NTA &amp; university dates, live countdowns, and direct unrestricted official links across <strong>25 national, state &amp; research entrance exams</strong> for 2027 admissions.
              </p>

              <div
                className="flex flex-wrap items-center gap-3 pt-1 ec-appear ec-rise"
                style={{ ['--ec-d' as string]: '0.32s' }}
              >
                <a
                  href="#ec-directory"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 hover:bg-amber-300 font-bold text-xs sm:text-sm shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Browse All 25 Exams</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('#/schedule')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-md transition-all"
                >
                  <span>Start Free JEE Mock Series</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            {/* Hero Right: 3D Orbital Spotlight Instrument Card */}
            <div
              className="lg:col-span-5 relative flex items-center justify-center ec-appear ec-rise"
              style={{ ['--ec-d' as string]: '0.26s', perspective: '1200px' }}
            >
              {/* 3D Orbital Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-cyan-400/20 ec-orbit-slow"
              >
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_14px_#22D3EE]" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-dashed border-amber-400/25 ec-orbit-rev"
              >
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#F5C451]" />
              </div>

              {/* Next Deadline 3D Glass Card */}
              <TiltExamCard
                accentHex={activeSpotlight?.accentHex || '#22D3EE'}
                className="w-full max-w-md bg-[#0E1529]/90 border-white/20 p-5 sm:p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-amber-300 font-bold">
                      Next Deadline Spotlight
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {heroSpotlights.map((sp, idx) => (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => setHeroSpotlightIdx(idx)}
                        aria-label={`View milestone ${idx + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === heroSpotlightIdx % heroSpotlights.length
                            ? 'w-5 bg-cyan-400'
                            : 'w-2 bg-white/25 hover:bg-white/45'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {activeSpotlight && (
                  <div className="py-4 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 text-slate-950 flex flex-col items-center justify-center shadow-lg">
                        <span className="text-2xl font-black leading-none tabular-nums">
                          {activeSpotlight.readable.dayNum}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider mt-0.5">
                          {activeSpotlight.readable.monthYear.slice(0, 3)}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-mono text-cyan-300 uppercase tracking-wider">
                          {activeSpotlight.readable.monthYear} · {activeSpotlight.readable.weekday}
                        </div>
                        <h2 className="text-lg font-extrabold text-white truncate">
                          {activeSpotlight.examName}
                        </h2>
                        <p className="text-xs text-slate-300 line-clamp-2">
                          {activeSpotlight.eventTitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-xs text-slate-300 font-medium">Countdown</span>
                      <span className="font-mono text-sm font-extrabold text-emerald-300 tabular-nums">
                        {activeSpotlight.daysLeft === 0
                          ? 'Today'
                          : `${activeSpotlight.daysLeft} days left`}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={activeSpotlight.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs text-center transition-colors flex items-center justify-center gap-1.5"
                      >
                        <span>Visit Official Website</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href={buildGoogleCalendarUrl({
                          title: `${activeSpotlight.examName} — ${activeSpotlight.eventTitle}`,
                          startDateISO: activeSpotlight.dateISO,
                          endDateISO: activeSpotlight.endDateISO,
                          details: `${activeSpotlight.examName} official milestone.`,
                          officialUrl: activeSpotlight.officialUrl,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs transition-colors"
                        title="Add to Google Calendar"
                      >
                        + GCal
                      </a>
                    </div>
                  </div>
                )}
              </TiltExamCard>
            </div>
          </div>

          {/* Bottom Hero KPI Strip (Tabular Numerals) */}
          <div className="relative z-10 mt-8 pt-6 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Total Exams Tracked
              </div>
              <div className="text-2xl font-extrabold text-white mt-1 tabular-nums">
                {EXAM_CALENDAR_2027.length}{' '}
                <span className="text-xs font-semibold text-cyan-300">Portals</span>
              </div>
            </div>
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Open Forms Right Now
              </div>
              <div className="text-2xl font-extrabold text-emerald-300 mt-1 tabular-nums">
                {openRegistrationExams.length}{' '}
                <span className="text-xs font-semibold text-emerald-200/80">Live Now</span>
              </div>
            </div>
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                JEE Main S1 Countdown
              </div>
              <div className="text-2xl font-extrabold text-amber-300 mt-1 tabular-nums">
                {jeeMainS1DaysLeft}{' '}
                <span className="text-xs font-semibold text-amber-200/80">Days Left</span>
              </div>
            </div>
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Official Link Access
              </div>
              <div className="text-2xl font-extrabold text-violet-300 mt-1 tabular-nums">
                100%{' '}
                <span className="text-xs font-semibold text-violet-200/80">Unrestricted</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION A: REGISTRATION OPEN NOW */}
        <section aria-label="Registration Open Now" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                Live Application Forms · {openRegistrationExams.length} Open
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Registration Open Now
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Official direct application links — zero login walls or intermediaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {openRegistrationExams.map((exam) => {
              const daysLeft = exam.primaryDateISO ? getDaysRemaining(exam.primaryDateISO) : null;
              return (
                <TiltExamCard
                  key={exam.id}
                  accentHex={exam.accentHex}
                  className="bg-white/95 dark:bg-[#0E1529]/85 p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ExamLogoBadge logoKey={exam.logoKey} accentHex={exam.accentHex} size={44} />
                        <div className="min-w-0">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white truncate">
                            {exam.name}
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {exam.conductingBody}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Open Now
                      </span>
                    </div>

                    <div className="rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 p-3 space-y-1.5 text-xs mb-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500 dark:text-slate-400">Last Date</span>
                        <span className="font-bold text-slate-900 dark:text-white text-right">
                          {exam.lastDate}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500 dark:text-slate-400">Exam Window</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200 text-right">
                          {exam.examDates}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-white/10">
                    {daysLeft !== null && daysLeft >= 0 ? (
                      <span className="font-mono text-xs font-extrabold text-amber-600 dark:text-amber-300 tabular-nums">
                        {daysLeft} days left
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                        {exam.feeNote || 'Apply Early'}
                      </span>
                    )}

                    <a
                      href={exam.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-sm transition-colors"
                    >
                      <span>Visit Official Website</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </TiltExamCard>
              );
            })}
          </div>
        </section>

        {/* SECTION B: COMING UP CHRONOLOGICAL TIMELINE */}
        <section aria-label="Coming Up Timeline" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400 mb-1">
                Verified Official Schedule · Earliest First
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Coming Up Milestones
              </h2>
            </div>

            {sortedMilestones.completed.length > 0 && (
              <button
                type="button"
                onClick={() => setShowCompletedMilestones((prev) => !prev)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  showCompletedMilestones
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 border-transparent'
                    : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15 hover:border-cyan-400/50'
                }`}
              >
                {showCompletedMilestones
                  ? `Hide Past Milestones (${sortedMilestones.completed.length})`
                  : `Show Completed (${sortedMilestones.completed.length})`}
              </button>
            )}
          </div>

          <div className="flex gap-3.5 overflow-x-auto pb-3 snap-x snap-mandatory">
            {(showCompletedMilestones
              ? [...sortedMilestones.completed, ...sortedMilestones.upcoming]
              : sortedMilestones.upcoming
            ).map((ms) => {
              const isPast = ms.daysLeft < 0;
              return (
                <div
                  key={ms.id}
                  className={`snap-start shrink-0 w-[265px] rounded-2xl border p-4 flex flex-col justify-between transition-all ${
                    isPast
                      ? 'bg-slate-100/80 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 opacity-70'
                      : 'bg-white/95 dark:bg-[#0E1529]/90 border-slate-200 dark:border-white/15 hover:border-cyan-400/60 shadow-md hover:-translate-y-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                        {ms.readable.monthYear}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tabular-nums ${
                          isPast
                            ? 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-400'
                            : ms.daysLeft <= 40
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30'
                            : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30'
                        }`}
                      >
                        {isPast
                          ? 'Completed'
                          : ms.daysLeft === 0
                          ? 'Today'
                          : `${ms.daysLeft} days left`}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 flex flex-col items-center justify-center font-extrabold">
                        <span className="text-base leading-none tabular-nums">{ms.readable.dayNum}</span>
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                          {ms.examName}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-0.5">
                          {ms.eventTitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2">
                    <a
                      href={buildGoogleCalendarUrl({
                        title: `${ms.examName} — ${ms.eventTitle}`,
                        startDateISO: ms.dateISO,
                        endDateISO: ms.endDateISO,
                        details: `${ms.examName} verified milestone.`,
                        officialUrl: ms.officialUrl,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-amber-500 transition-colors"
                    >
                      + Google Calendar
                    </a>
                    <a
                      href={ms.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-extrabold text-cyan-700 dark:text-cyan-300 hover:underline"
                    >
                      Official Site ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE VISUAL DIAGRAMS (Season Gantt + 4-Tier Strategy Map) */}
        <ExamDiagrams exams={EXAM_CALENDAR_2027} onJumpToExam={handleJumpToExam} />

        {/* SECTION C: ALL EXAMS 2026–27 SEARCHABLE & FILTERABLE 3D DIRECTORY */}
        <section id="ec-directory" aria-label="All 25 Entrance Exams Directory" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400 mb-1">
                Complete Reference Directory · {EXAM_CALENDAR_2027.length} Exams
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                All Exams 2026–27
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Expected dates reflect past official cycles until formal 2027 notices publish. Always confirm on the official portal before applying.
              </p>
            </div>
          </div>

          {/* Multi-Faceted Filter Bar */}
          <div className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0E1529]/85 backdrop-blur-xl p-4 space-y-3.5 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Status Tabs */}
              <div role="tablist" aria-label="Filter exams by status" className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all', label: `All (${EXAM_CALENDAR_2027.length})` },
                  { id: 'open', label: `Open Now (${openRegistrationExams.length})` },
                  { id: 'dates-out', label: `Dates Out (${datesOutCount})` },
                  { id: 'expected', label: `Expected (${expectedCount})` },
                  { id: 'shortlisted', label: `★ Shortlisted (${shortlistedIds.length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={statusTab === tab.id}
                    onClick={() => setStatusTab(tab.id as typeof statusTab)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      statusTab === tab.id
                        ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950 shadow-sm'
                        : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative w-full md:w-72">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search exam, e.g. BITSAT, KCET..."
                  aria-label="Search exams"
                  className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#060913] text-xs font-medium text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
                <svg
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
              </div>
            </div>

            {/* Category & Mode Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mr-1">Category:</span>
                {(['All', 'National', 'University', 'State', 'Science'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                      categoryFilter === cat
                        ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="ec-mode-select" className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Mode:
                </label>
                <select
                  id="ec-mode-select"
                  value={modeFilter}
                  onChange={(e) => setModeFilter(e.target.value)}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#060913] text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  <option value="All">All Modes</option>
                  <option value="CBT">CBT</option>
                  <option value="OMR / Pen-Paper">OMR / Pen-Paper</option>
                  <option value="Remote Proctored">Remote Proctored</option>
                  <option value="Via JEE Rank">Via JEE Main Rank</option>
                </select>
              </div>
            </div>
          </div>

          {/* Directory 3D Card Grid */}
          {filteredExams.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 p-10 text-center space-y-3">
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                No entrance exams match your active filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatusTab('all');
                  setCategoryFilter('All');
                  setModeFilter('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredExams.map((exam) => {
                const isShortlisted = shortlistedIds.includes(exam.id);
                const daysLeft = exam.primaryDateISO ? getDaysRemaining(exam.primaryDateISO) : null;

                return (
                  <TiltExamCard
                    key={exam.id}
                    id={`exam-card-${exam.id}`}
                    accentHex={exam.accentHex}
                    highlighted={highlightedExamId === exam.id}
                    className="bg-white/95 dark:bg-[#0E1529]/85 p-5"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-2.5 mb-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <ExamLogoBadge logoKey={exam.logoKey} accentHex={exam.accentHex} size={46} />
                          <div className="min-w-0">
                            <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                              {exam.name}
                            </h3>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {exam.conductingBody}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleShortlist(exam.id)}
                          aria-label={isShortlisted ? `Remove ${exam.name} from shortlist` : `Shortlist ${exam.name}`}
                          className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-extrabold border transition-colors ${
                            isShortlisted
                              ? 'bg-amber-400/20 border-amber-400/50 text-amber-600 dark:text-amber-300'
                              : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-amber-500'
                          }`}
                        >
                          {isShortlisted ? '★ Tracked' : '☆ Track'}
                        </button>
                      </div>

                      {/* Certainty + Mode + Category Tags */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${certaintyBadgeClass(exam.certainty)}`}>
                          {exam.certainty}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                          {exam.mode}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                          {exam.category}
                        </span>
                        {exam.feeNote && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/30">
                            {exam.feeNote}
                          </span>
                        )}
                      </div>

                      {/* Dates Structured Block */}
                      <div className="space-y-1.5 rounded-xl bg-slate-50 dark:bg-[#080E1E]/85 border border-slate-200/80 dark:border-white/10 p-3 text-xs mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                            Registration
                          </span>
                          <span className="font-bold text-slate-800 dark:text-slate-100">
                            {exam.registrationWindow}
                          </span>
                        </div>
                        <div className="pt-1 border-t border-slate-200/60 dark:border-white/5">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                            Last Date to Apply
                          </span>
                          <span className="font-bold text-slate-800 dark:text-slate-100">
                            {exam.lastDate}
                          </span>
                        </div>
                        <div className="pt-1 border-t border-slate-200/60 dark:border-white/5">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                            Exam Dates
                          </span>
                          <span className="font-bold text-slate-900 dark:text-white">
                            {exam.examDates}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                        {exam.updates}
                      </p>
                    </div>

                    {/* Footer Status + Actions */}
                    <div className="space-y-2.5 pt-2.5 border-t border-slate-100 dark:border-white/10">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className={`inline-flex items-center gap-1.5 font-extrabold ${
                            exam.statusType === 'open'
                              ? 'text-emerald-600 dark:text-emerald-300'
                              : exam.statusType === 'upcoming'
                              ? 'text-cyan-700 dark:text-cyan-300'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              exam.statusType === 'open'
                                ? 'bg-emerald-400'
                                : exam.statusType === 'upcoming'
                                ? 'bg-cyan-400'
                                : 'bg-slate-400'
                            }`}
                          />
                          {exam.statusLabel}
                        </span>
                        {daysLeft !== null && daysLeft >= 0 ? (
                          <span className="font-mono text-[11px] font-extrabold text-amber-600 dark:text-amber-300 tabular-nums">
                            {daysLeft}d left
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[160px]">
                            {exam.statusSubtext}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={exam.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-slate-950 font-extrabold text-xs text-center transition-colors flex items-center justify-center gap-1"
                        >
                          <span>Visit Official Website</span>
                          <span aria-hidden="true">↗</span>
                        </a>

                        {exam.primaryDateISO && (
                          <a
                            href={buildGoogleCalendarUrl({
                              title: `${exam.name} — ${exam.primaryEventLabel || exam.statusLabel}`,
                              startDateISO: exam.primaryDateISO,
                              details: `${exam.updates}\nDates: ${exam.examDates}`,
                              officialUrl: exam.officialUrl,
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 font-bold text-[11px]"
                            title="Add milestone to Google Calendar"
                          >
                            + GCal
                          </a>
                        )}
                      </div>

                      {exam.practiceRoute && (
                        <button
                          type="button"
                          onClick={() => onNavigate(exam.practiceRoute!.hash)}
                          className="w-full py-1.5 px-3 rounded-xl bg-indigo-50 dark:bg-cyan-500/10 hover:bg-indigo-100 dark:hover:bg-cyan-500/20 border border-indigo-200 dark:border-cyan-400/30 text-indigo-700 dark:text-cyan-300 font-extrabold text-[11px] transition-colors flex items-center justify-center gap-1.5"
                        >
                          <span>{exam.practiceRoute.label}</span>
                          <span>→</span>
                        </button>
                      )}
                    </div>
                  </TiltExamCard>
                );
              })}
            </div>
          )}
        </section>

        {/* SECTION D: COUNSELLING & ADMISSION PORTALS 2027 */}
        <section aria-label="Counselling Portals 2027" className="space-y-5">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400 mb-1">
              Post-Result Admission Waves · Central &amp; State Authorities
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Counselling &amp; Admission Portals 2027
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {COUNSELLING_PORTALS_2027.map((cp) => (
              <TiltExamCard
                key={cp.id}
                accentHex={cp.accentHex}
                className="bg-white/95 dark:bg-[#0E1529]/85 p-5"
              >
                <div>
                  <div
                    className="w-8 h-1 rounded-full mb-3"
                    style={{ backgroundColor: cp.accentHex }}
                  />
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {cp.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-300 mt-1">
                    {cp.coversExams}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {cp.fullName}. {cp.highlights}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-slate-200/80 dark:border-white/10 space-y-2.5">
                  <div className="text-[11px] font-bold text-amber-600 dark:text-amber-300">
                    {cp.expectedWindow}
                  </div>
                  <a
                    href={cp.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-900 dark:text-white font-extrabold text-xs text-center transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Visit Official Website</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </TiltExamCard>
            ))}
          </div>
        </section>

        {/* SECTION E: TRANSPARENT DISCLAIMER FOOTER NOTE */}
        <section
          aria-label="Official Verification Disclaimer"
          className="rounded-2xl border border-slate-200 dark:border-white/12 bg-slate-100/80 dark:bg-[#0E1529]/70 p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="space-y-1 max-w-3xl">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Official Source Verification &amp; Free Access Guarantee
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Official dates reflect notifications published by NTA, IIT Delhi, state CET cells, and autonomous universities. Items tagged <strong>Expected</strong> are projections based on historical cycles until official brochures release. Always verify final deadlines directly on each official portal before fee payment. Maintained 100% free by <strong>Nelov Mallick (IIT Delhi)</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('#/schedule')}
            className="shrink-0 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-md transition-colors"
          >
            Attempt Free JEE Mocks →
          </button>
        </section>
      </div>
    </div>
  );
};
