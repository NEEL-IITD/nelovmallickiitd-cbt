import React, { useState } from 'react';
import {
  ExamCalendarEntry,
  SEASON_MONTHS,
  getDaysRemaining,
} from '../../data/examCalendar2027';
import { ExamLogoBadge } from './ExamLogos';

interface ExamDiagramsProps {
  exams: ExamCalendarEntry[];
  onJumpToExam: (examId: string) => void;
}

const PORTFOLIO_TIERS = [
  {
    step: '01',
    title: 'Core National Targets',
    subtitle: 'Must-Take Baseline Ranks',
    accent: '#22D3EE',
    badge: 'Tier 1 · All-India',
    ids: ['jee-main-2027', 'jee-advanced-2027'],
    takeaway: 'Every JEE aspirant sits Session 1 & Session 2 of JEE Main to lock NIT/IIIT/GFTI + JEE Advanced eligibility.',
  },
  {
    step: '02',
    title: 'High-Value Private / Deemed',
    subtitle: 'Top Tier Autonomous Options',
    accent: '#8B5CF6',
    badge: 'Tier 2 · Parallel Safety',
    ids: ['bitsat-2027', 'iiith-ugee-2027', 'iiith-jee-2027', 'viteee-2027', 'met-manipal-2027', 'srmjeee-2027', 'aeee-2027', 'kiitee-2027'],
    takeaway: 'Apply selectively to BITSAT, IIITH UGEE, VITEEE & Manipal MET before deadlines lock out in March–April.',
  },
  {
    step: '03',
    title: 'Home-State / State Quota',
    subtitle: 'High ROI State CET Seats',
    accent: '#F59E0B',
    badge: 'Tier 3 · Regional',
    ids: ['mht-cet-2027', 'wbjee-2027', 'comedk-2027', 'kcet-2027', 'keam-2027', 'gujcet-2027', 'ap-eapcet-2027', 'tg-eapcet-2027', 'ojee-2027'],
    takeaway: 'Strong home-state CET ranks unlock premier autonomous colleges (COEP, VJTI, Jadavpur, RVCE, CET Trivandrum).',
  },
  {
    step: '04',
    title: 'Pure Science & Allied Tracks',
    subtitle: 'Research & Interdisciplinary',
    accent: '#10B981',
    badge: 'Tier 4 · Research',
    ids: ['iiser-iat-2027', 'nest-2027', 'isi-2027', 'cuet-ug-2027', 'nata-2027'],
    takeaway: 'Ideal for students aiming at IISc / IISERs, NISER, ISI B.Stat/B.Math, Central Universities, or Architecture.',
  },
];

