import React from 'react';
import { ExamType } from '../types';
import { HeroCountdownShowcase } from './home/HeroCountdownShowcase';
import { Tilt3DCard } from './ui/Tilt3DCard';
import { jeeMainsTests, astraTests, karnaTests } from '../data/testsIndex';

interface HeroProps {
  exam: ExamType;
  onOpenAuth?: (title?: string) => void;
  onNavigate?: (hash: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const goTo = (hash: string) => {
    if (onNavigate) {
      onNavigate(hash);
    } else {
      window.location.hash = hash;
    }
  };

  const handleLeaderboardClick = () => {
    const communityEl = document.getElementById('live-community');
    if (communityEl) {
      communityEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      goTo('#/leaderboard');
    }
  };

  const metricTiles = [
    {
      value: String(jeeMainsTests.length || 20),
      label: 'PARTH Part Tests',
      sub: 'PTM 01–20 Syllabus',
      dot: 'bg-[#22C55E]',
      accent: 'text-green-600 dark:text-green-400',
      borderHover: 'hover:border-green-400/60 dark:hover:border-green-500/40'
    },
    {
      value: String(astraTests.length || 20),
      label: 'ASTRA Main Mocks',
      sub: '300 Marks · 3 Hrs Slots',
      dot: 'bg-[#3B82F6]',
      accent: 'text-blue-600 dark:text-blue-400',
      borderHover: 'hover:border-blue-400/60 dark:hover:border-blue-500/40'
    },
    {
      value: String(karnaTests.length || 20),
      label: 'KARNA Adv Mocks',
      sub: 'Paper 1 & 2 Slots',
      dot: 'bg-[#EF4444]',
      accent: 'text-red-600 dark:text-red-400',
      borderHover: 'hover:border-red-400/60 dark:hover:border-red-500/40'
    },
    {
      value: '₹0',
      label: '100% Free · ₹0',
      sub: 'Zero Fees · Nelov Mallick',
      dot: 'bg-[#F5C451]',
      accent: 'text-amber-600 dark:text-[#F5C451]',
      borderHover: 'hover:border-amber-400/60 dark:hover:border-[#F5C451]/40'
    }
  ];

  return (
    <>
      <section id="home" className="relative pt-10 pb-14 sm:pt-16 sm:pb-20 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-300/70 dark:border-[#F5C451]/35 bg-emerald-50/90 dark:bg-[#F5C451]/10 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-[#F5C451]">
                  100% FREE · JEE 2027 PREP PORTAL
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-slate-900 dark:text-white leading-[1.06]">
                Master JEE 2027 <br />
                <span className="text-indigo-600 dark:text-[#F5C451]">
                  With Authentic CBT
                </span>{' '}
                <br />
                &amp; Deep Analytics.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Practice across <strong>60 structured test slots</strong> in{' '}
                <strong>PARTH, ASTRA, and KARNA 2027</strong> with live percentile prediction, crowd accuracy benchmarks, and academic mentorship by{' '}
                <strong className="text-slate-900 dark:text-white">Nelov Mallick (IIT Delhi)</strong>.
              </p>

              <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  data-testid="hero-explore-series-btn"
                  onClick={() => goTo('#/schedule?series=parth')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-slate-950 hover:bg-slate-800 dark:bg-[#F5C451] dark:hover:bg-[#F7D070] text-white dark:text-[#080B14] font-extrabold text-sm shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <span>Explore Test Series</span>
                  <span>→</span>
                </button>

                <button
                  type="button"
                  data-testid="hero-leaderboard-btn"
                  onClick={handleLeaderboardClick}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-slate-300 dark:border-white/20 bg-white/90 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-800 dark:text-zinc-100 font-bold text-sm transition-[background-color,border-color] flex items-center justify-center gap-2"
                >
                  <span>View Live Leaderboard</span>
                </button>
              </div>

              <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-bold text-slate-600 dark:text-zinc-300">
                <span className="inline-flex items-center gap-1.5"><span className="text-emerald-500">✓</span> 100% Free Forever</span>
                <span className="inline-flex items-center gap-1.5"><span className="text-emerald-500">✓</span> Exact NTA CBT UI</span>
                <span className="inline-flex items-center gap-1.5"><span className="text-emerald-500">✓</span> One-Time Free Login</span>
                <span className="inline-flex items-center gap-1.5"><span className="text-emerald-500">✓</span> 60 Total Test Slots</span>
              </div>
            </div>

            {/* Right Column: Kinetic Animated Countdown Showcase */}
            <div className="lg:col-span-6 w-full">
              <HeroCountdownShowcase onStartFreeMock={() => goTo('#/schedule?series=parth')} />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Tile Key Metrics Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" data-testid="home-metrics-strip">
          {metricTiles.map((stat, sIdx) => (
            <Tilt3DCard
              key={sIdx}
              maxTilt={4}
              perspective={1000}
              className={`rounded-3xl border border-slate-200/90 dark:border-white/10 ${stat.borderHover} bg-white/95 dark:bg-[#0D1426]/85 backdrop-blur-md p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-2 transition-[border-color,box-shadow]`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-3xl sm:text-4xl font-black tracking-tight tabular-nums ${stat.accent}`}>
                  {stat.value}
                </span>
                <span className={`w-2.5 h-2.5 rounded-full ${stat.dot}`} />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">{stat.label}</p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">{stat.sub}</p>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </section>
    </>
  );
};
