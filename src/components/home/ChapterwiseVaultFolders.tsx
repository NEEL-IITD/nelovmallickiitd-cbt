// ==============================================================================
// Clean-Room Single-Instance 3D Chapterwise Vaults Folder Showcase
// Physical 3D folder geometry (perspective: 1200px, hovering beveled tab,
// layered peeking paper cards on desktop hover, reduced-motion safe).
// Links directly to existing #/resources/physics, #/resources/chemistry,
// and #/resources/mathematics routes without modifying Vault pages.
// ==============================================================================

import React from 'react';
import { ArrowRight, Atom, FlaskConical, Sigma } from 'lucide-react';
import { Tilt3DCard } from '../ui/Tilt3DCard';

export type VaultSubjectSlug = 'physics' | 'chemistry' | 'mathematics';

export interface ChapterwiseVaultFoldersProps {
  onOpenSubject?: (subject: VaultSubjectSlug) => void;
  onOpenAll?: () => void;
}

interface FolderSpec {
  id: VaultSubjectSlug;
  name: string;
  code: string;
  countLabel: string;
  sheetTopLabel: string;
  sheetBackLabel: string;
  routeHash: string;
  highlights: string[];
  tabGradient: string;
  backPlateClass: string;
  sheetBackClass: string;
  sheetFrontClass: string;
  accentGradient: string;
  cardBorderClass: string;
  pillTextClass: string;
  ctaClass: string;
}

const VAULT_FOLDERS: FolderSpec[] = [
  {
    id: 'physics',
    name: 'Physics Vault',
    code: 'PHY · 28 CH',
    countLabel: '28 Chapters · C1–C28',
    sheetTopLabel: 'Formulas & Derivations',
    sheetBackLabel: 'CBT Chapter Drills',
    routeHash: '#/resources/physics',
    highlights: [
      'Mechanics, KTG & Rotational Dynamics',
      'Electrostatics, EMI & Ray Optics',
      'Notes, Formula Sheets & CBT Drills'
    ],
    tabGradient: 'from-blue-600 to-indigo-600 text-white shadow-blue-500/25',
    backPlateClass: 'bg-blue-950/90 dark:bg-[#0B1733] border-blue-400/35',
    sheetBackClass: 'bg-blue-50/95 dark:bg-[#132244] border-blue-200/90 dark:border-blue-400/30 text-blue-700 dark:text-blue-300',
    sheetFrontClass: 'bg-white dark:bg-[#18294F] border-slate-200 dark:border-[#F5C451]/35 text-slate-700 dark:text-amber-200',
    accentGradient: 'from-blue-600 to-indigo-600',
    cardBorderClass:
      'border-blue-200/90 dark:border-blue-400/30 hover:border-blue-500 dark:hover:border-[#F5C451]/70',
    pillTextClass: 'text-blue-700 dark:text-[#F5C451]',
    ctaClass: 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white'
  },
  {
    id: 'chemistry',
    name: 'Chemistry Vault',
    code: 'CHM · 29 CH',
    countLabel: '29 Chapters · Ch 1–29',
    sheetTopLabel: 'Named Reactions & NCERT',
    sheetBackLabel: 'Physical & Organic Sets',
    routeHash: '#/resources/chemistry',
    highlights: [
      'GOC, Hydrocarbons & Named Reactions',
      'Thermodynamics, Equilibrium & Electrochem',
      'NCERT Inorganic & Salt Analysis'
    ],
    tabGradient: 'from-emerald-600 to-teal-600 text-white shadow-emerald-500/25',
    backPlateClass: 'bg-emerald-950/90 dark:bg-[#0A221D] border-emerald-400/35',
    sheetBackClass: 'bg-emerald-50/95 dark:bg-[#11312A] border-emerald-200/90 dark:border-emerald-400/30 text-emerald-700 dark:text-emerald-300',
    sheetFrontClass: 'bg-white dark:bg-[#163B32] border-slate-200 dark:border-[#F5C451]/35 text-slate-700 dark:text-amber-200',
    accentGradient: 'from-emerald-600 to-teal-600',
    cardBorderClass:
      'border-emerald-200/90 dark:border-emerald-400/30 hover:border-emerald-500 dark:hover:border-[#F5C451]/70',
    pillTextClass: 'text-emerald-700 dark:text-[#F5C451]',
    ctaClass: 'bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white'
  },
  {
    id: 'mathematics',
    name: 'Mathematics Vault',
    code: 'MTH · 26 CH',
    countLabel: '26 Chapters · C01–C26',
    sheetTopLabel: 'Calculus & Coordinate Keys',
    sheetBackLabel: 'Algebra & Vector Drills',
    routeHash: '#/resources/mathematics',
    highlights: [
      'Calculus, Limits, AOD & Integration',
      'Vectors, 3D Geometry & Conics',
      'Matrices, Complex Numbers & Probability'
    ],
    tabGradient: 'from-violet-600 to-purple-600 text-white shadow-violet-500/25',
    backPlateClass: 'bg-violet-950/90 dark:bg-[#181136] border-violet-400/35',
    sheetBackClass: 'bg-violet-50/95 dark:bg-[#23194B] border-violet-200/90 dark:border-violet-400/30 text-violet-700 dark:text-violet-300',
    sheetFrontClass: 'bg-white dark:bg-[#2A1E59] border-slate-200 dark:border-[#F5C451]/35 text-slate-700 dark:text-amber-200',
    accentGradient: 'from-violet-600 to-purple-600',
    cardBorderClass:
      'border-violet-200/90 dark:border-violet-400/30 hover:border-violet-500 dark:hover:border-[#F5C451]/70',
    pillTextClass: 'text-violet-700 dark:text-[#F5C451]',
    ctaClass: 'bg-violet-600 hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500 text-white'
  }
];

