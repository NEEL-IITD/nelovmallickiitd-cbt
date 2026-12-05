// ==============================================================================
// Clean-Room Radial Hub-and-Spoke Exam Discovery Map
// Dynamically reads canonical EXAM_CALENDAR_2027 (zero fabricated exam lists).
// Desktop: symmetrical 2+2 left/right pill grids + glowing Dark-Gold center hub
//   + dynamically computed ResizeObserver cubic-Bezier SVG connectors.
// Tablet/Mobile (<lg): centered banner + filterable 2-col compact exam grid.
// Deep-links directly to #/exam-calendar?exam=<id>.
// ==============================================================================

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { EXAM_CALENDAR_2027, ExamCalendarEntry } from '../../data/examCalendar2027';
import { Tilt3DCard } from '../ui/Tilt3DCard';

export interface RadialExamsMapProps {
  onNavigate?: (hash: string) => void;
}

interface ConnectorLine {
  id: string;
  d: string;
  color: string;
  isLiveCore: boolean;
}

type MobileFilterKey = 'All' | 'Engineering' | 'Science & Research' | 'Architecture / Other';

function getShortExamCategory(exam: ExamCalendarEntry): string {
  if (exam.id === 'nata-2027') return 'Architecture';
  if (exam.id === 'neet-ug-2027') return 'Medical · National';
  if (exam.category === 'Science') return 'Science & Research';
  if (exam.category === 'State') return 'Engineering · State';
  if (exam.category === 'University') return 'Engineering · Univ.';
  return 'Engineering';
}

function getMobileFilterBucket(exam: ExamCalendarEntry): Exclude<MobileFilterKey, 'All'> {
  if (exam.category === 'Science') return 'Science & Research';
  if (exam.id === 'nata-2027' || exam.id === 'neet-ug-2027') return 'Architecture / Other';
  return 'Engineering';
}

function isLiveMockExam(exam: ExamCalendarEntry): boolean {
  return exam.id === 'jee-main-2027' || exam.id === 'jee-advanced-2027';
}

function getContrastTextClass(hex: string): string {
  const clean = String(hex || '').replace('#', '');
  if (clean.length !== 6) return 'text-white';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return lum >= 150 ? 'text-slate-950' : 'text-white';
}

