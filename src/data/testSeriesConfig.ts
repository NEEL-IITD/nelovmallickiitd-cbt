// ==============================================================================
// NelovMallickIITD CBT Platform - Extensible Test Series Theme Configuration
// Clean 3-Track Standard Color Separation (Green / Blue / Red) + Future Slots
// Curated by Nelov Mallick (IIT Delhi) · 100% Free Forever
// ==============================================================================

export type TestSeriesId = 'parth-2027' | 'astra-2027' | 'karna-2027';
export type TestSeriesSlug = 'parth' | 'astra' | 'karna';
export type TestSeriesIconName = 'Layers' | 'Target' | 'Flame';

export interface TestSeriesThemeTokens {
  primaryLight: string;
  primaryDark: string;
  badgeLightClass: string;
  badgeDarkClass: string;
  badgeCombinedClass: string;
  activeTabClass: string;
  topBorderClass: string;
  cardHoverBorderClass: string;
  cardAccentBorderClass: string;
  iconBgClass: string;
  buttonClass: string;
  dotClass: string;
}

export interface TestSeriesDefinition {
  id: TestSeriesId;
  slug: TestSeriesSlug;
  name: string;
  shortName: string;
  tagline: string;
  subtitle: string;
  description: string;
  colorName: 'green' | 'blue' | 'red' | 'amber' | 'purple' | 'teal';
  iconName: TestSeriesIconName;
  badgeText: string;
  summaryStats: string;
  testPatterns: RegExp[];
  status: 'active' | 'coming_soon';
  tokens: TestSeriesThemeTokens;
}

