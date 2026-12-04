import React from 'react';
import { QuestionBenchmarkMetrics } from '../../services/benchmarkService';

export interface QuestionCrowdBenchmarkBarProps {
  benchmark?: QuestionBenchmarkMetrics | null;
  totalStudents: number;
  studentTimeSec: number;
  studentStatus: 'correct' | 'partial' | 'incorrect' | 'unattempted' | string;
}

function formatDurationCompact(sec: number): string {
  const s = Math.max(0, Math.round(sec || 0));
  if (s === 0) return '0s';
  if (s < 60) return `${s}s`;
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return rem > 0 ? `${mins}m ${rem}s` : `${mins}m`;
}

export const QuestionCrowdBenchmarkBar: React.FC<QuestionCrowdBenchmarkBarProps> = ({
  benchmark,
  totalStudents,
  studentTimeSec,
  studentStatus,
}) => {
  if (!benchmark || totalStudents <= 0) return null;

  const correctPct = Math.max(0, Math.min(100, Number(benchmark.correct_pct || 0)));
  const attemptedPct =
    totalStudents > 0 ? Math.round((benchmark.attempted_count / totalStudents) * 100) : 0;
  const avgTimeSec = Math.max(0, Number(benchmark.avg_time_sec || 0));
  const correctAvgTimeSec = Math.max(0, Number(benchmark.correct_avg_time_sec || 0));
  const myTime = Math.max(0, Math.round(studentTimeSec || 0));

  const diffTag =
    correctPct >= 65
      ? {
          label: 'Easy / Must-Score',
          cls: 'bg-emerald-500/15 text-emerald-700 dark:text-[#10B981] border-emerald-500/30',
          bar: 'bg-emerald-500',
        }
      : correctPct >= 30
      ? {
          label: 'Moderate',
          cls: 'bg-cyan-500/15 text-cyan-700 dark:text-[#22D3EE] border-cyan-500/30',
          bar: 'bg-cyan-500',
        }
      : {
          label: 'Tough / Rank-Decider',
          cls: 'bg-violet-500/15 text-violet-700 dark:text-[#F5C451] border-violet-500/30 dark:border-amber-400/30',
          bar: 'bg-violet-500 dark:bg-[#F5C451]',
        };

  const missedEasyCallout =
    (studentStatus === 'incorrect' || studentStatus === 'unattempted') && correctPct >= 60;
  const rankDeciderSolvedCallout = studentStatus === 'correct' && correctPct < 30;

  let timeDeltaPill: { label: string; cls: string } = {
    label: myTime === 0 ? 'Skipped' : 'On pace',
    cls: 'bg-cyan-500/15 text-cyan-700 dark:text-[#22D3EE]',
  };
  if (myTime > 0 && avgTimeSec > 0) {
    const diff = myTime - avgTimeSec;
    if (myTime > avgTimeSec * 1.25 && diff >= 5) {
      timeDeltaPill = {
        label: `+${formatDurationCompact(diff)} slower than avg`,
        cls: 'bg-rose-500/15 text-rose-700 dark:text-[#FB7185]',
      };
    } else if (myTime < avgTimeSec * 0.85 && Math.abs(diff) >= 5) {
      timeDeltaPill = {
        label: `${formatDurationCompact(Math.abs(diff))} faster than avg`,
        cls: 'bg-emerald-500/15 text-emerald-700 dark:text-[#10B981]',
      };
    }
  }

  return (
    <div className="rounded-2xl p-3.5 sm:p-4 bg-slate-50/95 dark:bg-[#0D1426]/85 border border-slate-200/80 dark:border-white/10 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            👥 Crowd Benchmarks
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-300">
            {totalStudents < 5 ? `Early Benchmark (${totalStudents})` : `Based on ${totalStudents} students`}
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${diffTag.cls}`}>
            {diffTag.label}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {missedEasyCallout && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-rose-500/15 text-rose-700 dark:text-[#FB7185] border border-rose-500/30">
              ⚠️ Missed Easy Question
            </span>
          )}
          {rankDeciderSolvedCallout && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-400/20 text-amber-800 dark:text-[#F5C451] border border-amber-400/40">
              🏆 Rank-Decider Solved!
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {/* Stat 1: Crowd Accuracy */}
        <div className="p-3 rounded-xl bg-white dark:bg-[#060913]/60 border border-slate-200/70 dark:border-white/10 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-slate-900 dark:text-white">
              {correctPct}% of students got this right
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Attempted by {attemptedPct}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${diffTag.bar}`}
              style={{ width: `${Math.max(4, correctPct)}%` }}
            />
          </div>
        </div>

        {/* Stat 2: Time Benchmark */}
        <div className="p-3 rounded-xl bg-white dark:bg-[#060913]/60 border border-slate-200/70 dark:border-white/10 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono">
              <span className="text-slate-500 dark:text-slate-400">Your Time:</span>
              <strong className="text-slate-900 dark:text-white">
                {myTime === 0 ? '0s · Skipped' : formatDurationCompact(myTime)}
              </strong>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <span className="text-slate-500 dark:text-slate-400">Crowd Avg:</span>
              <strong
                className="text-cyan-700 dark:text-[#22D3EE]"
                title={correctAvgTimeSec > 0 ? `Correct Avg: ${formatDurationCompact(correctAvgTimeSec)}` : undefined}
              >
                {avgTimeSec > 0 ? formatDurationCompact(avgTimeSec) : '—'}
              </strong>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${timeDeltaPill.cls}`}>
              {timeDeltaPill.label}
            </span>
          </div>
          {correctAvgTimeSec > 0 && (
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              Top solvers average (Correct Avg): {formatDurationCompact(correctAvgTimeSec)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
