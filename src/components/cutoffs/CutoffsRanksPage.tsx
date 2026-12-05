import React, { useState, useEffect, useMemo } from 'react';
import {
  CUTOFFS_OFFICIAL_PORTALS,
  JEE_MAIN_2026_HEADLINE_STATS,
  JEE_MAIN_8YR_QUALIFYING,
  JEE_MAIN_ELIGIBILITY_CRITERIA,
  JEE_MAIN_FAQS,
  JEE_ADV_8YR_TRENDS,
  JEE_ADV_MARKS_COMPARISON,
  JEE_ADV_MARKS_HISTORY_BY_YEAR,
  JEE_ADV_2025_OFFICIAL_STATS,
  JOSAA_2026_RANK_SPANS,
  IIT_BOMBAY_CSE_CATEGORY_CLOSING,
  CSAB_NIT_CSE_CATEGORY_TABLE,
  CSAB_NIT_BRANCH_BEST,
  CSAB_IIIT_GFTI_ROWS,
  BITSAT_PATTERN_2026,
  BITSAT_SCORES_BY_YEAR,
  JEE_MAIN_2026_MARKS_RANK_BANDS,
  JEE_MAIN_SCORE_TIERS,
  JEE_MAIN_29_BANDS_VERBATIM,
  JEE_ADV_MARKS_VS_RANK_EXPECTED,
} from '../../data/cutoffsAnalyticsData';
import {
  Graph1JeeMainTrend,
  Graph2JeeAdvReservationDonut,
  Graph3JeeAdvHistoryChart,
  Graph4ClosingRankDriftChart,
  Graph5RankSpanVisualizer,
  Graph6BitsatCampusChart,
  Graph7MarksPercentileCurve,
} from './CutoffsCharts';

interface CutoffsRanksPageProps {
  onNavigate: (hash: string) => void;
}

