// ==============================================================================
// Clean-Room Kinetic Countdown Showcase (HTML5 Canvas + SVG + Web Audio API)
// Mentored by Nelov Mallick (IIT Delhi) · 100% Free Forever
// Zero external video/audio assets · Zero fabricated ratings
// ==============================================================================

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { EXAM_CALENDAR_2027 } from '../../data/examCalendar2027';
import { studentStorage } from '../../utils/studentStorage';
import { Tilt3DCard } from '../ui/Tilt3DCard';

export interface HeroCountdownShowcaseProps {
  onStartFreeMock?: () => void;
}

const CYCLING_HEADLINES = [
  'Exam day is approaching.',
  'Train in real NTA CBT.',
  'Turn mocks into rank.',
  'Track every mark live.'
];

const FALLBACK_SESSION_1_ISO = '2027-01-20T09:00:00+05:30';

function getSession1TargetIso(): string {
  try {
    const entry = EXAM_CALENDAR_2027.find((e) => e.id === 'jee-main-2027');
    if (entry && entry.primaryDateISO && /^\d{4}-\d{2}-\d{2}$/.test(entry.primaryDateISO)) {
      return `${entry.primaryDateISO}T09:00:00+05:30`;
    }
  } catch {
    // Fallback cleanly
  }
  return FALLBACK_SESSION_1_ISO;
}

function formatCountdownParts(targetMs: number, nowMs: number) {
  const diff = Math.max(0, targetMs - nowMs);
  const totalSecs = Math.floor(diff / 1000);
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    text: `${String(days).padStart(2, '0')}d : ${pad(hours)}:${pad(mins)}:${pad(secs)}`,
    secs,
    expired: diff <= 0
  };
}