export const ExamDiagrams: React.FC<ExamDiagramsProps> = ({ exams, onJumpToExam }) => {
  const [activeExamId, setActiveExamId] = useState<string>('jee-main-2027');
  const [activeTierFilter, setActiveTierFilter] = useState<'all' | 'core-national' | 'private-deemed' | 'state-quota' | 'science-research'>('all');

  const ganttExams = exams.filter((e) => {
    if (e.id === 'neet-ug-2027') return false;
    if (activeTierFilter === 'all') return true;
    return e.tier === activeTierFilter;
  });

  const inspectedExam = exams.find((e) => e.id === activeExamId) || exams[0];
  const inspectedDaysLeft = inspectedExam?.primaryDateISO ? getDaysRemaining(inspectedExam.primaryDateISO) : null;

  return (
    <section aria-label="Interactive Exam Season Visuals" className="space-y-8">
      {/* DIAGRAM 1: Interactive 2026–27 Season Roadmap (Oct 2026 → Aug 2027) */}
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0E1529]/85 backdrop-blur-xl p-5 sm:p-7 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Visual Roadmap · Interactive Season Gantt
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              2026–27 Entrance Exam Season Map (Oct &apos;26 → Aug &apos;27)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Click any exam track below to inspect registration bars, exam windows, live countdowns, or jump straight to its official portal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All Tracks' },
              { id: 'core-national', label: 'National' },
              { id: 'private-deemed', label: 'University' },
              { id: 'state-quota', label: 'State CETs' },
              { id: 'science-research', label: 'Science' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setActiveTierFilter(pill.id as typeof activeTierFilter)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTierFilter === pill.id
                    ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950 shadow-sm'
                    : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Legend Strip */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-4 pb-3 border-b border-slate-200/80 dark:border-white/10">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-2 rounded-full bg-emerald-500/80 inline-block" />
            Registration / Form Window
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-2 rounded-full bg-amber-400 inline-block" />
            Exam Dates Window
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-2 rounded-full bg-violet-500/80 inline-block" />
            Counselling Zone (Jun–Aug &apos;27)
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Interactive Scrollable Gantt Matrix */}
          <div className="xl:col-span-8 overflow-x-auto pb-2">
            <div className="min-w-[680px]">
              {/* Month Header */}
              <div className="grid grid-cols-12 items-center text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 pl-36">
                {SEASON_MONTHS.map((m, idx) => (
                  <div
                    key={m}
                    className={`text-center py-1 rounded ${
                      idx >= 8 ? 'text-violet-600 dark:text-violet-400 font-bold' : ''
                    }`}
                  >
                    {m}
                  </div>
                ))}
                <div className="text-center py-1 text-violet-600 dark:text-violet-400 font-bold">CAP</div>
              </div>

              {/* Exam Gantt Rows */}
              <div className="space-y-1.5 max-h-[410px] overflow-y-auto pr-1">
                {ganttExams.map((item) => {
                  const totalCols = 11;
                  const regLeft = item.ganttRegStartIdx !== undefined ? Math.max(0, (item.ganttRegStartIdx / totalCols) * 100) : null;
                  const regWidth =
                    item.ganttRegStartIdx !== undefined && item.ganttRegEndIdx !== undefined
                      ? Math.max(3, ((item.ganttRegEndIdx - item.ganttRegStartIdx) / totalCols) * 100)
                      : null;
                  const exLeft = Math.max(0, Math.min(96, (item.ganttExamStartIdx / totalCols) * 100));
                  const exEnd = item.ganttExamEndIdx ?? item.ganttExamStartIdx + 0.3;
                  const exWidth = Math.max(2.6, ((exEnd - item.ganttExamStartIdx) / totalCols) * 100);
                  const isSelected = activeExamId === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveExamId(item.id)}
                      onMouseEnter={() => setActiveExamId(item.id)}
                      className={`w-full flex items-center text-left rounded-xl px-2.5 py-1.5 transition-all border ${
                        isSelected
                          ? 'bg-cyan-50/90 dark:bg-cyan-950/35 border-cyan-400/60 dark:border-cyan-400/50 shadow-sm'
                          : 'bg-slate-50/70 dark:bg-white/[0.02] border-transparent hover:border-slate-200 dark:hover:border-white/10'
                      }`}
                    >
                      <div className="w-36 shrink-0 pr-2 flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: item.accentHex }}
                        />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                          {item.shortName}
                        </span>
                      </div>

                      <div className="flex-1 relative h-6 rounded-lg bg-slate-200/70 dark:bg-white/5 overflow-hidden">
                        {/* Subtle Counselling Zone Shade (Jun-Aug) */}
                        <div
                          className="absolute top-0 bottom-0 right-0 bg-violet-500/10 border-l border-violet-400/20 pointer-events-none"
                          style={{ left: '72.7%' }}
                        />

                        {/* Registration Bar (Emerald / Open status glow) */}
                        {regLeft !== null && regWidth !== null && (
                          <div
                            className="absolute top-1.5 bottom-1.5 rounded-full opacity-75 transition-all"
                            style={{
                              left: `${regLeft}%`,
                              width: `${Math.min(100 - regLeft, regWidth)}%`,
                              background:
                                item.statusType === 'open'
                                  ? 'linear-gradient(90deg, #10B981, #34D399)'
                                  : 'linear-gradient(90deg, rgba(16,185,129,0.5), rgba(34,211,238,0.45))',
                            }}
                          />
                        )}

                        {/* Exam Window Node */}
                        <div
                          className="absolute top-1 bottom-1 rounded-full shadow-sm border border-white/40"
                          style={{
                            left: `${exLeft}%`,
                            width: `${Math.min(100 - exLeft, exWidth)}%`,
                            background: `linear-gradient(90deg, #F5C451, ${item.accentHex})`,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Inspector Card */}
          <div className="xl:col-span-4 rounded-2xl border border-slate-200 dark:border-white/15 bg-slate-50/90 dark:bg-[#080E1E]/95 p-5 space-y-4">
            {inspectedExam && (
              <>
                <div className="flex items-start gap-3">
                  <ExamLogoBadge logoKey={inspectedExam.logoKey} accentHex={inspectedExam.accentHex} size={46} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          inspectedExam.statusType === 'open'
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                            : inspectedExam.certainty === 'Expected'
                            ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                            : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30'
                        }`}
                      >
                        {inspectedExam.certainty}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                        {inspectedExam.category}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                      {inspectedExam.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {inspectedExam.conductingBody}
                    </p>
                  </div>
                </div>

                {inspectedDaysLeft !== null && inspectedDaysLeft >= 0 && (
                  <div className="rounded-xl px-3.5 py-2.5 bg-gradient-to-r from-amber-500/15 to-cyan-500/10 border border-amber-400/30 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      {inspectedExam.primaryEventLabel || 'Next Key Milestone'}
                    </span>
                    <span className="font-mono text-sm font-extrabold text-amber-600 dark:text-amber-300 tabular-nums">
                      {inspectedDaysLeft} days left
                    </span>
                  </div>
                )}

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Registration</div>
                    <div className="font-bold text-slate-800 dark:text-slate-100 mt-0.5">{inspectedExam.registrationWindow}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Exam Dates</div>
                    <div className="font-bold text-slate-800 dark:text-slate-100 mt-0.5">{inspectedExam.examDates}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {inspectedExam.updates}
                </p>

                <div className="flex flex-col sm:flex-row xl:flex-col gap-2 pt-1">
                  <a
                    href={inspectedExam.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-xs text-center shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Visit Official Website</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onJumpToExam(inspectedExam.id)}
                    className="w-full py-2 px-4 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors"
                  >
                    Jump to Full Directory Card ↓
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* DIAGRAM 2: Smart Exam Portfolio & Backup Strategy Map */}
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0E1529]/85 backdrop-blur-xl p-5 sm:p-7 shadow-xl">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-violet-400" />
            Strategic Decision Architecture · 4-Tier Safety Net
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Smart Exam Portfolio &amp; Backup Strategy Map
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-3xl">
            How top JEE rankers structure their 2026–27 application forms so one bad exam day never derails their engineering college options.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 relative">
          {PORTFOLIO_TIERS.map((tier, tIdx) => {
            const tierExams = tier.ids
              .map((id) => exams.find((e) => e.id === id))
              .filter(Boolean) as ExamCalendarEntry[];

            return (
              <div
                key={tier.step}
                className="relative rounded-2xl border border-slate-200 dark:border-white/12 bg-slate-50/80 dark:bg-[#080E1E]/90 p-4 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-lg"
                style={{ borderTopWidth: 3, borderTopColor: tier.accent }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="font-mono text-xs font-extrabold px-2 py-0.5 rounded-md"
                      style={{ backgroundColor: `${tier.accent}22`, color: tier.accent }}
                    >
                      STEP {tier.step}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {tier.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {tier.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                    {tier.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {tierExams.map((ex) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => onJumpToExam(ex.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 hover:border-cyan-400/60 text-[11px] font-bold text-slate-800 dark:text-slate-100 transition-colors"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            ex.statusType === 'open' ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'
                          }`}
                        />
                        {ex.shortName}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2">
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tier.takeaway}
                  </p>
                  {tIdx < PORTFOLIO_TIERS.length - 1 && (
                    <span className="hidden xl:inline-flex shrink-0 text-slate-400 dark:text-slate-600 font-bold text-base" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