function SubjectIcon({ id }: { id: VaultSubjectSlug }) {
  if (id === 'physics') return <Atom className="w-6 h-6 text-white" />;
  if (id === 'chemistry') return <FlaskConical className="w-6 h-6 text-white" />;
  return <Sigma className="w-6 h-6 text-white" />;
}

export const ChapterwiseVaultFolders: React.FC<ChapterwiseVaultFoldersProps> = ({
  onOpenSubject,
  onOpenAll
}) => {
  const openFolder = (folder: FolderSpec) => {
    if (onOpenSubject) {
      onOpenSubject(folder.id);
    } else {
      window.location.hash = folder.routeHash;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="chapterwise-vaults"
      data-testid="home-chapterwise-vaults"
      className="scroll-mt-24 py-16 sm:py-24 relative bg-slate-50/75 dark:bg-[#0B101D] border-b border-slate-200/80 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-[#F5C451]/30 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-[#F5C451] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>83 Chapters · Theory + Formulas + CBT Exercises</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              Chapterwise <span className="text-indigo-600 dark:text-[#F5C451]">Vaults</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
              Open physical 3D subject folders packed with revision notes, formula books, and chapter-level practice drills curated by Nelov Mallick (IIT Delhi).
            </p>
          </div>

          <a
            href="#/resources"
            onClick={(e) => {
              if (onOpenAll) {
                e.preventDefault();
                onOpenAll();
              }
            }}
            data-testid="chapterwise-vaults-all-link"
            className="self-start md:self-auto px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1426] text-xs font-extrabold text-slate-800 dark:text-zinc-200 hover:border-indigo-500 dark:hover:border-[#F5C451] transition-[border-color,box-shadow] whitespace-nowrap inline-flex items-center gap-1.5 shadow-sm"
          >
            <span>Open All 83 Vault Chapters</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 3 Physical-Feel Interactive 3D Folders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          {VAULT_FOLDERS.map((folder) => (
            <div
              key={folder.id}
              data-testid={`vault-folder-${folder.id}`}
              className="ms-folder-stage group relative pt-6"
            >
              {/* Protruding Beveled Top-Left Folder Tab (100% Unobstructed) */}
              <div
                className={`ms-folder-tab relative z-[8] inline-flex items-center gap-2 px-4 py-1.5 rounded-t-2xl bg-gradient-to-r ${folder.tabGradient} text-[11px] font-black uppercase tracking-wider shadow-md ml-4`}
              >
                <span>{folder.countLabel}</span>
              </div>

              {/* Rear Dark Folder Pocket Backplate */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-11 inset-x-1 bottom-2 rounded-3xl border ${folder.backPlateClass} opacity-80 z-[1]`}
              />

              {/* Layered Document Sheet #2 (Peeks cleanly on top-right inside pocket) */}
              <div
                aria-hidden="true"
                className={`ms-folder-sheet-2 pointer-events-none absolute top-2 right-8 w-44 max-w-[46%] h-20 rounded-t-2xl border px-3 pt-2 shadow-sm opacity-90 z-[4] ${folder.sheetBackClass}`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[9px] font-mono font-extrabold uppercase tracking-wider truncate">
                    {folder.sheetBackLabel}
                  </span>
                </div>
                <div className="mt-1.5 space-y-1 opacity-25">
                  <div className="h-1 w-4/5 rounded-full bg-current" />
                  <div className="h-1 w-3/5 rounded-full bg-current" />
                </div>
              </div>

              {/* Layered Document Sheet #1 (Front sheet peeking right side inside pocket) */}
              <div
                aria-hidden="true"
                className={`ms-folder-sheet-1 pointer-events-none absolute top-4 right-4 w-48 max-w-[50%] h-20 rounded-t-2xl border px-3 pt-2 shadow-md opacity-95 z-[6] ${folder.sheetFrontClass}`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[9px] font-mono font-extrabold uppercase tracking-wider truncate">
                    {folder.sheetTopLabel}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-[8px] font-mono font-bold text-amber-700 dark:text-[#F5C451] shrink-0">
                    {folder.code}
                  </span>
                </div>
                <div className="mt-1.5 space-y-1 opacity-20">
                  <div className="h-1 w-full rounded-full bg-current" />
                  <div className="h-1 w-2/3 rounded-full bg-current" />
                </div>
              </div>

              {/* Main 3D Front Folder Cover */}
              <Tilt3DCard
                maxTilt={6}
                perspective={1200}
                scale={1.015}
                onClick={() => openFolder(folder)}
                className={`relative z-10 cursor-pointer rounded-3xl rounded-tl-xl border ${folder.cardBorderClass} bg-white/95 dark:bg-[#0D1426]/95 backdrop-blur-xl p-6 sm:p-7 shadow-xl flex flex-col justify-between gap-6 transition-[border-color,box-shadow] duration-200`}
              >
                {/* Embossed Top Crease Grooves */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 inset-x-5 h-px bg-gradient-to-r from-transparent via-slate-300/80 dark:via-[#F5C451]/35 to-transparent"
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${folder.accentGradient} text-white flex items-center justify-center shadow-lg`}
                    >
                      <SubjectIcon id={folder.id} />
                    </div>
                    <span className={`px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-[10px] font-mono font-extrabold uppercase tracking-wider ${folder.pillTextClass}`}>
                      100% Free
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                      {folder.name}
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs font-medium text-slate-600 dark:text-zinc-300">
                      {folder.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 bg-gradient-to-r ${folder.accentGradient}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a
                  href={folder.routeHash}
                  data-testid={`vault-folder-link-${folder.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onOpenSubject) {
                      e.preventDefault();
                      openFolder(folder);
                    }
                  }}
                  className={`w-full py-3 px-4 rounded-2xl font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm transition-transform hover:scale-[1.01] active:scale-[0.99] ${folder.ctaClass}`}
                >
                  <span>Open {folder.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
