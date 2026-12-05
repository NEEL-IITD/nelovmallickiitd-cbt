// ==============================================================================
// Clean-Room Interactive 4-Step Prep Journey Stepper
// Desktop 2-col sticky 3D preview + Mobile vertical glowing timeline accordion
// Every link resolves strictly to a real portal route or homepage anchor
// ==============================================================================

import React, { useState } from 'react';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  Compass,
  PlayCircle,
  Target,
  Timer
} from 'lucide-react';
import { Tilt3DCard } from '../ui/Tilt3DCard';

export interface PrepJourneyStepperProps {
  onNavigate?: (hash: string) => void;
}

type PreviewVariant =
  | 'vaults'
  | 'lectures'
  | 'syllabi'
  | 'parth'
  | 'astra'
  | 'karna'
  | 'leaderboard'
  | 'progress'
  | 'crowd'
  | 'timesink'
  | 'examcal'
  | 'counselcal'
  | 'cutoffs';

interface SubPillItem {
  id: PreviewVariant;
  label: string;
  targetHash: string;
  fallbackHash?: string;
  previewOnlyOnClick?: boolean;
  ctaLabel: string;
  badge: string;
  headline: string;
  summary: string;
  highlights: string[];
}

interface JourneyStage {
  step: number;
  id: string;
  title: string;
  subtitle: string;
  tintClass: string;
  ringClass: string;
  pillActiveClass: string;
  iconBgClass: string;
  subPills: SubPillItem[];
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: 1,
    id: 'build-concepts',
    title: 'Build Concepts',
    subtitle: 'Strengthen fundamentals with chapterwise vaults, structured syllabi, and free video lectures.',
    tintClass: 'text-blue-600 dark:text-blue-400',
    ringClass: 'bg-blue-600 text-white shadow-[0_0_20px_-2px_rgba(37,99,235,0.65)]',
    pillActiveClass:
      'border-blue-500/80 bg-blue-50/90 text-blue-800 dark:border-blue-400/70 dark:bg-blue-950/60 dark:text-blue-200',
    iconBgClass: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
    subPills: [
      {
        id: 'vaults',
        label: 'Chapterwise Vaults',
        targetHash: '#/resources',
        ctaLabel: 'Open Chapterwise Vaults',
        badge: '83 Chapters · Free',
        headline: 'Physics (28), Chemistry (29) & Maths (26)',
        summary: 'Concise revision sheets, formula summaries, and structured chapter drills curated by Nelov Mallick (IIT Delhi).',
        highlights: ['Physics C1–C28 Vault', 'Chemistry CH1–29 Vault', 'Maths C01–C26 Vault']
      },
      {
        id: 'lectures',
        label: 'Video Lectures',
        targetHash: '#youtube-lectures',
        fallbackHash: '#/lectures',
        ctaLabel: 'Watch Free Lectures',
        badge: 'Official YouTube',
        headline: 'Chapter One-Shots & Mechanism Sessions',
        summary: 'Stream focused theory sessions and PYQ walkthroughs directly from the free lecture library.',
        highlights: ['Concept Masterclasses', 'No-Cookie Embed Player', 'Playlist Chapter Tracking']
      },
      {
        id: 'syllabi',
        label: 'Detailed Syllabi',
        targetHash: '#/schedule?series=parth',
        ctaLabel: 'Inspect Full Syllabi',
        badge: 'PTM 01–20 Mapped',
        headline: 'Three-Subject Topic Schedules Before Every Test',
        summary: 'Review exact Physics, Chemistry, and Mathematics syllabus blocks for all 20 PARTH part tests beforehand.',
        highlights: ['Block-Wise Progression', '11th + 12th Coverage', 'Zero Guesswork Planning']
      }
    ]
  },
  {
    step: 2,
    id: 'practice-mocks',
    title: 'Practice Mocks',
    subtitle: 'Attempt authentic NTA-pattern CBT tests across three color-coded tracks.',
    tintClass: 'text-green-600 dark:text-green-400',
    ringClass: 'bg-green-600 text-white shadow-[0_0_20px_-2px_rgba(22,163,74,0.65)]',
    pillActiveClass:
      'border-green-500/80 bg-green-50/90 text-green-800 dark:border-green-400/70 dark:bg-green-950/60 dark:text-green-200',
    iconBgClass: 'bg-green-500/15 text-green-600 dark:text-green-400',
    subPills: [
      {
        id: 'parth',
        label: 'PARTH 2027 (Part Tests)',
        targetHash: '#/schedule?series=parth',
        ctaLabel: 'Open PARTH 2027',
        badge: 'Green Track · 20 Tests',
        headline: 'Part-Syllabus Mastery CBT Series',
        summary: 'Build accuracy block by block with 3-hour 75-question NTA CBT papers and step-by-step KaTeX explanations.',
        highlights: ['+4 / -1 Scoring', 'Answered & Marked Evaluated', 'Auto-Submit Guard']
      },
      {
        id: 'astra',
        label: 'ASTRA 2027 (Main Full)',
        targetHash: '#/schedule?series=astra',
        ctaLabel: 'Open ASTRA 2027',
        badge: 'Blue Track · 20 Full',
        headline: 'Full-Syllabus JEE Main 300-Mark Mocks',
        summary: '20 structured 3-hour full-syllabus mock slots engineered for stamina and speed calibration.',
        highlights: ['300 Marks · 3 Hrs', 'Complete 11th + 12th', 'Percentile Prediction']
      },
      {
        id: 'karna',
        label: 'KARNA 2027 (Adv Full)',
        targetHash: '#/schedule?series=karna',
        ctaLabel: 'Open KARNA 2027',
        badge: 'Red Track · 20 Full',
        headline: 'JEE Advanced Paper 1 & Paper 2 Slots',
        summary: 'High-depth Paper 1 & Paper 2 full-syllabus mock slots featuring integer, multiple-correct, and match patterns.',
        highlights: ['Paper 1 & 2 Format', 'Partial Marking Support', 'Deep Rank Calibration']
      },
      {
        id: 'leaderboard',
        label: 'Live Leaderboard',
        targetHash: '#live-community',
        fallbackHash: '#/leaderboard',
        ctaLabel: 'View Live Leaderboard',
        badge: 'Real-Time Toppers',
        headline: 'Verified Student Standings Without Admin Skew',
        summary: 'Compare submitted mock scores across serious aspirants; admin test runs are strictly filtered out.',
        highlights: ['Highest Marks Ranked', 'Per-Paper & Overall Views', '100% Free Access']
      }
    ]
  },
  {
    step: 3,
    id: 'analyse-deeply',
    title: 'Analyse Deeply',
    subtitle: 'Uncover time traps, crowd accuracy gaps, and score-to-percentile trends.',
    tintClass: 'text-cyan-600 dark:text-cyan-400',
    ringClass: 'bg-cyan-600 text-white shadow-[0_0_20px_-2px_rgba(8,145,178,0.65)]',
    pillActiveClass:
      'border-cyan-500/80 bg-cyan-50/90 text-cyan-800 dark:border-cyan-400/70 dark:bg-cyan-950/60 dark:text-cyan-200',
    iconBgClass: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
    subPills: [
      {
        id: 'progress',
        label: 'My Progress & Results',
        targetHash: '#/progress',
        ctaLabel: 'Open My Progress',
        badge: 'Student Scorecard',
        headline: 'Full Attempt History & Instant Re-Graded Scores',
        summary: 'Track subject totals, score-to-percentile conversion, and answer reviews across every completed test.',
        highlights: ['Subject Breakdown', 'Live Answer Key Sync', 'Question Error Reports']
      },
      {
        id: 'crowd',
        label: 'Crowd Benchmarks',
        targetHash: '#/schedule?series=parth',
        previewOnlyOnClick: true,
        ctaLabel: 'Try Live Mock Benchmarks',
        badge: 'Per-Question RPC',
        headline: 'Peer % Right + Crowd Avg Time + Missed Easy Alerts',
        summary: 'Every question card shows exact peer accuracy and crowd time spent so you never leave high-solve-rate marks behind.',
        highlights: ['% Right Comparison', 'Your Time vs Crowd Avg', 'Missed Easy Filter']
      },
      {
        id: 'timesink',
        label: 'Time-Sink Detector',
        targetHash: '#/progress',
        previewOnlyOnClick: true,
        ctaLabel: 'Open My Progress Analytics',
        badge: 'Pacing Guard',
        headline: 'Catch Slow Wrong Answers (>180s) Before Exam Day',
        summary: 'Spot questions that drained heavy minutes and ended in wrong responses so you bail out cleanly in Round 1.',
        highlights: ['Per-Question Timer Log', 'Slow Wrong Flags', 'Round-1 Exit Discipline']
      }
    ]
  },
  {
    step: 4,
    id: 'target-admission',
    title: 'Target Admission',
    subtitle: 'Track official exam dates, counselling schedules, and JoSAA cutoffs.',
    tintClass: 'text-amber-600 dark:text-[#F5C451]',
    ringClass: 'bg-amber-500 dark:bg-[#F5C451] text-slate-950 shadow-[0_0_20px_-2px_rgba(245,196,81,0.65)]',
    pillActiveClass:
      'border-amber-500/80 bg-amber-50/90 text-amber-900 dark:border-[#F5C451]/70 dark:bg-[#F5C451]/15 dark:text-[#F5C451]',
    iconBgClass: 'bg-amber-500/15 text-amber-600 dark:text-[#F5C451]',
    subPills: [
      {
        id: 'examcal',
        label: 'Exam Calendar 2026–27',
        targetHash: '#/exam-calendar',
        ctaLabel: 'Open Exam Calendar',
        badge: '25 Verified Exams',
        headline: 'NTA JEE Main, JEE Adv (IITD), BITSAT & State CETs',
        summary: 'Inspect official application windows, correction dates, admit cards, and exam timelines in one hub.',
        highlights: ['JEE Main S1 · Jan 20', 'JEE Adv · May 23', 'Official Portal Links']
      },
      {
        id: 'counselcal',
        label: 'Counselling Calendar',
        targetHash: '#/counselling-calendar',
        ctaLabel: 'Open Counselling Hub',
        badge: 'JoSAA · CSAB · JAC',
        headline: '52 Milestones, Freeze/Float/Slide & Document Checklist',
        summary: 'Navigate seat allocation rounds, SAF/PAF fee matrices, and verification readiness stress-free.',
        highlights: ['JoSAA 5 Rounds', 'CSAB Special', 'Offline Checklist']
      },
      {
        id: 'cutoffs',
        label: 'Cut-Offs & Ranks',
        targetHash: '#/cut-offs-ranks',
        ctaLabel: 'Open Cut-Offs & Ranks',
        badge: '7 Interactive Charts',
        headline: '8-Year Percentiles & IIT / NIT / IIIT Closing Ranks',
        summary: 'Compare branch-wise closing ranks across rounds and inspect score-to-percentile bands backed by official archives.',
        highlights: ['JoSAA OR–CR Explorer', 'BITSAT 5-Campus Trends', 'Marks vs Percentile']
      }
    ]
  }
];

