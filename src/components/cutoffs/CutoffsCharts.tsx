import React, { useState } from 'react';
import {
  JEE_MAIN_8YR_QUALIFYING,
  JEE_ADV_8YR_TRENDS,
  JEE_ADV_MARKS_HISTORY_BY_YEAR,
  IIT_CSE_5YR_DRIFT,
  NIT_IIIT_CSE_DRIFT,
  JOSAA_2026_RANK_SPANS,
  CSAB_3YR_TREND,
  BITSAT_SCORES_BY_YEAR,
  JEE_MAIN_29_BANDS_VERBATIM,
  JEE_ADV_MARKS_VS_RANK_EXPECTED,
} from '../../data/cutoffsAnalyticsData';

const YEARS_8 = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const YEARS_5 = [2022, 2023, 2024, 2025, 2026];

/**
 * GRAPH 1: 8-Year JEE Main Qualifying Percentile Multi-Line & Area Trend (2019 -> 2026)
 */
export const Graph1JeeMainTrend: React.FC = () => {
  const [visibleKeys, setVisibleKeys] = useState<string[]>(['general', 'ews', 'obc', 'sc', 'st']);
  const [pwdZoom, setPwdZoom] = useState<boolean>(false);
  const [hoverYearIdx, setHoverYearIdx] = useState<number>(7); // Default 2026 highlight

  const toggleKey = (key: string) => {
    setVisibleKeys((prev) => (prev.includes(key) ? (prev.length > 1 ? prev.filter((k) => k !== key) : prev) : [...prev, key]));
  };

  const w = 780;
  const h = 300;
  const padL = 54;
  const padR = 26;
  const padT = 28;
  const padB = 36;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const yMin = pwdZoom ? 0 : 20;
  const yMax = pwdZoom ? 0.125 : 100;
  const getX = (idx: number) => padL + (idx / (YEARS_8.length - 1)) * plotW;
  const getY = (val: number) => {
    const clamped = Math.max(yMin, Math.min(yMax, val));
    return padT + ((yMax - clamped) / (yMax - yMin)) * plotH;
  };

  const activeSeries = pwdZoom
    ? JEE_MAIN_8YR_QUALIFYING.filter((s) => s.key === 'pwd')
    : JEE_MAIN_8YR_QUALIFYING.filter((s) => s.key !== 'pwd' && visibleKeys.includes(s.key));

  const yTicks = pwdZoom ? [0, 0.03, 0.06, 0.09, 0.12] : [20, 40, 60, 80, 93.4, 100];
  const hoverYear = YEARS_8[hoverYearIdx] ?? 2026;
  const prevYear = hoverYear > 2019 ? hoverYear - 1 : null;

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-amber-600 dark:text-amber-300 font-bold mb-1">
            Graph 01 · NTA Official 7-Decimal Percentile Curve
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            8-Year JEE Main Qualifying Percentile Trend (2019 → 2026)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {!pwdZoom &&
            JEE_MAIN_8YR_QUALIFYING.filter((s) => s.key !== 'pwd').map((s) => {
              const active = visibleKeys.includes(s.key);
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => toggleKey(s.key)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-white/15 border-white/25 shadow-xs'
                      : 'bg-slate-100 dark:bg-white/[0.03] text-slate-500 border-transparent opacity-60'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.colorHex }} />
                  <span>{s.key === 'general' ? 'Gen (UR)' : s.category}</span>
                </button>
              );
            })}
          <button
            type="button"
            onClick={() => setPwdZoom((z) => !z)}
            className={`px-3 py-1 rounded-full text-[11px] font-extrabold border transition-all ${
              pwdZoom
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35'
            }`}
          >
            {pwdZoom ? '← Back to All Categories' : 'Zoom UR-PwBD (0–0.12%)'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-center">
        <div className="xl:col-span-8 overflow-x-auto">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[540px] h-auto select-none" role="img" aria-label="8-Year JEE Main Qualifying Percentile Chart">
            <defs>
              <linearGradient id="g1-gen-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5C451" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#F5C451" stopOpacity="0.01" />
              </linearGradient>
              <filter id="g1-glow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#22D3EE" floodOpacity="0.35" />
              </filter>
            </defs>

            {/* Horizontal Grid Lines */}
            {yTicks.map((tick) => {
              const y = getY(tick);
              return (
                <g key={tick}>
                  <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fontFamily="monospace" fill="#94A3B8">
                    {pwdZoom ? tick.toFixed(2) : tick}%
                  </text>
                </g>
              );
            })}

            {/* Surge & Trough Callout Shaded Zones */}
            {!pwdZoom && (
              <>
                <rect
                  x={getX(2) - 10}
                  y={padT}
                  width={getX(3) - getX(2) + 20}
                  height={plotH}
                  rx="8"
                  fill="#8B5CF6"
                  fillOpacity="0.06"
                />
                <text x={(getX(2) + getX(3)) / 2} y={padT + 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#A78BFA">
                  2021–22 Trough
                </text>
                <rect
                  x={getX(5) - 8}
                  y={padT}
                  width={getX(7) - getX(5) + 18}
                  height={plotH}
                  rx="8"
                  fill="#F5C451"
                  fillOpacity="0.08"
                />
                <text x={(getX(5) + getX(7)) / 2} y={padT + 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#F5C451">
                  2024–26 93+ Surge
                </text>
              </>
            )}

            {/* Area fill for first series */}
            {activeSeries[0] && (
              <path
                d={`${YEARS_8.map((yr, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(activeSeries[0].yearlyPercentiles[yr])}`).join(' ')} L ${getX(YEARS_8.length - 1)} ${padT + plotH} L ${getX(0)} ${padT + plotH} Z`}
                fill="url(#g1-gen-area)"
              />
            )}

            {/* Series Lines & Dots */}
            {activeSeries.map((s) => {
              const pathD = YEARS_8.map((yr, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(s.yearlyPercentiles[yr])}`).join(' ');
              return (
                <g key={s.key}>
                  <path d={pathD} fill="none" stroke={s.colorHex} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" filter="url(#g1-glow)" />
                  {YEARS_8.map((yr, idx) => {
                    const cx = getX(idx);
                    const cy = getY(s.yearlyPercentiles[yr]);
                    const isActive = idx === hoverYearIdx;
                    return (
                      <circle
                        key={yr}
                        cx={cx}
                        cy={cy}
                        r={isActive ? 5.5 : 3.5}
                        fill={isActive ? '#fff' : s.colorHex}
                        stroke={s.colorHex}
                        strokeWidth={isActive ? 2.8 : 1.5}
                      />
                    );
                  })}
                </g>
              );
            })}

            {/* Hover Vertical Guide & Interactive Hit Slabs */}
            <line
              x1={getX(hoverYearIdx)}
              y1={padT}
              x2={getX(hoverYearIdx)}
              y2={padT + plotH}
              stroke="#22D3EE"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            {YEARS_8.map((yr, idx) => {
              const cx = getX(idx);
              return (
                <g key={yr}>
                  <text
                    x={cx}
                    y={h - 10}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight={idx === hoverYearIdx ? '800' : '600'}
                    fill={idx === hoverYearIdx ? '#F5C451' : '#94A3B8'}
                  >
                    {yr}
                  </text>
                  <rect
                    x={cx - plotW / 16}
                    y={padT}
                    width={plotW / 8}
                    height={plotH + 24}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverYearIdx(idx)}
                    onClick={() => setHoverYearIdx(idx)}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Live Exact 7-Decimal Tooltip Readout Panel */}
        <div className="xl:col-span-4 rounded-2xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#080E1E] p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-300 font-bold">
              NTA {hoverYear} Verbatim Readout
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {prevYear ? `vs ${prevYear}` : 'Baseline Year'}
            </span>
          </div>

          <div className="space-y-2">
            {activeSeries.map((s) => {
              const curr = s.yearlyPercentiles[hoverYear];
              const prev = prevYear ? s.yearlyPercentiles[prevYear] : null;
              const delta = prev !== null ? curr - prev : null;
              return (
                <div key={s.key} className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.colorHex }} />
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                      {s.key === 'general' ? 'General (CRL)' : s.category}
                    </span>
                  </div>
                  <div className="text-right font-mono tabular-nums shrink-0">
                    <span className="font-extrabold text-slate-900 dark:text-white">{curr.toFixed(7)}</span>
                    {delta !== null && (
                      <span className={`ml-1.5 text-[10px] font-bold ${delta >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                        {delta >= 0 ? `+${delta.toFixed(4)}` : delta.toFixed(4)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-white/10 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            Pre-percentile era note: General marks cut-offs were <strong>100</strong> (2016), <strong>81</strong> (2017), and <strong>74</strong> (2018) before NTA introduced percentiles in 2019.
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * GRAPH 2: JEE Advanced 2026 Reservation Share & Qualified Candidates 3D Ring Donut
 */
export const Graph2JeeAdvReservationDonut: React.FC = () => {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const segments = JEE_MAIN_8YR_QUALIFYING.filter((c) => c.key !== 'pwd');
  const radius = 78;
  const circumference = 2 * Math.PI * radius;

  let cumulativePct = 0;
  const arcs = segments.map((seg) => {
    const dashLen = (seg.reservationPct / 100) * circumference;
    const offset = -((cumulativePct / 100) * circumference);
    cumulativePct += seg.reservationPct;
    return { ...seg, dashLen, offset };
  });

  const hoveredObj = arcs.find((a) => a.key === hoveredKey) || null;

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300 font-bold mb-2">
          Graph 02 · 2026 Reservation &amp; Qualifiers
        </div>
        <div className="relative w-56 h-56 flex items-center justify-center">
          <svg viewBox="0 0 210 210" className="w-full h-full -rotate-90 drop-shadow-[0_12px_24px_rgba(34,211,238,0.18)]" role="img" aria-label="JEE Advanced 2026 Category Reservation Donut">
            <circle cx="105" cy="105" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="26" />
            {arcs.map((arc) => {
              const isHover = hoveredKey === arc.key;
              return (
                <circle
                  key={arc.key}
                  cx="105"
                  cy="105"
                  r={radius}
                  fill="none"
                  stroke={arc.colorHex}
                  strokeWidth={isHover ? 31 : 25}
                  strokeDasharray={`${Math.max(2, arc.dashLen - 2.5)} ${circumference}`}
                  strokeDashoffset={arc.offset}
                  className="transition-all duration-200 cursor-pointer"
                  onMouseEnter={() => setHoveredKey(arc.key)}
                  onMouseLeave={() => setHoveredKey(null)}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              {hoveredObj ? hoveredObj.category : 'Total Qualified'}
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
              {hoveredObj ? hoveredObj.qualified2026Breakdown.toLocaleString('en-IN') : '2,50,182'}
            </div>
            <div className="text-[11px] font-bold text-amber-600 dark:text-amber-300">
              {hoveredObj ? `${hoveredObj.reservationLabel} Share` : '+ 5% Horizontal PwD'}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              JEE Advanced 2026 Qualified Pool vs. Qualifying Norms
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Out of 15,38,468 unique appeared (16,04,854 registered) candidates in NTA JEE Main 2026.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-[10px] font-extrabold text-amber-700 dark:text-amber-300">
            5% Horizontal PwD (UR-PwBD: 4,391)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {JEE_MAIN_8YR_QUALIFYING.map((c) => (
            <div
              key={c.key}
              onMouseEnter={() => c.key !== 'pwd' && setHoveredKey(c.key)}
              onMouseLeave={() => setHoveredKey(null)}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-xs cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: c.colorHex }} />
                <span className="font-bold text-slate-800 dark:text-slate-100 truncate">
                  {c.key === 'general' ? 'Open (General)' : c.category}
                </span>
              </div>
              <div className="text-right font-mono shrink-0">
                <span className="font-extrabold text-slate-900 dark:text-white">
                  {c.qualified2026Breakdown.toLocaleString('en-IN')}
                </span>
                <span className="ml-1.5 text-[10px] text-slate-500 dark:text-slate-400">({c.reservationLabel})</span>
              </div>
            </div>
          ))}
        </div>

        {/* Qualifying vs Admission comparison callout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-xs">
            <div className="font-extrabold text-cyan-700 dark:text-cyan-300">NTA Qualifying Cut-off</div>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              Percentile bar (Gen <strong>93.4123549</strong>) strictly decides eligibility to sit JEE Advanced 2026.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs">
            <div className="font-extrabold text-emerald-700 dark:text-emerald-300">JoSAA Admission Cut-off</div>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              Rank bar (CRL Opening/Closing Ranks + 75% Class 12) allots NIT/IIIT/GFTI branches across rounds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * GRAPH 3: JEE Advanced 8-Year Aggregate % & Qualifying Marks Bar+Line Chart
 */
export const Graph3JeeAdvHistoryChart: React.FC = () => {
  const [metric, setMetric] = useState<'pct' | 'marks'>('pct');
  const [hoverIdx, setHoverIdx] = useState<number>(6); // 2025 official highlight

  const w = 760;
  const h = 285;
  const padL = 50;
  const padR = 24;
  const padT = 28;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const dataRows = metric === 'pct' ? JEE_ADV_8YR_TRENDS : JEE_ADV_MARKS_HISTORY_BY_YEAR;
  const maxVal = metric === 'pct' ? 40 : 120;
  const ticks = metric === 'pct' ? [0, 10, 20, 30, 40] : [0, 30, 60, 90, 120];

  const getY = (val: number) => padT + ((maxVal - val) / maxVal) * plotH;

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-amber-600 dark:text-amber-300 font-bold mb-1">
            Graph 03 · IIT Roorkee / Kanpur Archive + 2026 Expected
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            JEE Advanced Multi-Year Qualifying Criteria (CRL · OBC/EWS · SC/ST/PwD)
          </h3>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => { setMetric('pct'); setHoverIdx(6); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
              metric === 'pct'
                ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
            }`}
          >
            Aggregate % (2019–2026)
          </button>
          <button
            type="button"
            onClick={() => { setMetric('marks'); setHoverIdx(5); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
              metric === 'marks'
                ? 'bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
            }`}
          >
            Marks / 360 (2020–2025)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[540px] h-auto" role="img" aria-label="JEE Advanced Multi-Year Cut-Off Comparison Chart">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={padL} y1={getY(t)} x2={w - padR} y2={getY(t)} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
              <text x={padL - 8} y={getY(t) + 4} textAnchor="end" fontSize="10" fontFamily="monospace" fill="#94A3B8">
                {metric === 'pct' ? `${t}%` : t}
              </text>
            </g>
          ))}

          {dataRows.map((row, idx) => {
            const slotW = plotW / dataRows.length;
            const centerX = padL + idx * slotW + slotW / 2;
            const barW = Math.min(18, slotW * 0.24);
            const isExpected = metric === 'pct' && (row as (typeof JEE_ADV_8YR_TRENDS)[0]).status === 'Expected';

            const vCrl = metric === 'pct' ? (row as (typeof JEE_ADV_8YR_TRENDS)[0]).crlAggNum : parseFloat((row as (typeof JEE_ADV_MARKS_HISTORY_BY_YEAR)[0]).crlAgg);
            const vObc = metric === 'pct' ? (row as (typeof JEE_ADV_8YR_TRENDS)[0]).obcEwsAggNum : parseFloat((row as (typeof JEE_ADV_MARKS_HISTORY_BY_YEAR)[0]).obcEwsAgg);
            const vSc = metric === 'pct' ? (row as (typeof JEE_ADV_8YR_TRENDS)[0]).scStPwdAggNum : parseFloat((row as (typeof JEE_ADV_MARKS_HISTORY_BY_YEAR)[0]).scStPwdAgg);

            return (
              <g
                key={row.year}
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(idx)}
                onClick={() => setHoverIdx(idx)}
              >
                {hoverIdx === idx && (
                  <rect x={centerX - slotW * 0.44} y={padT} width={slotW * 0.88} height={plotH} rx="10" fill="currentColor" fillOpacity="0.05" />
                )}
                {/* CRL Bar */}
                <rect
                  x={centerX - barW * 1.55}
                  y={getY(vCrl)}
                  width={barW}
                  height={Math.max(2, padT + plotH - getY(vCrl))}
                  rx="4"
                  fill="#F5C451"
                  fillOpacity={isExpected ? 0.55 : 0.92}
                  stroke={isExpected ? '#FDE68A' : 'none'}
                  strokeDasharray={isExpected ? '3 2' : undefined}
                />
                {/* OBC/EWS Bar */}
                <rect
                  x={centerX - barW * 0.45}
                  y={getY(vObc)}
                  width={barW}
                  height={Math.max(2, padT + plotH - getY(vObc))}
                  rx="4"
                  fill="#8B5CF6"
                  fillOpacity={isExpected ? 0.55 : 0.92}
                />
                {/* SC/ST/PwD Bar */}
                <rect
                  x={centerX + barW * 0.65}
                  y={getY(vSc)}
                  width={barW}
                  height={Math.max(2, padT + plotH - getY(vSc))}
                  rx="4"
                  fill="#10B981"
                  fillOpacity={isExpected ? 0.55 : 0.92}
                />
                <text x={centerX} y={getY(vCrl) - 6} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#F5C451" fontFamily="monospace">
                  {metric === 'pct' ? `${vCrl}%` : vCrl}
                </text>
                <text x={centerX} y={h - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill={isExpected ? '#F5C451' : '#94A3B8'}>
                  {row.year}{isExpected ? '*' : ''}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200/80 dark:border-white/10 pt-3">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-bold">
            <span className="w-3 h-3 rounded bg-[#F5C451]" /> CRL (General)
          </span>
          <span className="inline-flex items-center gap-1.5 font-bold">
            <span className="w-3 h-3 rounded bg-[#8B5CF6]" /> OBC-NCL / GEN-EWS
          </span>
          <span className="inline-flex items-center gap-1.5 font-bold">
            <span className="w-3 h-3 rounded bg-[#10B981]" /> SC / ST / PwD
          </span>
        </div>
        <span className="text-[11px] font-mono text-amber-600 dark:text-amber-300">
          *2026 Expected midpoint plotted (Official 2026 range: 24%–27% / 88–96 marks CRL)
        </span>
      </div>
    </div>
  );
};

/**
 * GRAPH 4: 5-Year Top IIT & Top NIT CSE Closing Rank Drift (Inverted Y-Axis: Tighter Rank ↑)
 */
export const Graph4ClosingRankDriftChart: React.FC = () => {
  const [panel, setPanel] = useState<'IIT' | 'NIT'>('IIT');
  const [selectedIds, setSelectedIds] = useState<string[]>(['iit-b', 'iit-d', 'iit-m', 'iit-k', 'nit-t', 'nit-k', 'nit-w', 'iiit-a']);
  const [hoverYrIdx, setHoverYrIdx] = useState<number>(4);

  const series = (panel === 'IIT' ? IIT_CSE_5YR_DRIFT : NIT_IIIT_CSE_DRIFT).filter((s) => selectedIds.includes(s.id));
  const toggleSeries = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const w = 740;
  const h = 275;
  const padL = 62;
  const padR = 24;
  const padT = 24;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const yMaxRank = panel === 'IIT' ? 560 : 4200;
  const ticks = panel === 'IIT' ? [1, 150, 300, 450, 550] : [500, 1500, 2500, 3500, 4200];

  const getX = (i: number) => padL + (i / (YEARS_5.length - 1)) * plotW;
  // Inverted Y-Axis: Rank 1 sits at TOP (padT), larger rank sits toward BOTTOM (padT + plotH)
  const getInvertedY = (rank: number) => padT + (Math.min(yMaxRank, rank) / yMaxRank) * plotH;

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-300 font-bold mb-1">
            Graph 04 · Inverted Rank Axis (Tighter / Better Rank ↑)
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            5-Year CSE Closing Rank Drift (2022 → 2026) — Source: josaa.nic.in
          </h3>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setPanel('IIT')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold ${
              panel === 'IIT'
                ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
            }`}
          >
            Panel A: Top IITs (Adv AIR)
          </button>
          <button
            type="button"
            onClick={() => setPanel('NIT')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold ${
              panel === 'NIT'
                ? 'bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
            }`}
          >
            Panel B: Top NITs &amp; IIIT-A (CRL OS)
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(panel === 'IIT' ? IIT_CSE_5YR_DRIFT : NIT_IIIT_CSE_DRIFT).map((s) => {
          const active = selectedIds.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => toggleSeries(s.id)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold border flex items-center gap-1.5 transition-opacity ${
                active ? 'bg-slate-100 dark:bg-white/10 border-slate-300 dark:border-white/25' : 'opacity-45 border-transparent'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.colorHex }} />
              <span>{s.institute}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-center">
        <div className="xl:col-span-8 overflow-x-auto">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[520px] h-auto" role="img" aria-label="5-Year CSE Closing Rank Inverted Trend">
            <text x={padL} y="14" fontSize="9.5" fontWeight="800" fill="#10B981">↑ Tighter / Better Rank</text>
            {ticks.map((r) => (
              <g key={r}>
                <line x1={padL} y1={getInvertedY(r)} x2={w - padR} y2={getInvertedY(r)} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
                <text x={padL - 8} y={getInvertedY(r) + 4} textAnchor="end" fontSize="10" fontFamily="monospace" fill="#94A3B8">
                  #{r}
                </text>
              </g>
            ))}

            {series.map((s) => {
              const pts = YEARS_5.map((yr, idx) => (s.ranks[yr] !== undefined ? { yr, idx, val: s.ranks[yr] } : null)).filter(Boolean) as {
                yr: number;
                idx: number;
                val: number;
              }[];
              const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(p.idx)} ${getInvertedY(p.val)}`).join(' ');
              return (
                <g key={s.id}>
                  <path d={pathD} fill="none" stroke={s.colorHex} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                  {pts.map((p) => (
                    <circle
                      key={p.yr}
                      cx={getX(p.idx)}
                      cy={getInvertedY(p.val)}
                      r={p.idx === hoverYrIdx ? 5.5 : 3.5}
                      fill={p.idx === hoverYrIdx ? '#fff' : s.colorHex}
                      stroke={s.colorHex}
                      strokeWidth="2.2"
                    />
                  ))}
                </g>
              );
            })}

            {YEARS_5.map((yr, i) => (
              <g key={yr} className="cursor-pointer" onMouseEnter={() => setHoverYrIdx(i)} onClick={() => setHoverYrIdx(i)}>
                <text x={getX(i)} y={h - 10} textAnchor="middle" fontSize="11" fontWeight={i === hoverYrIdx ? '800' : '600'} fill={i === hoverYrIdx ? '#22D3EE' : '#94A3B8'}>
                  {yr}
                </text>
                <rect x={getX(i) - 36} y={padT} width={72} height={plotH + 20} fill="transparent" />
              </g>
            ))}
          </svg>
        </div>

        <div className="xl:col-span-4 rounded-2xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#080E1E] p-4 space-y-2.5 text-xs">
          <div className="font-mono text-xs font-bold uppercase text-cyan-600 dark:text-cyan-300 border-b border-slate-200 dark:border-white/10 pb-2">
            {YEARS_5[hoverYrIdx]} Closing Rank Summary
          </div>
          {series.map((s) => (
            <div key={s.id} className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-100">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.colorHex }} />
                {s.institute}
              </span>
              <span className="font-mono font-extrabold text-slate-900 dark:text-white">
                {s.displayLabels[YEARS_5[hoverYrIdx]] || '—'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * GRAPH 5: JoSAA 2026 Opening -> Closing Rank Dumbbell Capsules & CSAB 3-Year Bar Chart
 */
export const Graph5RankSpanVisualizer: React.FC<{
  rows?: typeof JOSAA_2026_RANK_SPANS;
  mode: 'josaa' | 'csab';
}> = ({ rows = JOSAA_2026_RANK_SPANS, mode }) => {
  if (mode === 'csab') {
    const maxVal = 48000;
    return (
      <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-rose-500 font-bold mb-1">
            Graph 05B · CSAB Special Round 1 3-Year CSE Trend (2023–2025)
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            JoSAA Round 5 → CSAB Vacant Seat Relaxation &amp; 3-Year CSE Benchmarks
          </h3>
        </div>
        <div className="space-y-3">
          {CSAB_3YR_TREND.map((row) => (
            <div key={row.instituteType} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080E1E] border border-slate-200/80 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-slate-900 dark:text-white">{row.instituteType}</span>
                <span className="font-mono text-amber-600 dark:text-amber-300">2025 Closing: {row.display2025}</span>
              </div>
              <div className="space-y-1.5">
                {[
                  { yr: '2023', val: row.y2023, disp: row.display2023, opacity: 0.55 },
                  { yr: '2024', val: row.y2024, disp: row.display2024, opacity: 0.75 },
                  { yr: '2025', val: row.y2025, disp: row.display2025, opacity: 1.0 },
                ].map((bar) => (
                  <div key={bar.yr} className="flex items-center gap-2.5 text-[11px]">
                    <span className="w-10 font-mono text-slate-500">{bar.yr}</span>
                    <div className="flex-1 h-3 rounded-full bg-slate-200/70 dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${Math.max(8, (bar.val / maxVal) * 100)}%`, backgroundColor: row.colorHex, opacity: bar.opacity }}
                      />
                    </div>
                    <span className="w-16 text-right font-mono font-bold text-slate-700 dark:text-slate-200">{bar.disp}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const maxSpan = Math.max(100, ...rows.map((r) => r.closingRank));
  return (
    <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-300 font-bold mb-1">
            Graph 05A · Floating 3D Opening → Closing Rank Capsules
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            Opening to Closing Rank Visualizer (Showing HS vs OS &amp; Institute Bands)
          </h3>
        </div>
        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
          JoSAA 2026 Round 5 Final Allotment
        </span>
      </div>

      <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
        {rows.map((r, idx) => {
          const leftPct = Math.max(0, (r.openingRank / maxSpan) * 100);
          const widthPct = Math.max(2.5, ((r.closingRank - r.openingRank) / maxSpan) * 100);
          const isHs = r.quota === 'HS';
          return (
            <div key={`${r.institute}-${r.branch}-${r.quota}-${idx}`} className="p-3 rounded-2xl bg-slate-50 dark:bg-[#080E1E] border border-slate-200/80 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-slate-900 dark:text-white">{r.institute}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                    {r.branch}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isHs ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                    }`}
                  >
                    {r.quota} Quota
                  </span>
                </div>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                  {r.openingDisplay} → <strong className="text-amber-600 dark:text-amber-300">{r.closingDisplay}</strong>
                </span>
              </div>
              <div className="relative h-3 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <div
                  className="absolute top-0 bottom-0 rounded-full shadow-sm"
                  style={{
                    left: `${Math.min(96, leftPct)}%`,
                    width: `${Math.min(100 - leftPct, widthPct)}%`,
                    background: isHs ? 'linear-gradient(90deg, #10B981, #34D399)' : 'linear-gradient(90deg, #F5C451, #22D3EE)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * GRAPH 6: BITSAT Campus-Wise Cut-Off Score Comparison Chart (out of 390)
 */
export const Graph6BitsatCampusChart: React.FC<{ yearKey: string }> = ({ yearKey }) => {
  const dataset = BITSAT_SCORES_BY_YEAR[yearKey] || BITSAT_SCORES_BY_YEAR['2025-26'];
  const chartRows = dataset.rows.slice(0, 9);
  const [hoverIdx, setHoverIdx] = useState<number>(0);

  const svgW = 760;
  const svgH = 215;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 46;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const getBarY = (score: number) => padT + ((390 - score) / 390) * plotH;
  const activeProg = chartRows[Math.min(hoverIdx, Math.max(0, chartRows.length - 1))];

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300 font-bold mb-1">
            Graph 06 · Score Out of 390 Comparison
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            BITSAT {dataset.label} — Pilani vs. K K Birla Goa vs. Hyderabad
          </h3>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#F5C451]" /> Pilani</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#22D3EE]" /> Goa</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#8B5CF6]" /> Hyderabad</span>
        </div>
      </div>

      {/* Grouped Vertical SVG Comparison + Active Programme Telemetry */}
      {activeProg && (
        <div className="rounded-2xl bg-slate-50/90 dark:bg-[#080E1E]/90 border border-slate-200/80 dark:border-white/10 p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-extrabold text-slate-900 dark:text-white">{activeProg.programme}</span>
            <div className="flex flex-wrap gap-2 font-mono text-[11px]">
              <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold">Pilani: {activeProg.pilani}</span>
              <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 font-bold">Goa: {activeProg.goa}</span>
              <span className="px-2 py-0.5 rounded bg-violet-500/15 text-violet-700 dark:text-violet-300 font-bold">Hyd: {activeProg.hyderabad}</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[560px] h-auto" role="img" aria-label="BITSAT Campus Score Grouped Bar Chart">
              {[150, 220, 300, 390].map((tick) => (
                <g key={tick}>
                  <line x1={padL} y1={getBarY(tick)} x2={svgW - padR} y2={getBarY(tick)} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
                  <text x={padL - 8} y={getBarY(tick) + 3.5} textAnchor="end" fontSize="9.5" fontFamily="monospace" fill="#94A3B8">
                    {tick}
                  </text>
                </g>
              ))}
              {chartRows.map((row, idx) => {
                const groupW = plotW / chartRows.length;
                const gx = padL + idx * groupW;
                const barW = Math.min(14, (groupW - 14) / 3);
                const startX = gx + (groupW - barW * 3 - 4) / 2;
                const shortLabel = row.programme.replace(/B\.E\.?\s*/i, '').replace(/M\.Sc\.?\s*/i, '').slice(0, 11);
                const vals = [
                  { v: row.pilaniNum, c: '#F5C451' },
                  { v: row.goaNum, c: '#22D3EE' },
                  { v: row.hyderabadNum, c: '#8B5CF6' },
                ];
                return (
                  <g key={row.programme} className="cursor-pointer" onMouseEnter={() => setHoverIdx(idx)} onClick={() => setHoverIdx(idx)}>
                    <rect x={gx + 2} y={padT} width={groupW - 4} height={plotH} rx="6" fill={hoverIdx === idx ? '#F5C451' : 'transparent'} fillOpacity={hoverIdx === idx ? 0.08 : 0} />
                    {vals.map((item, bIdx) => {
                      if (item.v === null) return null;
                      const by = getBarY(item.v);
                      return (
                        <rect
                          key={bIdx}
                          x={startX + bIdx * (barW + 2)}
                          y={by}
                          width={barW}
                          height={Math.max(2, padT + plotH - by)}
                          rx="3"
                          fill={item.c}
                          opacity={hoverIdx === idx ? 1 : 0.78}
                        />
                      );
                    })}
                    <text x={gx + groupW / 2} y={svgH - 16} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#94A3B8">
                      {shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {chartRows.map((row) => (
          <div key={row.programme} className="p-3 rounded-2xl bg-slate-50 dark:bg-[#080E1E] border border-slate-200/80 dark:border-white/10 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-extrabold text-slate-900 dark:text-white">{row.programme}</span>
              <span className="font-mono text-slate-600 dark:text-slate-300">
                Pilani: <strong>{row.pilani}</strong> · Goa: <strong>{row.goa}</strong> · Hyd: <strong>{row.hyderabad}</strong>
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { label: 'Pilani', val: row.pilaniNum, disp: row.pilani, color: '#F5C451' },
                { label: 'Goa', val: row.goaNum, disp: row.goa, color: '#22D3EE' },
                { label: 'Hyd', val: row.hyderabadNum, disp: row.hyderabad, color: '#8B5CF6' },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-2 text-[11px]">
                  <span className="w-10 font-mono text-slate-400">{c.label}</span>
                  <div className="flex-1 h-2.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                    {c.val !== null && (
                      <div className="h-full rounded-full" style={{ width: `${Math.min(100, (c.val / 390) * 100)}%`, backgroundColor: c.color }} />
                    )}
                  </div>
                  <span className="w-12 text-right font-mono font-bold text-slate-700 dark:text-slate-200">{c.disp}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * GRAPH 7: JEE Main & Advanced Marks vs Percentile vs Rank Smooth Curve
 */
export const Graph7MarksPercentileCurve: React.FC<{
  selectedTargetBand: string;
  onSelectBand: (band: string) => void;
}> = ({ selectedTargetBand, onSelectBand }) => {
  const [curveMode, setCurveMode] = useState<'main' | 'adv'>('main');
  const [sliderMarks, setSliderMarks] = useState<number>(155);
  const sortedMain = [...JEE_MAIN_29_BANDS_VERBATIM].reverse();

  const matchedBand = sortedMain.reduce((best, cur) =>
    Math.abs(cur.marksMid - sliderMarks) < Math.abs(best.marksMid - sliderMarks) ? cur : best,
  sortedMain[0]);

  const w = 760;
  const h = 285;
  const padL = 52;
  const padR = 24;
  const padT = 24;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const getMainX = (marksMid: number) => padL + (marksMid / 300) * plotW;
  const getMainY = (pct: number) => padT + ((100 - pct) / 100) * plotH;

  const advSorted = [...JEE_ADV_MARKS_VS_RANK_EXPECTED].reverse();
  const getAdvX = (marksMid: number) => padL + ((marksMid - 165) / (270 - 165)) * plotW;
  const getAdvY = (airMid: number) => padT + (airMid / 5200) * plotH;

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-300 font-bold mb-1">
            Graph 07 · Non-Linear Score Compression Curve
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            {curveMode === 'main'
              ? 'JEE Main Marks (0–300) vs. Percentile Curve (29 Verbatim Reference Bands)'
              : 'JEE Advanced Marks vs. Expected AIR Curve (Inverted Rank Scale)'}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCurveMode('main')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
              curveMode === 'main'
                ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
            }`}
          >
            JEE Main Percentile Curve
          </button>
          <button
            type="button"
            onClick={() => setCurveMode('adv')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
              curveMode === 'adv'
                ? 'bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
            }`}
          >
            JEE Advanced AIR Curve
          </button>
        </div>
      </div>

      {/* Interactive Marks Slider & Target Score Band Highlighter */}
      {curveMode === 'main' && matchedBand && (
        <div className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-[#080E1E]/85 p-4 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-600 dark:text-slate-300">Scrub Score Explorer (0–300 Marks)</span>
                <span className="font-mono text-amber-600 dark:text-amber-300 font-extrabold">
                  {sliderMarks} / 300 Marks → Band: {matchedBand.marksBand}
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={290}
                step={5}
                value={sliderMarks}
                aria-label="Explore JEE Main Marks Band"
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setSliderMarks(val);
                  if (val >= 250) onSelectBand('250+');
                  else if (val >= 180) onSelectBand('180–220');
                  else if (val >= 150) onSelectBand('150–180');
                  else if (val >= 90 && val <= 120) onSelectBand('90–120');
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="shrink-0 rounded-xl border border-cyan-300/60 dark:border-cyan-400/30 bg-white dark:bg-[#0D1426] px-4 py-2.5 text-xs">
              <div className="text-[10px] font-mono uppercase text-cyan-700 dark:text-cyan-300 font-bold">
                Verbatim Reference Percentile Range
              </div>
              <div className="text-sm font-extrabold font-mono text-slate-900 dark:text-white mt-0.5">
                {matchedBand.percentileRange}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
            <span className="font-mono uppercase text-[10px] text-slate-500">Target Score Band Highlighter:</span>
            {[
              { b: '250+', m: 265 },
              { b: '180–220', m: 195 },
              { b: '150–180', m: 165 },
              { b: '90–120', m: 105 },
            ].map((item) => (
              <button
                key={item.b}
                type="button"
                onClick={() => {
                  onSelectBand(item.b);
                  setSliderMarks(item.m);
                }}
                className={`px-3 py-1 rounded-full font-bold transition-all ${
                  selectedTargetBand === item.b
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-300/80 dark:hover:bg-white/15'
                }`}
              >
                {item.b} Marks
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        {curveMode === 'main' ? (
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[520px] h-auto" role="img" aria-label="JEE Main Marks vs Percentile Compression Curve">
            {[0, 25, 50, 75, 90, 100].map((p) => (
              <g key={p}>
                <line x1={padL} y1={getMainY(p)} x2={w - padR} y2={getMainY(p)} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
                <text x={padL - 8} y={getMainY(p) + 4} textAnchor="end" fontSize="9.5" fontFamily="monospace" fill="#94A3B8">
                  {p}%
                </text>
              </g>
            ))}

            {/* 2026 General Qualifying Threshold Reference */}
            <line
              x1={padL}
              y1={getMainY(93.4123549)}
              x2={w - padR}
              y2={getMainY(93.4123549)}
              stroke="#F5C451"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            />
            <text x={padL + 8} y={getMainY(93.4123549) - 5} textAnchor="start" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#F5C451">
              2026 GEN Cut-Off: 93.4123549%
            </text>

            {[0, 60, 120, 180, 240, 300].map((m) => (
              <text key={m} x={getMainX(m)} y={h - 10} textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#94A3B8">
                {m} Mks
              </text>
            ))}

            {/* 98-100 Compression Zone */}
            <rect x={getMainX(150)} y={padT} width={getMainX(300) - getMainX(150)} height={getMainY(98) - padT + 14} rx="8" fill="#F5C451" fillOpacity="0.09" />
            <text x={getMainX(225)} y={padT + 16} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#F5C451">
              98–100%ile Dense Compression Zone
            </text>

            {/* Active Slider Crosshair */}
            {matchedBand && (
              <line
                x1={getMainX(matchedBand.marksMid)}
                y1={padT}
                x2={getMainX(matchedBand.marksMid)}
                y2={padT + plotH}
                stroke="#22D3EE"
                strokeOpacity="0.55"
                strokeDasharray="3 3"
              />
            )}

            <path
              d={sortedMain.map((row, i) => `${i === 0 ? 'M' : 'L'} ${getMainX(row.marksMid)} ${getMainY((row.percentileLow + row.percentileHigh) / 2)}`).join(' ')}
              fill="none"
              stroke="#22D3EE"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {sortedMain.map((row) => {
              const active = matchedBand && matchedBand.marksBand === row.marksBand;
              const cy = getMainY((row.percentileLow + row.percentileHigh) / 2);
              return (
                <g key={row.marksBand} className="cursor-pointer" onClick={() => setSliderMarks(Math.round(row.marksMid / 5) * 5)}>
                  {active && (
                    <circle cx={getMainX(row.marksMid)} cy={cy} r="9" fill="#22D3EE" fillOpacity="0.22" />
                  )}
                  <circle
                    cx={getMainX(row.marksMid)}
                    cy={cy}
                    r={active ? 5 : 3.2}
                    fill={active ? '#22D3EE' : '#F5C451'}
                  />
                </g>
              );
            })}
          </svg>
        ) : (
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[520px] h-auto" role="img" aria-label="JEE Advanced Marks vs Expected Rank Curve">
            {[250, 1000, 2000, 3500, 5000].map((air) => (
              <g key={air}>
                <line x1={padL} y1={getAdvY(air)} x2={w - padR} y2={getAdvY(air)} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
                <text x={padL - 8} y={getAdvY(air) + 4} textAnchor="end" fontSize="9.5" fontFamily="monospace" fill="#94A3B8">
                  #{air}
                </text>
              </g>
            ))}
            {[170, 190, 210, 230, 250].map((m) => (
              <text key={m} x={getAdvX(m)} y={h - 10} textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#94A3B8">
                {m} Mks
              </text>
            ))}
            <path
              d={advSorted.map((row, i) => `${i === 0 ? 'M' : 'L'} ${getAdvX(row.marksMid)} ${getAdvY(row.airMid)}`).join(' ')}
              fill="none"
              stroke="#F5C451"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {advSorted.map((row) => (
              <circle key={row.marksBand} cx={getAdvX(row.marksMid)} cy={getAdvY(row.airMid)} r="4" fill="#22D3EE" />
            ))}
          </svg>
        )}
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        Disclaimer: Indicative shift-dependent reference bands across varying paper difficulty levels — treat strictly as targets, never guarantees.
      </p>
    </div>
  );
};