export const HeroCountdownShowcase: React.FC<HeroCountdownShowcaseProps> = ({ onStartFreeMock }) => {
  const [hasMounted, setHasMounted] = useState(false);
  const [nowMs, setNowMs] = useState<number>(0);
  const [headlineIdx, setHeadlineIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [reviewStats, setReviewStats] = useState<{ count: number; avg: number | null }>({
    count: 0,
    avg: null
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const targetIso = useMemo(() => getSession1TargetIso(), []);
  const targetMs = useMemo(() => new Date(targetIso).getTime(), [targetIso]);

  // Client mount + reduced-motion detection (prevents SSR/CSR hydration mismatch)
  useEffect(() => {
    setHasMounted(true);
    setNowMs(Date.now());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', onMqChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onMqChange);
    };
  }, []);

  // Live approved rating from public.site_reviews (zero fabricated defaults)
  useEffect(() => {
    let active = true;
    const loadRating = async () => {
      try {
        const list = await studentStorage.getPublicSiteReviews();
        if (!active || !Array.isArray(list)) return;
        const count = list.length;
        const avg =
          count > 0
            ? Number((list.reduce((s, r) => s + (Number(r.rating) || 0), 0) / count).toFixed(1))
            : null;
        setReviewStats({ count, avg });
      } catch {
        // Keep clean fallback badge if cloud reviews unavailable
      }
    };
    loadRating();
    const onUpdate = () => loadRating();
    window.addEventListener('nelov:site-reviews-updated', onUpdate);
    return () => {
      active = false;
      window.removeEventListener('nelov:site-reviews-updated', onUpdate);
    };
  }, []);

  // Live 1-second countdown interval
  useEffect(() => {
    if (!hasMounted) return;
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [hasMounted]);

  // Kinetic headline cycling
  useEffect(() => {
    if (!hasMounted || isPaused || prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setHeadlineIdx((prev) => (prev + 1) % CYCLING_HEADLINES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [hasMounted, isPaused, prefersReducedMotion]);

  // Web Audio API subtle focus pulse (muted by default, zero external MP3s)
  const triggerSoftPulse = (freq = 329.63) => {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.022, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } catch {
      // Ignore blocked audio contexts cleanly
    }
  };

  useEffect(() => {
    if (!soundOn || isPaused || prefersReducedMotion) return;
    triggerSoftPulse(329.63);
    const pulseTimer = window.setInterval(() => {
      triggerSoftPulse(293.66);
    }, 2000);
    return () => window.clearInterval(pulseTimer);
  }, [soundOn, isPaused, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.close) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // HTML5 Canvas subtle 60fps ambient particle & coordinate grid
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !hasMounted) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles = Array.from({ length: 34 }, (_, idx) => ({
      x: ((idx * 97) % 100) / 100,
      y: ((idx * 53) % 100) / 100,
      vx: ((idx % 2 === 0 ? 1 : -1) * (0.00012 + (idx % 5) * 0.00004)),
      vy: (-0.00014 - (idx % 4) * 0.00003),
      r: 0.9 + (idx % 3) * 0.55,
      gold: idx % 3 !== 0
    }));

    let rafId = 0;

    const drawFrame = (animateStep: boolean) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Faint grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.055)';
      ctx.lineWidth = 1;
      const step = 32;
      for (let gx = (w % step) / 2; gx < w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = (h % step) / 2; gy < h; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Ambient drifting particles
      for (const p of particles) {
        if (animateStep) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }
        const px = p.x * w;
        const py = p.y * h;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? 'rgba(245, 196, 81, 0.42)' : 'rgba(34, 211, 238, 0.34)';
        ctx.fill();
      }
    };

    drawFrame(false);
    if (isPaused || prefersReducedMotion) return;

    const tick = () => {
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [hasMounted, isPaused, prefersReducedMotion]);

  const countdown = hasMounted && nowMs > 0
    ? formatCountdownParts(targetMs, nowMs)
    : { text: '--d : --:--:--', secs: 0, expired: false };

  // SVG radial dial calculations (radius = 86 inside 220x220 viewBox)
  const radius = 86;
  const circumference = 2 * Math.PI * radius;
  const sweepProgress = hasMounted ? ((60 - countdown.secs) % 60) / 60 : 0.25;
  const dashOffset = circumference * (1 - Math.max(0.08, sweepProgress));
  const angleRad = (-90 + sweepProgress * 360) * (Math.PI / 180);
  const orbX = 110 + radius * Math.cos(angleRad);
  const orbY = 110 + radius * Math.sin(angleRad);

  const ratingBadgeText =
    reviewStats.count >= 3 && reviewStats.avg !== null
      ? `★ ${reviewStats.avg.toFixed(1)} · Student Rated`
      : '★ 100% Free · JEE 2027';

  return (
    <div className="relative py-2" style={{ perspective: '1200px' }}>
      {/* Corner Accent Brackets (Top-Right Gold/Blue, Bottom-Left Cyan/Slate) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 z-20 w-6 h-6 rounded-tr-xl border-t-2 border-r-2 border-blue-600 dark:border-[#F5C451]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-20 w-6 h-6 rounded-bl-xl border-b-2 border-l-2 border-slate-700 dark:border-cyan-400"
      />

      <Tilt3DCard
        maxTilt={5}
        perspective={1200}
        scale={1.01}
        className="relative rounded-[24px] p-2.5 sm:p-3 border border-slate-200/90 dark:border-[#F5C451]/25 bg-white/95 dark:bg-[#0D1426]/85 backdrop-blur-xl shadow-[0_24px_60px_-22px_rgba(15,23,42,0.18)] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88),0_0_44px_-18px_rgba(245,196,81,0.2)]"
      >
        {/* Dark Obsidian Inner Animated Stage */}
        <div
          className="relative rounded-[18px] overflow-hidden bg-[#060913] border border-slate-800/80 dark:border-white/10 min-h-[370px] sm:min-h-[410px] flex flex-col justify-between p-4 sm:p-5 select-none"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 75% 60% at 50% 42%, rgba(245, 196, 81, 0.09) 0%, rgba(13, 20, 38, 0.72) 55%, #060913 100%)'
          }}
        >
          {/* Ambient Canvas Layer */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
          />

          {/* Top Bar: Floating Rating Pill + Live Pulse Label */}
          <div className="relative z-10 flex items-center justify-between gap-2 flex-wrap">
            <span
              data-testid="hero-live-rating-badge"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#F5C451]/35 bg-[#0D1426]/90 backdrop-blur-md text-[11px] font-extrabold text-[#F5C451] shadow-sm"
            >
              <span>{ratingBadgeText}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono uppercase tracking-widest text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              NTA CBT ENGINE
            </span>
          </div>

          {/* Centerpiece: Glowing Radial Dial, Live Session 1 Countdown & Kinetic Headline */}
          <div className="relative z-10 flex flex-col items-center justify-center my-3 sm:my-4 space-y-3">
            <div className="relative w-[196px] h-[196px] sm:w-[216px] sm:h-[216px] flex items-center justify-center">
              <svg
                viewBox="0 0 220 220"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroArcGradTsx" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5C451" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>

                {/* Radial Ticks */}
                {Array.from({ length: 60 }, (_, idx) => {
                  const deg = idx * 6;
                  const rad = (deg * Math.PI) / 180;
                  const major = idx % 5 === 0;
                  const rIn = major ? 94 : 98;
                  const rOut = 103;
                  return (
                    <line
                      key={idx}
                      x1={110 + rIn * Math.cos(rad)}
                      y1={110 + rIn * Math.sin(rad)}
                      x2={110 + rOut * Math.cos(rad)}
                      y2={110 + rOut * Math.sin(rad)}
                      stroke={major ? 'rgba(245, 196, 81, 0.65)' : 'rgba(148, 163, 184, 0.25)'}
                      strokeWidth={major ? 1.5 : 0.9}
                    />
                  );
                })}

                {/* Track Circle */}
                <circle
                  cx="110"
                  cy="110"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="3.5"
                />

                {/* Sweeping Progress Arc */}
                <circle
                  cx="110"
                  cy="110"
                  r={radius}
                  fill="none"
                  stroke="url(#heroArcGradTsx)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  transform="rotate(-90 110 110)"
                  style={{ transition: 'stroke-dashoffset 0.85s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />

                {/* Orbital Marker Dot */}
                <circle cx={orbX} cy={orbY} r="4.5" fill="#F5C451" />
                <circle
                  cx={orbX}
                  cy={orbY}
                  r="8"
                  fill="none"
                  stroke="rgba(245, 196, 81, 0.4)"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Digital Countdown Inside Dial */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#F5C451] font-bold">
                  JEE MAIN S1 TARGET
                </span>
                <span
                  data-testid="hero-countdown-readout"
                  className="mt-1 font-mono text-lg sm:text-xl font-bold tracking-tight text-white tabular-nums"
                >
                  {countdown.text}
                </span>
                <span className="mt-1 text-[9px] font-mono text-slate-400">
                  20 JAN 2027 · 09:00 IST
                </span>
              </div>
            </div>

            {/* Compact 3-Track Standard Color Pill */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-[#0D1426]/90 text-[10px] font-extrabold tracking-wider text-slate-200">
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                PARTH
              </span>
              <span className="text-slate-500">·</span>
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                ASTRA
              </span>
              <span className="text-slate-500">·</span>
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                KARNA
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-[#F5C451]">2027</span>
            </div>

            {/* Kinetic Clip-Mask Cycling Headline */}
            <div className="h-9 sm:h-10 overflow-hidden flex items-center justify-center text-center px-2">
              <p
                key={headlineIdx}
                className="text-base sm:text-xl font-black tracking-tight text-white ms-hero-clip-in"
              >
                {CYCLING_HEADLINES[headlineIdx]}
              </p>
            </div>
          </div>

          {/* Bottom Utility Controls + Floating Champagne Gold CTA */}
          <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-white/10 flex-wrap">
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                data-testid="hero-sound-toggle"
                onClick={() => setSoundOn((prev) => !prev)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors flex items-center gap-1.5 ${
                  soundOn
                    ? 'border-[#F5C451]/60 bg-[#F5C451]/15 text-[#F5C451]'
                    : 'border-white/15 bg-white/5 hover:bg-white/10 text-slate-300'
                }`}
              >
                <span>{soundOn ? '🔊' : '🔇'}</span>
                <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
              </button>

              <button
                type="button"
                data-testid="hero-pause-toggle"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume showcase animation' : 'Pause showcase animation'}
                className="px-2.5 py-1.5 rounded-full text-[11px] font-bold border border-white/15 bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
              >
                {isPaused ? '▶ Play' : '⏸ Pause'}
              </button>
            </div>

            <button
              type="button"
              data-testid="hero-showcase-cta"
              onClick={() => {
                if (onStartFreeMock) {
                  onStartFreeMock();
                } else {
                  window.location.hash = '#/schedule?series=parth';
                }
              }}
              className="px-4 py-2 rounded-full bg-[#F5C451] hover:bg-[#F7D070] text-[#080B14] font-extrabold text-xs shadow-[0_6px_22px_-4px_rgba(245,196,81,0.55)] transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              ⚡ Start Free Mock →
            </button>
          </div>
        </div>
      </Tilt3DCard>
    </div>
  );
};
