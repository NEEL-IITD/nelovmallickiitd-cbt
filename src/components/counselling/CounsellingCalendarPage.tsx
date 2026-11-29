import React, { useState, useEffect, useRef } from 'react';
import {
  COUNSELLING_OFFICIAL_LINKS,
  JOSAA_HIGHLIGHTS,
  JOSAA_2026_SCHEDULE,
  JOSAA_2025_REFERENCE_SCHEDULE,
  JOSAA_SEVEN_STEPS,
  JOSAA_WILLINGNESS_OPTIONS,
  JOSAA_FEE_TABLES,
  JOSAA_DOCUMENTS_NIT_PLUS,
  JOSAA_DOCUMENTS_IIT,
  PARTICIPATING_IITS_NIRF,
  PARTICIPATING_NITS_NIRF,
  PARTICIPATING_IIITS_NIRF,
  CSAB_HIGHLIGHTS,
  CSAB_2026_SCHEDULE,
  CSAB_SREF_FEE_MATRIX,
  CSAB_NEUT_DOCUMENTS,
  JOSAA_FAQS,
  CSAB_FAQS,
  OTHER_COUNSELLING_PORTALS,
  buildCounsellingGCalUrl,
} from '../../data/counsellingCalendarData';
import { CounsellingCrestBadge } from './CounsellingLogos';

interface CounsellingCalendarPageProps {
  onNavigate: (hash: string) => void;
}

const DOC_CHECKLIST_STORAGE_KEY = 'nelov_counselling_doc_checklist_v1';

