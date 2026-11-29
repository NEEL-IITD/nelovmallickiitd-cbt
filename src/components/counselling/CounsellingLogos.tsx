import React from 'react';

export type CounsellingBadgeKey =
  | 'josaa'
  | 'csab'
  | 'iit'
  | 'nit'
  | 'iiit'
  | 'gfti'
  | 'jac-delhi'
  | 'bitsat-iterations'
  | 'wbjee-counselling'
  | 'mht-cet-cap'
  | 'comedk-uget'
  | 'kcet-kea'
  | 'keam-cee'
  | 'iiser-admission';

const CODE_BADGE_MAP: Record<string, { code: string; c1: string; c2: string }> = {
  'jac-delhi': { code: 'JAC', c1: '#0891B2', c2: '#22D3EE' },
  'bitsat-iterations': { code: 'BITS', c1: '#7C3AED', c2: '#A78BFA' },
  'wbjee-counselling': { code: 'WB', c1: '#0284C7', c2: '#38BDF8' },
  'mht-cet-cap': { code: 'MH', c1: '#EA580C', c2: '#FB923C' },
  'comedk-uget': { code: 'CK', c1: '#0D9488', c2: '#2DD4BF' },
  'kcet-kea': { code: 'KA', c1: '#D97706', c2: '#FBBF24' },
  'keam-cee': { code: 'KL', c1: '#0284C7', c2: '#22D3EE' },
  'iiser-admission': { code: 'IISR', c1: '#0891B2', c2: '#67E8F9' },
};

export const CounsellingCrestBadge: React.FC<{
  badgeKey: CounsellingBadgeKey | string;
  accentHex?: string;
  size?: number;
}> = ({ badgeKey, accentHex = '#22D3EE', size = 44 }) => {
  const codeCfg = CODE_BADGE_MAP[badgeKey];
  const svgSize = Math.round(size * 0.72);

  return (
    <div
      className="relative shrink-0 inline-flex items-center justify-center rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#0D1426]/90 shadow-sm overflow-hidden select-none"
      style={{
        width: size,
        height: size,
        boxShadow: `0 6px 18px -6px ${accentHex}55, inset 0 1px 0 rgba(255,255,255,0.18)`,
      }}
      aria-hidden="true"
    >
      <svg width={svgSize} height={svgSize} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        {badgeKey === 'josaa' && (
          <g>
            <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" stroke="#F5C451" strokeWidth="2" fill="rgba(245,196,81,0.14)" strokeLinejoin="round" />
            <circle cx="20" cy="20" r="6" stroke="#22D3EE" strokeWidth="2" />
            <path d="M12 20H14M26 20H28M20 12V14M20 26V28" stroke="#F5C451" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {badgeKey === 'csab' && (
          <g>
            <circle cx="20" cy="20" r="14.5" stroke="#FB7185" strokeWidth="2" fill="rgba(251,113,133,0.13)" />
            <path d="M12 22L18 14L23 20L28 14" stroke="#FDA4AF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M11 27H29" stroke="#FB7185" strokeWidth="1.9" strokeLinecap="round" />
          </g>
        )}
        {badgeKey === 'iit' && (
          <g>
            <polygon points="20,5 33,12.5 33,27.5 20,35 7,27.5 7,12.5" stroke="#F5C451" strokeWidth="2" fill="rgba(245,196,81,0.14)" />
            <path d="M13 26V17.5C13 14 16 11.5 20 11.5C24 11.5 27 14 27 17.5V26" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {badgeKey === 'nit' && (
          <g>
            <rect x="6" y="7" width="28" height="26" rx="7" stroke="#22D3EE" strokeWidth="2" fill="rgba(34,211,238,0.14)" />
            <path d="M12 25V15L20 25V15M25 15H30M27.5 15V25" stroke="#A5F3FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {badgeKey === 'iiit' && (
          <g>
            <rect x="6" y="6" width="28" height="28" rx="6" stroke="#8B5CF6" strokeWidth="2" fill="rgba(139,92,246,0.14)" />
            <path d="M13 13V27M20 13V27M27 13V27" stroke="#DDD6FE" strokeWidth="2" strokeLinecap="round" />
            <path d="M13 20H27" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {badgeKey === 'gfti' && (
          <g>
            <path d="M20 5L32.5 10.5V21C32.5 27.6 27.2 32.8 20 35.5C12.8 32.8 7.5 27.6 7.5 21V10.5L20 5Z" stroke="#10B981" strokeWidth="2" fill="rgba(16,185,129,0.14)" />
            <path d="M14 20.5L18.5 25L26.5 16" stroke="#6EE7B7" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {codeCfg && (
          <g>
            <rect x="5.5" y="6.5" width="29" height="27" rx="7.5" stroke={codeCfg.c2} strokeWidth="2" fill={`${codeCfg.c1}24`} />
            <text
              x="20"
              y="23.5"
              textAnchor="middle"
              fill={codeCfg.c2}
              fontSize={codeCfg.code.length > 3 ? '9.5' : codeCfg.code.length === 3 ? '10.5' : '11.5'}
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {codeCfg.code}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