export const TEST_SERIES_CONFIG: TestSeriesDefinition[] = [
  {
    id: 'parth-2027',
    slug: 'parth',
    name: 'PARTH 2027',
    shortName: 'PARTH',
    tagline: 'Part-Syllabus Mastery Series',
    subtitle: '17 JEE Main PTMs + 6 JEE Adv PTAs · Structured Part Tests',
    description:
      'Step-by-step chapter and cumulative part tests covering JEE Main (PTM 01–20 syllabus) and JEE Advanced (PTA 01–10 papers) so you master every block systematically.',
    colorName: 'green',
    iconName: 'Layers',
    badgeText: 'Part-Syllabus Series',
    summaryStats: '17 Mains PTMs + 6 Adv PTAs',
    testPatterns: [/^(?:jee-mains-)?ptm[-_ ]*\d+/i, /^(?:jee-advanced-)?pta[-_ ]*\d+/i],
    status: 'active',
    tokens: {
      primaryLight: '#16A34A',
      primaryDark: '#22C55E',
      badgeLightClass: 'bg-green-100 text-green-800 border-green-300',
      badgeDarkClass: 'dark:bg-green-950/60 dark:text-green-300 dark:border-green-800/80',
      badgeCombinedClass:
        'bg-green-100 text-green-800 border-green-300 dark:bg-green-950/60 dark:text-green-300 dark:border-green-800/80',
      activeTabClass: 'bg-green-600 hover:bg-green-700 text-white shadow-md shadow-green-600/25 border-green-600',
      topBorderClass: 'border-t-4 border-t-green-600 dark:border-t-green-500',
      cardHoverBorderClass: 'hover:border-green-400 dark:hover:border-green-600/80',
      cardAccentBorderClass: 'border-green-300 dark:border-green-800/80',
      iconBgClass: 'bg-green-100 text-green-700 dark:bg-green-950/70 dark:text-green-400',
      buttonClass: 'bg-green-600 hover:bg-green-700 text-white shadow-sm shadow-green-600/20',
      dotClass: 'bg-green-500'
    }
  },
  {
    id: 'astra-2027',
    slug: 'astra',
    name: 'ASTRA 2027',
    shortName: 'ASTRA',
    tagline: 'JEE Main Full Test Series',
    subtitle: 'Full-Syllabus · 300 Marks · 3 Hrs CBT Mocks',
    description:
      'Complete 11th + 12th full-syllabus JEE Main NTA-pattern 300-mark CBT mocks engineered for final percentile peaking and speed-accuracy calibration.',
    colorName: 'blue',
    iconName: 'Target',
    badgeText: 'JEE Main Full Series',
    summaryStats: 'Full-Syllabus · 300 Marks · 3 Hrs',
    testPatterns: [/^(?:jee-mains-)?astra[-_ ]*\d+/i, /^(?:jee-mains-)?ftm[-_ ]*\d+/i],
    status: 'coming_soon',
    tokens: {
      primaryLight: '#2563EB',
      primaryDark: '#3B82F6',
      badgeLightClass: 'bg-blue-100 text-blue-800 border-blue-300',
      badgeDarkClass: 'dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/80',
      badgeCombinedClass:
        'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/80',
      activeTabClass: 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/25 border-blue-600',
      topBorderClass: 'border-t-4 border-t-blue-600 dark:border-t-blue-500',
      cardHoverBorderClass: 'hover:border-blue-400 dark:hover:border-blue-600/80',
      cardAccentBorderClass: 'border-blue-300 dark:border-blue-800/80',
      iconBgClass: 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-400',
      buttonClass: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/20',
      dotClass: 'bg-blue-500'
    }
  },
  {
    id: 'karna-2027',
    slug: 'karna',
    name: 'KARNA 2027',
    shortName: 'KARNA',
    tagline: 'JEE Advanced Full Test Series',
    subtitle: 'Full-Syllabus Paper 1 & Paper 2 · Multi-Concept Mocks',
    description:
      'High-intensity full-syllabus JEE Advanced Paper 1 & Paper 2 simulated mocks featuring integer, multiple-correct, matrix-match, and paragraph problems.',
    colorName: 'red',
    iconName: 'Flame',
    badgeText: 'JEE Adv Full Series',
    summaryStats: 'Full-Syllabus Paper 1 & 2 Mocks',
    testPatterns: [/^(?:jee-advanced-)?karna[-_ ]*\d+/i, /^(?:jee-advanced-)?fta[-_ ]*\d+/i],
    status: 'coming_soon',
    tokens: {
      primaryLight: '#DC2626',
      primaryDark: '#EF4444',
      badgeLightClass: 'bg-red-100 text-red-800 border-red-300',
      badgeDarkClass: 'dark:bg-red-950/60 dark:text-red-300 dark:border-red-800/80',
      badgeCombinedClass:
        'bg-red-100 text-red-800 border-red-300 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800/80',
      activeTabClass: 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/25 border-red-600',
      topBorderClass: 'border-t-4 border-t-red-600 dark:border-t-red-500',
      cardHoverBorderClass: 'hover:border-red-400 dark:hover:border-red-600/80',
      cardAccentBorderClass: 'border-red-300 dark:border-red-800/80',
      iconBgClass: 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-400',
      buttonClass: 'bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-600/20',
      dotClass: 'bg-red-500'
    }
  }
];

/**
 * Reserved standard accent palette for adding series 4–6 later without collisions.
 */
export const FUTURE_SERIES_PALETTE = [
  { slot: 4, colorName: 'amber', primaryLight: '#D97706', primaryDark: '#F59E0B' },
  { slot: 5, colorName: 'purple', primaryLight: '#9333EA', primaryDark: '#A855F7' },
  { slot: 6, colorName: 'teal', primaryLight: '#0D9488', primaryDark: '#14B8A6' }
] as const;

export const TEST_SERIES_MAP: Record<TestSeriesSlug, TestSeriesDefinition> = {
  parth: TEST_SERIES_CONFIG[0],
  astra: TEST_SERIES_CONFIG[1],
  karna: TEST_SERIES_CONFIG[2]
};

export function getSeriesBySlug(slugOrId?: string | null): TestSeriesDefinition {
  const raw = String(slugOrId || '').trim().toLowerCase();
  if (raw === 'astra' || raw === 'astra-2027') return TEST_SERIES_MAP.astra;
  if (raw === 'karna' || raw === 'karna-2027') return TEST_SERIES_MAP.karna;
  return TEST_SERIES_MAP.parth;
}

export function getSeriesForTestId(testId?: string | null): TestSeriesDefinition {
  const clean = String(testId || '').trim();
  if (clean) {
    for (const series of TEST_SERIES_CONFIG) {
      if (series.testPatterns.some((rx) => rx.test(clean))) {
        return series;
      }
    }
  }
  return TEST_SERIES_MAP.parth;
}
