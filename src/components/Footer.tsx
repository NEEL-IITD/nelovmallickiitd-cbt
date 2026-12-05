// ==============================================================================
// NelovMallickIITD CBT Platform - Minimal Clean Footer
// 100% Free · Mentorship by Nelov Mallick (IIT Delhi)
// ==============================================================================

import React from 'react';
import { ExamType } from '../types';
import { LEGAL_CONFIG } from '../config/legal';

interface FooterProps {
  exam?: ExamType;
  onOpenAuth?: (title?: string) => void;
}

const FOOTER_NAV_LINKS = [
  { label: 'Test Series', href: '#/schedule?series=parth' },
  { label: 'Chapterwise Vaults', href: '#/resources' },
  { label: 'Exam Calendar', href: '#/exam-calendar' },
  { label: 'Counselling Calendar', href: '#/counselling-calendar' },
  { label: 'Cut-Offs & Ranks', href: '#/cut-offs-ranks' },
  { label: 'Live Leaderboard', href: '#/leaderboard' }
];

const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy', href: '#/privacy-policy' },
  { label: 'Terms', href: '#/terms' },
  { label: 'Disclaimer', href: '#/disclaimer' },
  { label: 'Copyright', href: '#/copyright' },
  { label: 'Account', href: '#/account' }
];

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer
      data-testid="portal-minimal-footer"
      className="border-t border-slate-200/90 dark:border-white/10 bg-slate-50/70 dark:bg-[#090D18] text-slate-600 dark:text-zinc-400"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-10 space-y-6">
        {/* Primary Balanced Footer Row */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Left: Clean Brand Identity */}
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-950 dark:bg-[#F5C451] text-white dark:text-[#080B14] flex items-center justify-center font-black text-xs shadow-sm shrink-0">
              NM
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-black tracking-tight text-slate-900 dark:text-white">
                NelovMallick<span className="text-indigo-600 dark:text-[#F5C451]">IITD</span>
              </div>
              <p className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                100% Free · Mentorship by <strong className="text-slate-900 dark:text-white">Nelov Mallick (IIT Delhi)</strong>
              </p>
            </div>
          </div>

          {/* Center: Concise Portal Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-bold text-slate-700 dark:text-zinc-300">
            {FOOTER_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-indigo-600 dark:hover:text-[#F5C451] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Official YouTube Pill */}
          <div className="shrink-0">
            <a
              href="https://youtube.com/@nelovmallick-iitd"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-youtube-link"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-200 dark:border-red-500/30 bg-red-50/90 dark:bg-red-950/35 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/50 font-extrabold text-xs transition-[background-color,border-color] shadow-xs"
            >
              <span className="inline-flex w-4 h-4 rounded-full bg-red-600 text-white items-center justify-center text-[9px] leading-none">
                ▶
              </span>
              <span>YouTube @nelovmallick-iitd</span>
            </a>
          </div>
        </div>

        {/* Minimal Divider & Compliance Strip */}
        <div className="pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[11px] text-slate-500 dark:text-zinc-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-slate-700 dark:text-zinc-300">
              {LEGAL_CONFIG.COPYRIGHT_NOTICE}
            </span>
            <span className="hidden sm:inline text-slate-300 dark:text-zinc-700">·</span>
            <a
              href={`mailto:${LEGAL_CONFIG.CONTACT_EMAIL}`}
              className="hover:text-indigo-600 dark:hover:text-[#F5C451] transition-colors"
            >
              {LEGAL_CONFIG.CONTACT_EMAIL}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-slate-900 dark:hover:text-zinc-100 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
