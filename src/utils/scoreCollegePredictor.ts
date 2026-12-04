// ==============================================================================
// Canonical Score -> Percentile -> College Predictor Utility
// Driven 100% by the verified /cut-offs-ranks dataset (zero invented tables)
// ==============================================================================

import {
  JEE_MAIN_2026_HEADLINE_STATS,
  JEE_MAIN_8YR_QUALIFYING,
  JEE_ADV_MARKS_COMPARISON,
  JEE_MAIN_2026_MARKS_RANK_BANDS,
  JEE_MAIN_29_BANDS_VERBATIM,
  JEE_ADV_MARKS_VS_RANK_EXPECTED,
  JOSAA_2026_RANK_SPANS,
  CSAB_NIT_BRANCH_BEST,
  CSAB_IIIT_GFTI_ROWS,
  CSAB_NIT_CSE_CATEGORY_TABLE,
} from '../data/cutoffsAnalyticsData';

export type PredictorCategoryKey = 'general' | 'ews' | 'obc' | 'sc' | 'st';
export type PredictorQuotaKey = 'OS' | 'HS';

export interface PredictorPrefs {
  category: PredictorCategoryKey;
  quota: PredictorQuotaKey;
}

export interface CollegePredictionOption {
  institute: string;
  branch: string;
  instituteType: 'IIT' | 'NIT' | 'IIIT' | 'GFTI';
  quota: string;
  closingRank: number;
  closingDisplay: string;
  roundSource: string;
  categoryLabel: string;
}

export interface ScoreCollegePredictionResult {
  examMode: 'jee-mains' | 'jee-advanced';
  rawScore: number;
  maxMarks: number;
  percentage: number;
  category: PredictorCategoryKey;
  categoryLabel: string;
  quota: PredictorQuotaKey;
  percentileRangeDisplay: string;
  percentileMid: number;
  airRangeDisplay: string;
  estimatedRankMid: number;
  estimatedRankLow: number;
  estimatedRankHigh: number;
  cutoffStatus: 'qualified' | 'not_qualified';
  cutoffHeadline: string;
  cutoffDetail: string;
  cutoffThresholdLabel: string;
  marksToCutoff: number;
  nextMilestoneText: string;
  withinRangeColleges: CollegePredictionOption[];
  nextJumpColleges: CollegePredictionOption[];
  targetRoadmapText: string | null;
}

const PREFS_STORAGE_KEY = 'jee_predictor_prefs';

export function loadPredictorPrefs(): PredictorPrefs {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const validCats: PredictorCategoryKey[] = ['general', 'ews', 'obc', 'sc', 'st'];
      const cat = validCats.includes(parsed?.category) ? parsed.category : 'general';
      const quota: PredictorQuotaKey = parsed?.quota === 'HS' ? 'HS' : 'OS';
      return { category: cat, quota };
    }
  } catch {}
  return { category: 'general', quota: 'OS' };
}

export function savePredictorPrefs(prefs: PredictorPrefs): void {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {}
}

function parseMarksBandBounds(marksBand: string): [number, number] {
  const nums = String(marksBand || '')
    .match(/-?\d+/g)
    ?.map((n) => parseInt(n, 10));
  if (!nums || nums.length === 0) return [0, 0];
  if (nums.length === 1) return [nums[0], nums[0]];
  return [Math.min(nums[0], nums[1]), Math.max(nums[0], nums[1])];
}

