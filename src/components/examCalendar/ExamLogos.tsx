import React from 'react';
import { ExamLogoKey } from '../../data/examCalendar2027';

interface ExamLogoBadgeProps {
  logoKey: ExamLogoKey;
  accentHex?: string;
  size?: number;
  className?: string;
}

const STATE_BADGE_MAP: Record<string, { code: string; c1: string; c2: string }> = {
  wbjee: { code: 'WB', c1: '#0284C7', c2: '#38BDF8' },
  'mht-cet': { code: 'MH', c1: '#EA580C', c2: '#FB923C' },
  comedk: { code: 'CK', c1: '#0D9488', c2: '#2DD4BF' },
  kcet: { code: 'KA', c1: '#D97706', c2: '#FBBF24' },
  'tg-eapcet': { code: 'TG', c1: '#7E22CE', c2: '#C084FC' },
  'ap-eapcet': { code: 'AP', c1: '#2563EB', c2: '#60A5FA' },
  keam: { code: 'KL', c1: '#0284C7', c2: '#22D3EE' },
  gujcet: { code: 'GJ', c1: '#CA8A04', c2: '#FACC15' },
  ojee: { code: 'OD', c1: '#0891B2', c2: '#67E8F9' },
};

/**
 * Custom geometric inline-SVG authority crests & institutional emblems.
 * Never uses third-party bitmaps or external CDN logos.
 */