export const CutoffsRanksPage: React.FC<CutoffsRanksPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'jee-main' | 'jee-adv' | 'josaa' | 'csab' | 'bitsat' | 'marks-rank'>('jee-main');
  const [josaaTypeFilter, setJosaaTypeFilter] = useState<'All' | 'IIT' | 'NIT' | 'IIIT' | 'GFTI'>('All');
  const [josaaQuotaFilter, setJosaaQuotaFilter] = useState<'All' | 'AI' | 'OS' | 'HS'>('All');
  const [josaaSearch, setJosaaSearch] = useState<string>('');
  const [csabTypeFilter, setCsabTypeFilter] = useState<'All' | 'IIIT' | 'GFTI'>('All');
  const [csabSearch, setCsabSearch] = useState<string>('');
  const [bitsatYear, setBitsatYear] = useState<string>('2025-26');
  const [bitsatSearch, setBitsatSearch] = useState<string>('');
  const [selectedTargetBand, setSelectedTargetBand] = useState<string>('180–220');

  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      const searchStr = window.location.hash.includes('?')
        ? window.location.hash.split('?')[1]
        : window.location.search.replace(/^\?/, '');
      if (searchStr) {
        const sp = new URLSearchParams(searchStr);
        const sRaw = sp.get('score');
        if (sRaw !== null && sRaw !== '') {
          const scoreNum = Number(sRaw);
          if (Number.isFinite(scoreNum)) {
            setActiveTab('marks-rank');
            if (scoreNum >= 250) setSelectedTargetBand('250+');
            else if (scoreNum >= 180) setSelectedTargetBand('180–220');
            else if (scoreNum >= 150) setSelectedTargetBand('150–180');
            else setSelectedTargetBand('90–120');
          }
        }
      }
    } catch {}
  }, []);

  const filteredJosaaRows = useMemo(() => {
    const q = josaaSearch.trim().toLowerCase();
    return JOSAA_2026_RANK_SPANS.filter((r) => {
      if (josaaTypeFilter !== 'All' && r.instituteType !== josaaTypeFilter) return false;
      if (josaaQuotaFilter !== 'All' && !r.quota.includes(josaaQuotaFilter)) return false;
      if (q && !`${r.institute} ${r.branch} ${r.quota}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [josaaTypeFilter, josaaQuotaFilter, josaaSearch]);

  const filteredCsabRows = useMemo(() => {
    const q = csabSearch.trim().toLowerCase();
    return CSAB_IIIT_GFTI_ROWS.filter((r) => {
      if (csabTypeFilter !== 'All' && r.type !== csabTypeFilter) return false;
      if (q && !`${r.institute} ${r.branch}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [csabTypeFilter, csabSearch]);

  const bitsatDataset = BITSAT_SCORES_BY_YEAR[bitsatYear] || BITSAT_SCORES_BY_YEAR['2025-26'];
  const filteredBitsatRows = useMemo(() => {
    const q = bitsatSearch.trim().toLowerCase();
    return bitsatDataset.rows.filter((r) => !q || `${r.programme} ${r.group}`.toLowerCase().includes(q));
  }, [bitsatDataset, bitsatSearch]);

  const isMarksRowInTargetBand = (marksMid: number) => {
    if (selectedTargetBand === '250+') return marksMid >= 250;
    if (selectedTargetBand === '180–220') return marksMid >= 180 && marksMid <= 220;
    if (selectedTargetBand === '150–180') return marksMid >= 150 && marksMid < 180;
    if (selectedTargetBand === '90–120') return marksMid >= 90 && marksMid <= 125;
    return false;
  };

  return (
    <div
      id="cutoffs-ranks-root"
      className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#060913] text-slate-900 dark:text-[#F8FAFC] overflow-x-clip transition-colors duration-200"
    >
      {/* Ambient Fractal Noise */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 space-y-10">
        {/* Top Navigation Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('#/')}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 bg-white/95 dark:bg-[#0D1426]/85 border border-slate-200 dark:border-white/15 px-3.5 py-2 rounded-full hover:border-cyan-400/50 transition-colors"
            >
              ← Back to Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/counselling-calendar')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/30 px-3.5 py-2 rounded-full hover:bg-amber-100 dark:hover:bg-amber-400/20 transition-colors"
            >
              <span>🏛️ Counselling Calendar 2026–27</span>
              <span>→</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/exam-calendar')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-400/10 border border-cyan-200 dark:border-cyan-400/30 px-3.5 py-2 rounded-full hover:bg-cyan-100 dark:hover:bg-cyan-400/20 transition-colors"
            >
              <span>📅 Exam Calendar</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('#/schedule')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-400/30 px-3.5 py-2 rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors"
          >
            <span>Practice Free PTM Mocks</span>
            <span>→</span>
          </button>
        </div>

        {/* 3D HERO STAGE */}
        <section
          aria-label="Cut-Offs and Ranks 3D Analytics Hero"
          className="relative rounded-[28px] border border-slate-200/90 dark:border-white/15 bg-gradient-to-br from-slate-900 via-[#0D1426] to-[#060913] text-white p-6 sm:p-10 overflow-hidden shadow-2xl space-y-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-80"
            style={{
              background:
                'radial-gradient(ellipse 68% 80% at 50% 0%, rgba(34,211,238,0.16), rgba(245,196,81,0.08) 50%, transparent 78%)',
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-100">
                <span className="shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider">
                  7 Charts
                </span>
                <span>100% Verbatim Official Archive · Zero Interpolated Data</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-white">
                Cut-Offs, Ranks &amp;{' '}
                <span className="font-serif italic font-normal text-amber-300">Graphical</span> Intelligence
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Explore interactive 7-decimal NTA percentile trends (2019–2026), JEE Advanced qualifying bars, JoSAA IIT/NIT/IIIT/GFTI opening &amp; closing rank bands, CSAB vacant-seat relaxations, BITSAT campus cut-offs, and score-to-rank mapping curves.
              </p>
            </div>

            {/* 4 Executive Official KPI Cards */}
            <div className="grid grid-cols-2 gap-3 lg:w-[440px] shrink-0">
              <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-3.5">
                <div className="text-[10px] font-mono uppercase text-amber-300 font-bold">JEE Main 2026 Gen Cut-off</div>
                <div className="text-lg sm:text-xl font-extrabold font-mono text-white mt-1 tabular-nums">
                  {JEE_MAIN_2026_HEADLINE_STATS.generalCutoff2026}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">%ile · NTA Apr 20, 2026</div>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-3.5">
                <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold">Qualified JEE Adv 2026</div>
                <div className="text-lg sm:text-xl font-extrabold font-mono text-white mt-1 tabular-nums">
                  {JEE_MAIN_2026_HEADLINE_STATS.totalQualified2026}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">of 15,38,468 appeared</div>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-3.5">
                <div className="text-[10px] font-mono uppercase text-violet-300 font-bold">JoSAA Tracked</div>
                <div className="text-lg sm:text-xl font-extrabold font-mono text-white mt-1 tabular-nums">138 Institutes</div>
                <div className="text-[10px] text-slate-400 mt-0.5">23 IITs · NITs · IIITs · GFTIs</div>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-3.5">
                <div className="text-[10px] font-mono uppercase text-emerald-300 font-bold">Historical Coverage</div>
                <div className="text-lg sm:text-xl font-extrabold font-mono text-white mt-1 tabular-nums">8-Year + 5-Year</div>
                <div className="text-[10px] text-slate-400 mt-0.5">2019–2026 NTA &amp; 2022–2026 BITS/JoSAA</div>
              </div>
            </div>
          </div>

          {/* 6 Module Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Cut-Offs & Analytics Tabs"
            className="relative z-10 pt-5 border-t border-white/10 flex flex-wrap gap-2"
          >
            {[
              { id: 'jee-main', label: '1. JEE Main Cut-Offs' },
              { id: 'jee-adv', label: '2. JEE Advanced Cut-Offs' },
              { id: 'josaa', label: '3. JoSAA (IIT / NIT / IIIT / GFTI)' },
              { id: 'csab', label: '4. CSAB Special Rounds' },
              { id: 'bitsat', label: '5. BITSAT (Pilani / Goa / Hyd)' },
              { id: 'marks-rank', label: '6. Marks vs. Percentile vs. Rank' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                  activeTab === t.id
                    ? 'bg-amber-400 text-slate-950 shadow-lg scale-[1.02]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15 border border-white/10'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </section>

        {/* TAB 1: JEE MAIN CUT-OFFS */}
        {activeTab === 'jee-main' && (
          <div className="space-y-8">
            <Graph1JeeMainTrend />
            <Graph2JeeAdvReservationDonut />

            {/* 2026 vs 2025 NTA Verbatim Qualifying Cut-off Table */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Official NTA Qualifying Percentile: JEE Main 2026 vs 2025
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {JEE_MAIN_2026_HEADLINE_STATS.cutoffReleaseDate} · {JEE_MAIN_2026_HEADLINE_STATS.session1Dates} · {JEE_MAIN_2026_HEADLINE_STATS.session2Dates}
                  </p>
                </div>
                <a
                  href={CUTOFFS_OFFICIAL_PORTALS.ntaJeeMain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs"
                >
                  Verify on jeemain.nta.nic.in ↗
                </a>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase text-[11px]">
                    <tr>
                      <th className="p-3">Category</th>
                      <th className="p-3">Cut-off 2026</th>
                      <th className="p-3">Cut-off 2025</th>
                      <th className="p-3">Published Candidates Qualified (Table)</th>
                      <th className="p-3">Reservation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                    {JEE_MAIN_8YR_QUALIFYING.map((row) => (
                      <tr key={row.key}>
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{row.category}</td>
                        <td className="p-3 font-mono font-extrabold text-amber-600 dark:text-amber-300">{row.cutoff2026}</td>
                        <td className="p-3 font-mono text-slate-700 dark:text-slate-200">{row.cutoff2025}</td>
                        <td className="p-3 font-mono font-bold text-slate-800 dark:text-slate-100">{row.qualified2026Table}</td>
                        <td className="p-3 font-mono text-xs text-cyan-700 dark:text-cyan-300">{row.reservationLabel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Source: NTA JEE Main 2026 Session 2 result notice. Total 2,50,182 qualified overall. Note: UR &amp; UR-PwD individual qualified subcounts show &quot;—&quot; in the NTA Session 2 summary table verbatim, while overall category distribution (96,873 UR / 4,391 UR-PwBD) sums to 2,50,182.
              </p>
            </section>

            {/* Full 8-Year Exact 7-Decimal Matrix Table */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                8-Year JEE Main Official Qualifying Percentile Archive (2019–2026)
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                    <tr>
                      <th className="p-3 sticky left-0 bg-slate-100 dark:bg-[#161F38]">Category</th>
                      {[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019].map((yr) => (
                        <th key={yr} className="p-3 font-mono">{yr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                    {JEE_MAIN_8YR_QUALIFYING.map((row) => (
                      <tr key={row.key}>
                        <td className="p-3 font-bold text-slate-900 dark:text-white sticky left-0 bg-white dark:bg-[#0D1426]">
                          {row.category}
                        </td>
                        {[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019].map((yr) => (
                          <td key={yr} className="p-3 font-mono text-slate-700 dark:text-slate-200 tabular-nums">
                            {row.yearlyPercentiles[yr].toFixed(7)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {JEE_MAIN_2026_HEADLINE_STATS.prePercentileNote}
              </p>
            </section>

            {/* Class 12 Criteria + FAQs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Class 12 Admission Eligibility (75% / Top-20 Percentile)
                </h2>
                <table className="w-full text-left text-xs border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                    <tr>
                      <th className="p-2.5">Requirement</th>
                      <th className="p-2.5">GEN / EWS / OBC</th>
                      <th className="p-2.5">SC / ST / PwD</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                    {JEE_MAIN_ELIGIBILITY_CRITERIA.map((r) => (
                      <tr key={r.requirement}>
                        <td className="p-2.5 font-bold text-slate-900 dark:text-white">{r.requirement}</td>
                        <td className="p-2.5 text-slate-700 dark:text-slate-200">{r.genObcEws}</td>
                        <td className="p-2.5 text-emerald-700 dark:text-emerald-300 font-semibold">{r.scStPwd}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-3">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">JEE Main Cut-Off Key FAQs</h2>
                <div className="space-y-2">
                  {JEE_MAIN_FAQS.map((f) => (
                    <div key={f.q} className="p-3 rounded-xl bg-slate-50 dark:bg-[#080E1E] border border-slate-200/80 dark:border-white/10 text-xs">
                      <div className="font-extrabold text-slate-900 dark:text-white">{f.q}</div>
                      <p className="text-slate-600 dark:text-slate-300 mt-1">{f.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* TAB 2: JEE ADVANCED CUT-OFFS */}
        {activeTab === 'jee-adv' && (
          <div className="space-y-8">
            <Graph3JeeAdvHistoryChart />

            {/* 2025 Official Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
              {[
                { k: '2025 Registered', v: JEE_ADV_2025_OFFICIAL_STATS.registered, c: 'text-white' },
                { k: 'Appeared Both Papers', v: JEE_ADV_2025_OFFICIAL_STATS.appearedBoth, c: 'text-cyan-300' },
                { k: 'Total Qualified (2025)', v: JEE_ADV_2025_OFFICIAL_STATS.qualified, c: 'text-amber-300' },
                { k: 'Female Qualifiers', v: JEE_ADV_2025_OFFICIAL_STATS.femaleQualifiers, c: 'text-emerald-300' },
              ].map((s) => (
                <div key={s.k} className="rounded-2xl border border-slate-200 dark:border-white/15 bg-slate-900 text-white p-4">
                  <div className="text-[10px] font-mono uppercase text-slate-400">{s.k}</div>
                  <div className={`text-lg font-extrabold mt-1 ${s.c}`}>{s.v}</div>
                </div>
              ))}
            </div>

            {/* 2025 Official vs 2026 Expected Comparison Table */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    JEE Advanced Qualifying Marks &amp; Percentages (2025 Official vs 2026 Expected)
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Out of 360 marks · Subject minimum applies individually across Physics, Chemistry &amp; Mathematics.
                  </p>
                </div>
                <a
                  href={CUTOFFS_OFFICIAL_PORTALS.jeeAdv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs"
                >
                  Verify on jeeadv.ac.in ↗
                </a>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                    <tr>
                      <th className="p-3">Rank List / Category</th>
                      <th className="p-3">2025 Subject Min</th>
                      <th className="p-3">2025 Agg. Marks (/360)</th>
                      <th className="p-3">2025 Subject %</th>
                      <th className="p-3">2025 Agg. %</th>
                      <th className="p-3 text-amber-600 dark:text-amber-300">2026 Expected Subject</th>
                      <th className="p-3 text-amber-600 dark:text-amber-300">2026 Expected Agg.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                    {JEE_ADV_MARKS_COMPARISON.map((row) => (
                      <tr key={row.rankList}>
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{row.rankList}</td>
                        <td className="p-3 font-mono">{row.subMinMarks2025}</td>
                        <td className="p-3 font-mono font-extrabold text-cyan-700 dark:text-cyan-300">{row.aggMinMarks2025}</td>
                        <td className="p-3 font-mono">{row.subMinPct2025}</td>
                        <td className="p-3 font-mono font-bold">{row.aggMinPct2025}</td>
                        <td className="p-3 font-mono text-amber-600 dark:text-amber-300">{row.exp2026SubMarks}</td>
                        <td className="p-3 font-mono font-bold text-amber-600 dark:text-amber-300">
                          {row.exp2026AggMarks} ({row.exp2026AggPct})
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 8-Year Historical Aggregate & Subject % + Marks History */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 shadow-xl space-y-3">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  JEE Advanced 8-Year Aggregate &amp; Subject Percentages (2019–2026)
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                      <tr>
                        <th className="p-2.5">Year</th>
                        <th className="p-2.5">CRL</th>
                        <th className="p-2.5">OBC/EWS</th>
                        <th className="p-2.5">SC/ST/PwD</th>
                        <th className="p-2.5">PC</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                      {JEE_ADV_8YR_TRENDS.map((r) => (
                        <tr key={r.year}>
                          <td className="p-2.5 font-extrabold">{r.year} ({r.status})</td>
                          <td className="p-2.5 font-mono">{r.crlAggPct} <span className="text-[10px] text-slate-400">({r.crlSubPct})</span></td>
                          <td className="p-2.5 font-mono">{r.obcEwsAggPct}</td>
                          <td className="p-2.5 font-mono">{r.scStPwdAggPct}</td>
                          <td className="p-2.5 font-mono">{r.pcAggPct}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 shadow-xl space-y-3">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Official Qualifying Raw Marks History (Out of 360 · 2020–2025)
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                      <tr>
                        <th className="p-2.5">Year</th>
                        <th className="p-2.5">CRL (Sub / Agg)</th>
                        <th className="p-2.5">OBC/EWS</th>
                        <th className="p-2.5">SC/ST/PwD</th>
                        <th className="p-2.5">PC</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                      {JEE_ADV_MARKS_HISTORY_BY_YEAR.map((r) => (
                        <tr key={r.year}>
                          <td className="p-2.5 font-extrabold">{r.year}</td>
                          <td className="p-2.5 font-mono font-bold text-amber-600 dark:text-amber-300">{r.crlSub} / {r.crlAgg}</td>
                          <td className="p-2.5 font-mono">{r.obcEwsSub} / {r.obcEwsAgg}</td>
                          <td className="p-2.5 font-mono">{r.scStPwdSub} / {r.scStPwdAgg}</td>
                          <td className="p-2.5 font-mono">{r.pcSub} / {r.pcAgg}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* TAB 3: JOSAA OPENING & CLOSING RANKS */}
        {activeTab === 'josaa' && (
          <div className="space-y-8">
            <Graph4ClosingRankDriftChart />

            {/* Interactive Filter Controls for Graph 5A & Official Table */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/85 p-4 flex flex-wrap items-center justify-between gap-3 shadow-md">
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'IIT', 'NIT', 'IIIT', 'GFTI'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setJosaaTypeFilter(t)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                      josaaTypeFilter === t
                        ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {t === 'All' ? 'All Institutes' : `${t}s`}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'AI', 'OS', 'HS'] as const).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setJosaaQuotaFilter(q)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      josaaQuotaFilter === q
                        ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    Quota: {q}
                  </button>
                ))}
                <input
                  type="search"
                  value={josaaSearch}
                  onChange={(e) => setJosaaSearch(e.target.value)}
                  placeholder="Search IIT Bombay, Trichy..."
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#060913] text-xs w-52"
                />
              </div>
            </div>

            <Graph5RankSpanVisualizer mode="josaa" rows={filteredJosaaRows} />

            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    JoSAA 2026 Round 5 Final Opening &amp; Closing Ranks ({filteredJosaaRows.length} rows)
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    IIT ranks use JEE Advanced AIR; NIT / IIIT / GFTI ranks use JEE Main CRL (Open · Gender-Neutral).
                  </p>
                </div>
                <a
                  href={CUTOFFS_OFFICIAL_PORTALS.josaa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs"
                >
                  Verify Official OR-CR on josaa.nic.in ↗
                </a>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase text-[11px]">
                    <tr>
                      <th className="p-3">Type</th>
                      <th className="p-3">Institute</th>
                      <th className="p-3">Branch</th>
                      <th className="p-3">Quota</th>
                      <th className="p-3">Opening Rank</th>
                      <th className="p-3">Closing Rank</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                    {filteredJosaaRows.map((r, i) => (
                      <tr key={`${r.institute}-${r.branch}-${r.quota}-${i}`}>
                        <td className="p-3 font-mono font-bold text-cyan-700 dark:text-cyan-300">{r.instituteType}</td>
                        <td className="p-3 font-extrabold text-slate-900 dark:text-white">{r.institute}</td>
                        <td className="p-3 text-slate-700 dark:text-slate-200">{r.branch}</td>
                        <td className="p-3 font-mono">{r.quota} ({r.category})</td>
                        <td className="p-3 font-mono">{r.openingDisplay}</td>
                        <td className="p-3 font-mono font-extrabold text-amber-600 dark:text-amber-300">{r.closingDisplay}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* IIT Bombay Category Closing Reference */}
              <div className="pt-3 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {IIT_BOMBAY_CSE_CATEGORY_CLOSING.map((c) => (
                  <div key={c.category} className="p-3 rounded-xl bg-slate-50 dark:bg-[#080E1E] border border-slate-200 dark:border-white/10 text-xs">
                    <div className="font-extrabold text-slate-900 dark:text-white">{c.category}</div>
                    <div className="text-[10px] text-slate-400">{c.rankBasis}</div>
                    <div className="font-mono font-extrabold text-amber-600 dark:text-amber-300 mt-1">{c.closingRank}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: CSAB SPECIAL ROUNDS */}
        {activeTab === 'csab' && (
          <div className="space-y-8">
            <Graph5RankSpanVisualizer mode="csab" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* NIT CSE Category Actuals (CSAB 2025 R3) */}
              <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      CSAB 2025 Special Round 3 Actuals — NIT CSE
                    </h2>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Dash (—) means zero CSE seat remained vacant by Round 3 in that category/quota.
                    </p>
                  </div>
                  <a
                    href={CUTOFFS_OFFICIAL_PORTALS.csab}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-rose-500 text-white font-extrabold text-xs"
                  >
                    csab.nic.in ↗
                  </a>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                      <tr>
                        <th className="p-2.5">NIT (CSE)</th>
                        <th className="p-2.5">Quota</th>
                        <th className="p-2.5">OPEN</th>
                        <th className="p-2.5">EWS</th>
                        <th className="p-2.5">OBC-NCL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                      {CSAB_NIT_CSE_CATEGORY_TABLE.map((r) => (
                        <tr key={r.institute + r.quota}>
                          <td className="p-2.5 font-bold text-slate-900 dark:text-white">{r.institute}</td>
                          <td className="p-2.5 font-mono">{r.quota}</td>
                          <td className="p-2.5 font-mono font-extrabold text-amber-600 dark:text-amber-300">{r.open}</td>
                          <td className="p-2.5 font-mono">{r.ews}</td>
                          <td className="p-2.5 font-mono">{r.obcNcl}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* NIT Best Closing by Branch */}
              <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  NIT Best Closing Rank by Branch (CSAB 2025 R3 · OPEN)
                </h2>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                      <tr>
                        <th className="p-2.5">Branch</th>
                        <th className="p-2.5">Best NIT Closing Institute</th>
                        <th className="p-2.5 text-right">Closing Rank</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                      {CSAB_NIT_BRANCH_BEST.map((r) => (
                        <tr key={r.branch}>
                          <td className="p-2.5 font-bold text-slate-900 dark:text-white">{r.branch}</td>
                          <td className="p-2.5 text-slate-700 dark:text-slate-200">{r.bestInstitute}</td>
                          <td className="p-2.5 font-mono font-extrabold text-cyan-700 dark:text-cyan-300 text-right">{r.closingDisplay}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            {/* IIIT & GFTI Searchable Full CSAB 2025 R3 Table */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  CSAB 2025 Special Round 3: IIITs &amp; GFTIs ({filteredCsabRows.length} Institutes)
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  {(['All', 'IIIT', 'GFTI'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setCsabTypeFilter(t)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        csabTypeFilter === t
                          ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                  <input
                    type="search"
                    value={csabSearch}
                    onChange={(e) => setCsabSearch(e.target.value)}
                    placeholder="Search IIIT / GFTI..."
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#060913] text-xs w-48"
                  />
                </div>
              </div>

              <div className="overflow-x-auto max-h-[380px] rounded-2xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase sticky top-0">
                    <tr>
                      <th className="p-3">Type</th>
                      <th className="p-3">Institute</th>
                      <th className="p-3">Branch</th>
                      <th className="p-3 text-right">Closing Rank (OPEN · GN)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                    {filteredCsabRows.map((r) => (
                      <tr key={`${r.institute}-${r.branch}`}>
                        <td className="p-3 font-mono font-bold text-violet-600 dark:text-violet-300">{r.type}</td>
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{r.institute}</td>
                        <td className="p-3 text-slate-700 dark:text-slate-200">{r.branch}</td>
                        <td className="p-3 font-mono font-extrabold text-emerald-600 dark:text-emerald-300 text-right">{r.closingDisplay}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* TAB 5: BITSAT CAMPUS CUT-OFFS */}
        {activeTab === 'bitsat' && (
          <div className="space-y-8">
            {/* Year Switcher */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/85 p-4 flex flex-wrap items-center justify-between gap-3 shadow-md">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { k: '2025-26', l: '2025–26 (Latest Official)' },
                  { k: '2024-25', l: '2024–25' },
                  { k: '2023-24', l: '2023–24' },
                  { k: '2022-23', l: '2022–23' },
                  { k: '2026-expected', l: '2026 Expected Ranges' },
                ].map((y) => (
                  <button
                    key={y.k}
                    type="button"
                    onClick={() => setBitsatYear(y.k)}
                    className={`px-3 py-2 rounded-xl text-xs font-extrabold transition-all ${
                      bitsatYear === y.k
                        ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {y.l}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={bitsatSearch}
                onChange={(e) => setBitsatSearch(e.target.value)}
                placeholder="Search programme (e.g. CSE, Economics)..."
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#060913] text-xs w-60"
              />
            </div>

            <Graph6BitsatCampusChart yearKey={bitsatYear} />

            {/* Full BITSAT Branch Table + Exam Pattern */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section className="lg:col-span-8 rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    BITSAT Branch-Wise Scores — {bitsatDataset.label} (Out of 390)
                  </h2>
                  <a
                    href={CUTOFFS_OFFICIAL_PORTALS.bitsatOfficialCutoffs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs"
                  >
                    Verify on bitsadmission.com ↗
                  </a>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                      <tr>
                        <th className="p-3">Programme</th>
                        <th className="p-3">Group</th>
                        <th className="p-3">Pilani</th>
                        <th className="p-3">K K Birla Goa</th>
                        <th className="p-3">Hyderabad</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                      {filteredBitsatRows.map((r) => (
                        <tr key={r.programme}>
                          <td className="p-3 font-bold text-slate-900 dark:text-white">{r.programme}</td>
                          <td className="p-3 font-mono text-slate-500">{r.group}</td>
                          <td className="p-3 font-mono font-extrabold text-amber-600 dark:text-amber-300">{r.pilani}</td>
                          <td className="p-3 font-mono font-bold text-cyan-700 dark:text-cyan-300">{r.goa}</td>
                          <td className="p-3 font-mono font-bold text-violet-600 dark:text-violet-300">{r.hyderabad}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="lg:col-span-4 rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  BITSAT Exam Pattern (130 Qs / 390 Marks)
                </h2>
                <div className="space-y-2 text-xs">
                  {BITSAT_PATTERN_2026.map((p) => (
                    <div key={p.section} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-[#080E1E] border border-slate-200/80 dark:border-white/10">
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{p.section}</div>
                        <div className="text-[10px] text-slate-400">{p.questions} Qs · {p.scheme}</div>
                      </div>
                      <span className="font-mono font-extrabold text-amber-600 dark:text-amber-300">{p.total} Mks</span>
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/25 text-[11px] text-slate-600 dark:text-slate-300">
                  Zero category reservation in BITS. Tie-breaking uses individual PCM marks (bracketing rule). Safe CSE targets: <strong>320+ Pilani · 290+ Goa · 285+ Hyd</strong>.
                </div>
              </section>
            </div>
          </div>
        )}

        {/* TAB 6: MARKS VS PERCENTILE VS RANK */}
        {activeTab === 'marks-rank' && (
          <div className="space-y-8">
            <Graph7MarksPercentileCurve selectedTargetBand={selectedTargetBand} onSelectBand={setSelectedTargetBand} />

            {/* 4 Score Rating Tier Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {JEE_MAIN_SCORE_TIERS.map((tier) => {
                const isSelected = selectedTargetBand === tier.band;
                return (
                  <button
                    key={tier.band}
                    type="button"
                    onClick={() => setSelectedTargetBand(tier.band)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-slate-900 text-white dark:bg-white/10 border-emerald-400 shadow-lg ring-1 ring-emerald-400'
                        : 'bg-white/95 dark:bg-[#0D1426]/90 border-slate-200 dark:border-white/12 hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-sm font-extrabold" style={{ color: tier.accent }}>
                        {tier.band} Marks
                      </span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-white/10 text-slate-400">
                        {tier.rating}
                      </span>
                    </div>
                    <div className="text-xs font-mono font-bold text-cyan-500">{tier.percentile}</div>
                    <p className="text-[11px] opacity-85 mt-1.5 leading-relaxed">{tier.tierReach}</p>
                  </button>
                );
              })}
            </div>

            {/* Verbatim 29-Row JEE Main + 2026 Indicative AIR + JEE Advanced Marks Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      JEE Main Score vs. Percentile (29 Verbatim Reference Bands)
                    </h2>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Highlighted rows correspond to your selected Target Band (<strong>{selectedTargetBand}</strong>). Always shift-dependent.
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto max-h-[420px] rounded-2xl border border-slate-200 dark:border-white/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase sticky top-0">
                      <tr>
                        <th className="p-2.5">Marks (out of 300)</th>
                        <th className="p-2.5">Percentile Range (Verbatim)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                      {JEE_MAIN_29_BANDS_VERBATIM.map((row) => {
                        const hit = isMarksRowInTargetBand(row.marksMid);
                        return (
                          <tr key={row.marksBand} className={hit ? 'bg-emerald-500/15 font-bold' : ''}>
                            <td className="p-2.5 font-mono font-extrabold text-slate-900 dark:text-white">{row.marksBand}</td>
                            <td className="p-2.5 font-mono text-cyan-700 dark:text-cyan-300">{row.percentileRange}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="lg:col-span-5 space-y-6">
                <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 shadow-xl space-y-3">
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    2026 Indicative AIR Formula (~16.05L Candidates)
                  </h2>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                        <tr>
                          <th className="p-2">Marks</th>
                          <th className="p-2">%ile</th>
                          <th className="p-2 text-right">Approx AIR</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                        {JEE_MAIN_2026_MARKS_RANK_BANDS.map((r) => (
                          <tr key={r.marksBand}>
                            <td className="p-2 font-mono font-bold">{r.marksBand}</td>
                            <td className="p-2 font-mono">{r.percentileRange}</td>
                            <td className="p-2 font-mono text-right text-amber-600 dark:text-amber-300 font-bold">{r.approxAir2026}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 shadow-xl space-y-3">
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    JEE Advanced Marks vs. Expected AIR
                  </h2>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                        <tr>
                          <th className="p-2">Marks</th>
                          <th className="p-2 text-right">All India Rank</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                        {JEE_ADV_MARKS_VS_RANK_EXPECTED.map((r) => (
                          <tr key={r.marksBand}>
                            <td className="p-2 font-mono font-bold">{r.marksBand}</td>
                            <td className="p-2 font-mono text-right text-cyan-700 dark:text-cyan-300 font-bold">{r.airRange}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            </div>

            {/* Direct CTA to Free PTM Mocks */}
            <div className="rounded-3xl border border-emerald-400/35 bg-gradient-to-r from-emerald-950 via-[#0D1426] to-cyan-950 text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div>
                <h3 className="text-lg font-extrabold">Measure Your Live Score Against 2026–27 Percentiles</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Attempt our free NTA-replica full-length PARTH, ASTRA &amp; KARNA tests to see your real time-per-question analytics and predicted percentile.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('#/schedule')}
                className="shrink-0 px-5 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg"
              >
                Take Free PTM Mocks →
              </button>
            </div>
          </div>
        )}

        {/* Transparent Data Attribution Banner */}
        <section className="rounded-2xl border border-slate-200 dark:border-white/12 bg-slate-100/85 dark:bg-[#0D1426]/75 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            <strong>Verbatim Official Accuracy Commitment:</strong> Every qualifying percentile (up to 7 decimal places), candidate count, opening/closing rank, and BITSAT score is sourced faithfully from NTA (`jeemain.nta.nic.in`), IIT Roorkee/Kanpur (`jeeadv.ac.in`), JoSAA (`josaa.nic.in`), CSAB (`csab.nic.in`), and BITS Pilani (`bitsadmission.com`) archives. Expected rows are explicitly tagged. Maintained 100% free by <strong>Nelov Mallick (IIT Delhi)</strong>.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('#/counselling-calendar')}
            className="shrink-0 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs"
          >
            View Counselling Calendar →
          </button>
        </section>
      </div>
    </div>
  );
};
