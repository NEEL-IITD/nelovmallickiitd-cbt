import React, { useState, useMemo, useEffect } from 'react';
import {
  computeScoreCollegePrediction,
  loadPredictorPrefs,
  savePredictorPrefs,
  PredictorCategoryKey,
  PredictorQuotaKey,
} from '../../utils/scoreCollegePredictor';

export interface ScoreCollegePredictorCardProps {
  score: number;
  maxMarks: number;
  examType?: string;
  onNavigateCutoffs?: (urlWithQuery: string) => void;
}

const CATEGORY_OPTIONS: { key: PredictorCategoryKey; label: string }[] = [
  { key: 'general', label: 'General (UR)' },
  { key: 'ews', label: 'Gen-EWS' },
  { key: 'obc', label: 'OBC-NCL' },
  { key: 'sc', label: 'SC' },
  { key: 'st', label: 'ST' },
];

const QUOTA_OPTIONS: { key: PredictorQuotaKey; label: string }[] = [
  { key: 'OS', label: 'Other State (OS) / AI' },
  { key: 'HS', label: 'Home State (HS)' },
];

export const ScoreCollegePredictorCard: React.FC<ScoreCollegePredictorCardProps> = ({
  score,
  maxMarks,
  examType,
  onNavigateCutoffs,
}) => {
  const initialPrefs = useMemo(() => loadPredictorPrefs(), []);
  const [category, setCategory] = useState<PredictorCategoryKey>(initialPrefs.category);
  const [quota, setQuota] = useState<PredictorQuotaKey>(initialPrefs.quota);
  const [collegeTab, setCollegeTab] = useState<'within' | 'next_jump'>('within');

  useEffect(() => {
    savePredictorPrefs({ category, quota });
  }, [category, quota]);

  const prediction = useMemo(
    () =>
      computeScoreCollegePrediction({
        score,
        maxMarks,
        examType,
        category,
        quota,
      }),
    [score, maxMarks, examType, category, quota]
  );

  const displayedColleges =
    collegeTab === 'within' ? prediction.withinRangeColleges : prediction.nextJumpColleges;

  const handleOpenFullCutoffs = () => {
    const dest = `#/cut-offs-ranks?score=${encodeURIComponent(Math.round(score))}&category=${encodeURIComponent(category)}`;
    if (onNavigateCutoffs) {
      onNavigateCutoffs(dest);
    } else {
      window.location.hash = dest;
    }
  };

  return (
    <section
      aria-label="Live Score to Percentile and College Predictor"
      className="rounded-3xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#0D1426]/90 backdrop-blur-xl p-5 sm:p-8 shadow-xl shadow-slate-200/50 dark:shadow-black/50 space-y-6 transition-colors duration-200"
    >
      {/* Card Header + Category/Quota Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400/15 text-amber-700 dark:text-[#F5C451] border border-amber-400/30">
              Live Predictor
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {prediction.examMode === 'jee-advanced' ? 'JEE Advanced & IIT JoSAA Model' : 'NTA 2026 & JoSAA / CSAB Reference Model'}
            </span>
          </div>
          <h3 className="text-lg sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            Score → Percentile → College Predictor
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-2.5">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#060913]/80 border border-slate-200/80 dark:border-white/10">
            {CATEGORY_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setCategory(opt.key)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  category === opt.key
                    ? 'bg-slate-900 text-white dark:bg-[#F5C451] dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Quota Selector */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#060913]/80 border border-slate-200/80 dark:border-white/10">
            {QUOTA_OPTIONS.map((qOpt) => (
              <button
                key={qOpt.key}
                type="button"
                onClick={() => setQuota(qOpt.key)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  quota === qOpt.key
                    ? 'bg-cyan-600 text-white dark:bg-[#22D3EE] dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {qOpt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Core Projection KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl p-4 sm:p-5 bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {prediction.examMode === 'jee-advanced' ? 'Exam Percentage' : 'Estimated JEE Main Percentile'}
          </span>
          <div className="text-2xl sm:text-3xl font-black font-mono text-amber-600 dark:text-[#F5C451] tracking-tight">
            {prediction.percentileRangeDisplay}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Based on {prediction.rawScore} / {prediction.maxMarks} marks
          </p>
        </div>

        <div className="rounded-2xl p-4 sm:p-5 bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Estimated All-India Rank (CRL)
          </span>
          <div className="text-2xl sm:text-3xl font-black font-mono text-cyan-700 dark:text-[#22D3EE] tracking-tight">
            {prediction.airRangeDisplay}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Quota: {quota === 'HS' ? 'Home State (HS)' : 'Other State (OS) / All-India'}
          </p>
        </div>

        <div
          className={`rounded-2xl p-4 sm:p-5 border space-y-2 ${
            prediction.cutoffStatus === 'qualified'
              ? 'bg-emerald-50/80 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30'
              : 'bg-amber-50/80 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30'
          }`}
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {prediction.examMode === 'jee-advanced' ? 'IIT Qualifying Bar' : 'JEE Advanced Eligibility'}
          </span>
          <div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-extrabold ${
                prediction.cutoffStatus === 'qualified'
                  ? 'bg-emerald-600 text-white dark:bg-[#10B981] dark:text-slate-950'
                  : 'bg-amber-500 text-white dark:bg-[#F5C451] dark:text-slate-950'
              }`}
            >
              <span>{prediction.cutoffStatus === 'qualified' ? '✓' : '↑'}</span>
              <span>{prediction.cutoffHeadline}</span>
            </span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-300">{prediction.cutoffDetail}</p>
        </div>
      </div>

      {/* Next Milestone Motivation Pill */}
      <div className="rounded-2xl p-3.5 sm:p-4 bg-gradient-to-r from-indigo-50 via-cyan-50/70 to-amber-50/70 dark:from-indigo-950/50 dark:via-cyan-950/30 dark:to-amber-950/20 border border-indigo-200/70 dark:border-cyan-400/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-bold text-slate-800 dark:text-slate-100">
          <span className="text-base">🚀</span>
          <span>{prediction.nextMilestoneText}</span>
        </div>
        <button
          type="button"
          onClick={handleOpenFullCutoffs}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/20 text-white text-xs font-extrabold transition-all shrink-0 border border-transparent dark:border-white/15"
        >
          <span>Open Full Cut-Offs &amp; 3D Analysis</span>
          <span>→</span>
        </button>
      </div>

      {/* Colleges & Branches in Current Score Range */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              Colleges &amp; Branches in Your Score Range
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Filtered directly from verified JoSAA &amp; CSAB closing ranks for your category &amp; quota
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#060913]/80 border border-slate-200/80 dark:border-white/10 w-fit">
            <button
              type="button"
              onClick={() => setCollegeTab('within')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                collegeTab === 'within'
                  ? 'bg-emerald-600 text-white dark:bg-[#10B981] dark:text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Within Current Range ({prediction.withinRangeColleges.length})
            </button>
            <button
              type="button"
              onClick={() => setCollegeTab('next_jump')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                collegeTab === 'next_jump'
                  ? 'bg-amber-500 text-white dark:bg-[#F5C451] dark:text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Next Jump (+15–25 Marks) ({prediction.nextJumpColleges.length})
            </button>
          </div>
        </div>

        {displayedColleges.length === 0 ? (
          <div className="rounded-2xl p-5 bg-slate-50 dark:bg-white/[0.03] border border-dashed border-slate-300 dark:border-white/15 space-y-2 text-xs">
            <div className="font-extrabold text-amber-700 dark:text-[#F5C451] flex items-center gap-1.5">
              <span>🧭</span>
              <span>Target Cutoff Roadmap</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {collegeTab === 'within' && prediction.targetRoadmapText
                ? prediction.targetRoadmapText
                : collegeTab === 'next_jump'
                ? 'Your current score already places you inside the top closing rank bracket or an adjacent range — aim +15–25 marks higher in the next PTM to widen branch choices.'
                : 'No additional upgrades found in this exact narrow rank step — check the full JoSAA/CSAB table for more branch preferences.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {displayedColleges.map((col, idx) => (
              <div
                key={`${col.institute}-${col.branch}-${col.quota}-${idx}`}
                className="rounded-2xl p-4 bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 hover:border-cyan-400/50 transition-all space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                      col.instituteType === 'IIT'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-[#F5C451]'
                        : col.instituteType === 'NIT'
                        ? 'bg-cyan-500/15 text-cyan-700 dark:text-[#22D3EE]'
                        : col.instituteType === 'IIIT'
                        ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                        : 'bg-emerald-500/15 text-emerald-700 dark:text-[#10B981]'
                    }`}
                  >
                    {col.instituteType}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">
                    {col.quota} · {col.roundSource}
                  </span>
                </div>
                <div>
                  <h5 className="font-extrabold text-sm text-slate-900 dark:text-white leading-snug">
                    {col.institute}
                  </h5>
                  <p className="text-xs font-semibold text-indigo-700 dark:text-cyan-300">{col.branch}</p>
                </div>
                <div className="pt-1 border-t border-slate-200/60 dark:border-white/10 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400">Closing Rank:</span>
                  <span className="font-mono font-black text-slate-900 dark:text-[#F5C451]">
                    {col.closingDisplay}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 italic border-t border-slate-200/80 dark:border-white/10 pt-3">
        * Indicative shift-dependent estimate from official NTA &amp; JoSAA reference data. Actual percentiles vary with shift difficulty.
      </p>
    </section>
  );
};