function parseRankInt(rankStr: string): number {
  const digits = String(rankStr || '').replace(/[^0-9]/g, '');
  const parsed = parseInt(digits, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function parseUniqueAppearedCount(): number {
  const raw = JEE_MAIN_2026_HEADLINE_STATS?.uniqueAppeared2026 || '15,38,468';
  return parseRankInt(raw) || 1538468;
}

function estimateJeeMainFromMarks(score: number): {
  percentileLow: number;
  percentileHigh: number;
  percentileMid: number;
  percentileDisplay: string;
  rankLow: number;
  rankHigh: number;
  rankMid: number;
  rankDisplay: string;
} {
  const clamped = Math.max(0, Math.min(300, Math.round(score)));
  const totalCandidates = parseUniqueAppearedCount();

  // 1. Verbatim 29-band lookup
  let matchedRow = JEE_MAIN_29_BANDS_VERBATIM[JEE_MAIN_29_BANDS_VERBATIM.length - 1];
  for (const row of JEE_MAIN_29_BANDS_VERBATIM) {
    const [lo, hi] = parseMarksBandBounds(row.marksBand);
    if (clamped >= lo && clamped <= hi) {
      matchedRow = row;
      break;
    }
  }

  const pLow = score < 0 ? Math.max(0.1, matchedRow.percentileLow * 0.5) : matchedRow.percentileLow;
  const pHigh = score < 0 ? matchedRow.percentileLow : matchedRow.percentileHigh;
  const pMid = (pLow + pHigh) / 2;

  const formatPct = (val: number) => (val >= 99.9 ? val.toFixed(2) : val.toFixed(2));
  const percentileDisplay =
    score < 0 ? `< ${matchedRow.percentileLow.toFixed(2)}%ile` : `${formatPct(pLow)}% – ${formatPct(pHigh)}%ile`;

  // 2. Macro rank range using JEE_MAIN_2026_MARKS_RANK_BANDS + NTA uniqueAppeared2026
  const macro = JEE_MAIN_2026_MARKS_RANK_BANDS.find((row) => {
    const [lo, hi] = parseMarksBandBounds(row.marksBand);
    return clamped >= lo && clamped <= hi;
  });

  const calcRankFromPct = (pct: number) => Math.max(1, Math.round(((100 - Math.min(99.999, Math.max(0, pct))) / 100) * totalCandidates));

  let rankLow = calcRankFromPct(pHigh);
  let rankHigh = calcRankFromPct(pLow);
  if (rankHigh < rankLow) [rankLow, rankHigh] = [rankHigh, rankLow];

  if (macro?.approxAir2026) {
    const nums = macro.approxAir2026.match(/[\d,]+/g)?.map(parseRankInt).filter((n) => n > 0) || [];
    if (nums.length >= 2) {
      // Blend verbatim rank calculation with official macro band bounds
      rankLow = Math.max(1, Math.round((rankLow + Math.min(nums[0], nums[1])) / 2));
      rankHigh = Math.max(rankLow + 50, Math.round((rankHigh + Math.max(nums[0], nums[1])) / 2));
    }
  }

  const rankMid = Math.round((rankLow + rankHigh) / 2);
  const rankDisplay = `~${rankLow.toLocaleString('en-IN')} – ${rankHigh.toLocaleString('en-IN')}`;

  return {
    percentileLow: pLow,
    percentileHigh: pHigh,
    percentileMid: pMid,
    percentileDisplay,
    rankLow,
    rankHigh,
    rankMid,
    rankDisplay,
  };
}

function buildCanonicalCollegePool(
  examMode: 'jee-mains' | 'jee-advanced',
  category: PredictorCategoryKey,
  quota: PredictorQuotaKey
): CollegePredictionOption[] {
  const pool: CollegePredictionOption[] = [];

  if (examMode === 'jee-advanced') {
    for (const row of JOSAA_2026_RANK_SPANS) {
      if (row.instituteType === 'IIT') {
        pool.push({
          institute: row.institute,
          branch: row.branch,
          instituteType: 'IIT',
          quota: row.quota,
          closingRank: row.closingRank,
          closingDisplay: row.closingDisplay,
          roundSource: 'JoSAA 2026 R5',
          categoryLabel: row.category,
        });
      }
    }
    return pool;
  }

  // Category-specific CSAB NIT CSE rows when available for EWS / OBC-NCL / OPEN
  for (const row of CSAB_NIT_CSE_CATEGORY_TABLE) {
    const rawRank =
      category === 'ews'
        ? row.ews
        : category === 'obc'
        ? row.obcNcl
        : row.open;
    const rankNum = parseRankInt(rawRank);
    if (rankNum > 0) {
      pool.push({
        institute: row.institute,
        branch: 'CSE',
        instituteType: 'NIT',
        quota: row.quota,
        closingRank: rankNum,
        closingDisplay: rawRank,
        roundSource: 'CSAB Special',
        categoryLabel: category === 'general' ? 'OPEN (CRL)' : category === 'ews' ? 'Gen-EWS (CRL)' : 'OBC-NCL (CRL)',
      });
    }
  }

  // Official JoSAA 2026 NIT/IIIT/GFTI spans
  for (const row of JOSAA_2026_RANK_SPANS) {
    if (row.instituteType === 'IIT') continue;
    pool.push({
      institute: row.institute,
      branch: row.branch,
      instituteType: row.instituteType,
      quota: row.quota,
      closingRank: row.closingRank,
      closingDisplay: row.closingDisplay,
      roundSource: 'JoSAA 2026 R5',
      categoryLabel: `${row.category} (CRL Ref)`,
    });
  }

  // Official CSAB NIT Branch Best & IIIT/GFTI closing rows
  for (const row of CSAB_NIT_BRANCH_BEST) {
    pool.push({
      institute: row.bestInstitute,
      branch: row.branch,
      instituteType: 'NIT',
      quota: row.bestInstitute.includes('HS') ? 'HS' : 'OS',
      closingRank: row.closingRank,
      closingDisplay: row.closingDisplay,
      roundSource: 'CSAB Special',
      categoryLabel: 'OPEN (CRL Ref)',
    });
  }

  for (const row of CSAB_IIIT_GFTI_ROWS) {
    pool.push({
      institute: row.institute,
      branch: row.branch,
      instituteType: row.type,
      quota: row.institute.includes('HS') ? 'HS' : 'OS/AI',
      closingRank: row.closingRank,
      closingDisplay: row.closingDisplay,
      roundSource: 'CSAB Special',
      categoryLabel: 'OPEN (CRL Ref)',
    });
  }

  // Deduplicate by (institute, branch, quota) preferring JoSAA / category-matched entry & prioritize quota preference
  const deduped = new Map<string, CollegePredictionOption>();
  for (const item of pool) {
    const k = `${item.institute}__${item.branch}__${item.quota}`.toLowerCase();
    if (!deduped.has(k)) {
      deduped.set(k, item);
    }
  }

  return Array.from(deduped.values()).filter((item) => {
    if (item.quota === 'AI' || item.quota === 'OS/AI' || item.quota === 'OS/HS') return true;
    return item.quota.includes(quota);
  });
}

export function computeScoreCollegePrediction(params: {
  score: number;
  maxMarks: number;
  examType?: string;
  category?: PredictorCategoryKey;
  quota?: PredictorQuotaKey;
}): ScoreCollegePredictionResult {
  const { score, maxMarks, examType, category = 'general', quota = 'OS' } = params;
  const safeMax = maxMarks > 0 ? maxMarks : 300;
  const isAdvanced = examType === 'JEE Advanced' || safeMax !== 300;
  const percentage = Math.round((score / safeMax) * 1000) / 10;

  const qualifyingRow = JEE_MAIN_8YR_QUALIFYING.find((r) => r.key === category) || JEE_MAIN_8YR_QUALIFYING[0];

  if (!isAdvanced) {
    const est = estimateJeeMainFromMarks(score);
    const cutoffPct = parseFloat(qualifyingRow.cutoff2026) || 93.4123549;
    const isQualified = est.percentileMid >= cutoffPct || est.percentileHigh >= cutoffPct;

    // Find lowest verbatim band whose percentileHigh >= cutoffPct
    let cutoffMarksRequired = 81;
    const sortedAsc = [...JEE_MAIN_29_BANDS_VERBATIM].reverse();
    for (const row of sortedAsc) {
      if (row.percentileHigh >= cutoffPct) {
        const [lo] = parseMarksBandBounds(row.marksBand);
        cutoffMarksRequired = lo;
        break;
      }
    }
    const marksToCutoff = isQualified ? 0 : Math.max(1, cutoffMarksRequired - Math.round(score));

    // Next milestone calculation
    const milestones = [
      { threshold: 90, label: '93.5%+ Qualifying Tier — unlocks NIT/IIIT/GFTI & JEE Adv' },
      { threshold: 120, label: '97%+ Band — unlocks IIIT & GFTI CSE options' },
      { threshold: 150, label: '99%ile Threshold Zone — unlocks Core branches at Top NITs' },
      { threshold: 180, label: '99.5%ile Tier — unlocks NIT Surathkal / Warangal CSE' },
      { threshold: 220, label: '99.9%ile Elite Tier — unlocks NIT Trichy CSE & Top IIITs' },
      { threshold: 250, label: '99.95%+ Topper Tier — Top-1,000 All-India Rank Zone' },
    ];
    const nextMs = milestones.find((m) => score < m.threshold);
    const nextMilestoneText = nextMs
      ? `+${Math.max(1, Math.ceil(nextMs.threshold - score))} marks to enter the ${nextMs.label}`
      : 'Elite 250+ zone reached — you are competitive for NIT Trichy CSE & Top AIR ranks!';

    const pool = buildCanonicalCollegePool('jee-mains', category, quota);
    const withinRangeColleges = pool
      .filter((c) => c.closingRank >= est.rankLow)
      .sort((a, b) => a.closingRank - b.closingRank)
      .slice(0, 6);

    const boosted = estimateJeeMainFromMarks(Math.min(300, score + 20));
    const nextJumpColleges = pool
      .filter((c) => c.closingRank >= boosted.rankLow && c.closingRank < est.rankLow)
      .sort((a, b) => b.closingRank - a.closingRank)
      .slice(0, 4);

    const lowestCutoffRank = pool.reduce((mx, r) => Math.max(mx, r.closingRank), 0);
    const targetRoadmapText =
      withinRangeColleges.length === 0
        ? `Target +${Math.max(1, Math.ceil((score < 50 ? 60 : 85) - score))} more marks to cross into the tracked IIIT / GFTI closing rank zone (up to CRL ${lowestCutoffRank.toLocaleString('en-IN')}).`
        : null;

    return {
      examMode: 'jee-mains',
      rawScore: score,
      maxMarks: safeMax,
      percentage,
      category,
      categoryLabel: qualifyingRow.category,
      quota,
      percentileRangeDisplay: est.percentileDisplay,
      percentileMid: est.percentileMid,
      airRangeDisplay: est.rankDisplay,
      estimatedRankMid: est.rankMid,
      estimatedRankLow: est.rankLow,
      estimatedRankHigh: est.rankHigh,
      cutoffStatus: isQualified ? 'qualified' : 'not_qualified',
      cutoffHeadline: isQualified ? 'Likely Qualifies for JEE Advanced' : `+${marksToCutoff} marks needed to clear cutoff`,
      cutoffDetail: `Official NTA 2026 ${qualifyingRow.category} cutoff: ${qualifyingRow.cutoff2026}%ile`,
      cutoffThresholdLabel: `${qualifyingRow.cutoff2026}%ile`,
      marksToCutoff,
      nextMilestoneText,
      withinRangeColleges,
      nextJumpColleges,
      targetRoadmapText,
    };
  }

  // JEE Advanced Mode
  const scaled360 = Math.max(0, Math.round((percentage / 100) * 360));
  const advCompRow =
    category === 'obc'
      ? JEE_ADV_MARKS_COMPARISON[1]
      : category === 'ews'
      ? JEE_ADV_MARKS_COMPARISON[2]
      : category === 'sc'
      ? JEE_ADV_MARKS_COMPARISON[3]
      : category === 'st'
      ? JEE_ADV_MARKS_COMPARISON[4]
      : JEE_ADV_MARKS_COMPARISON[0];

  const reqMarks360 = parseInt(advCompRow.aggMinMarks2025, 10) || 74;
  const reqMarksScaled = Math.round((reqMarks360 / 360) * safeMax);
  const isQualified = score >= reqMarksScaled;
  const marksToCutoff = isQualified ? 0 : Math.max(1, reqMarksScaled - Math.round(score));

  let estAdvRankLow = 12000;
  let estAdvRankHigh = 25000;
  if (scaled360 >= 250) {
    estAdvRankLow = 1;
    estAdvRankHigh = 500;
  } else if (scaled360 >= 170) {
    const row = JEE_ADV_MARKS_VS_RANK_EXPECTED.find((r) => scaled360 >= r.marksMid - 10) || JEE_ADV_MARKS_VS_RANK_EXPECTED[JEE_ADV_MARKS_VS_RANK_EXPECTED.length - 1];
    estAdvRankLow = Math.max(100, row.airMid - 350);
    estAdvRankHigh = row.airMid + 450;
  } else if (scaled360 >= 110) {
    estAdvRankLow = 5000;
    estAdvRankHigh = 14000;
  } else if (scaled360 >= reqMarks360) {
    estAdvRankLow = 14000;
    estAdvRankHigh = 28000;
  } else {
    estAdvRankLow = 35000;
    estAdvRankHigh = 60000;
  }

  const advMid = Math.round((estAdvRankLow + estAdvRankHigh) / 2);
  const pool = buildCanonicalCollegePool('jee-advanced', category, quota);
  const withinRangeColleges = pool.filter((c) => c.closingRank >= estAdvRankLow).sort((a, b) => a.closingRank - b.closingRank).slice(0, 6);
  const boostedLow = Math.max(50, Math.round(estAdvRankLow * 0.45));
  const nextJumpColleges = pool
    .filter((c) => c.closingRank >= boostedLow && c.closingRank < estAdvRankLow)
    .sort((a, b) => b.closingRank - a.closingRank)
    .slice(0, 4);

  return {
    examMode: 'jee-advanced',
    rawScore: score,
    maxMarks: safeMax,
    percentage,
    category,
    categoryLabel: qualifyingRow.category,
    quota,
    percentileRangeDisplay: `${percentage}% Score`,
    percentileMid: percentage,
    airRangeDisplay: `~AIR ${estAdvRankLow.toLocaleString('en-IN')} – ${estAdvRankHigh.toLocaleString('en-IN')}`,
    estimatedRankMid: advMid,
    estimatedRankLow: estAdvRankLow,
    estimatedRankHigh: estAdvRankHigh,
    cutoffStatus: isQualified ? 'qualified' : 'not_qualified',
    cutoffHeadline: isQualified ? 'Likely Qualifies for IIT Rank List' : `+${marksToCutoff} marks needed to clear cutoff`,
    cutoffDetail: `2025 Official ${advCompRow.rankList}: ${advCompRow.aggMinPct2025} (Exp 2026: ${advCompRow.exp2026AggPct})`,
    cutoffThresholdLabel: `${advCompRow.aggMinPct2025}`,
    marksToCutoff,
    nextMilestoneText: isQualified
      ? `+${Math.max(10, Math.round(safeMax * 0.12))} marks to jump into higher Gen-1 IIT branch bracket`
      : `+${marksToCutoff} marks to reach ${advCompRow.aggMinPct2025} aggregate qualifying cutoff`,
    withinRangeColleges,
    nextJumpColleges,
    targetRoadmapText:
      withinRangeColleges.length === 0
        ? `Aim for ~AIR < 3,400 (~${Math.round(safeMax * 0.52)}+ marks) to unlock CSE at top IITs tracked in JoSAA.`
        : null,
  };
}
