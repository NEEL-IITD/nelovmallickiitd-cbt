// ==============================================================================
// Clean-Room 8-Item 3D Glass FAQ Accordion (Dark-Gold & Light Mode)
// Smooth CSS grid-row expand/collapse · Full ARIA & keyboard arrow navigation
// Updated 8 canonical PARTH / ASTRA / KARNA 2027 Q&As
// ==============================================================================

import React, { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ExamType, FAQItem } from '../types';
import { faqsData } from '../data/siteData';
import { Tilt3DCard } from './ui/Tilt3DCard';

interface FAQProps {
  exam?: ExamType;
  onNavigate?: (hash: string) => void;
}

export const FAQ: React.FC<FAQProps> = ({ onNavigate }) => {
  const faqs: FAQItem[] = faqsData;
  const [openIndex, setOpenIndex] = useState<number>(0);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const toggleAccordion = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = faqs.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown') nextIdx = (idx + 1) % count;
    else if (e.key === 'ArrowUp') nextIdx = (idx - 1 + count) % count;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = count - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      triggerRefs.current[nextIdx]?.focus();
    }
  };

  const goSchedule = () => {
    if (onNavigate) {
      onNavigate('#/schedule?series=parth');
    } else {
      window.location.hash = '#/schedule?series=parth';
      window.scrollTo(0, 0);
    }
  };

  return (
    <section
      id="faq"
      data-testid="home-faq-section"
      className="scroll-mt-24 py-20 sm:py-24 relative bg-white dark:bg-[#080B14]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Info Card */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24" style={{ perspective: '1200px' }}>
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-[#F5C451]/10 border border-indigo-200 dark:border-[#F5C451]/30 text-indigo-700 dark:text-[#F5C451] text-[11px] font-extrabold uppercase tracking-wider">
                Frequently Asked Questions
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Everything You Need to Know
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                Clear answers on PARTH, ASTRA &amp; KARNA tracks, one-time login, auto-submit rules, benchmarks &amp; live re-grading.
              </p>
            </div>

            <Tilt3DCard
              maxTilt={4}
              perspective={1200}
              className="rounded-3xl border border-slate-200/90 dark:border-[#F5C451]/25 bg-slate-50/90 dark:bg-[#0D1426]/90 backdrop-blur-xl p-5 shadow-lg space-y-3 transition-[border-color,box-shadow] duration-200"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-[#F5C451]">
                Academic Mentorship
              </p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                100% Free Open Educational Initiative curated by <strong>Nelov Mallick (IIT Delhi)</strong>.
              </p>
              <button
                type="button"
                onClick={goSchedule}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-[#F5C451] text-white dark:text-[#080B14] font-extrabold text-xs shadow-sm transition-transform hover:scale-[1.01] active:scale-[0.99]"
              >
                Go to Test Schedule →
              </button>
            </Tilt3DCard>
          </div>

          {/* Right Column: Accessible 8-Item 3D Glass Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {faqs.map((faq: FAQItem, idx: number) => {
              const isOpen = openIndex === idx;
              const triggerId = `faq-trigger-${idx}`;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={idx}
                  data-testid={`faq-item-${idx}`}
                  data-open={isOpen ? 'true' : 'false'}
                  className={`rounded-2xl border backdrop-blur-xl overflow-hidden transition-[border-color,box-shadow] duration-200 ${
                    isOpen
                      ? 'border-indigo-400 dark:border-[#F5C451]/60 bg-white dark:bg-[#0D1426]/95 shadow-lg ring-1 ring-indigo-400/20 dark:ring-[#F5C451]/25'
                      : 'border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#0D1426]/75 shadow-sm hover:border-slate-300 dark:hover:border-white/25'
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      ref={(el) => {
                        triggerRefs.current[idx] = el;
                      }}
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleAccordion(idx)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 dark:text-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5C451]"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-indigo-600 dark:bg-[#F5C451] text-white dark:text-[#080B14]'
                              : 'bg-indigo-50 dark:bg-white/10 text-indigo-700 dark:text-[#F5C451]'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="leading-snug">{faq.question}</span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-5 h-5 shrink-0 text-indigo-600 dark:text-[#F5C451] transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 pl-14 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed border-t border-slate-100 dark:border-white/10 pt-3">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
