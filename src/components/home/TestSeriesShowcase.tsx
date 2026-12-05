// ==============================================================================
// Single-Instance 3-Track Test Series Showcase (PARTH · ASTRA · KARNA 2027)
// Reads strictly from canonical TEST_SERIES_CONFIG & testsIndex
// ==============================================================================

import React from 'react';
import { Flame, Layers, Target } from 'lucide-react';
import { TEST_SERIES_CONFIG, TestSeriesDefinition } from '../../data/testSeriesConfig';
import { jeeMainsTests, astraTests, karnaTests } from '../../data/testsIndex';
import { Tilt3DCard } from '../ui/Tilt3DCard';

interface TestSeriesShowcaseProps {
  onSelectSeries?: (slug: string) => void;
}

function SeriesIcon({ iconName }: { iconName: TestSeriesDefinition['iconName'] }) {
  if (iconName === 'Target') return <Target className="w-5 h-5" strokeWidth={2.2} />;
  if (iconName === 'Flame') return <Flame className="w-5 h-5" strokeWidth={2.2} />;
  return <Layers className="w-5 h-5" strokeWidth={2.2} />;
}

export const TestSeriesShowcase: React.FC<TestSeriesShowcaseProps> = ({ onSelectSeries }) => {
  const handleOpenSeries = (slug: string) => {
    if (onSelectSeries) {
      onSelectSeries(slug);
    } else {
      window.location.hash = `#/schedule?series=${slug}`;
      window.scrollTo(0, 0);
    }
  };

  const getSeriesSlotMeta = (slug: TestSeriesDefinition['slug']) => {
    const items = slug === 'astra' ? astraTests : slug === 'karna' ? karnaTests : jeeMainsTests;
    const total = items.length;
    const live = items.filter((t) => t.status === 'live').length;
    return {
      total,
      live,
      label: live > 0 ? `${live} Live · ${total} Slots` : `${total} Slots`
    };
  };

  return (
    <section
      id="tests"
      className="scroll-mt-24 py-16 sm:py-24 bg-slate-50/85 dark:bg-[#0B101D] border-y border-slate-200/80 dark:border-white/5 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-[#F5C451]/10 border border-emerald-200 dark:border-[#F5C451]/30 text-emerald-700 dark:text-[#F5C451] text-[11px] font-extrabold uppercase tracking-wider">
              3-Track JEE 2027 Architecture
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              PARTH · ASTRA · KARNA 2027
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
              Three clearly color-separated mock series covering part-syllabus drills to full JEE Main &amp; JEE Advanced simulations — 100% free.
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleOpenSeries('parth')}
            className="self-start md:self-auto px-4 py-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 text-xs font-bold text-slate-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-white/10 transition-colors"
          >
            Open Full Schedule →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-testid="home-series-tracks">
          {TEST_SERIES_CONFIG.map((series) => {
            const slotMeta = getSeriesSlotMeta(series.slug);
            return (
              <Tilt3DCard
                key={series.id}
                maxTilt={6}
                perspective={1200}
                className={`relative overflow-hidden rounded-3xl bg-white/95 dark:bg-[#0D1426]/90 border border-slate-200/90 dark:border-white/10 ${series.tokens.topBorderClass} ${series.tokens.cardHoverBorderClass} p-6 sm:p-7 shadow-md hover:shadow-xl transition-all flex flex-col justify-between gap-5`}
              >
                {/* Crisp 3px Left Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full ${series.tokens.dotClass}`}
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={`w-10 h-10 rounded-2xl flex items-center justify-center ${series.tokens.iconBgClass}`}>
                      <SeriesIcon iconName={series.iconName} />
                    </span>

                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      <span
                        data-testid={`series-slot-badge-${series.slug}`}
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
                          slotMeta.live > 0
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/80'
                            : 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-white/5 dark:text-zinc-300 dark:border-white/10'
                        }`}
                      >
                        {slotMeta.live > 0 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
                        <span>{slotMeta.label}</span>
                      </span>

                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${series.tokens.badgeCombinedClass}`}>
                        {series.pillText}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                      {series.name}
                    </h3>
                    <p className="text-xs font-extrabold text-slate-700 dark:text-zinc-200 mt-1">
                      {series.summaryStats}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {series.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenSeries(series.slug)}
                  className={`w-full py-3 px-4 rounded-2xl font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 ${series.tokens.buttonClass}`}
                >
                  <span>Open {series.name} →</span>
                </button>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