export const RadialExamsMap: React.FC<RadialExamsMapProps> = ({ onNavigate }) => {
  const exams = EXAM_CALENDAR_2027;
  const totalCount = exams.length;

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [connectors, setConnectors] = useState<ConnectorLine[]>([]);
  const [mobileFilter, setMobileFilter] = useState<MobileFilterKey>('All');
  const [showAllMobile, setShowAllMobile] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Symmetrical desktop distribution: 12 on Left (2x6), 12 on Right (2x6), remainder centered beneath Hub
  const halfPairs = Math.floor(totalCount / 2);
  const leftExams = useMemo(() => exams.slice(0, halfPairs), [exams, halfPairs]);
  const rightExams = useMemo(() => exams.slice(halfPairs, halfPairs * 2), [exams, halfPairs]);
  const centerBottomExams = useMemo(() => exams.slice(halfPairs * 2), [exams, halfPairs]);

  const examIndexMap = useMemo(() => {
    const map: Record<string, number> = {};
    exams.forEach((ex, idx) => {
      map[ex.id] = idx + 1;
    });
    return map;
  }, [exams]);

  const computeConnectors = useCallback(() => {
    const stageEl = stageRef.current;
    const hubEl = hubRef.current;
    if (!stageEl || !hubEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const hubRect = hubEl.getBoundingClientRect();
    if (stageRect.width < 100 || hubRect.width === 0) {
      setConnectors([]);
      return;
    }

    const hx = hubRect.left - stageRect.left + hubRect.width / 2;
    const hy = hubRect.top - stageRect.top + hubRect.height / 2;
    const radius = hubRect.width / 2;

    const leftSet = new Set(leftExams.map((e) => e.id));
    const rightSet = new Set(rightExams.map((e) => e.id));
    const nextLines: ConnectorLine[] = [];

    for (const exam of exams) {
      const btn = pillRefs.current[exam.id];
      if (!btn) continue;
      const r = btn.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;

      let px = r.left - stageRect.left + r.width / 2;
      let py = r.top - stageRect.top + r.height / 2;
      const isLeft = leftSet.has(exam.id);
      const isRight = rightSet.has(exam.id);

      if (isLeft) {
        px = r.right - stageRect.left;
      } else if (isRight) {
        px = r.left - stageRect.left;
      } else {
        py = r.top - stageRect.top;
      }

      const dx = px - hx;
      const dy = py - hy;
      const dist = Math.hypot(dx, dy) || 1;
      const sx = hx + (dx / dist) * radius;
      const sy = hy + (dy / dist) * radius;

      let d: string;
      if (!isLeft && !isRight) {
        const midY = sy + (py - sy) * 0.5;
        d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${sx.toFixed(1)} ${midY.toFixed(1)}, ${px.toFixed(1)} ${midY.toFixed(1)}, ${px.toFixed(1)} ${py.toFixed(1)}`;
      } else {
        const c1x = sx + (px - sx) * 0.45;
        const c1y = sy + (py - sy) * 0.14;
        const c2x = sx + (px - sx) * 0.56;
        const c2y = py;
        d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${px.toFixed(1)} ${py.toFixed(1)}`;
      }

      nextLines.push({
        id: exam.id,
        d,
        color: isLiveMockExam(exam) ? '#F5C451' : exam.accentHex || '#6366F1',
        isLiveCore: isLiveMockExam(exam)
      });
    }

    setConnectors(nextLines);
  }, [exams, leftExams, rightExams]);

  useEffect(() => {
    const rafId = requestAnimationFrame(computeConnectors);
    const ro =
      typeof ResizeObserver !== 'undefined' && stageRef.current
        ? new ResizeObserver(() => computeConnectors())
        : null;
    if (ro && stageRef.current) {
      ro.observe(stageRef.current);
    }
    window.addEventListener('resize', computeConnectors);
    return () => {
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', computeConnectors);
    };
  }, [computeConnectors]);

  const navigateToExam = (examId: string) => {
    const target = `#/exam-calendar?exam=${encodeURIComponent(examId)}`;
    if (onNavigate) {
      onNavigate(target);
    } else {
      window.location.hash = target;
    }
  };

  const navigateToCalendar = () => {
    if (onNavigate) {
      onNavigate('#/exam-calendar');
    } else {
      window.location.hash = '#/exam-calendar';
      window.scrollTo(0, 0);
    }
  };

  const mobileFilteredExams = useMemo(() => {
    const base =
      mobileFilter === 'All'
        ? exams
        : exams.filter((e) => getMobileFilterBucket(e) === mobileFilter);
    return showAllMobile || mobileFilter !== 'All' ? base : base.slice(0, 10);
  }, [exams, mobileFilter, showAllMobile]);

  const renderExamPill = (exam: ExamCalendarEntry, registerRef: boolean) => {
    const num = examIndexMap[exam.id] || 1;
    const isCore = isLiveMockExam(exam);
    const isHovered = hoveredId === exam.id;
    const shortCat = getShortExamCategory(exam);
    const badgeColor = exam.accentHex || '#6366F1';

    return (
      <button
        key={exam.id}
        ref={
          registerRef
            ? (el) => {
                pillRefs.current[exam.id] = el;
              }
            : undefined
        }
        type="button"
        data-testid={`radial-exam-pill-${exam.id}`}
        onClick={() => navigateToExam(exam.id)}
        onMouseEnter={() => setHoveredId(exam.id)}
        onMouseLeave={() => setHoveredId((prev) => (prev === exam.id ? null : prev))}
        onFocus={() => setHoveredId(exam.id)}
        onBlur={() => setHoveredId((prev) => (prev === exam.id ? null : prev))}
        className={`group relative z-10 w-full text-left rounded-2xl border p-2.5 flex items-center gap-2.5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] ${
          isCore
            ? 'border-amber-400/80 dark:border-[#F5C451]/70 bg-amber-50/75 dark:bg-[#11192E]/95 ring-1 ring-[#F5C451]/45 shadow-[0_0_24px_-8px_rgba(245,196,81,0.55)]'
            : isHovered
              ? 'border-indigo-400 dark:border-[#F5C451]/75 bg-white dark:bg-[#11192E] shadow-lg'
              : 'border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#0D1426]/90 shadow-sm'
        }`}
      >
        <span
          className={`w-7 h-7 rounded-full text-[10px] font-black ${getContrastTextClass(badgeColor)} flex items-center justify-center shrink-0 shadow-sm ring-1 ring-black/10 dark:ring-white/20 tabular-nums`}
          style={{ backgroundColor: badgeColor }}
        >
          {String(num).padStart(2, '0')}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 dark:text-white leading-tight truncate">
              {exam.shortName || exam.name}
            </span>
            {isCore && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-[9px] font-extrabold shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" />
                <span>Mocks Live</span>
              </span>
            )}
          </div>
          <p className="text-[10px] font-semibold text-slate-500 dark:text-zinc-400 truncate mt-0.5">
            {shortCat}
          </p>
        </div>
      </button>
    );
  };

  return (
    <section
      id="exams-radial-map"
      data-testid="radial-exams-map"
      className="scroll-mt-24 py-16 sm:py-24 relative bg-white dark:bg-[#080B14] border-y border-slate-200/80 dark:border-white/5 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading & Transparency Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-[#F5C451]/10 border border-amber-200 dark:border-[#F5C451]/30 text-amber-800 dark:text-[#F5C451] text-[11px] font-extrabold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>National · State · University · Science Radar</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Track Every Major <span className="text-indigo-600 dark:text-[#F5C451]">Entrance Exam</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300">
            Select any exam to view official dates, pattern, and key milestones.
          </p>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Live interactive CBT mocks run for JEE Main &amp; JEE Advanced; this map tracks verified 2026–27 dates &amp; patterns inside{' '}
            <button
              type="button"
              onClick={navigateToCalendar}
              className="font-bold text-indigo-600 dark:text-[#F5C451] hover:underline"
            >
              /exam-calendar
            </button>
            .
          </p>
        </div>

        {/* DESKTOP (lg+): Symmetrical 2-Col Left + Center 3D Hub + 2-Col Right + ResizeObserver SVG Curves */}
        <div
          ref={stageRef}
          className="hidden lg:block relative py-4"
          data-testid="radial-desktop-stage"
        >
          {/* Dynamically computed curved SVG Bezier lines */}
          <svg
            aria-hidden="true"
            data-testid="radial-svg-connectors"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            {connectors.map((line) => {
              const isHighlighted = hoveredId === line.id;
              return (
                <path
                  key={line.id}
                  d={line.d}
                  fill="none"
                  stroke={line.color}
                  strokeWidth={isHighlighted ? 2.5 : line.isLiveCore ? 1.85 : 1.3}
                  strokeOpacity={isHighlighted ? 0.95 : hoveredId ? 0.2 : 0.35}
                  strokeLinecap="round"
                  className={isHighlighted ? 'transition-[stroke-opacity,stroke-width] duration-200 animate-pulse motion-reduce:animate-none' : 'transition-[stroke-opacity,stroke-width] duration-200'}
                />
              );
            })}
          </svg>

          <div className="relative z-10 grid grid-cols-12 gap-5 items-center">
            {/* Left Symmetrical 2 Columns */}
            <div className="col-span-4 grid grid-cols-2 gap-2.5" data-testid="radial-left-columns">
              {leftExams.map((exam) => renderExamPill(exam, true))}
            </div>

            {/* Center Elevated 3D Dark-Gold Hub (+ centered 25th pill if odd count) */}
            <div className="col-span-4 flex flex-col items-center justify-center gap-6 px-2">
              <div ref={hubRef} style={{ perspective: '1200px' }}>
                <Tilt3DCard
                  maxTilt={5}
                  perspective={1200}
                  className="w-60 h-60 xl:w-64 xl:h-64 rounded-full border-2 border-amber-400/75 dark:border-[#F5C451]/60 bg-gradient-to-br from-slate-900 via-[#0D1426] to-[#1D160A] text-white shadow-[0_0_55px_-12px_rgba(245,196,81,0.45)] flex flex-col items-center justify-center text-center p-6"
                >
                  {/* Concentric glowing inner ring */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-full border border-[#F5C451]/25"
                  />
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F5C451] font-bold">
                    Live Radar
                  </span>
                  <div className="text-5xl font-black tracking-tight text-white mt-1 tabular-nums">
                    {totalCount}+
                  </div>
                  <p className="text-xs font-bold text-zinc-300 mt-1.5 max-w-[170px] leading-snug">
                    Exams tracked for 2026–27
                  </p>
                  <button
                    type="button"
                    data-testid="radial-view-calendar-btn"
                    onClick={navigateToCalendar}
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5C451] hover:bg-amber-300 text-[#080B14] font-extrabold text-xs shadow-lg transition-transform hover:scale-105 active:scale-95"
                  >
                    <span>View Calendar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </Tilt3DCard>
              </div>

              {centerBottomExams.length > 0 && (
                <div className="w-full max-w-[215px]">
                  {centerBottomExams.map((exam) => renderExamPill(exam, true))}
                </div>
              )}
            </div>

            {/* Right Symmetrical 2 Columns */}
            <div className="col-span-4 grid grid-cols-2 gap-2.5" data-testid="radial-right-columns">
              {rightExams.map((exam) => renderExamPill(exam, true))}
            </div>
          </div>
        </div>

        {/* TABLET & MOBILE (<lg): Centered Hub Banner + Category Filters + Clean 2-Col Grid */}
        <div className="lg:hidden space-y-5" data-testid="radial-mobile-stage">
          <div className="rounded-3xl border border-amber-400/60 dark:border-[#F5C451]/45 bg-gradient-to-br from-slate-900 via-[#0D1426] to-[#1F170A] text-white p-5 shadow-xl flex flex-col items-center text-center gap-3">
            <span className="px-2.5 py-0.5 rounded-full bg-[#F5C451]/15 border border-[#F5C451]/35 text-[10px] font-mono uppercase tracking-[0.18em] text-[#F5C451] font-bold">
              2026–27 Verified Exam Tracker
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#F5C451] tabular-nums">{totalCount}+</span>
              <span className="text-sm font-extrabold text-white">Exams tracked for 2026–27</span>
            </div>
            <button
              type="button"
              onClick={navigateToCalendar}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5C451] hover:bg-amber-300 text-[#080B14] font-extrabold text-xs shadow-md"
            >
              <span>View Calendar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {(['All', 'Engineering', 'Science & Research', 'Architecture / Other'] as MobileFilterKey[]).map(
              (cat) => {
                const active = mobileFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    data-testid={`radial-mobile-filter-${cat.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}`}
                    onClick={() => {
                      setMobileFilter(cat);
                      setShowAllMobile(cat !== 'All');
                    }}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold border transition-colors ${
                      active
                        ? 'bg-slate-900 dark:bg-[#F5C451] text-white dark:text-[#080B14] border-slate-900 dark:border-[#F5C451]'
                        : 'bg-white dark:bg-[#0D1426] border-slate-200 dark:border-white/15 text-slate-600 dark:text-zinc-300'
                    }`}
                  >
                    {cat}
                  </button>
                );
              }
            )}
          </div>

          {/* Clean 2-Column Mobile Grid (zero SVG lines overlapping) */}
          <div className="grid grid-cols-2 gap-2.5" data-testid="radial-mobile-grid">
            {mobileFilteredExams.map((exam) => renderExamPill(exam, false))}
          </div>

          {mobileFilter === 'All' && totalCount > 10 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                data-testid="radial-mobile-show-all-btn"
                onClick={() => setShowAllMobile((v) => !v)}
                className="px-4 py-2 rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1426] text-xs font-extrabold text-slate-800 dark:text-[#F5C451] shadow-sm"
              >
                {showAllMobile ? 'Show Fewer Exams ↑' : `Show All (${totalCount}) ↓`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