function PreviewVisualMockup({ pill }: { pill: SubPillItem }) {
  if (pill.id === 'crowd') {
    return (
      <div className="rounded-2xl border border-cyan-500/30 bg-[#080D1B] p-4 space-y-3 text-slate-100">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-cyan-300 font-bold uppercase tracking-wider">Q-Review · Peer Benchmark Preview</span>
          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-[#F5C451] font-bold text-[10px]">
            Missed Easy
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
            <p className="text-[10px] text-slate-400">Crowd % Right</p>
            <p className="text-base font-black text-emerald-400">76%</p>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
            <p className="text-[10px] text-slate-400">Crowd Avg Time</p>
            <p className="text-base font-black text-cyan-300">52s</p>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
            <p className="text-[10px] text-slate-400">Sample Time</p>
            <p className="text-base font-black text-rose-400">118s</p>
          </div>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
        </div>
        <p className="text-[11px] text-slate-400">
          Illustrative benchmark layout · Actual question metrics compute server-side via privacy-safe RPC.
        </p>
      </div>
    );
  }

  if (pill.id === 'timesink') {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-[#080D1B] p-4 space-y-3 text-slate-100">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-rose-300 font-bold uppercase tracking-wider">Time-Sink Detector · Sample Trap</span>
          <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold text-[10px]">
            Slow Wrong (&gt;180s)
          </span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between rounded-xl bg-rose-500/10 border border-rose-500/30 px-3 py-2">
            <span className="font-bold text-rose-200">Algebra · Integer Q24</span>
            <span className="font-mono text-rose-300 font-bold">246s · Wrong (-1)</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3 py-2">
            <span className="font-bold text-emerald-200">Electrostatics · MCQ Q06</span>
            <span className="font-mono text-emerald-300 font-bold">44s · Correct (+4)</span>
          </div>
        </div>
        <p className="text-[11px] text-slate-400">
          Illustrative pacing card · Flags slow wrong answers so you protect 15–25 minutes for high-yield questions.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-[#080D1B] p-4 space-y-2.5">
      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
        Included Highlights
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {pill.highlights.map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1426] px-3 py-2.5 text-xs font-bold text-slate-800 dark:text-zinc-200 flex items-center gap-1.5"
          >
            <span className="text-emerald-500">✓</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const PrepJourneyStepper: React.FC<PrepJourneyStepperProps> = ({ onNavigate }) => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activePill, setActivePill] = useState<SubPillItem>(JOURNEY_STAGES[0].subPills[0]);

  const navigateTo = (targetHash: string, fallbackHash?: string) => {
    if (targetHash.startsWith('#') && !targetHash.startsWith('#/')) {
      const targetId = targetHash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (fallbackHash) {
        if (onNavigate) onNavigate(fallbackHash);
        else window.location.hash = fallbackHash;
      }
      return;
    }
    if (onNavigate) {
      onNavigate(targetHash);
    } else {
      window.location.hash = targetHash;
      window.scrollTo(0, 0);
    }
  };

  const handlePillInteraction = (stageIdx: number, pill: SubPillItem, isClick: boolean) => {
    setActiveStageIdx(stageIdx);
    setActivePill(pill);
    if (isClick && !pill.previewOnlyOnClick) {
      navigateTo(pill.targetHash, pill.fallbackHash);
    }
  };

  const renderStageIcon = (step: number) => {
    if (step === 1) return <BookOpen className="w-4 h-4" />;
    if (step === 2) return <Target className="w-4 h-4" />;
    if (step === 3) return <Activity className="w-4 h-4" />;
    return <Award className="w-4 h-4" />;
  };

  return (
    <section
      id="prep-journey"
      data-testid="prep-journey-stepper"
      className="scroll-mt-24 py-16 sm:py-24 relative bg-white dark:bg-[#080B14]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <div className="max-w-3xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-[#F5C451]/10 border border-amber-200 dark:border-[#F5C451]/30 text-amber-800 dark:text-[#F5C451] text-[11px] font-extrabold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Structured Rank Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Your 4-Step JEE 2027 Prep Journey
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
            Hover or tap any milestone to preview the exact diagnostic tool and jump directly into that workflow.
          </p>
        </div>

        {/* 2-Column Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Vertical Connected Timeline Stepper */}
          <div className="lg:col-span-7 relative space-y-5">
            {/* Vertical Glowing Timeline Spine */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute left-[19px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-blue-500/70 via-emerald-400/60 to-[#F5C451]/75 shadow-[0_0_12px_rgba(245,196,81,0.35)]"
            />

            {JOURNEY_STAGES.map((stage, sIdx) => {
              const isStageActive = activeStageIdx === sIdx;
              return (
                <div
                  key={stage.id}
                  data-testid={`journey-step-${stage.step}`}
                  className="relative sm:pl-12"
                >
                  {/* Step Number Circular Badge on Spine */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStageIdx(sIdx);
                      setActivePill(stage.subPills[0]);
                    }}
                    className={`hidden sm:flex absolute left-0 top-5 w-10 h-10 rounded-full items-center justify-center text-xs font-black transition-transform ${stage.ringClass} ${
                      isStageActive ? 'scale-110' : 'opacity-90'
                    }`}
                    aria-label={`Step ${stage.step}: ${stage.title}`}
                  >
                    {stage.step}
                  </button>

                  <div
                    className={`rounded-3xl border p-5 sm:p-6 transition-[border-color,box-shadow] duration-200 ${
                      isStageActive
                        ? 'border-slate-300 dark:border-[#F5C451]/35 bg-white dark:bg-[#0D1426]/95 shadow-lg'
                        : 'border-slate-200/80 dark:border-white/10 bg-slate-50/75 dark:bg-[#0D1426]/55'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStageIdx(sIdx);
                        setActivePill(stage.subPills[0]);
                      }}
                      className="w-full text-left flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${stage.iconBgClass}`}>
                          {renderStageIcon(stage.step)}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-[11px] font-mono font-extrabold uppercase tracking-wider ${stage.tintClass}`}>
                              Step {stage.step}
                            </span>
                          </div>
                          <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                            {stage.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                            {stage.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="lg:hidden text-xs font-bold text-slate-400">
                        {isStageActive ? '−' : '+'}
                      </span>
                    </button>

                    {/* Sub-pills (Always shown on desktop; accordion toggled cleanly on <lg) */}
                    <div className={`${isStageActive ? 'grid' : 'hidden lg:grid'} grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4`}>
                      {stage.subPills.map((pill) => {
                        const isPillActive = activePill.id === pill.id;
                        return (
                          <button
                            key={pill.id}
                            type="button"
                            data-testid={`journey-pill-${pill.id}`}
                            onMouseEnter={() => handlePillInteraction(sIdx, pill, false)}
                            onFocus={() => handlePillInteraction(sIdx, pill, false)}
                            onClick={() => handlePillInteraction(sIdx, pill, true)}
                            className={`px-3.5 py-2.5 rounded-2xl border text-left text-xs font-bold transition-all flex items-center justify-between gap-2 ${
                              isPillActive
                                ? stage.pillActiveClass
                                : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#11192E] text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-white/25'
                            }`}
                          >
                            <span className="truncate">{pill.label}</span>
                            <span className={`shrink-0 transition-transform ${isPillActive ? 'translate-x-0.5' : 'opacity-60'}`}>
                              →
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Inline Mobile Preview inside expanded active step (<lg only) */}
                    {isStageActive && (
                      <div className="lg:hidden mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold text-slate-900 dark:text-[#F5C451]">{activePill.headline}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-zinc-200 shrink-0">
                            {activePill.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-zinc-300">{activePill.summary}</p>
                        <PreviewVisualMockup pill={activePill} />
                        <button
                          type="button"
                          onClick={() => navigateTo(activePill.targetHash, activePill.fallbackHash)}
                          className="w-full py-2.5 px-4 rounded-xl bg-slate-950 dark:bg-[#F5C451] text-white dark:text-[#080B14] font-extrabold text-xs"
                        >
                          {activePill.ctaLabel} →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Live Reactive 3D Preview Panel (Desktop lg+) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24" style={{ perspective: '1200px' }}>
            <Tilt3DCard
              maxTilt={5}
              perspective={1200}
              className="rounded-3xl border border-slate-200/90 dark:border-[#F5C451]/25 bg-white/95 dark:bg-[#0D1426]/95 backdrop-blur-xl p-6 sm:p-7 shadow-2xl space-y-5"
            >
              <div key={activePill.id} className="space-y-4 ms-hero-clip-in">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-[11px] font-mono font-bold text-slate-700 dark:text-[#F5C451]">
                    STEP 0{JOURNEY_STAGES[activeStageIdx].step} · {JOURNEY_STAGES[activeStageIdx].title.toUpperCase()}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                    {activePill.badge}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-bold">
                    {activePill.id === 'timesink' ? (
                      <Timer className="w-4 h-4 text-rose-400" />
                    ) : activePill.id === 'crowd' ? (
                      <BarChart3 className="w-4 h-4 text-cyan-400" />
                    ) : activePill.id === 'lectures' ? (
                      <PlayCircle className="w-4 h-4 text-red-500" />
                    ) : (
                      <Calendar className="w-4 h-4 text-[#F5C451]" />
                    )}
                    <span>{activePill.label}</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                    {activePill.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                    {activePill.summary}
                  </p>
                </div>

                <PreviewVisualMockup pill={activePill} />

                <button
                  type="button"
                  data-testid="journey-preview-cta"
                  onClick={() => navigateTo(activePill.targetHash, activePill.fallbackHash)}
                  className="w-full py-3.5 px-5 rounded-2xl bg-slate-950 hover:bg-slate-800 dark:bg-[#F5C451] dark:hover:bg-[#F7D070] text-white dark:text-[#080B14] font-extrabold text-xs shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>{activePill.ctaLabel}</span>
                  <span>→</span>
                </button>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
};
