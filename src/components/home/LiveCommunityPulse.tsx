// ==============================================================================
// Clean-Room Live Top Performers Podium & Most Attempted Tests (Dual Panel)
// Original circular monogram badges (zero cartoon faces) · Real Supabase RPC data
// Zero PII · Zero fabricated numbers · Honors prefers-reduced-motion
// ==============================================================================

import React, { useEffect, useState } from 'react';
import { Crown, Flame, ArrowRight, Trophy } from 'lucide-react';
import {
  fetchHomepageCommunityStats,
  HomepageCommunityStats,
  MostAttemptedTestEntry,
  resolveCommunityTestMeta,
  TopStudentEntry
} from '../../services/communityStatsService';
import { jeeMainsTests } from '../../data/testsIndex';
import { Tilt3DCard } from '../ui/Tilt3DCard';

export interface LiveCommunityPulseProps {
  onNavigate?: (hash: string) => void;
}

function formatMonthYear(iso: string | null): string {
  if (!iso) return '';
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return '';
    return new Intl.DateTimeFormat('en-IN', { month: 'short', year: 'numeric' }).format(dt);
  } catch {
    return '';
  }
}

export const LiveCommunityPulse: React.FC<LiveCommunityPulseProps> = ({ onNavigate }) => {
  const [stats, setStats] = useState<HomepageCommunityStats>({
    top_students: [],
    most_attempted_tests: [],
    updated_at: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetchHomepageCommunityStats();
        if (active) setStats(res);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const navigateTo = (hash: string) => {
    if (onNavigate) {
      onNavigate(hash);
    } else {
      window.location.hash = hash;
      window.scrollTo(0, 0);
    }
  };

  const topStudents = stats.top_students || [];
  const top1Marks = topStudents[0]?.total_marks ?? 0;

  // Visual podium column order: #2 Left, #1 Center, #3 Right
  const podiumSlots: Array<{ rankNum: 2 | 1 | 3; student?: TopStudentEntry }> = [
    { rankNum: 2, student: topStudents[1] },
    { rankNum: 1, student: topStudents[0] },
    { rankNum: 3, student: topStudents[2] }
  ];

  const restStudents = topStudents.slice(3, 5);

  const hasAttempts = (stats.most_attempted_tests || []).length > 0;
  const displayTests: Array<MostAttemptedTestEntry & { isEmptyFallback?: boolean }> = hasAttempts
    ? stats.most_attempted_tests.slice(0, 5)
    : (jeeMainsTests.filter((t) => t.status === 'live').slice(0, 5).length > 0
        ? jeeMainsTests.filter((t) => t.status === 'live').slice(0, 5)
        : jeeMainsTests.slice(0, 5)
      ).map((t, idx) => ({
        rank: idx + 1,
        test_id: t.id,
        attempts_count: 0,
        isEmptyFallback: true
      }));

  const maxAttempts = displayTests[0]?.attempts_count ?? 0;
  const updatedMonthYear = formatMonthYear(stats.updated_at);

  return (
    <section
      id="live-community"
      data-testid="live-community-pulse"
      className="scroll-mt-24 py-16 sm:py-24 relative bg-slate-50/75 dark:bg-[#090D18] border-y border-slate-200/80 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-[#F5C451]/10 border border-amber-200 dark:border-[#F5C451]/30 text-amber-800 dark:text-[#F5C451] text-[11px] font-extrabold uppercase tracking-wider">
              <Trophy className="w-3.5 h-3.5" />
              <span>Real-Time Student Pulse</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Live Podium &amp; Trending Mocks
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
              Verified cumulative mock scores and most-practised papers computed live from submitted student attempts.
            </p>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-testid="live-community-skeleton">
            {[0, 1].map((cardIdx) => (
              <div
                key={cardIdx}
                className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-[#0D1426]/85 p-6 sm:p-7 min-h-[460px] animate-pulse space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-slate-200 dark:bg-white/10" />
                    <div className="space-y-2">
                      <div className="w-40 h-4 rounded bg-slate-200 dark:bg-white/10" />
                      <div className="w-28 h-3 rounded bg-slate-100 dark:bg-white/5" />
                    </div>
                  </div>
                  <div className="w-14 h-6 rounded-full bg-slate-200 dark:bg-white/10" />
                </div>
                <div className="h-56 rounded-2xl bg-slate-100 dark:bg-white/5" />
                <div className="space-y-3">
                  <div className="h-12 rounded-2xl bg-slate-100 dark:bg-white/5" />
                  <div className="h-12 rounded-2xl bg-slate-100 dark:bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* LEFT CARD: TOP PERFORMERS RIGHT NOW */}
            <Tilt3DCard
              maxTilt={4}
              perspective={1200}
              className="rounded-3xl border border-slate-200/90 dark:border-[#F5C451]/25 bg-white/95 dark:bg-[#0D1426]/85 backdrop-blur-xl p-5 sm:p-7 shadow-xl flex flex-col justify-between gap-6 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-44 bg-[#F5C451]/10 blur-3xl rounded-full hidden dark:block"
              />

              <div className="space-y-6 relative z-10">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-[#F5C451] flex items-center justify-center shrink-0">
                      <Crown className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                        Top Performers Right Now
                      </h3>
                      <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                        Ranked by cumulative mock marks
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/30 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live</span>
                  </span>
                </div>

                {/* Inner Podium Stage (#2 Left, #1 Center, #3 Right) */}
                <div
                  data-testid="podium-stage"
                  className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-[#080D1B]/90 px-2.5 sm:px-5 pt-7 pb-3"
                >
                  <div className="grid grid-cols-3 gap-2 sm:gap-3.5 items-end">
                    {podiumSlots.map(({ rankNum, student }) => {
                      const isFirst = rankNum === 1;
                      const isSecond = rankNum === 2;

                      const pedestalHeight = isFirst ? 'h-24 sm:h-28' : isSecond ? 'h-16 sm:h-20' : 'h-12 sm:h-16';
                      const pedestalTheme = isFirst
                        ? 'bg-gradient-to-b from-amber-300/90 via-amber-500/85 to-amber-700/90 dark:from-[#F5C451]/35 dark:via-[#D99B26]/25 dark:to-[#78530E]/30 border-t-2 border-t-[#F5C451] text-slate-950 dark:text-[#F5C451] shadow-[0_-8px_24px_-6px_rgba(245,196,81,0.4)]'
                        : isSecond
                        ? 'bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400/90 dark:from-slate-400/25 dark:via-slate-600/20 dark:to-slate-800/30 border-t-2 border-t-slate-300 dark:border-t-slate-400 text-slate-800 dark:text-slate-200'
                        : 'bg-gradient-to-b from-orange-200 via-amber-700/35 to-amber-900/40 dark:from-orange-400/25 dark:via-amber-800/20 dark:to-amber-950/30 border-t-2 border-t-orange-400 dark:border-t-orange-400/80 text-orange-950 dark:text-orange-300';

                      const avatarRing = isFirst
                        ? 'ring-2 ring-[#F5C451] bg-gradient-to-br from-amber-500/30 to-yellow-600/20 text-amber-800 dark:text-[#F5C451] shadow-[0_0_22px_rgba(245,196,81,0.45)]'
                        : isSecond
                        ? 'ring-2 ring-slate-300 dark:ring-slate-400 bg-slate-200/80 dark:bg-slate-700/40 text-slate-800 dark:text-slate-100'
                        : 'ring-2 ring-orange-400/80 bg-orange-100 dark:bg-orange-900/35 text-orange-800 dark:text-orange-300';

                      const marksPillTheme = isFirst
                        ? 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-[#F5C451]/15 dark:text-[#F5C451] dark:border-[#F5C451]/40'
                        : isSecond
                        ? 'bg-slate-200/80 text-slate-800 border-slate-300 dark:bg-slate-400/15 dark:text-slate-200 dark:border-slate-500/40'
                        : 'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/40';

                      if (!student) {
                        return (
                          <div
                            key={rankNum}
                            data-testid={`podium-slot-${rankNum}`}
                            className="flex flex-col items-center text-center min-w-0 space-y-2"
                          >
                            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-dashed border-slate-300 dark:border-white/20 bg-white/70 dark:bg-white/[0.03] flex items-center justify-center text-xs font-black text-slate-400 dark:text-zinc-500">
                              #{rankNum}
                            </div>
                            <div className="space-y-0.5 px-1 w-full">
                              <p className="text-xs font-bold text-slate-600 dark:text-zinc-300 truncate">
                                Open Spot
                              </p>
                              <p className="text-[10px] text-slate-400 dark:text-zinc-500 leading-tight">
                                Attempt a test to claim #{rankNum}
                              </p>
                            </div>
                            <div
                              className={`w-full ${pedestalHeight} rounded-t-2xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-100/70 dark:bg-white/[0.02] flex items-center justify-center text-lg sm:text-xl font-black text-slate-400 dark:text-zinc-600`}
                            >
                              {rankNum}
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={rankNum}
                          data-testid={`podium-slot-${rankNum}`}
                          className="flex flex-col items-center text-center min-w-0 space-y-1.5"
                        >
                          {/* Circular Geometric Monogram Avatar (+ Floating Crown on #1) */}
                          <div className="relative flex flex-col items-center">
                            {isFirst && (
                              <span
                                aria-hidden="true"
                                className="-mb-1.5 z-10 w-6 h-6 rounded-full bg-[#0D1426] border border-[#F5C451]/60 flex items-center justify-center text-[#F5C451] shadow-md"
                              >
                                <Crown className="w-3.5 h-3.5" />
                              </span>
                            )}
                            <div
                              className={`${isFirst ? 'w-12 h-12 sm:w-16 sm:h-16 text-sm sm:text-base' : 'w-11 h-11 sm:w-14 sm:h-14 text-xs sm:text-sm'} rounded-full font-black flex items-center justify-center tracking-wider ${avatarRing}`}
                            >
                              {student.initials}
                            </div>
                          </div>

                          <p
                            title={student.display_name}
                            className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate w-full px-1"
                          >
                            {student.display_name}
                          </p>

                          <span className={`px-2 py-0.5 rounded-full border text-[10px] sm:text-[11px] font-extrabold tabular-nums ${marksPillTheme}`}>
                            {student.total_marks.toLocaleString()} marks
                          </span>

                          <div className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 text-[10px] font-bold">
                            <span className="text-slate-500 dark:text-zinc-400">
                              {student.tests_count} {student.tests_count === 1 ? 'test' : 'tests'}
                            </span>
                            <span className="hidden sm:inline text-slate-400">·</span>
                            <span className="text-emerald-600 dark:text-emerald-400">
                              {student.avg_accuracy_pct}% avg
                            </span>
                          </div>

                          {/* Metallic Pedestal */}
                          <div
                            className={`w-full ${pedestalHeight} rounded-t-2xl flex items-center justify-center text-xl sm:text-2xl font-black ${pedestalTheme}`}
                          >
                            {rankNum}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {topStudents.length === 0 && (
                    <div className="pt-4 text-center">
                      <button
                        type="button"
                        onClick={() => navigateTo('#/schedule?series=parth')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-950 dark:bg-[#F5C451] text-white dark:text-[#080B14] font-extrabold text-xs shadow-sm hover:opacity-90 transition-opacity"
                      >
                        <span>Take a mock test to claim #1</span>
                        <span>→</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Ranks #4 & #5 (Rendered ONLY when real rows exist) */}
                {restStudents.length > 0 && (
                  <div className="space-y-2.5" data-testid="podium-runners-up">
                    {restStudents.map((student) => {
                      const ratioPct =
                        top1Marks > 0 && student.total_marks > 0
                          ? Math.min(100, Math.max(0, Math.round((student.total_marks / top1Marks) * 100)))
                          : 0;
                      return (
                        <div
                          key={student.rank}
                          data-testid={`podium-row-${student.rank}`}
                          className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/75 dark:bg-white/[0.03] px-3.5 py-2.5 flex items-center gap-3"
                        >
                          <span className="w-5 text-center text-xs font-black text-slate-400 dark:text-zinc-500 shrink-0 tabular-nums">
                            {student.rank}
                          </span>

                          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-white/10 border border-slate-300 dark:border-white/15 flex items-center justify-center text-[11px] font-black text-slate-700 dark:text-zinc-200 shrink-0">
                            {student.initials}
                          </div>

                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                                {student.display_name}
                              </span>
                              <span className="text-[11px] text-slate-500 dark:text-zinc-400 shrink-0 tabular-nums">
                                {student.tests_count} {student.tests_count === 1 ? 'test' : 'tests'} · {student.avg_accuracy_pct}% avg
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-[#F5C451] transition-[width] duration-700 ease-out"
                                style={{ width: `${ratioPct}%` }}
                              />
                            </div>
                          </div>

                          <div className="text-right shrink-0 pl-1">
                            <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white tabular-nums">
                              {student.total_marks.toLocaleString()}
                            </p>
                            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                              marks
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Card Footer Link */}
              <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between relative z-10">
                <button
                  type="button"
                  data-testid="live-community-leaderboard-link"
                  onClick={() => navigateTo('#/leaderboard')}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-[#F5C451] hover:opacity-80 transition-opacity"
                >
                  <span>See the full leaderboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Tilt3DCard>

            {/* RIGHT CARD: MOST ATTEMPTED TESTS */}
            <Tilt3DCard
              maxTilt={4}
              perspective={1200}
              className="rounded-3xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#0D1426]/85 backdrop-blur-xl p-5 sm:p-7 shadow-xl flex flex-col justify-between gap-6 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-8 w-72 h-44 bg-rose-500/10 blur-3xl rounded-full hidden dark:block"
              />

              <div className="space-y-5 relative z-10">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                      <Flame className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                        Most Attempted Tests
                      </h3>
                      <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                        Where aspirants practise the most
                      </p>
                    </div>
                  </div>
                </div>

                {/* Top 5 List */}
                <div className="space-y-3" data-testid="most-attempted-tests-list">
                  {displayTests.map((item) => {
                    const resolved = resolveCommunityTestMeta(item.test_id);
                    const isTop1 = item.rank === 1;
                    const barPct =
                      item.attempts_count > 0 && maxAttempts > 0
                        ? Math.max(8, Math.round((item.attempts_count / maxAttempts) * 100))
                        : 0;

                    return (
                      <button
                        key={item.test_id}
                        type="button"
                        data-testid={`popular-test-row-${item.rank}`}
                        onClick={() => navigateTo(resolved.scheduleHash)}
                        className="w-full text-left rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/75 dark:bg-white/[0.03] hover:bg-slate-100/90 dark:hover:bg-white/[0.06] hover:border-slate-300 dark:hover:border-white/25 p-3.5 transition-all flex items-center gap-3 group"
                      >
                        <span
                          className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${
                            isTop1
                              ? 'bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-sm'
                              : 'bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-zinc-300'
                          }`}
                        >
                          {item.rank}
                        </span>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${resolved.series.tokens.badgeCombinedClass}`}>
                                  {resolved.series.name}
                                </span>
                                {item.isEmptyFallback && (
                                  <span className="text-[10px] font-bold text-[#F5C451] bg-amber-950/30 dark:bg-[#F5C451]/10 px-2 py-0.5 rounded-full">
                                    Be the first →
                                  </span>
                                )}
                              </div>
                              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-indigo-600 dark:group-hover:text-[#F5C451] transition-colors">
                                {resolved.title}
                              </p>
                            </div>

                            <div className="text-right shrink-0 pl-1">
                              <p className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                                {item.attempts_count.toLocaleString()}
                              </p>
                              <p className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">
                                {item.attempts_count === 1 ? 'attempt' : 'attempts'}
                              </p>
                            </div>
                          </div>

                          <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-[#F5C451] transition-[width] duration-700 ease-out"
                              style={{ width: `${barPct}%` }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Card Footer Footnote */}
              <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500 dark:text-zinc-400 relative z-10">
                <span>
                  Official submitted attempts · Live leaderboard stats (Admin excluded)
                  {updatedMonthYear ? ` · ${updatedMonthYear}` : '.'}
                </span>
              </div>
            </Tilt3DCard>
          </div>
        )}
      </div>
    </section>
  );
};
