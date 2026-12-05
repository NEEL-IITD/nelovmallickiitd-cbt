import React, { useState, useEffect } from 'react';
import { jeeMainsTests, astraTests, karnaTests } from '../data/testsIndex';
import { studentStorage } from '../utils/studentStorage';
import { TopperSummaryItem } from '../types';
import { MockWindowBadge } from './MockWindowBadge';

interface LiveTestsSectionProps {
  onSelectTest?: (testId: string) => void;
  onOpenLeaderboard?: (testId: string) => void;
}

export const LiveTestsSection: React.FC<LiveTestsSectionProps> = ({ onSelectTest, onOpenLeaderboard }) => {
  const [activeCategory, setActiveCategory] = useState<'parth' | 'astra' | 'karna'>('parth');
  const [toppersSummaries, setToppersSummaries] = useState<TopperSummaryItem[]>([]);
  const [testConfigs, setTestConfigs] = useState<Record<string, any>>({});

  useEffect(() => {
    loadSummaries();
  }, []);

  const loadSummaries = async () => {
    try {
      const summaries = await studentStorage.getTestToppersSummary();
      setToppersSummaries(summaries);
      const configs = await studentStorage.getTestConfigs();
      setTestConfigs(configs);
    } catch (e) {
      console.warn('Could not load toppers summary in LiveTestsSection:', e);
    }
  };

  const testsList = activeCategory === 'astra' ? astraTests : activeCategory === 'karna' ? karnaTests : jeeMainsTests;

  return (
    <section id="tests" className="py-20 sm:py-28 bg-slate-50/70 dark:bg-zinc-900/40 border-y border-slate-200/80 dark:border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
            ⚡ 100% Free · PARTH · ASTRA · KARNA 2027
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-zinc-50 tracking-tight">
            Complete JEE 2027 Test Library
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-zinc-400">
            Organized into <strong>PARTH 2027</strong> (20 Part Test Mains), <strong>ASTRA 2027</strong> (20 Full Main Tests), and <strong>KARNA 2027</strong> (20 Full Adv Tests). All 100% free.
          </p>
        </div>

        {/* 3 Track Folder Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => setActiveCategory('parth')}
            className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between text-left ${
              activeCategory === 'parth'
                ? 'border-green-600 bg-white dark:bg-zinc-900 shadow-lg ring-2 ring-green-500/20'
                : 'border-slate-200 dark:border-zinc-800 bg-slate-100/60 dark:bg-zinc-800/60 hover:border-green-300'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-zinc-100">PARTH 2027</h3>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 pt-0.5">20 Part Test Mains</p>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-green-100 dark:bg-green-950/80 text-green-700 dark:text-green-400">20 Tests</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveCategory('astra')}
            className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between text-left ${
              activeCategory === 'astra'
                ? 'border-blue-600 bg-white dark:bg-zinc-900 shadow-lg ring-2 ring-blue-500/20'
                : 'border-slate-200 dark:border-zinc-800 bg-slate-100/60 dark:bg-zinc-800/60 hover:border-blue-300'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-zinc-100">ASTRA 2027</h3>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 pt-0.5">20 Full Main Slots (300 Mks)</p>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-400">20 Slots</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveCategory('karna')}
            className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between text-left ${
              activeCategory === 'karna'
                ? 'border-red-600 bg-white dark:bg-zinc-900 shadow-lg ring-2 ring-red-500/20'
                : 'border-slate-200 dark:border-zinc-800 bg-slate-100/60 dark:bg-zinc-800/60 hover:border-red-300'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-zinc-100">KARNA 2027</h3>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 pt-0.5">20 Full Adv Slots (P1 &amp; P2)</p>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-400">20 Slots</span>
          </button>
        </div>

        {/* PARTH 2027 Schedule Banner */}
        {activeCategory === 'parth' && (
          <div className="max-w-4xl mx-auto rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-green-900/90 via-slate-900/90 to-emerald-900/80 text-white border border-green-500/30 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-green-400/20 text-green-300 border border-green-400/30">
                  PARTH 2027 · 20 Part Test Mains
                </span>
                <span className="text-xs text-slate-300 font-medium">Curated by Nelov Mallick (IIT Delhi)</span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                Complete 20-Test Practice Test Mains (PTM 01–20) Schedule
              </h4>
              <p className="text-xs text-slate-300">
                Phase 1 (Nov 22) to Phase 3 (Jan 17). View detailed 3-subject syllabi or launch any live PTM paper anytime!
              </p>
            </div>
            <a
              href="#/schedule?series=parth"
              className="shrink-0 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 whitespace-nowrap"
            >
              Open PARTH Schedule →
            </a>
          </div>
        )}

        {/* Test Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testsList.map((test) => {
            const isLive = test.status === 'live' || testConfigs[test.id] === 'live';
            const summary = toppersSummaries.find((s) => s.testId === test.id);

            return (
              <div
                key={test.id}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                  isLive
                    ? 'bg-white dark:bg-[#121318] border-2 border-indigo-600 shadow-xl hover:shadow-2xl hover:-translate-y-1 ring-4 ring-indigo-500/10'
                    : 'bg-white/60 dark:bg-zinc-900/40 border border-slate-200/80 dark:border-zinc-800/80 shadow-sm opacity-90'
                }`}
              >
                <div className="space-y-4">
                  {/* Badge Row */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold px-3 py-1 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700">
                      {test.code}
                    </span>

                    <MockWindowBadge
                      isScheduled={summary?.isScheduledWindow}
                      startsAt={summary?.startsAt}
                      endsAt={summary?.endsAt}
                      windowLabel={summary?.windowLabel}
                      isLive={isLive}
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
                      {test.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-zinc-400 line-clamp-2 pt-1.5 leading-relaxed">
                      {test.description}
                    </p>
                  </div>

                  {/* Topper Mini-Strip (Who is on Top) */}
                  {isLive && summary && !summary.isLocked && summary.topperName && (
                    <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="text-sm">🏆</span>
                        <span className="font-bold text-amber-800 dark:text-amber-300 truncate">
                          Topper: {summary.topperName}
                        </span>
                      </div>
                      <div className="font-mono font-black text-amber-700 dark:text-amber-400 shrink-0 pl-2">
                        {summary.topperMarks}/{summary.maxMarks} ({summary.topperPercentile}%ile)
                      </div>
                    </div>
                  )}

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-1.5 py-3 border-y border-slate-100 dark:border-zinc-800 text-center">
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-zinc-900/60">
                      <p className="text-[10px] text-slate-400">Questions</p>
                      <p className="text-xs font-extrabold text-slate-800 dark:text-zinc-200">{test.totalQuestions}</p>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-zinc-900/60">
                      <p className="text-[10px] text-slate-400">Total Marks</p>
                      <p className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">{test.totalMarks}</p>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-zinc-900/60">
                      <p className="text-[10px] text-slate-400">Duration</p>
                      <p className="text-xs font-extrabold text-slate-800 dark:text-zinc-200">{test.durationMinutes}m</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 space-y-2">
                  {isLive ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onSelectTest ? onSelectTest(test.id) : (window.location.hash = `#/test/${test.id}`)}
                        className="w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-1.5"
                      >
                        <span>Attempt Test Free</span>
                        <span>→</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenLeaderboard ? onOpenLeaderboard(test.id) : (window.location.hash = `#/leaderboard/${test.id}`)}
                        className="w-full py-2.5 rounded-xl font-bold text-xs bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 transition-all flex items-center justify-center gap-1.5"
                      >
                        <span>🏆 View Leaderboard &amp; Toppers ({summary?.totalParticipants || 0})</span>
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full py-3 rounded-xl font-semibold text-xs border border-slate-200 dark:border-zinc-700 text-slate-400 dark:text-zinc-500 cursor-not-allowed"
                    >
                      Coming Soon · Upload Slot
                    </button>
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