const Glass3DCard: React.FC<{
  accentHex?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ accentHex = '#F5C451', className = '', children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<React.CSSProperties>({});
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const canTilt = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      transform: `perspective(1100px) rotateX(${((0.5 - py) * 6).toFixed(2)}deg) rotateY(${((px - 0.5) * 8).toFixed(2)}deg) translateY(-3px)`,
      transition: 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
    setGlare({ x: Math.round(px * 100), y: Math.round(py * 100), active: true });
  };

  const onLeave = () => {
    setTilt({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={tilt}
      className={`relative rounded-2xl border border-slate-200/90 dark:border-white/12 backdrop-blur-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: glare.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${glare.x}% ${glare.y}%, ${accentHex}20, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export const CounsellingCalendarPage: React.FC<CounsellingCalendarPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'josaa' | 'csab' | 'portals'>('overview');
  const [activeWillingness, setActiveWillingness] = useState<string>('float');
  const [instituteTab, setInstituteTab] = useState<'iit' | 'nit' | 'iiit'>('iit');
  const [instituteSearch, setInstituteSearch] = useState<string>('');
  const [scheduleCycle, setScheduleCycle] = useState<'2026' | '2025'>('2026');
  const [docMode, setDocMode] = useState<'nit' | 'iit' | 'neut'>('nit');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(DOC_CHECKLIST_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(DOC_CHECKLIST_STORAGE_KEY, JSON.stringify(checkedDocs));
    } catch {
      // ignore quota
    }
  }, [checkedDocs]);

  const toggleDoc = (key: string) => {
    setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeDocList =
    docMode === 'iit' ? JOSAA_DOCUMENTS_IIT : docMode === 'neut' ? CSAB_NEUT_DOCUMENTS : JOSAA_DOCUMENTS_NIT_PLUS;
  const completedDocsCount = activeDocList.filter((_, idx) => Boolean(checkedDocs[`${docMode}-${idx}`])).length;

  const selectedWillingnessObj =
    JOSAA_WILLINGNESS_OPTIONS.find((w) => w.key === activeWillingness) || JOSAA_WILLINGNESS_OPTIONS[1];

  const instituteRows =
    instituteTab === 'iit' ? PARTICIPATING_IITS_NIRF : instituteTab === 'nit' ? PARTICIPATING_NITS_NIRF : PARTICIPATING_IIITS_NIRF;
  const filteredInstitutes = instituteRows.filter((row) =>
    `${row.institute} ${row.nirf2024}`.toLowerCase().includes(instituteSearch.trim().toLowerCase())
  );

  return (
    <div
      id="counselling-calendar-root"
      className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#060913] text-slate-900 dark:text-[#F8FAFC] overflow-x-clip transition-colors duration-200"
    >
      {/* Ambient Fractal Noise Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 space-y-10">
        {/* Top Utility Bar + Cross Navigation Pills */}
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
              onClick={() => onNavigate('#/cut-offs-ranks')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/30 px-3.5 py-2 rounded-full hover:bg-amber-100 dark:hover:bg-amber-400/20 transition-colors"
            >
              <span>📊 Cut-Offs &amp; 3D Charts</span>
              <span>→</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/exam-calendar')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-400/10 border border-cyan-200 dark:border-cyan-400/30 px-3.5 py-2 rounded-full hover:bg-cyan-100 dark:hover:bg-cyan-400/20 transition-colors"
            >
              <span>📅 Exam Calendar 2026–27</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('#/schedule')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-400/30 px-3.5 py-2 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-500/25 transition-colors"
          >
            <span>PTM 2027 Free Mock Planner</span>
            <span>→</span>
          </button>
        </div>

        {/* 3D HERO STAGE */}
        <section
          aria-label="JEE Counselling Calendar 2026-27 Hero"
          className="relative rounded-[28px] border border-slate-200/90 dark:border-white/15 bg-gradient-to-br from-slate-900 via-[#0D1426] to-[#060913] text-white p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-80"
            style={{
              background:
                'radial-gradient(ellipse 68% 80% at 50% 0%, rgba(245,196,81,0.16), rgba(34,211,238,0.09) 45%, transparent 78%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-100">
                <span className="shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider">
                  2026–27
                </span>
                <span>JoSAA · CSAB Special / NEUT · JAC · BITSAT · State Portals</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-white">
                JEE Counselling{' '}
                <span className="font-serif italic font-normal text-amber-300">Command</span> Center
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Complete round-by-round schedules from the latest official JoSAA 2026 &amp; CSAB 2026 cycles (plus 2027 planning guide), SAF/PAF/SREF fee matrices, Freeze vs Float vs Slide vs Withdraw rules, interactive document checklist, and direct unrestricted official links.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={COUNSELLING_OFFICIAL_LINKS.josaa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg transition-all hover:scale-[1.02]"
                >
                  <span>Open Official JoSAA Portal</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={COUNSELLING_OFFICIAL_LINKS.csab}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg transition-all hover:scale-[1.02]"
                >
                  <span>Open Official CSAB Portal</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            {/* Right 3D Floating KPI Deck */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <Glass3DCard accentHex="#F5C451" className="bg-white/[0.06] border-white/15 p-4">
                <div className="flex items-center justify-between mb-2">
                  <CounsellingCrestBadge badgeKey="josaa" accentHex="#F5C451" size={38} />
                  <span className="text-[10px] font-mono uppercase text-amber-300 font-bold">JoSAA Pool</span>
                </div>
                <div className="text-2xl font-extrabold text-white tabular-nums">138</div>
                <div className="text-[11px] font-bold text-slate-200 mt-0.5">Participating Institutes</div>
                <div className="text-[10px] text-slate-400 mt-1">23 IITs · 31 NITs · 26 IIITs · 56+ GFTIs</div>
              </Glass3DCard>

              <Glass3DCard accentHex="#22D3EE" className="bg-white/[0.06] border-white/15 p-4">
                <div className="flex items-center justify-between mb-2">
                  <CounsellingCrestBadge badgeKey="csab" accentHex="#FB7185" size={38} />
                  <span className="text-[10px] font-mono uppercase text-cyan-300 font-bold">Rounds</span>
                </div>
                <div className="text-2xl font-extrabold text-white tabular-nums">5 + 2</div>
                <div className="text-[11px] font-bold text-slate-200 mt-0.5">JoSAA + CSAB Special</div>
                <div className="text-[10px] text-slate-400 mt-1">Plus NEUT &amp; Supernumerary Channels</div>
              </Glass3DCard>

              <Glass3DCard accentHex="#10B981" className="bg-white/[0.06] border-white/15 p-4">
                <div className="text-[10px] font-mono uppercase text-emerald-300 font-bold">Registration Fee</div>
                <div className="text-2xl font-extrabold text-emerald-300 mt-1 tabular-nums">INR 0</div>
                <div className="text-[11px] text-slate-300 mt-1">
                  Zero fee to register for JoSAA or CSAB; SAF/SREF only after allotment.
                </div>
              </Glass3DCard>

              <Glass3DCard accentHex="#8B5CF6" className="bg-white/[0.06] border-white/15 p-4">
                <div className="text-[10px] font-mono uppercase text-violet-300 font-bold">Seat Matrix Ref</div>
                <div className="text-2xl font-extrabold text-white mt-1 tabular-nums">59,937</div>
                <div className="text-[11px] text-slate-300 mt-1">
                  17,760 IIT · 24,229 NIT · 8,546 IIIT · 9,402 GFTI seats
                </div>
              </Glass3DCard>
            </div>
          </div>

          {/* 3D Segmented Module Switcher */}
          <div
            role="tablist"
            aria-label="Counselling Calendar Sections"
            className="relative z-10 mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2"
          >
            {[
              { id: 'overview', label: 'Overview & Timeline' },
              { id: 'josaa', label: 'JoSAA Counselling' },
              { id: 'csab', label: 'CSAB Special / NEUT' },
              { id: 'portals', label: 'Other Portals (JAC / BITS / State)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-950 shadow-lg scale-[1.02]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15 border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* TAB 1: OVERVIEW & TIMELINE */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Interactive JoSAA -> CSAB Bridge SVG Visual */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400 font-bold mb-1">
                    End-to-End Counselling Bridge Diagram
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    From JEE Ranks → JoSAA (IIT + NIT+) → CSAB Vacant Seats
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('#/cut-offs-ranks')}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition-colors"
                >
                  Check Opening &amp; Closing Ranks →
                </button>
              </div>

              <div className="overflow-x-auto pb-2">
                <svg viewBox="0 0 980 230" className="w-full min-w-[700px] h-auto" role="img" aria-label="JoSAA to CSAB seat allocation bridge flowchart">
                  <defs>
                    <linearGradient id="cc-grad-1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F5C451" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.12" />
                    </linearGradient>
                    <linearGradient id="cc-grad-2" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.14" />
                    </linearGradient>
                    <linearGradient id="cc-grad-3" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FB7185" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.14" />
                    </linearGradient>
                  </defs>

                  {/* Node 1: Ranks */}
                  <rect x="12" y="25" width="205" height="175" rx="18" fill="url(#cc-grad-1)" stroke="#F5C451" strokeWidth="1.6" />
                  <text x="30" y="54" fill="#F5C451" fontSize="11" fontWeight="800" fontFamily="monospace">STAGE 01 · RESULTS</text>
                  <text x="30" y="80" fill="currentColor" fontSize="15" fontWeight="800">JEE Main &amp; Adv Ranks</text>
                  <text x="30" y="106" fill="#94A3B8" fontSize="11.5">• JEE Main: 20 Apr (10:00)</text>
                  <text x="30" y="126" fill="#94A3B8" fontSize="11.5">• JEE Adv: 1 Jun (10:00)</text>
                  <text x="30" y="152" fill="#22D3EE" fontSize="11" fontWeight="700">IITs use Adv AIR</text>
                  <text x="30" y="170" fill="#22D3EE" fontSize="11" fontWeight="700">NIT+ uses Main CRL</text>

                  <path d="M219 112 L255 112" stroke="#22D3EE" strokeWidth="2.5" strokeDasharray="4 3" />
                  <polygon points="255,106 266,112 255,118" fill="#22D3EE" />

                  {/* Node 2: JoSAA */}
                  <rect x="268" y="25" width="235" height="175" rx="18" fill="url(#cc-grad-2)" stroke="#22D3EE" strokeWidth="1.6" />
                  <text x="286" y="54" fill="#22D3EE" fontSize="11" fontWeight="800" fontFamily="monospace">STAGE 02 · JOSAA 5 ROUNDS</text>
                  <text x="286" y="80" fill="currentColor" fontSize="15" fontWeight="800">Centralized JoSAA</text>
                  <text x="286" y="106" fill="#94A3B8" fontSize="11.5">• 2 Jun – 21 Jul (R1–R5)</text>
                  <text x="286" y="126" fill="#94A3B8" fontSize="11.5">• 2 Mock Rounds + Choice Lock</text>
                  <text x="286" y="146" fill="#94A3B8" fontSize="11.5">• Freeze / Float / Slide / Exit</text>
                  <text x="286" y="172" fill="#F5C451" fontSize="11" fontWeight="700">IITs Finalize at Round 5</text>

                  <path d="M505 85 L542 85" stroke="#10B981" strokeWidth="2.5" />
                  <polygon points="542,79 553,85 542,91" fill="#10B981" />
                  <path d="M505 142 L542 142" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="4 3" />
                  <polygon points="542,136 553,142 542,148" fill="#FB7185" />

                  {/* Node 3A: PAF / Admission */}
                  <rect x="555" y="20" width="195" height="90" rx="14" fill="rgba(16,185,129,0.12)" stroke="#10B981" strokeWidth="1.6" />
                  <text x="571" y="45" fill="#10B981" fontSize="10.5" fontWeight="800" fontFamily="monospace">CONFIRMED SEAT</text>
                  <text x="571" y="67" fill="currentColor" fontSize="13.5" fontWeight="800">Pay PAF (22–24 Jul)</text>
                  <text x="571" y="87" fill="#94A3B8" fontSize="11">NIT+ Seat Stays Safe!</text>

                  {/* Node 3B: Vacant flow */}
                  <rect x="555" y="124" width="195" height="82" rx="14" fill="rgba(251,113,133,0.12)" stroke="#FB7185" strokeWidth="1.6" />
                  <text x="571" y="148" fill="#FB7185" fontSize="10.5" fontWeight="800" fontFamily="monospace">VACANT NIT+ SEATS</text>
                  <text x="571" y="168" fill="currentColor" fontSize="13.5" fontWeight="800">Move to CSAB</text>
                  <text x="571" y="188" fill="#94A3B8" fontSize="11">Fresh Registration (28 Jul)</text>

                  <path d="M752 162 L784 132" stroke="#FB7185" strokeWidth="2.2" />
                  <path d="M752 68 L784 95" stroke="#10B981" strokeWidth="2.2" />

                  {/* Node 4: CSAB Special */}
                  <rect x="786" y="25" width="182" height="175" rx="18" fill="url(#cc-grad-3)" stroke="#FB7185" strokeWidth="1.6" />
                  <text x="802" y="54" fill="#FB7185" fontSize="11" fontWeight="800" fontFamily="monospace">STAGE 03 · CSAB</text>
                  <text x="802" y="80" fill="currentColor" fontSize="15" fontWeight="800">CSAB Special / NEUT</text>
                  <text x="802" y="106" fill="#94A3B8" fontSize="11.5">• 28 Jul – 18 Aug 2026</text>
                  <text x="802" y="126" fill="#94A3B8" fontSize="11.5">• NIT+IIIT+GFTI Only</text>
                  <text x="802" y="146" fill="#94A3B8" fontSize="11.5">• No IITs Included</text>
                  <text x="802" y="172" fill="#F5C451" fontSize="11" fontWeight="700">Ranks Relax ~500–2,000+</text>
                </svg>
              </div>
            </section>

            {/* Quick JoSAA vs CSAB Side-by-Side Comparison + Key Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Glass3DCard accentHex="#22D3EE" className="bg-white/95 dark:bg-[#0D1426]/85 p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <CounsellingCrestBadge badgeKey="josaa" accentHex="#F5C451" size={44} />
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">JoSAA 2026–27 Overview</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">IITs · NITs · IIEST · IIITs · Other GFTIs</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('josaa')}
                    className="px-3 py-1.5 rounded-lg bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 font-bold text-xs"
                  >
                    Full Guide →
                  </button>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-white/10 text-xs">
                  {JOSAA_HIGHLIGHTS.slice(0, 7).map((row) => (
                    <div key={row.label} className="py-2 flex items-start justify-between gap-4">
                      <span className="text-slate-500 dark:text-slate-400 shrink-0">{row.label}</span>
                      <span className="font-bold text-slate-900 dark:text-slate-100 text-right">{row.value}</span>
                    </div>
                  ))}
                </div>
              </Glass3DCard>

              <Glass3DCard accentHex="#FB7185" className="bg-white/95 dark:bg-[#0D1426]/85 p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <CounsellingCrestBadge badgeKey="csab" accentHex="#FB7185" size={44} />
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">CSAB Special, NEUT &amp; Supernumerary</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Vacant Seats After JoSAA · NIT+ System Only</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('csab')}
                    className="px-3 py-1.5 rounded-lg bg-rose-500/15 text-rose-700 dark:text-rose-300 font-bold text-xs"
                  >
                    Full Guide →
                  </button>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-white/10 text-xs">
                  {CSAB_HIGHLIGHTS.slice(0, 7).map((row) => (
                    <div key={row.label} className="py-2 flex items-start justify-between gap-4">
                      <span className="text-slate-500 dark:text-slate-400 shrink-0">{row.label}</span>
                      <span className="font-bold text-slate-900 dark:text-slate-100 text-right">{row.value}</span>
                    </div>
                  ))}
                </div>
              </Glass3DCard>
            </div>

            {/* Key Deadlines Snapshot (+ GCal) & Document Progress */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-amber-600 dark:text-amber-300 font-bold">
                      2026 Official Milestones · + Add to Google Calendar
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Critical JoSAA &amp; CSAB Dates at a Glance
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('josaa')}
                    className="text-xs font-extrabold text-cyan-700 dark:text-cyan-300 hover:underline"
                  >
                    See All 52 Dates →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    ...JOSAA_2026_SCHEDULE.filter((r) => r.type === 'event' && ['2026-06-02', '2026-06-13', '2026-07-16', '2026-07-22'].includes(r.gcalISO || '')).slice(0, 4),
                    ...CSAB_2026_SCHEDULE.filter((r) => ['2026-07-28', '2026-08-13'].includes(r.gcalISO || '')).slice(0, 2),
                  ].map((m, idx) => (
                    <div
                      key={`${m.date}-${idx}`}
                      className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] p-3.5 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-300">
                          {m.date}{m.timeIST ? ` · ${m.timeIST} IST` : ''}
                        </div>
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2">
                          {m.event}
                        </div>
                      </div>
                      {m.gcalISO && (
                        <a
                          href={buildCounsellingGCalUrl({
                            title: m.event.slice(0, 80),
                            startDateISO: m.gcalISO,
                            endDateISO: m.gcalEndISO || m.gcalISO,
                            details: `${m.date} (${m.timeIST || 'Check portal IST'}) — ${m.event}`,
                            officialUrl: m.gcalISO >= '2026-07-28' ? COUNSELLING_OFFICIAL_LINKS.csab : COUNSELLING_OFFICIAL_LINKS.josaa,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-[10px] font-extrabold text-cyan-800 dark:text-cyan-300"
                        >
                          + GCal ↗
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Document Checklist Progress Summary */}
              <div className="rounded-3xl border border-emerald-200 dark:border-emerald-400/25 bg-gradient-to-br from-emerald-50/90 to-white dark:from-[#0D1F1C]/80 dark:to-[#0D1426]/95 p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300 font-bold">
                    Verification Readiness
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Document Vault Progress
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Track required originals &amp; scanned PDFs for NIT+ (10 docs), IIT Reporting (9 docs), and CSAB NEUT (12 docs) offline in your browser.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="text-slate-700 dark:text-slate-200 uppercase">
                      {docMode === 'nit' ? 'NIT+ Checklist' : docMode === 'iit' ? 'IIT Checklist' : 'CSAB NEUT'}
                    </span>
                    <span className="text-emerald-700 dark:text-emerald-300 tabular-nums">
                      {completedDocsCount} / {activeDocList.length} Ready
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300"
                      style={{ width: `${Math.round((completedDocsCount / Math.max(1, activeDocList.length)) * 100)}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('josaa')}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition-colors"
                >
                  Open Interactive Document Checklist →
                </button>
              </div>
            </div>

            {/* Parallel National & State Portals Preview Strip */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300 font-bold">
                    Separate Mandatory Registrations Outside JoSAA
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    8 Parallel National &amp; State Counselling Portals
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('portals')}
                  className="px-3.5 py-2 rounded-xl bg-violet-500/15 hover:bg-violet-500/25 border border-violet-400/30 text-violet-700 dark:text-violet-300 text-xs font-extrabold transition-colors"
                >
                  Compare All 8 Portals →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {OTHER_COUNSELLING_PORTALS.slice(0, 4).map((p) => (
                  <div key={p.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] p-4 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white">{p.name}</span>
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: p.accentHex }} />
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">{p.collegesCovered}</p>
                    </div>
                    <a
                      href={p.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-extrabold text-cyan-700 dark:text-cyan-300 hover:underline flex items-center justify-between"
                    >
                      <span>{p.expectedTimeline}</span>
                      <span>Portal ↗</span>
                    </a>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: JOSAA COUNSELLING COMPLETE MODULE */}
        {activeTab === 'josaa' && (
          <div className="space-y-8">
            {/* Schedule Table (2026 Verbatim Official Cycle + 2025 Reference Toggle) */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400 font-bold mb-1">
                    Official Round-by-Round Schedule · josaa.nic.in
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    JoSAA 2026 Counselling Schedule (Latest Official Reference Cycle)
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    2027 counselling dates will follow a similar June–July cycle; verify exact updates live on josaa.nic.in.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setScheduleCycle('2026')}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold ${
                      scheduleCycle === '2026'
                        ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    2026 Official Cycle (42 Rows)
                  </button>
                  <button
                    type="button"
                    onClick={() => setScheduleCycle('2025')}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold ${
                      scheduleCycle === '2025'
                        ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    2025 Reference
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-slate-100 dark:bg-white/[0.06] text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    <tr>
                      <th className="p-3 sm:p-3.5">Date</th>
                      {scheduleCycle === '2026' && <th className="p-3 sm:p-3.5 whitespace-nowrap">Time (IST)</th>}
                      <th className="p-3 sm:p-3.5">Event / Milestone</th>
                      {scheduleCycle === '2026' && <th className="p-3 sm:p-3.5 text-right">Calendar</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                    {(scheduleCycle === '2026' ? JOSAA_2026_SCHEDULE : JOSAA_2025_REFERENCE_SCHEDULE).map((row, idx) =>
                      row.type === 'divider' ? (
                        <tr key={idx} className="bg-indigo-50/90 dark:bg-cyan-950/35">
                          <td colSpan={4} className="p-2.5 sm:px-3.5 font-extrabold text-xs uppercase tracking-wider text-indigo-800 dark:text-cyan-300">
                            {row.event}
                          </td>
                        </tr>
                      ) : (
                        <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.03]">
                          <td className="p-3 sm:p-3.5 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.date}</td>
                          {scheduleCycle === '2026' && (
                            <td className="p-3 sm:p-3.5 font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                              {row.timeIST || '—'}
                            </td>
                          )}
                          <td className="p-3 sm:p-3.5 text-slate-700 dark:text-slate-200 leading-relaxed">{row.event}</td>
                          {scheduleCycle === '2026' && (
                            <td className="p-3 sm:p-3.5 text-right whitespace-nowrap">
                              {row.gcalISO ? (
                                <a
                                  href={buildCounsellingGCalUrl({
                                    title: `JoSAA Counselling: ${row.event.slice(0, 65)}`,
                                    startDateISO: row.gcalISO,
                                    endDateISO: row.gcalEndISO,
                                    details: row.event,
                                    officialUrl: COUNSELLING_OFFICIAL_LINKS.josaa,
                                  })}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 hover:bg-amber-400 hover:text-slate-950 font-bold text-[11px] transition-colors"
                                >
                                  + GCal
                                </a>
                              ) : (
                                '—'
                              )}
                            </td>
                          )}
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Interactive 3D Decision Diagram: Freeze vs Float vs Slide vs Withdraw */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-5">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400 font-bold mb-1">
                  Interactive Willingness Decision Tree
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  Seat Confirmation: Freeze vs. Float vs. Slide vs. Withdraw
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {JOSAA_WILLINGNESS_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setActiveWillingness(opt.key)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      activeWillingness === opt.key
                        ? 'bg-slate-900 text-white dark:bg-white/10 border-amber-400 shadow-lg'
                        : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-base font-extrabold" style={{ color: opt.accent }}>
                        {opt.title}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: opt.accent }} />
                    </div>
                    <div className="text-[11px] font-bold opacity-85">{opt.badge}</div>
                  </button>
                ))}
              </div>

              <div
                className="rounded-2xl border p-5 space-y-3 bg-slate-50 dark:bg-[#080E1E]"
                style={{ borderColor: `${selectedWillingnessObj.accent}55` }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {selectedWillingnessObj.title} — {selectedWillingnessObj.badge}
                  </h3>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                    style={{
                      backgroundColor: `${selectedWillingnessObj.accent}22`,
                      color: selectedWillingnessObj.accent,
                    }}
                  >
                    Active Simulation
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200">{selectedWillingnessObj.summary}</p>
                <div className="p-3 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 font-mono text-xs text-cyan-700 dark:text-cyan-300">
                  {selectedWillingnessObj.flow}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <strong>When to choose:</strong> {selectedWillingnessObj.whenToChoose}
                </p>
              </div>
            </section>

            {/* 7 Steps + SAF / PAF Fees */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  JoSAA 7-Step Process &amp; Eligibility
                </h2>
                <div className="space-y-2.5">
                  {JOSAA_SEVEN_STEPS.map((st) => (
                    <div
                      key={st.step}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10"
                    >
                      <span className="shrink-0 w-8 h-8 rounded-lg bg-amber-400/20 text-amber-700 dark:text-amber-300 font-mono text-xs font-extrabold flex items-center justify-center">
                        {st.step}
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-slate-900 dark:text-white">{st.title}</div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{st.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="lg:col-span-5 space-y-6">
                <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Seat Acceptance Fee (SAF) &amp; PAF
                  </h2>
                  <div className="space-y-3 text-xs">
                    <div className="font-bold text-cyan-700 dark:text-cyan-300 uppercase tracking-wider text-[11px]">
                      Seat Acceptance Fee (SAF)
                    </div>
                    {JOSAA_FEE_TABLES.saf.map((r) => (
                      <div key={r.category} className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
                        <div className="text-slate-600 dark:text-slate-300">{r.category}</div>
                        <div className="font-extrabold text-slate-900 dark:text-white mt-1">{r.fee}</div>
                      </div>
                    ))}
                    <div className="font-bold text-amber-600 dark:text-amber-300 uppercase tracking-wider text-[11px] pt-2">
                      Partial Admission Fee (PAF — NIT+ System Only)
                    </div>
                    {JOSAA_FEE_TABLES.paf.map((r) => (
                      <div key={r.category} className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
                        <div className="text-slate-600 dark:text-slate-300">{r.category}</div>
                        <div className="font-extrabold text-slate-900 dark:text-white mt-1">{r.fee}</div>
                      </div>
                    ))}
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Non-payment of SAF or PAF forfeits the allotted seat. Class XII rule: 75% (65% SC/ST/PwD) or top-20 board percentile.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Interactive Document Checklist + Participating Institutes */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section className="lg:col-span-5 rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Document Verification Checklist
                  </h2>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-extrabold">
                    {completedDocsCount}/{activeDocList.length} Ready
                  </span>
                </div>

                <div className="flex gap-1.5">
                  {[
                    { id: 'nit', label: 'NIT+ System' },
                    { id: 'iit', label: 'IITs' },
                    { id: 'neut', label: 'CSAB NEUT' },
                  ].map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDocMode(d.id as typeof docMode)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                        docMode === d.id
                          ? 'bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                  {activeDocList.map((doc, idx) => {
                    const key = `${docMode}-${idx}`;
                    const checked = Boolean(checkedDocs[key]);
                    return (
                      <label
                        key={key}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'bg-emerald-500/10 border-emerald-500/35 text-slate-800 dark:text-emerald-200'
                            : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDoc(key)}
                          className="mt-0.5 rounded accent-emerald-500"
                        />
                        <span className={checked ? 'line-through opacity-80' : ''}>{doc}</span>
                      </label>
                    );
                  })}
                </div>
              </section>

              <section className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Participating Institutes &amp; NIRF 2024
                  </h2>
                  <input
                    type="search"
                    value={instituteSearch}
                    onChange={(e) => setInstituteSearch(e.target.value)}
                    placeholder="Filter IIT, NIT, IIIT..."
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#060913] text-xs w-48"
                  />
                </div>

                <div className="flex gap-2">
                  {[
                    { id: 'iit', label: '23 IITs' },
                    { id: 'nit', label: '31 NITs + IIEST' },
                    { id: 'iiit', label: '26 IIITs' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setInstituteTab(t.id as typeof instituteTab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                        instituteTab === t.id
                          ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="max-h-[340px] overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.06] sticky top-0">
                      <tr>
                        <th className="p-2.5 font-mono uppercase">Institute</th>
                        <th className="p-2.5 font-mono uppercase text-right">NIRF 2024</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                      {filteredInstitutes.map((row) => (
                        <tr key={row.institute}>
                          <td className="p-2.5 font-bold text-slate-800 dark:text-slate-100">{row.institute}</td>
                          <td className="p-2.5 font-mono text-right text-cyan-700 dark:text-cyan-300 font-bold">{row.nirf2024}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            {/* JoSAA FAQs */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">JoSAA Frequently Asked Questions</h2>
              <div className="space-y-2.5">
                {JOSAA_FAQS.map((faq, idx) => (
                  <div key={faq.q} className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-4 text-left text-xs sm:text-sm font-bold text-slate-900 dark:text-white bg-slate-50/80 dark:bg-white/[0.03]"
                    >
                      <span>{faq.q}</span>
                      <span>{openFaqIdx === idx ? '−' : '+'}</span>
                    </button>
                    {openFaqIdx === idx && (
                      <div className="p-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-white dark:bg-[#080E1E]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: CSAB SPECIAL / NEUT / SUPERNUMERARY MODULE */}
        {activeTab === 'csab' && (
          <div className="space-y-8">
            {/* Warning + 3 Channels */}
            <div className="rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-xs sm:text-sm text-rose-900 dark:text-rose-200 font-semibold flex flex-wrap items-center justify-between gap-3">
              <span>
                <strong>Important Rule:</strong> CSAB covers the <strong>NIT+ System ONLY</strong> (NITs, IIITs, IIEST &amp; GFTIs). IITs do NOT participate in CSAB. Your existing JoSAA NIT+ seat stays safe unless CSAB allots a new seat.
              </span>
              <a
                href={COUNSELLING_OFFICIAL_LINKS.csab}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-rose-500 text-white font-extrabold text-xs"
              >
                csab.nic.in ↗
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Glass3DCard accentHex="#FB7185" className="bg-white/95 dark:bg-[#0D1426]/90 p-5 space-y-2">
                <div className="text-[11px] font-mono uppercase text-rose-500 font-bold">Channel 01</div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">CSAB Special Round</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Allocates unfilled NIT+ seats left after final JoSAA Round 5. Fresh registration &amp; choice filling required (`Type-1` to `Type-9` candidates eligible).
                </p>
              </Glass3DCard>
              <Glass3DCard accentHex="#22D3EE" className="bg-white/95 dark:bg-[#0D1426]/90 p-5 space-y-2">
                <div className="text-[11px] font-mono uppercase text-cyan-500 font-bold">Channel 02</div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">CSAB NEUT Round</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Dedicated to <strong>08 North-Eastern states + 05 Union Territories</strong> for AICTE-approved institutes. SAF = INR 5,000 (INR 3,000 refundable on R1/R2 withdrawal).
                </p>
              </Glass3DCard>
              <Glass3DCard accentHex="#F5C451" className="bg-white/95 dark:bg-[#0D1426]/90 p-5 space-y-2">
                <div className="text-[11px] font-mono uppercase text-amber-500 font-bold">Channel 03</div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">CSAB Supernumerary</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Supernumerary seats at <strong>NIT Calicut, NIT Durgapur &amp; SVNIT Surat</strong> exclusively for UT candidates (A&amp;N Islands, Lakshadweep, Daman &amp; Diu, DNH).
                </p>
              </Glass3DCard>
            </div>

            {/* CSAB 2026 Schedule */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                CSAB 2026 Exam Dates &amp; Schedule (Official Reference Cycle)
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 dark:bg-white/[0.06] text-[11px] font-mono uppercase">
                    <tr>
                      <th className="p-3">Date Window</th>
                      <th className="p-3">CSAB Event</th>
                      <th className="p-3 text-right">Calendar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                    {CSAB_2026_SCHEDULE.map((row) => (
                      <tr key={row.date + row.event}>
                        <td className="p-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.date}</td>
                        <td className="p-3 text-slate-700 dark:text-slate-200">{row.event}</td>
                        <td className="p-3 text-right whitespace-nowrap">
                          {row.gcalISO ? (
                            <a
                              href={buildCounsellingGCalUrl({
                                title: `CSAB: ${row.event.slice(0, 60)}`,
                                startDateISO: row.gcalISO,
                                endDateISO: row.gcalEndISO,
                                details: row.event,
                                officialUrl: COUNSELLING_OFFICIAL_LINKS.csab,
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 hover:bg-amber-400 hover:text-slate-950 font-bold text-[11px]"
                            >
                              + GCal
                            </a>
                          ) : (
                            '—'
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* CSAB SREF Fee Matrix (Type 1 - 9) */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  CSAB Special Round Enrollment Fee (SREF) Matrix — Types 1 to 9
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Prior SAF/PAF paid during JoSAA is automatically adjusted towards CSAB Special Round IAF-I + SRPF.
                </p>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-white/[0.06] font-mono uppercase">
                    <tr>
                      <th className="p-3">Type</th>
                      <th className="p-3">Eligibility Description</th>
                      <th className="p-3">GEN / EWS / OBC-NCL Fee Adjusted</th>
                      <th className="p-3">GEN / EWS / OBC-NCL SREF</th>
                      <th className="p-3">SC / ST / PwD Fee Adjusted</th>
                      <th className="p-3">SC / ST / PwD SREF</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                    {CSAB_SREF_FEE_MATRIX.map((r) => (
                      <tr key={r.candidateType}>
                        <td className="p-3 font-extrabold text-cyan-700 dark:text-cyan-300 whitespace-nowrap">{r.candidateType}</td>
                        <td className="p-3 text-slate-700 dark:text-slate-200">{r.description}</td>
                        <td className="p-3 font-mono">{r.genFeeAdjusted}</td>
                        <td className="p-3 font-mono font-bold text-amber-600 dark:text-amber-300">{r.genSref}</td>
                        <td className="p-3 font-mono">{r.reservedFeeAdjusted}</td>
                        <td className="p-3 font-mono font-bold text-emerald-600 dark:text-emerald-300">{r.reservedSref}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* CSAB FAQs */}
            <section className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0D1426]/90 p-5 sm:p-7 shadow-xl space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">CSAB Frequently Asked Questions</h2>
              <div className="space-y-2.5">
                {CSAB_FAQS.map((faq, idx) => {
                  const key = idx + 100;
                  return (
                    <div key={faq.q} className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(openFaqIdx === key ? null : key)}
                        className="w-full flex items-center justify-between p-4 text-left text-xs sm:text-sm font-bold text-slate-900 dark:text-white bg-slate-50/80 dark:bg-white/[0.03]"
                      >
                        <span>{faq.q}</span>
                        <span>{openFaqIdx === key ? '−' : '+'}</span>
                      </button>
                      {openFaqIdx === key && (
                        <div className="p-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-white dark:bg-[#080E1E]">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: OTHER PORTALS (JAC DELHI / BITSAT / STATE CAP) */}
        {activeTab === 'portals' && (
          <section aria-label="Other Engineering Counselling Portals" className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                National, Deemed University &amp; State Counselling Portals
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Separate admission portals that run parallel to or outside JoSAA — register independently to maximize your seat options.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {OTHER_COUNSELLING_PORTALS.map((portal) => (
                <Glass3DCard
                  key={portal.id}
                  accentHex={portal.accentHex}
                  className="bg-white/95 dark:bg-[#0D1426]/90 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <CounsellingCrestBadge badgeKey={portal.id} accentHex={portal.accentHex} size={44} />
                      <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-300 text-right">
                        {portal.expectedTimeline}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{portal.name}</h3>
                    <p className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-300 mt-1">
                      {portal.admissionBasis}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      <strong>Colleges:</strong> {portal.collegesCovered}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">{portal.keyHighlights}</p>
                  </div>

                  <a
                    href={portal.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-slate-950 font-extrabold text-xs text-center flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Visit Official Website</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </Glass3DCard>
              ))}
            </div>
          </section>
        )}

        {/* Transparent Disclaimer Strip */}
        <section className="rounded-2xl border border-slate-200 dark:border-white/12 bg-slate-100/85 dark:bg-[#0D1426]/75 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            <strong>Official Data Notice:</strong> All schedules, fee structures (SAF, PAF, SREF, NEUT SAF, SSAF), and participating institute tables follow the official JoSAA 2026 &amp; CSAB 2026 reference bulletins (`josaa.nic.in` and `csab.nic.in`). Always verify exact live dates on official government portals before locking choices. Maintained 100% free by <strong>Nelov Mallick (IIT Delhi)</strong>.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('#/cut-offs-ranks')}
            className="shrink-0 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition-colors"
          >
            Explore 3D Cut-Off Charts →
          </button>
        </section>
      </div>
    </div>
  );
};