export const ExamLogoBadge: React.FC<ExamLogoBadgeProps> = ({
  logoKey,
  accentHex = '#22D3EE',
  size = 44,
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const stateCfg = STATE_BADGE_MAP[logoKey];

  return (
    <div
      className={`relative shrink-0 inline-flex items-center justify-center rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#0D1426]/90 shadow-sm overflow-hidden select-none ${className}`}
      style={{
        width: size,
        height: size,
        boxShadow: `0 6px 18px -6px ${accentHex}55, inset 0 1px 0 rgba(255,255,255,0.18)`,
      }}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.72)}
        height={Math.round(size * 0.72)}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`g-${uid}`} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={accentHex} />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
        </defs>

        {logoKey === 'nta-jee-main' && (
          <g>
            <circle cx="20" cy="20" r="15.5" stroke={`url(#g-${uid})`} strokeWidth="2" strokeDasharray="5 3" />
            <polygon points="20,7 31,27 9,27" stroke={accentHex} strokeWidth="2.1" fill={`${accentHex}22`} strokeLinejoin="round" />
            <circle cx="20" cy="20" r="3.2" fill={accentHex} />
            <path d="M20 4.5V8M20 32V35.5M4.5 20H8M32 20H35.5" stroke={accentHex} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {logoKey === 'iit-delhi-adv' && (
          <g>
            <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" stroke="#F5C451" strokeWidth="2" fill="rgba(245,196,81,0.14)" strokeLinejoin="round" />
            <path d="M13 26V17.5C13 13.8 16.1 11 20 11C23.9 11 27 13.8 27 17.5V26" stroke="#F5C451" strokeWidth="2" strokeLinecap="round" />
            <path d="M10.5 26H29.5M17 26V18.5M23 26V18.5" stroke="#FDE68A" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="20" cy="8.2" r="1.7" fill="#F5C451" />
          </g>
        )}

        {logoKey === 'bits-pilani' && (
          <g>
            <rect x="6" y="7" width="28" height="26" rx="7" stroke="#8B5CF6" strokeWidth="2" fill="rgba(139,92,246,0.14)" />
            <path d="M11 27H29M13.5 27V17.5M20 27V13M26.5 27V17.5" stroke="#C4B5FD" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M12 16.5C15 12 25 12 28 16.5" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
            <circle cx="20" cy="10.5" r="1.6" fill="#F5C451" />
          </g>
        )}

        {logoKey === 'iiith' && (
          <g>
            <rect x="6" y="6" width="28" height="28" rx="6" stroke="#6366F1" strokeWidth="2" fill="rgba(99,102,241,0.14)" />
            <path d="M13 12V28M20 12V28M27 12V28" stroke="#A5B4FC" strokeWidth="2" strokeLinecap="round" />
            <path d="M13 20H27" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="13" cy="12" r="1.8" fill="#22D3EE" />
            <circle cx="27" cy="28" r="1.8" fill="#22D3EE" />
          </g>
        )}

        {logoKey === 'viteee' && (
          <g>
            <path d="M20 5L33 10.5V20.5C33 27.6 27.4 33 20 35.5C12.6 33 7 27.6 7 20.5V10.5L20 5Z" stroke="#10B981" strokeWidth="2" fill="rgba(16,185,129,0.14)" strokeLinejoin="round" />
            <path d="M13.5 14.5L20 26.5L26.5 14.5" stroke="#6EE7B7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="20" cy="11.5" r="1.6" fill="#10B981" />
          </g>
        )}

        {logoKey === 'srmjeee' && (
          <g>
            <circle cx="20" cy="20" r="14.5" stroke="#34D399" strokeWidth="2" fill="rgba(52,211,153,0.14)" />
            <path d="M11 23.5C14.5 17 17.5 23 20 16.5C22.5 10 25.5 22 29 16.5" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12.5 27H27.5" stroke="#A7F3D0" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {logoKey === 'met-manipal' && (
          <g>
            <circle cx="20" cy="20" r="11" stroke="#FBBF24" strokeWidth="2.1" fill="rgba(251,191,36,0.14)" />
            <circle cx="20" cy="20" r="4.5" stroke="#FDE68A" strokeWidth="2" />
            <path d="M20 4.5V9M20 31V35.5M4.5 20H9M31 20H35.5M9 9L12.2 12.2M27.8 27.8L31 31M31 9L27.8 12.2M12.2 27.8L9 31" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {logoKey === 'kiitee' && (
          <g>
            <circle cx="20" cy="17" r="7.5" stroke="#22C55E" strokeWidth="2" fill="rgba(34,197,94,0.16)" />
            <path d="M9 28.5C13 25 16.5 25 20 28C23.5 25 27 25 31 28.5" stroke="#4ADE80" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 5V8.5M10 10L12.5 12.5M30 10L27.5 12.5" stroke="#22C55E" strokeWidth="1.9" strokeLinecap="round" />
          </g>
        )}

        {logoKey === 'aeee' && (
          <g>
            <path d="M20 6C24.5 11.5 29 16.2 29 22C29 27.5 25 32 20 33.5C15 32 11 27.5 11 22C11 16.2 15.5 11.5 20 6Z" stroke="#EC4899" strokeWidth="2" fill="rgba(236,72,153,0.14)" strokeLinejoin="round" />
            <path d="M16 25.5L20 15L24 25.5M17.4 22.5H22.6" stroke="#F9A8D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {logoKey === 'cuet' && (
          <g>
            <rect x="6" y="7" width="28" height="26" rx="6" stroke="#A78BFA" strokeWidth="2" fill="rgba(167,139,250,0.14)" />
            <path d="M11 14H29M11 27H29M14 14V27M20 14V27M26 14V27" stroke="#DDD6FE" strokeWidth="1.9" strokeLinecap="round" />
          </g>
        )}

        {logoKey === 'iiser' && (
          <g>
            <polygon points="20,7 29,12.2 29,22.8 20,28 11,22.8 11,12.2" stroke="#06B6D4" strokeWidth="2" fill="rgba(6,182,212,0.14)" />
            <ellipse cx="20" cy="18" rx="15" ry="6.5" transform="rotate(-24 20 18)" stroke="#67E8F9" strokeWidth="1.5" />
            <circle cx="20" cy="17.5" r="2.6" fill="#22D3EE" />
          </g>
        )}

        {logoKey === 'nest' && (
          <g>
            <ellipse cx="20" cy="20" rx="14" ry="6" transform="rotate(35 20 20)" stroke="#2DD4BF" strokeWidth="1.8" />
            <ellipse cx="20" cy="20" rx="14" ry="6" transform="rotate(-35 20 20)" stroke="#2DD4BF" strokeWidth="1.8" />
            <circle cx="20" cy="20" r="3.4" fill="#2DD4BF" />
          </g>
        )}

        {logoKey === 'nata' && (
          <g>
            <circle cx="20" cy="11" r="2.8" stroke="#E879F9" strokeWidth="2" />
            <path d="M18.2 13.5L11 32M21.8 13.5L29 32M13.5 25.5H26.5" stroke="#F0ABFC" strokeWidth="2.1" strokeLinecap="round" />
          </g>
        )}

        {logoKey === 'isi' && (
          <g>
            <rect x="6" y="6" width="28" height="28" rx="7" stroke="#F472B6" strokeWidth="2" fill="rgba(244,114,182,0.14)" />
            <path d="M10 27C13.5 27 15.5 11.5 20 11.5C24.5 11.5 26.5 27 30 27" stroke="#FBCFE8" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="20" y1="10" x2="20" y2="28" stroke="#F472B6" strokeWidth="1.4" strokeDasharray="2 2" />
          </g>
        )}

        {logoKey === 'neet' && (
          <g>
            <polygon points="20,5 33,12.5 33,27.5 20,35 7,27.5 7,12.5" stroke="#FB7185" strokeWidth="2" fill="rgba(251,113,133,0.14)" />
            <path d="M20 12.5V27.5M12.5 20H27.5" stroke="#FDA4AF" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        )}

        {stateCfg && (
          <g>
            <path
              d="M20 5L32.5 9.5V21C32.5 27.8 27 33 20 35.5C13 33 7.5 27.8 7.5 21V9.5L20 5Z"
              stroke={stateCfg.c2}
              strokeWidth="2"
              fill={`${stateCfg.c1}24`}
              strokeLinejoin="round"
            />
            <text
              x="20"
              y="23.5"
              textAnchor="middle"
              fill={stateCfg.c2}
              fontSize="11.5"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {stateCfg.code}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
