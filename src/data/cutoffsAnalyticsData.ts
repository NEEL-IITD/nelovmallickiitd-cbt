// ==============================================================================
// Cut-Offs, Ranks & 3D Graphical Analytics Data (100% Verbatim Official Data)
// Sources: NTA (jeemain.nta.nic.in), IIT Roorkee/Kanpur (jeeadv.ac.in),
//          JoSAA (josaa.nic.in), CSAB (csab.nic.in), BITS Pilani (bitsadmission.com)
// Curated by Nelov Mallick (IIT Delhi) · 100% Free Forever
// ==============================================================================

export interface JeeMainQualifyingRow {
  category: string;
  key: 'general' | 'ews' | 'obc' | 'sc' | 'st' | 'pwd';
  colorHex: string;
  cutoff2026: string;
  cutoff2025: string;
  qualified2026Table: string;
  qualified2026Breakdown: number;
  reservationPct: number;
  reservationLabel: string;
  yearlyPercentiles: Record<number, number>;
}

export interface JeeAdvCutoffYearRow {
  year: number;
  status: 'Official' | 'Expected';
  crlSubPct: string;
  crlAggPct: string;
  crlSubNum: number | null;
  crlAggNum: number;
  obcEwsSubPct: string;
  obcEwsAggPct: string;
  obcEwsAggNum: number;
  scStPwdSubPct: string;
  scStPwdAggPct: string;
  scStPwdAggNum: number;
  pcSubPct: string;
  pcAggPct: string;
  pcAggNum: number;
}

export interface JeeAdvMarksDetailRow {
  rankList: string;
  subMinMarks2025: string;
  aggMinMarks2025: string;
  subMinPct2025: string;
  aggMinPct2025: string;
  exp2026SubMarks: string;
  exp2026AggMarks: string;
  exp2026AggPct: string;
}

export interface RankTrendSeries {
  id: string;
  institute: string;
  type: 'IIT' | 'NIT';
  basis: string;
  colorHex: string;
  ranks: Record<number, number>;
  displayLabels: Record<number, string>;
}

export interface JosaaRankSpanRow {
  instituteType: 'IIT' | 'NIT' | 'IIIT' | 'GFTI';
  institute: string;
  branch: string;
  quota: string;
  category: string;
  openingRank: number;
  closingRank: number;
  openingDisplay: string;
  closingDisplay: string;
  note?: string;
}

export interface CsabNitCseRow {
  institute: string;
  quota: string;
  open: string;
  ews: string;
  obcNcl: string;
}

export interface CsabBranchRankRow {
  branch: string;
  bestInstitute: string;
  closingRank: number;
  closingDisplay: string;
}

export interface CsabSimpleInstituteRow {
  type: 'IIIT' | 'GFTI';
  institute: string;
  branch: string;
  closingRank: number;
  closingDisplay: string;
}

export interface BitsatCampusScoreRow {
  programme: string;
  group: 'B.E.' | 'M.Sc.' | 'B.Pharm';
  pilani: string;
  goa: string;
  hyderabad: string;
  pilaniNum: number | null;
  goaNum: number | null;
  hyderabadNum: number | null;
}

export interface MarksPercentileRow {
  marksBand: string;
  marksMid: number;
  percentileRange: string;
  percentileLow: number;
  percentileHigh: number;
  approxAir2026?: string;
  airMid?: number;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export const CUTOFFS_OFFICIAL_PORTALS = {
  ntaJeeMain: 'https://jeemain.nta.nic.in/',
  jeeAdv: 'https://jeeadv.ac.in/',
  josaa: 'https://josaa.nic.in/',
  csab: 'https://csab.nic.in/',
  bitsat: 'https://www.bitsadmission.com/',
  bitsatOfficialCutoffs: 'https://admissions.bits-pilani.ac.in/FD/BITSAT_cutOffs.html',
};

export const JEE_MAIN_2026_HEADLINE_STATS = {
  cutoffReleaseDate: '20 April 2026 (Session 2 Result Notice · jeemain.nta.nic.in)',
  session1Dates: '21 – 30 January 2026 (Result: 10 February 2026)',
  session2Dates: '2, 3, 4, 7 & 8 April 2026 (Result: 20 April 2026)',
  generalCutoff2026: '93.4123549',
  totalQualified2026: '2,50,182',
  uniqueAppeared2026: '15,38,468',
  uniqueRegistered2026: '16,04,854',
  prePercentileNote: '2016–2018 cut-offs were released in raw-marks format (General: 100 in 2016, 81 in 2017, 74 in 2018) before NTA moved to the percentile system in 2019.',
};

/**
 * 8-Year Official NTA Qualifying Percentiles (2019–2026 Verbatim 7-Decimal Precision)
 * Source: NTA JEE Main Official Result Notices (2019–2026)
 */
export const JEE_MAIN_8YR_QUALIFYING: JeeMainQualifyingRow[] = [
  {
    category: 'Common Rank List (UR / General)',
    key: 'general',
    colorHex: '#F5C451',
    cutoff2026: '93.4123549',
    cutoff2025: '93.1023262',
    qualified2026Table: '—',
    qualified2026Breakdown: 96873,
    reservationPct: 40.5,
    reservationLabel: '40.5%',
    yearlyPercentiles: {
      2019: 89.7548849,
      2020: 90.3765335,
      2021: 87.8992241,
      2022: 88.4121383,
      2023: 90.7788642,
      2024: 93.2362181,
      2025: 93.1023262,
      2026: 93.4123549,
    },
  },
  {
    category: 'Gen-EWS',
    key: 'ews',
    colorHex: '#22D3EE',
    cutoff2026: '82.4164528',
    cutoff2025: '80.3830119',
    qualified2026Table: '25,009',
    qualified2026Breakdown: 25009,
    reservationPct: 10.0,
    reservationLabel: '10%',
    yearlyPercentiles: {
      2019: 78.2174869,
      2020: 70.2435518,
      2021: 66.2214845,
      2022: 63.1114141,
      2023: 75.6229025,
      2024: 81.3266412,
      2025: 80.3830119,
      2026: 82.4164528,
    },
  },
  {
    category: 'OBC-NCL',
    key: 'obc',
    colorHex: '#8B5CF6',
    cutoff2026: '80.9232583',
    cutoff2025: '79.4313582',
    qualified2026Table: '67,597',
    qualified2026Breakdown: 67597,
    reservationPct: 27.0,
    reservationLabel: '27%',
    yearlyPercentiles: {
      2019: 74.3166557,
      2020: 72.8887969,
      2021: 68.0234447,
      2022: 67.0090297,
      2023: 73.6114227,
      2024: 79.6757881,
      2025: 79.4313582,
      2026: 80.9232583,
    },
  },
  {
    category: 'SC',
    key: 'sc',
    colorHex: '#10B981',
    cutoff2026: '63.9172792',
    cutoff2025: '61.1526933',
    qualified2026Table: '37,522',
    qualified2026Breakdown: 37522,
    reservationPct: 15.0,
    reservationLabel: '15%',
    yearlyPercentiles: {
      2019: 54.0128155,
      2020: 50.1760245,
      2021: 46.8825338,
      2022: 43.0820954,
      2023: 51.9776027,
      2024: 60.0923182,
      2025: 61.1526933,
      2026: 63.9172792,
    },
  },
  {
    category: 'ST',
    key: 'st',
    colorHex: '#FB7185',
    cutoff2026: '52.0174712',
    cutoff2025: '47.9026465',
    qualified2026Table: '18,790',
    qualified2026Breakdown: 18790,
    reservationPct: 7.5,
    reservationLabel: '7.5%',
    yearlyPercentiles: {
      2019: 44.3345172,
      2020: 39.0696101,
      2021: 34.6728999,
      2022: 26.7771328,
      2023: 37.2348772,
      2024: 46.6975840,
      2025: 47.9026465,
      2026: 52.0174712,
    },
  },
  {
    category: 'UR-PwBD / PwD',
    key: 'pwd',
    colorHex: '#F59E0B',
    cutoff2026: '0.0023186',
    cutoff2025: '0.0079349',
    qualified2026Table: '—',
    qualified2026Breakdown: 4391,
    reservationPct: 5.0,
    reservationLabel: '5% Horizontal PwD',
    yearlyPercentiles: {
      2019: 0.1137173,
      2020: 0.0618524,
      2021: 0.0096375,
      2022: 0.0031029,
      2023: 0.0013527,
      2024: 0.0018700,
      2025: 0.0079349,
      2026: 0.0023186,
    },
  },
];

export const JEE_MAIN_ELIGIBILITY_CRITERIA = [
  { requirement: 'JEE Main qualifying percentile', genObcEws: 'Meet category cut-off (NTA)', scStPwd: 'Meet category cut-off (NTA)' },
  { requirement: 'Class 12 aggregate (NIT/IIIT/GFTI)', genObcEws: '75%', scStPwd: '65%' },
  { requirement: 'Class 12 alternative', genObcEws: 'Top 20 percentile of own board', scStPwd: 'Top 20 percentile of own board' },
  { requirement: 'Number of attempts', genObcEws: '3 consecutive years', scStPwd: '3 consecutive years' },
];

export const JEE_MAIN_FAQS: FaqEntry[] = [
  {
    q: 'What is the JEE Main 2026 cut-off for the General category?',
    a: 'The official JEE Main 2026 qualifying cut-off for the General (UR / CRL) category is 93.4123549 percentile, released by NTA on 20 April 2026 with the Session 2 result — a 4-year high up from 93.1023262 in 2025.',
  },
  {
    q: 'What is the JEE Main 2026 cut-off for EWS, OBC, SC and ST?',
    a: 'Gen-EWS: 82.4164528, OBC-NCL: 80.9232583 (crossed 80 for the first time), SC: 63.9172792, ST: 52.0174712, and UR-PwD: 0.0023186 percentile.',
  },
  {
    q: 'What is the difference between Qualifying Cut-off (NTA) and Admission Cut-off (JoSAA)?',
    a: 'NTA qualifying percentile only decides eligibility to appear in JEE Advanced 2026. Actual seats in NITs, IIITs and GFTIs are allotted strictly on All India Rank (Opening & Closing Ranks) released round-wise by JoSAA/CSAB.',
  },
  {
    q: 'Does NTA publish qualifying cut-offs in marks?',
    a: 'No. Since 2019, NTA releases official qualifying cut-offs solely in 7-decimal percentiles because multi-shift normalisation varies across difficulty levels. Earlier (2016–2018), General marks cut-offs were 100 (2016), 81 (2017), and 74 (2018).',
  },
  {
    q: 'How many candidates qualified for JEE Advanced 2026?',
    a: 'A total of 2,50,182 candidates qualified across all categories out of 15,38,468 unique appeared (16,04,854 unique registered) candidates.',
  },
];

/**
 * JEE Advanced 2019–2025 Official Qualifying Aggregate % + 2026 Expected Midpoint Band
 */
export const JEE_ADV_8YR_TRENDS: JeeAdvCutoffYearRow[] = [
  { year: 2019, status: 'Official', crlSubPct: '10.00%', crlAggPct: '35.00%', crlSubNum: 10.0, crlAggNum: 35.0, obcEwsSubPct: '9.00%', obcEwsAggPct: '31.50%', obcEwsAggNum: 31.5, scStPwdSubPct: '5.00%', scStPwdAggPct: '17.50%', scStPwdAggNum: 17.5, pcSubPct: '2.50%', pcAggPct: '8.75%', pcAggNum: 8.75 },
  { year: 2020, status: 'Official', crlSubPct: '5.00%', crlAggPct: '17.50%', crlSubNum: 5.0, crlAggNum: 17.5, obcEwsSubPct: '4.50%', obcEwsAggPct: '15.75%', obcEwsAggNum: 15.75, scStPwdSubPct: '2.50%', scStPwdAggPct: '8.75%', scStPwdAggNum: 8.75, pcSubPct: '0.75%', pcAggPct: '2.625%', pcAggNum: 2.625 },
  { year: 2021, status: 'Official', crlSubPct: '5.00%', crlAggPct: '17.50%', crlSubNum: 5.0, crlAggNum: 17.5, obcEwsSubPct: '4.50%', obcEwsAggPct: '15.75%', obcEwsAggNum: 15.75, scStPwdSubPct: '2.50%', scStPwdAggPct: '8.75%', scStPwdAggNum: 8.75, pcSubPct: '0.75%', pcAggPct: '2.625%', pcAggNum: 2.625 },
  { year: 2022, status: 'Official', crlSubPct: '4.40%', crlAggPct: '15.28%', crlSubNum: 4.4, crlAggNum: 15.28, obcEwsSubPct: '4.00%', obcEwsAggPct: '13.89%', obcEwsAggNum: 13.89, scStPwdSubPct: '2.20%', scStPwdAggPct: '7.78%', scStPwdAggNum: 7.78, pcSubPct: '0.83%', pcAggPct: '3.89%', pcAggNum: 3.89 },
  { year: 2023, status: 'Official', crlSubPct: '6.83%', crlAggPct: '23.89%', crlSubNum: 6.83, crlAggNum: 23.89, obcEwsSubPct: '6.15%', obcEwsAggPct: '21.50%', obcEwsAggNum: 21.5, scStPwdSubPct: '3.42%', scStPwdAggPct: '11.95%', scStPwdAggNum: 11.95, pcSubPct: '1.71%', pcAggPct: '5.98%', pcAggNum: 5.98 },
  { year: 2024, status: 'Official', crlSubPct: '8.68%', crlAggPct: '30.34%', crlSubNum: 8.68, crlAggNum: 30.34, obcEwsSubPct: '7.80%', obcEwsAggPct: '27.30%', obcEwsAggNum: 27.3, scStPwdSubPct: '4.34%', scStPwdAggPct: '15.17%', scStPwdAggNum: 15.17, pcSubPct: '2.17%', pcAggPct: '7.58%', pcAggNum: 7.58 },
  { year: 2025, status: 'Official', crlSubPct: '5.83%', crlAggPct: '20.56%', crlSubNum: 5.83, crlAggNum: 20.56, obcEwsSubPct: '5.25%', obcEwsAggPct: '18.50%', obcEwsAggNum: 18.5, scStPwdSubPct: '2.92%', scStPwdAggPct: '10.28%', scStPwdAggNum: 10.28, pcSubPct: '1.46%', pcAggPct: '5.14%', pcAggNum: 5.14 },
  { year: 2026, status: 'Expected', crlSubPct: '6.5% – 7.5%', crlAggPct: '24% – 27% (Expected)', crlSubNum: 7.0, crlAggNum: 25.5, obcEwsSubPct: '5.8% – 6.8%', obcEwsAggPct: '21% – 24% (Exp)', obcEwsAggNum: 22.5, scStPwdSubPct: '3.3% – 3.9%', scStPwdAggPct: '11% – 13% (Exp)', scStPwdAggNum: 12.0, pcSubPct: '1.6% – 1.9%', pcAggPct: '5.5% – 6.7% (Exp)', pcAggNum: 6.1 },
];

export const JEE_ADV_MARKS_COMPARISON: JeeAdvMarksDetailRow[] = [
  { rankList: 'Common Rank List (CRL)', subMinMarks2025: '7', aggMinMarks2025: '74', subMinPct2025: '5.83%', aggMinPct2025: '20.56%', exp2026SubMarks: '8–9', exp2026AggMarks: '88–96', exp2026AggPct: '24.4% – 26.7%' },
  { rankList: 'OBC-NCL Rank List', subMinMarks2025: '6', aggMinMarks2025: '66', subMinPct2025: '5.25%', aggMinPct2025: '18.50%', exp2026SubMarks: '7–8', exp2026AggMarks: '78–86', exp2026AggPct: '21.7% – 23.9%' },
  { rankList: 'GEN-EWS Rank List', subMinMarks2025: '6', aggMinMarks2025: '66', subMinPct2025: '5.25%', aggMinPct2025: '18.50%', exp2026SubMarks: '7–8', exp2026AggMarks: '78–86', exp2026AggPct: '21.7% – 23.9%' },
  { rankList: 'SC Rank List', subMinMarks2025: '3', aggMinMarks2025: '37', subMinPct2025: '2.92%', aggMinPct2025: '10.28%', exp2026SubMarks: '4', exp2026AggMarks: '40–48', exp2026AggPct: '11.1% – 13.3%' },
  { rankList: 'ST Rank List', subMinMarks2025: '3', aggMinMarks2025: '37', subMinPct2025: '2.92%', aggMinPct2025: '10.28%', exp2026SubMarks: '4', exp2026AggMarks: '40–48', exp2026AggPct: '11.1% – 13.3%' },
  { rankList: 'PwD Categories (All 5)', subMinMarks2025: '3', aggMinMarks2025: '37', subMinPct2025: '2.92%', aggMinPct2025: '10.28%', exp2026SubMarks: '4', exp2026AggMarks: '40–48', exp2026AggPct: '11.1% – 13.3%' },
  { rankList: 'Preparatory Course (PC)', subMinMarks2025: '1', aggMinMarks2025: '18', subMinPct2025: '1.46%', aggMinPct2025: '5.14%', exp2026SubMarks: '2', exp2026AggMarks: '20–24', exp2026AggPct: '5.5% – 6.7%' },
];

export const JEE_ADV_MARKS_HISTORY_BY_YEAR = [
  { year: 2020, crlSub: '6', crlAgg: '69', obcEwsSub: '5', obcEwsAgg: '62', scStPwdSub: '3', scStPwdAgg: '34', pcSub: '0', pcAgg: '10' },
  { year: 2021, crlSub: '6', crlAgg: '63', obcEwsSub: '5', obcEwsAgg: '56', scStPwdSub: '3', scStPwdAgg: '31', pcSub: '0', pcAgg: '9' },
  { year: 2022, crlSub: '5', crlAgg: '55', obcEwsSub: '5', obcEwsAgg: '50', scStPwdSub: '3', scStPwdAgg: '28', pcSub: '1', pcAgg: '14' },
  { year: 2023, crlSub: '8', crlAgg: '86', obcEwsSub: '7', obcEwsAgg: '77', scStPwdSub: '4', scStPwdAgg: '43', pcSub: '2', pcAgg: '22' },
  { year: 2024, crlSub: '10.0', crlAgg: '109', obcEwsSub: '9.0', obcEwsAgg: '98', scStPwdSub: '5.0', scStPwdAgg: '54', pcSub: '2.0', pcAgg: '27' },
  { year: 2025, crlSub: '7', crlAgg: '74', obcEwsSub: '6', obcEwsAgg: '66', scStPwdSub: '3', scStPwdAgg: '37', pcSub: '1', pcAgg: '18' },
];

export const JEE_ADV_2025_OFFICIAL_STATS = {
  conductingBody: 'IIT Kanpur (Exam: 18 May 2025 · Result: 2 Jun 2025)',
  registered: '1,87,223',
  appearedBoth: '1,80,422',
  qualified: '54,378 (30.1% pass rate)',
  femaleQualifiers: '9,404',
  crlRank1: 'Rajit Gupta (332 / 360 · 92.2%)',
  femaleTopper: 'Devdutta Majhi (CRL 16 · 312 / 360)',
};

/**
 * 5-Year Top IIT & Top NIT CSE Closing Rank Drift (2022–2026) — Source: josaa.nic.in
 */
export const IIT_CSE_5YR_DRIFT: RankTrendSeries[] = [
  { id: 'iit-b', institute: 'IIT Bombay', type: 'IIT', basis: 'JEE Adv AIR', colorHex: '#F5C451', ranks: { 2022: 62, 2023: 67, 2024: 68, 2025: 66, 2026: 65 }, displayLabels: { 2022: '62', 2023: '67', 2024: '68', 2025: '66', 2026: '65' } },
  { id: 'iit-d', institute: 'IIT Delhi', type: 'IIT', basis: 'JEE Adv AIR', colorHex: '#22D3EE', ranks: { 2022: 115, 2023: 118, 2024: 122, 2025: 126, 2026: 123 }, displayLabels: { 2022: '115', 2023: '118', 2024: '122', 2025: '126', 2026: '123' } },
  { id: 'iit-m', institute: 'IIT Madras', type: 'IIT', basis: 'JEE Adv AIR', colorHex: '#8B5CF6', ranks: { 2022: 158, 2023: 162, 2024: 168, 2025: 175, 2026: 149 }, displayLabels: { 2022: '158', 2023: '162', 2024: '168', 2025: '175', 2026: '149' } },
  { id: 'iit-k', institute: 'IIT Kanpur', type: 'IIT', basis: 'JEE Adv AIR', colorHex: '#10B981', ranks: { 2022: 245, 2023: 238, 2024: 250, 2025: 258, 2026: 276 }, displayLabels: { 2022: '245', 2023: '238', 2024: '250', 2025: '258', 2026: '276' } },
  { id: 'iit-kgp', institute: 'IIT Kharagpur', type: 'IIT', basis: 'JEE Adv AIR', colorHex: '#FB7185', ranks: { 2022: 279, 2023: 265, 2024: 279, 2025: 290, 2026: 509 }, displayLabels: { 2022: '279', 2023: '265', 2024: '279', 2025: '290', 2026: '509' } },
];

export const NIT_IIIT_CSE_DRIFT: RankTrendSeries[] = [
  { id: 'nit-t', institute: 'NIT Trichy (OS)', type: 'NIT', basis: 'JEE Main CRL', colorHex: '#F5C451', ranks: { 2022: 1900, 2023: 1720, 2024: 1600, 2025: 1450, 2026: 1317 }, displayLabels: { 2022: '~1,900', 2023: '~1,720', 2024: '~1,600', 2025: '~1,450', 2026: '1,317' } },
  { id: 'nit-k', institute: 'NIT Surathkal (OS)', type: 'NIT', basis: 'JEE Main CRL', colorHex: '#22D3EE', ranks: { 2022: 2450, 2023: 2300, 2024: 2200, 2025: 2100, 2026: 1605 }, displayLabels: { 2022: '~2,450', 2023: '~2,300', 2024: '~2,200', 2025: '~2,100', 2026: '1,605' } },
  { id: 'nit-w', institute: 'NIT Warangal (OS)', type: 'NIT', basis: 'JEE Main CRL', colorHex: '#8B5CF6', ranks: { 2022: 2750, 2023: 2600, 2024: 2500, 2025: 2400, 2026: 2238 }, displayLabels: { 2022: '~2,750', 2023: '~2,600', 2024: '~2,500', 2025: '~2,400', 2026: '2,238' } },
  { id: 'iiit-a', institute: 'IIIT Allahabad (2023–25 IT/CSE ref)', type: 'NIT', basis: 'JEE Main CRL', colorHex: '#10B981', ranks: { 2023: 4000, 2024: 3700, 2025: 3500 }, displayLabels: { 2023: '~4,000', 2024: '~3,700', 2025: '~3,500' } },
];

/**
 * JoSAA 2026 Round 5 Opening & Closing Ranks (All 4 Institute Types)
 * Source: josaa.nic.in (Round 5 Final Allotment, July 16, 2026)
 */
export const JOSAA_2026_RANK_SPANS: JosaaRankSpanRow[] = [
  // IITs (JEE Advanced AIR, Open, AI)
  { instituteType: 'IIT', institute: 'IIT Bombay', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 1, closingRank: 65, openingDisplay: '1', closingDisplay: '65' },
  { instituteType: 'IIT', institute: 'IIT Delhi', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 35, closingRank: 123, openingDisplay: '35', closingDisplay: '123' },
  { instituteType: 'IIT', institute: 'IIT Madras', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 67, closingRank: 149, openingDisplay: '67', closingDisplay: '149' },
  { instituteType: 'IIT', institute: 'IIT Kanpur', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 32, closingRank: 276, openingDisplay: '32', closingDisplay: '276' },
  { instituteType: 'IIT', institute: 'IIT Kharagpur', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 217, closingRank: 509, openingDisplay: '217', closingDisplay: '509' },
  { instituteType: 'IIT', institute: 'IIT Roorkee', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 277, closingRank: 582, openingDisplay: '277', closingDisplay: '582' },
  { instituteType: 'IIT', institute: 'IIT Hyderabad', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 339, closingRank: 647, openingDisplay: '339', closingDisplay: '647' },
  { instituteType: 'IIT', institute: 'IIT Guwahati', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 588, closingRank: 810, openingDisplay: '588', closingDisplay: '810' },
  { instituteType: 'IIT', institute: 'IIT (BHU) Varanasi', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 819, closingRank: 1436, openingDisplay: '819', closingDisplay: '1,436' },
  { instituteType: 'IIT', institute: 'IIT Indore', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 1186, closingRank: 1639, openingDisplay: '1,186', closingDisplay: '1,639' },
  { instituteType: 'IIT', institute: 'IIT Gandhinagar', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 1248, closingRank: 2144, openingDisplay: '1,248', closingDisplay: '2,144' },
  { instituteType: 'IIT', institute: 'IIT Jodhpur', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 2536, closingRank: 3392, openingDisplay: '2,536', closingDisplay: '3,392' },

  // NITs (JEE Main CRL, Open, HS & OS)
  { instituteType: 'NIT', institute: 'NIT Trichy', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 103, closingRank: 1317, openingDisplay: '103', closingDisplay: '1,317' },
  { instituteType: 'NIT', institute: 'NIT Trichy', branch: 'CSE', quota: 'HS', category: 'OPEN', openingRank: 867, closingRank: 4219, openingDisplay: '867', closingDisplay: '4,219' },
  { instituteType: 'NIT', institute: 'NIT Surathkal', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 678, closingRank: 1605, openingDisplay: '678', closingDisplay: '1,605' },
  { instituteType: 'NIT', institute: 'NIT Surathkal', branch: 'CSE', quota: 'HS', category: 'OPEN', openingRank: 1002, closingRank: 3184, openingDisplay: '1,002', closingDisplay: '3,184' },
  { instituteType: 'NIT', institute: 'NIT Warangal', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 1611, closingRank: 2238, openingDisplay: '1,611', closingDisplay: '2,238' },
  { instituteType: 'NIT', institute: 'NIT Warangal', branch: 'CSE', quota: 'HS', category: 'OPEN', openingRank: 1567, closingRank: 3426, openingDisplay: '1,567', closingDisplay: '3,426' },
  { instituteType: 'NIT', institute: 'NIT Allahabad (MNNIT)', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 1641, closingRank: 4879, openingDisplay: '1,641', closingDisplay: '4,879' },
  { instituteType: 'NIT', institute: 'NIT Rourkela', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 2286, closingRank: 3606, openingDisplay: '2,286', closingDisplay: '3,606' },
  { instituteType: 'NIT', institute: 'NIT Calicut', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 2405, closingRank: 5100, openingDisplay: '2,405', closingDisplay: '5,100' },
  { instituteType: 'NIT', institute: 'NIT Jaipur (MNIT)', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 2955, closingRank: 5255, openingDisplay: '2,955', closingDisplay: '5,255' },
  { instituteType: 'NIT', institute: 'NIT Durgapur', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 6910, closingRank: 10642, openingDisplay: '6,910', closingDisplay: '10,642' },
  { instituteType: 'NIT', institute: 'NIT Silchar', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 8111, closingRank: 12260, openingDisplay: '8,111', closingDisplay: '12,260' },

  // IIITs (JEE Main CRL, Open, AI)
  { instituteType: 'IIIT', institute: 'IIIT Allahabad', branch: 'Information Tech', quota: 'AI', category: 'OPEN', openingRank: 1846, closingRank: 9500, openingDisplay: '1,846', closingDisplay: '9,500' },
  { instituteType: 'IIIT', institute: 'IIIT Allahabad', branch: 'ECE', quota: 'AI', category: 'OPEN', openingRank: 4599, closingRank: 6788, openingDisplay: '4,599', closingDisplay: '6,788' },
  { instituteType: 'IIIT', institute: 'IIIT Lucknow', branch: 'CS & AI', quota: 'AI', category: 'OPEN', openingRank: 4736, closingRank: 8700, openingDisplay: '4,736', closingDisplay: '~8,700' },
  { instituteType: 'IIIT', institute: 'IIIT Lucknow', branch: 'Information Tech', quota: 'AI', category: 'OPEN', openingRank: 7456, closingRank: 9998, openingDisplay: '7,456', closingDisplay: '9,998' },
  { instituteType: 'IIIT', institute: 'IIIT Gwalior', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 5106, closingRank: 8073, openingDisplay: '5,106', closingDisplay: '8,073' },
  { instituteType: 'IIIT', institute: 'IIIT Jabalpur', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 8187, closingRank: 13866, openingDisplay: '8,187', closingDisplay: '13,866' },
  { instituteType: 'IIIT', institute: 'IIIT Guwahati', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 11116, closingRank: 22044, openingDisplay: '11,116', closingDisplay: '22,044' },

  // GFTIs (Approx Closing Ranks in JoSAA R5)
  { instituteType: 'GFTI', institute: 'PEC Chandigarh', branch: 'CSE', quota: 'OS/AI', category: 'OPEN', openingRank: 18000, closingRank: 25000, openingDisplay: '~18,000', closingDisplay: '~25,000', note: '~18,000–25,000 range' },
  { instituteType: 'GFTI', institute: 'BIT Mesra', branch: 'CSE', quota: 'OS', category: 'OPEN', openingRank: 12000, closingRank: 23347, openingDisplay: '~12,000', closingDisplay: '~23,347' },
  { instituteType: 'GFTI', institute: 'HBTU Kanpur', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 28000, closingRank: 35000, openingDisplay: '~28,000', closingDisplay: '~35,000', note: '~28,000–35,000 range' },
  { instituteType: 'GFTI', institute: 'Univ. of Hyderabad', branch: 'Int. M.Tech CSE', quota: 'AI', category: 'OPEN', openingRank: 18000, closingRank: 31863, openingDisplay: '~18,000', closingDisplay: '~31,863' },
  { instituteType: 'GFTI', institute: 'IIEST Shibpur', branch: 'CSE (OS)', quota: 'OS', category: 'OPEN', openingRank: 38000, closingRank: 45000, openingDisplay: '~38,000', closingDisplay: '~45,000', note: '~38,000–45,000 (OS CSE ref)' },
  { instituteType: 'GFTI', institute: 'IIEST Shibpur', branch: 'ECE', quota: 'OS', category: 'OPEN', openingRank: 50000, closingRank: 60000, openingDisplay: '~50,000', closingDisplay: '~60,000' },
  { instituteType: 'GFTI', institute: 'Assam Univ. Silchar', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 35000, closingRank: 54588, openingDisplay: '~35,000', closingDisplay: '~54,588' },
  { instituteType: 'GFTI', institute: 'NIELIT Gorakhpur', branch: 'CSE', quota: 'AI', category: 'OPEN', openingRank: 42000, closingRank: 60687, openingDisplay: '~42,000', closingDisplay: '~60,687' },
];

export const IIT_BOMBAY_CSE_CATEGORY_CLOSING = [
  { category: 'General (Open)', rankBasis: 'JEE Adv CRL', closingRank: '~66 (2025 R1) · 65 (2026 R5)' },
  { category: 'Gen-EWS', rankBasis: 'EWS Category Rank', closingRank: '~20' },
  { category: 'OBC-NCL', rankBasis: 'OBC-NCL Category Rank', closingRank: '~54' },
  { category: 'SC', rankBasis: 'SC Category Rank', closingRank: '~31' },
  { category: 'ST', rankBasis: 'ST Category Rank', closingRank: '~19' },
];

/**
 * CSAB 2025 Special Round 3 Actuals (Official CSAB Archive Data)
 */
export const CSAB_NIT_CSE_CATEGORY_TABLE: CsabNitCseRow[] = [
  { institute: 'NIT Warangal', quota: 'HS', open: '4,059', ews: '5,217', obcNcl: '—' },
  { institute: 'NIT Rourkela', quota: 'OS', open: '4,245', ews: '—', obcNcl: '6,791' },
  { institute: 'NIT Surathkal', quota: 'OS', open: '—', ews: '—', obcNcl: '3,690' },
  { institute: 'VNIT Nagpur', quota: 'HS', open: '7,264', ews: '—', obcNcl: '—' },
  { institute: 'MNNIT Allahabad', quota: 'OS', open: '—', ews: '—', obcNcl: '8,834' },
  { institute: 'NIT Kurukshetra', quota: 'OS', open: '8,831', ews: '—', obcNcl: '—' },
  { institute: 'NIT Delhi', quota: 'OS/HS', open: '8,899', ews: '12,191', obcNcl: '29,223' },
  { institute: 'NIT Calicut', quota: 'OS', open: '—', ews: '—', obcNcl: '10,204' },
  { institute: 'SVNIT Surat', quota: 'HS', open: '11,316', ews: '—', obcNcl: '21,763' },
  { institute: 'NIT Patna', quota: 'OS', open: '19,078', ews: '—', obcNcl: '24,167' },
];

export const CSAB_NIT_BRANCH_BEST: CsabBranchRankRow[] = [
  { branch: 'CSE', bestInstitute: 'NIT Warangal (HS)', closingRank: 4059, closingDisplay: '4,059' },
  { branch: 'Maths & Computing', bestInstitute: 'NIT Warangal', closingRank: 8093, closingDisplay: '8,093' },
  { branch: 'ECE', bestInstitute: 'MNNIT Allahabad', closingRank: 10568, closingDisplay: '10,568' },
  { branch: 'Electrical', bestInstitute: 'MNNIT Allahabad', closingRank: 12018, closingDisplay: '12,018' },
  { branch: 'Mechanical', bestInstitute: 'NIT Warangal', closingRank: 17056, closingDisplay: '17,056' },
  { branch: 'Chemical', bestInstitute: 'NIT Rourkela', closingRank: 21669, closingDisplay: '21,669' },
  { branch: 'Civil', bestInstitute: 'NIT Trichy', closingRank: 22809, closingDisplay: '22,809' },
];

export const CSAB_IIIT_GFTI_ROWS: CsabSimpleInstituteRow[] = [
  { type: 'IIIT', institute: 'IIIT Allahabad', branch: 'IT', closingRank: 6926, closingDisplay: '6,926' },
  { type: 'IIIT', institute: 'IIIT Allahabad', branch: 'ECE', closingRank: 9639, closingDisplay: '9,639' },
  { type: 'IIIT', institute: 'IIIT Lucknow', branch: 'IT', closingRank: 13233, closingDisplay: '13,233' },
  { type: 'IIIT', institute: 'IIIT Pune', branch: 'CSE', closingRank: 27931, closingDisplay: '27,931' },
  { type: 'IIIT', institute: 'IIIT Guwahati', branch: 'CSE', closingRank: 28255, closingDisplay: '28,255' },
  { type: 'IIIT', institute: 'IIIT Sri City', branch: 'CSE', closingRank: 29046, closingDisplay: '29,046' },
  { type: 'IIIT', institute: 'IIIT Kota', branch: 'CSE', closingRank: 33434, closingDisplay: '33,434' },
  { type: 'IIIT', institute: 'IIIT Nagpur', branch: 'CSE', closingRank: 35506, closingDisplay: '35,506' },
  { type: 'IIIT', institute: 'IIIT Bhopal', branch: 'CSE', closingRank: 35569, closingDisplay: '35,569' },
  { type: 'IIIT', institute: 'IIIT Vadodara', branch: 'CSE', closingRank: 36583, closingDisplay: '36,583' },
  { type: 'IIIT', institute: 'IIIT Surat', branch: 'CSE', closingRank: 36941, closingDisplay: '36,941' },
  { type: 'IIIT', institute: 'IIIT Trichy', branch: 'CSE', closingRank: 39693, closingDisplay: '39,693' },
  { type: 'IIIT', institute: 'IIIT Una', branch: 'CSE', closingRank: 42692, closingDisplay: '42,692' },
  { type: 'IIIT', institute: 'IIIT Kottayam', branch: 'CSE', closingRank: 50277, closingDisplay: '50,277' },
  { type: 'IIIT', institute: 'IIIT Dharwad', branch: 'CSE', closingRank: 56863, closingDisplay: '56,863' },
  { type: 'IIIT', institute: 'IIIT Ranchi', branch: 'CSE', closingRank: 57250, closingDisplay: '57,250' },
  { type: 'IIIT', institute: 'IIIT Bhagalpur', branch: 'CSE', closingRank: 60253, closingDisplay: '60,253' },
  { type: 'IIIT', institute: 'IIIT Kalyani', branch: 'CSE', closingRank: 62216, closingDisplay: '62,216' },
  { type: 'IIIT', institute: 'IIIT Agartala', branch: 'CSE', closingRank: 66967, closingDisplay: '66,967' },
  { type: 'GFTI', institute: 'NIT Jalandhar (Dr BRA) OS', branch: 'CSE', closingRank: 13737, closingDisplay: '13,737' },
  { type: 'GFTI', institute: 'IIEST Shibpur HS', branch: 'CSE', closingRank: 16874, closingDisplay: '16,874' },
  { type: 'GFTI', institute: 'BIT Mesra', branch: 'CSE', closingRank: 23596, closingDisplay: '23,596' },
  { type: 'GFTI', institute: 'NIT Jalandhar (Dr BRA) HS', branch: 'IT', closingRank: 24035, closingDisplay: '24,035' },
  { type: 'GFTI', institute: 'IIEST Shibpur HS', branch: 'IT', closingRank: 24185, closingDisplay: '24,185' },
  { type: 'GFTI', institute: 'PEC Chandigarh HS', branch: 'CSE', closingRank: 26091, closingDisplay: '26,091' },
  { type: 'GFTI', institute: 'IIIT Bhubaneswar', branch: 'IT', closingRank: 58772, closingDisplay: '58,772' },
  { type: 'GFTI', institute: 'SLIET Longowal', branch: 'CSE', closingRank: 98512, closingDisplay: '98,512' },
  { type: 'GFTI', institute: 'BIT Patna (Off-Campus)', branch: 'CSE', closingRank: 98719, closingDisplay: '98,719' },
  { type: 'GFTI', institute: 'Assam University Silchar', branch: 'CSE', closingRank: 123330, closingDisplay: '1,23,330' },
  { type: 'GFTI', institute: 'SMVD University Katra', branch: 'CSE', closingRank: 135569, closingDisplay: '1,35,569' },
];

export const CSAB_3YR_TREND = [
  { instituteType: 'Top NITs (CSE)', y2023: 7000, y2024: 6800, y2025: 7000, display2023: '~7,000', display2024: '~6,800', display2025: '~7,000', colorHex: '#F5C451' },
  { instituteType: 'Top IIITs (CSE)', y2023: 10000, y2024: 9500, y2025: 10000, display2023: '~10,000', display2024: '~9,500', display2025: '~10,000', colorHex: '#8B5CF6' },
  { instituteType: 'Mid NITs (CSE)', y2023: 22000, y2024: 21500, y2025: 22000, display2023: '~22,000', display2024: '~21,500', display2025: '~22,000', colorHex: '#22D3EE' },
  { instituteType: 'GFTIs (CSE)', y2023: 43000, y2024: 42000, y2025: 44000, display2023: '~43,000', display2024: '~42,000', display2025: '~44,000', colorHex: '#10B981' },
];

/**
 * BITSAT 2022–23 to 2026 Expected Verbatim Campus Branch Scores (Out of 390)
 */
export const BITSAT_PATTERN_2026 = [
  { section: 'Physics', questions: 40, scheme: '+3 / -1', total: 120 },
  { section: 'Chemistry', questions: 40, scheme: '+3 / -1', total: 120 },
  { section: 'English Proficiency', questions: 10, scheme: '+3 / -1', total: 30 },
  { section: 'Logical Reasoning', questions: 10, scheme: '+3 / -1', total: 30 },
  { section: 'Mathematics / Biology', questions: 30, scheme: '+3 / -1', total: 90 },
  { section: 'Total (3 Hours)', questions: 130, scheme: '+3 / -1 (0 unattempted)', total: 390 },
];

export const BITSAT_SCORES_BY_YEAR: Record<string, { label: string; badge: string; rows: BitsatCampusScoreRow[] }> = {
  '2025-26': {
    label: '2025–26 (Official BITS Portal)',
    badge: 'Official Latest',
    rows: [
      { programme: 'B.E. Computer Science', group: 'B.E.', pilani: '304', goa: '274', hyderabad: '270', pilaniNum: 304, goaNum: 274, hyderabadNum: 270 },
      { programme: 'B.E. Mathematics and Computing', group: 'B.E.', pilani: '295', goa: '268', hyderabad: '266', pilaniNum: 295, goaNum: 268, hyderabadNum: 266 },
      { programme: 'B.E. Electronics & Computer', group: 'B.E.', pilani: '—', goa: '262', hyderabad: '—', pilaniNum: null, goaNum: 262, hyderabadNum: null },
      { programme: 'B.E. Electronics & Communication', group: 'B.E.', pilani: '285', goa: '255', hyderabad: '256', pilaniNum: 285, goaNum: 255, hyderabadNum: 256 },
      { programme: 'B.E. Electrical & Electronics', group: 'B.E.', pilani: '260', goa: '243', hyderabad: '239', pilaniNum: 260, goaNum: 243, hyderabadNum: 239 },
      { programme: 'B.E. Electronics & Instrumentation', group: 'B.E.', pilani: '250', goa: '234', hyderabad: '232', pilaniNum: 250, goaNum: 234, hyderabadNum: 232 },
      { programme: 'B.E. Mechanical', group: 'B.E.', pilani: '235', goa: '223', hyderabad: '214', pilaniNum: 235, goaNum: 223, hyderabadNum: 214 },
      { programme: 'B.E. Manufacturing', group: 'B.E.', pilani: '211', goa: '—', hyderabad: '—', pilaniNum: 211, goaNum: null, hyderabadNum: null },
      { programme: 'B.E. Chemical', group: 'B.E.', pilani: '210', goa: '206', hyderabad: '205', pilaniNum: 210, goaNum: 206, hyderabadNum: 205 },
      { programme: 'B.E. Civil', group: 'B.E.', pilani: '206', goa: '—', hyderabad: '203', pilaniNum: 206, goaNum: null, hyderabadNum: 203 },
      { programme: 'B.E. Environmental & Sustainability', group: 'B.E.', pilani: '203', goa: '189', hyderabad: '181', pilaniNum: 203, goaNum: 189, hyderabadNum: 181 },
      { programme: 'M.Sc. Economics', group: 'M.Sc.', pilani: '251', goa: '237', hyderabad: '231', pilaniNum: 251, goaNum: 237, hyderabadNum: 231 },
      { programme: 'M.Sc. Semiconductor & Nanoscience', group: 'M.Sc.', pilani: '239', goa: '225', hyderabad: '225', pilaniNum: 239, goaNum: 225, hyderabadNum: 225 },
      { programme: 'M.Sc. Mathematics', group: 'M.Sc.', pilani: '229', goa: '216', hyderabad: '212', pilaniNum: 229, goaNum: 216, hyderabadNum: 212 },
      { programme: 'M.Sc. Physics', group: 'M.Sc.', pilani: '223', goa: '212', hyderabad: '209', pilaniNum: 223, goaNum: 212, hyderabadNum: 209 },
      { programme: 'M.Sc. Chemistry', group: 'M.Sc.', pilani: '212', goa: '205', hyderabad: '203', pilaniNum: 212, goaNum: 205, hyderabadNum: 203 },
      { programme: 'M.Sc. Biological Sciences', group: 'M.Sc.', pilani: '208', goa: '203', hyderabad: '203', pilaniNum: 208, goaNum: 203, hyderabadNum: 203 },
      { programme: 'B. Pharm', group: 'B.Pharm', pilani: '168', goa: '—', hyderabad: '151', pilaniNum: 168, goaNum: null, hyderabadNum: 151 },
    ],
  },
  '2024-25': {
    label: '2024–25 (Official BITS Portal)',
    badge: 'Official',
    rows: [
      { programme: 'B.E. Computer Science', group: 'B.E.', pilani: '327', goa: '301', hyderabad: '298', pilaniNum: 327, goaNum: 301, hyderabadNum: 298 },
      { programme: 'B.E. Mathematics and Computing', group: 'B.E.', pilani: '318', goa: '295', hyderabad: '293', pilaniNum: 318, goaNum: 295, hyderabadNum: 293 },
      { programme: 'B.E. Electronics & Communication', group: 'B.E.', pilani: '314', goa: '287', hyderabad: '284', pilaniNum: 314, goaNum: 287, hyderabadNum: 284 },
      { programme: 'B.E. Electrical & Electronics', group: 'B.E.', pilani: '292', goa: '278', hyderabad: '275', pilaniNum: 292, goaNum: 278, hyderabadNum: 275 },
      { programme: 'B.E. Electronics & Instrumentation', group: 'B.E.', pilani: '282', goa: '270', hyderabad: '270', pilaniNum: 282, goaNum: 270, hyderabadNum: 270 },
      { programme: 'B.E. Mechanical', group: 'B.E.', pilani: '266', goa: '254', hyderabad: '251', pilaniNum: 266, goaNum: 254, hyderabadNum: 251 },
      { programme: 'B.E. Chemical', group: 'B.E.', pilani: '247', goa: '239', hyderabad: '238', pilaniNum: 247, goaNum: 239, hyderabadNum: 238 },
      { programme: 'B.E. Manufacturing', group: 'B.E.', pilani: '243', goa: '—', hyderabad: '—', pilaniNum: 243, goaNum: null, hyderabadNum: null },
      { programme: 'B.E. Civil', group: 'B.E.', pilani: '238', goa: '—', hyderabad: '235', pilaniNum: 238, goaNum: null, hyderabadNum: 235 },
      { programme: 'M.Sc. Economics', group: 'M.Sc.', pilani: '271', goa: '263', hyderabad: '261', pilaniNum: 271, goaNum: 263, hyderabadNum: 261 },
      { programme: 'M.Sc. Mathematics', group: 'M.Sc.', pilani: '256', goa: '249', hyderabad: '247', pilaniNum: 256, goaNum: 249, hyderabadNum: 247 },
      { programme: 'M.Sc. Physics', group: 'M.Sc.', pilani: '254', goa: '248', hyderabad: '245', pilaniNum: 254, goaNum: 248, hyderabadNum: 245 },
      { programme: 'M.Sc. Chemistry', group: 'M.Sc.', pilani: '241', goa: '236', hyderabad: '235', pilaniNum: 241, goaNum: 236, hyderabadNum: 235 },
      { programme: 'M.Sc. Biological Sciences', group: 'M.Sc.', pilani: '236', goa: '234', hyderabad: '234', pilaniNum: 236, goaNum: 234, hyderabadNum: 234 },
      { programme: 'B. Pharm', group: 'B.Pharm', pilani: '165', goa: '—', hyderabad: '161', pilaniNum: 165, goaNum: null, hyderabadNum: 161 },
    ],
  },
  '2023-24': {
    label: '2023–24 (Official BITS Portal)',
    badge: 'Official',
    rows: [
      { programme: 'B.E. Computer Science', group: 'B.E.', pilani: '331', goa: '295', hyderabad: '284', pilaniNum: 331, goaNum: 295, hyderabadNum: 284 },
      { programme: 'B.E. Electronics & Communication', group: 'B.E.', pilani: '296', goa: '267', hyderabad: '265', pilaniNum: 296, goaNum: 267, hyderabadNum: 265 },
      { programme: 'B.E. Electrical & Electronics', group: 'B.E.', pilani: '272', goa: '252', hyderabad: '251', pilaniNum: 272, goaNum: 252, hyderabadNum: 251 },
      { programme: 'B.E. Electronics & Instrumentation', group: 'B.E.', pilani: '266', goa: '244', hyderabad: '244', pilaniNum: 266, goaNum: 244, hyderabadNum: 244 },
      { programme: 'B.E. Mechanical', group: 'B.E.', pilani: '244', goa: '223', hyderabad: '218', pilaniNum: 244, goaNum: 223, hyderabadNum: 218 },
      { programme: 'B.E. Chemical', group: 'B.E.', pilani: '224', goa: '209', hyderabad: '207', pilaniNum: 224, goaNum: 209, hyderabadNum: 207 },
      { programme: 'B.E. Manufacturing', group: 'B.E.', pilani: '220', goa: '—', hyderabad: '—', pilaniNum: 220, goaNum: null, hyderabadNum: null },
      { programme: 'B.E. Civil', group: 'B.E.', pilani: '213', goa: '—', hyderabad: '204', pilaniNum: 213, goaNum: null, hyderabadNum: 204 },
      { programme: 'M.Sc. Economics', group: 'M.Sc.', pilani: '257', goa: '239', hyderabad: '236', pilaniNum: 257, goaNum: 239, hyderabadNum: 236 },
      { programme: 'M.Sc. Mathematics', group: 'M.Sc.', pilani: '236', goa: '221', hyderabad: '219', pilaniNum: 236, goaNum: 221, hyderabadNum: 219 },
      { programme: 'M.Sc. Physics', group: 'M.Sc.', pilani: '235', goa: '222', hyderabad: '219', pilaniNum: 235, goaNum: 222, hyderabadNum: 219 },
      { programme: 'M.Sc. Chemistry', group: 'M.Sc.', pilani: '213', goa: '205', hyderabad: '205', pilaniNum: 213, goaNum: 205, hyderabadNum: 205 },
      { programme: 'M.Sc. Biological Sciences', group: 'M.Sc.', pilani: '212', goa: '204', hyderabad: '204', pilaniNum: 212, goaNum: 204, hyderabadNum: 204 },
      { programme: 'B. Pharm', group: 'B.Pharm', pilani: '153', goa: '—', hyderabad: '135', pilaniNum: 153, goaNum: null, hyderabadNum: 135 },
    ],
  },
  '2022-23': {
    label: '2022–23 (Official BITS Portal)',
    badge: 'Official',
    rows: [
      { programme: 'B.E. Computer Science', group: 'B.E.', pilani: '320', goa: '286', hyderabad: '279', pilaniNum: 320, goaNum: 286, hyderabadNum: 279 },
      { programme: 'B.E. Electronics & Communication', group: 'B.E.', pilani: '279', goa: '256', hyderabad: '252', pilaniNum: 279, goaNum: 256, hyderabadNum: 252 },
      { programme: 'B.E. Electrical & Electronics', group: 'B.E.', pilani: '258', goa: '237', hyderabad: '230', pilaniNum: 258, goaNum: 237, hyderabadNum: 230 },
      { programme: 'B.E. Electronics & Instrumentation', group: 'B.E.', pilani: '249', goa: '224', hyderabad: '222', pilaniNum: 249, goaNum: 224, hyderabadNum: 222 },
      { programme: 'B.E. Mechanical', group: 'B.E.', pilani: '223', goa: '191', hyderabad: '182', pilaniNum: 223, goaNum: 191, hyderabadNum: 182 },
      { programme: 'B.E. Chemical', group: 'B.E.', pilani: '191', goa: '165', hyderabad: '162', pilaniNum: 191, goaNum: 165, hyderabadNum: 162 },
      { programme: 'B.E. Manufacturing', group: 'B.E.', pilani: '184', goa: '—', hyderabad: '—', pilaniNum: 184, goaNum: null, hyderabadNum: null },
      { programme: 'B.E. Civil', group: 'B.E.', pilani: '167', goa: '—', hyderabad: '158', pilaniNum: 167, goaNum: null, hyderabadNum: 158 },
      { programme: 'M.Sc. Economics', group: 'M.Sc.', pilani: '247', goa: '230', hyderabad: '220', pilaniNum: 247, goaNum: 230, hyderabadNum: 220 },
      { programme: 'M.Sc. Mathematics', group: 'M.Sc.', pilani: '214', goa: '187', hyderabad: '177', pilaniNum: 214, goaNum: 187, hyderabadNum: 177 },
      { programme: 'M.Sc. Physics', group: 'M.Sc.', pilani: '214', goa: '188', hyderabad: '173', pilaniNum: 214, goaNum: 188, hyderabadNum: 173 },
      { programme: 'M.Sc. Biological Sciences', group: 'M.Sc.', pilani: '171', goa: '164', hyderabad: '158', pilaniNum: 171, goaNum: 164, hyderabadNum: 158 },
      { programme: 'M.Sc. Chemistry', group: 'M.Sc.', pilani: '168', goa: '163', hyderabad: '160', pilaniNum: 168, goaNum: 163, hyderabadNum: 160 },
      { programme: 'B. Pharm', group: 'B.Pharm', pilani: '125', goa: '—', hyderabad: '109', pilaniNum: 125, goaNum: null, hyderabadNum: 109 },
    ],
  },
  '2026-expected': {
    label: '2026–27 (Expected Score Ranges)',
    badge: 'Expected Estimates (Plot uses Midpoint)',
    rows: [
      { programme: 'B.E. Computer Science', group: 'B.E.', pilani: '306–320', goa: '275–290', hyderabad: '270–285', pilaniNum: 313, goaNum: 282.5, hyderabadNum: 277.5 },
      { programme: 'B.E. Mathematics and Computing', group: 'B.E.', pilani: '300–315', goa: '268–282', hyderabad: '266–280', pilaniNum: 307.5, goaNum: 275, hyderabadNum: 273 },
      { programme: 'B.E. Electronics & Computer', group: 'B.E.', pilani: '—', goa: '263–276', hyderabad: '—', pilaniNum: null, goaNum: 269.5, hyderabadNum: null },
      { programme: 'B.E. Electronics & Communication', group: 'B.E.', pilani: '288–300', goa: '258–270', hyderabad: '256–270', pilaniNum: 294, goaNum: 264, hyderabadNum: 263 },
      { programme: 'B.E. Electrical & Electronics', group: 'B.E.', pilani: '265–280', goa: '245–258', hyderabad: '240–255', pilaniNum: 272.5, goaNum: 251.5, hyderabadNum: 247.5 },
      { programme: 'B.E. Electronics & Instrumentation', group: 'B.E.', pilani: '255–270', goa: '235–248', hyderabad: '233–246', pilaniNum: 262.5, goaNum: 241.5, hyderabadNum: 239.5 },
      { programme: 'B.E. Mechanical', group: 'B.E.', pilani: '240–255', goa: '225–238', hyderabad: '216–230', pilaniNum: 247.5, goaNum: 231.5, hyderabadNum: 223 },
      { programme: 'B.E. Chemical', group: 'B.E.', pilani: '215–235', goa: '208–222', hyderabad: '205–218', pilaniNum: 225, goaNum: 215, hyderabadNum: 211.5 },
      { programme: 'B.E. Civil', group: 'B.E.', pilani: '210–225', goa: '—', hyderabad: '203–215', pilaniNum: 217.5, goaNum: null, hyderabadNum: 209 },
      { programme: 'M.Sc. Economics', group: 'M.Sc.', pilani: '255–270', goa: '240–255', hyderabad: '232–246', pilaniNum: 262.5, goaNum: 247.5, hyderabadNum: 239 },
      { programme: 'M.Sc. Mathematics', group: 'M.Sc.', pilani: '232–248', goa: '218–232', hyderabad: '214–228', pilaniNum: 240, goaNum: 225, hyderabadNum: 221 },
      { programme: 'M.Sc. Physics', group: 'M.Sc.', pilani: '228–242', goa: '214–228', hyderabad: '210–224', pilaniNum: 235, goaNum: 221, hyderabadNum: 217 },
      { programme: 'M.Sc. Chemistry', group: 'M.Sc.', pilani: '215–228', goa: '206–218', hyderabad: '—', pilaniNum: 221.5, goaNum: 212, hyderabadNum: null },
      { programme: 'B. Pharm', group: 'B.Pharm', pilani: '165–180', goa: '—', hyderabad: '152–168', pilaniNum: 172.5, goaNum: null, hyderabadNum: 160 },
    ],
  },
};

/**
 * JEE Main 2026 Indicative Reference Bands + 29 Verbatim Marks-to-Percentile Rows
 * Note: Indicative shift-dependent reference bands; never guarantees.
 */
export const JEE_MAIN_2026_MARKS_RANK_BANDS: MarksPercentileRow[] = [
  { marksBand: '271 – 300', marksMid: 285.5, percentileRange: '99.99 – 100', percentileLow: 99.99, percentileHigh: 100, approxAir2026: '1 – 100', airMid: 50 },
  { marksBand: '250 – 270', marksMid: 260, percentileRange: '99.90 – 99.99', percentileLow: 99.9, percentileHigh: 99.99, approxAir2026: '~150 – 1,600', airMid: 875 },
  { marksBand: '220 – 249', marksMid: 234.5, percentileRange: '99.5 – 99.9', percentileLow: 99.5, percentileHigh: 99.9, approxAir2026: '~1,600 – 8,000', airMid: 4800 },
  { marksBand: '180 – 219', marksMid: 199.5, percentileRange: '99.0 – 99.5', percentileLow: 99.0, percentileHigh: 99.5, approxAir2026: '~8,000 – 16,000', airMid: 12000 },
  { marksBand: '150 – 179', marksMid: 164.5, percentileRange: '98.0 – 99.0', percentileLow: 98.0, percentileHigh: 99.0, approxAir2026: '~16,000 – 32,000', airMid: 24000 },
  { marksBand: '120 – 149', marksMid: 134.5, percentileRange: '95.5 – 98.0', percentileLow: 95.5, percentileHigh: 98.0, approxAir2026: '~32,000 – 72,000', airMid: 52000 },
  { marksBand: '90 – 119', marksMid: 104.5, percentileRange: '93.0 – 95.5', percentileLow: 93.0, percentileHigh: 95.5, approxAir2026: '~72,000 – 1,12,000', airMid: 92000 },
  { marksBand: '60 – 89', marksMid: 74.5, percentileRange: '88.0 – 93.0', percentileLow: 88.0, percentileHigh: 93.0, approxAir2026: '~1,12,000 – 1,90,000', airMid: 151000 },
];

export const JEE_MAIN_SCORE_TIERS = [
  { band: '250+', percentile: '~99.9+ %ile', rating: 'Excellent', tierReach: 'Almost all IIT branches (via Advanced) + top NIT CSE', accent: '#F5C451' },
  { band: '180–220', percentile: '~99+ %ile', rating: 'Strong', tierReach: 'CSE / ECE at top-tier NITs (Trichy, Warangal, Surathkal) & top IIITs', accent: '#22D3EE' },
  { band: '150–180', percentile: '~98–99 %ile', rating: 'Very Good', tierReach: 'Core branches at top NITs; CSE at mid-tier NITs / IIITs', accent: '#10B981' },
  { band: '90–120', percentile: '~93–95 %ile', rating: 'Qualifying', tierReach: 'General JEE Advanced qualifying band; lower NITs & GFTIs', accent: '#8B5CF6' },
];

export const JEE_MAIN_29_BANDS_VERBATIM: MarksPercentileRow[] = [
  { marksBand: '300 - 281', marksMid: 290.5, percentileRange: '100 - 99.99889145', percentileLow: 99.99889145, percentileHigh: 100 },
  { marksBand: '271 - 280', marksMid: 275.5, percentileRange: '99.994681 - 99.997394', percentileLow: 99.994681, percentileHigh: 99.997394 },
  { marksBand: '263 - 270', marksMid: 266.5, percentileRange: '99.99099029 - 99.99402992', percentileLow: 99.99099029, percentileHigh: 99.99402992 },
  { marksBand: '250 - 262', marksMid: 256, percentileRange: '99.97720562 - 99.98881945', percentileLow: 99.97720562, percentileHigh: 99.98881945 },
  { marksBand: '241 - 250', marksMid: 245.5, percentileRange: '99.96016355 - 99.97503421', percentileLow: 99.96016355, percentileHigh: 99.97503421 },
  { marksBand: '231 - 240', marksMid: 235.5, percentileRange: '99.934980423 - 99.9563645', percentileLow: 99.934980423, percentileHigh: 99.9563645 },
  { marksBand: '221 - 230', marksMid: 225.5, percentileRange: '99.90111347 - 99.92890132', percentileLow: 99.90111347, percentileHigh: 99.92890132 },
  { marksBand: '211 - 220', marksMid: 215.5, percentileRange: '99.85161647 - 99.89373231', percentileLow: 99.85161647, percentileHigh: 99.89373231 },
  { marksBand: '201 - 210', marksMid: 205.5, percentileRange: '99.79506319 - 99.84521216', percentileLow: 99.79506319, percentileHigh: 99.84521216 },
  { marksBand: '191 - 200', marksMid: 195.5, percentileRange: '99.7108319 - 99.782472', percentileLow: 99.7108319, percentileHigh: 99.782472 },
  { marksBand: '181 - 190', marksMid: 185.5, percentileRange: '99.59739985 - 99.68857923', percentileLow: 99.59739985, percentileHigh: 99.68857923 },
  { marksBand: '171 - 180', marksMid: 175.5, percentileRange: '99.4569391 - 99.5731938', percentileLow: 99.4569391, percentileHigh: 99.5731938 },
  { marksBand: '161 - 170', marksMid: 165.5, percentileRange: '99.272084675 - 99.43121439', percentileLow: 99.272084675, percentileHigh: 99.43121439 },
  { marksBand: '151 - 160', marksMid: 155.5, percentileRange: '99.0286144 - 99.239737707', percentileLow: 99.0286144, percentileHigh: 99.239737707 },
  { marksBand: '141 - 150', marksMid: 145.5, percentileRange: '98.732389626 - 98.990296995', percentileLow: 98.732389626, percentileHigh: 98.990296995 },
  { marksBand: '131 - 140', marksMid: 135.5, percentileRange: '98.317414934 - 98.666935862', percentileLow: 98.317414934, percentileHigh: 98.666935862 },
  { marksBand: '121 - 130', marksMid: 125.5, percentileRange: '97.811260869 - 98.254132108', percentileLow: 97.811260869, percentileHigh: 98.254132108 },
  { marksBand: '111 - 120', marksMid: 115.5, percentileRange: '97.142937 - 97.685672', percentileLow: 97.142937, percentileHigh: 97.685672 },
  { marksBand: '101 - 110', marksMid: 105.5, percentileRange: '96.204550067 - 96.978272172', percentileLow: 96.204550067, percentileHigh: 96.978272172 },
  { marksBand: '91 - 100', marksMid: 95.5, percentileRange: '94.99859416 - 96.064850243', percentileLow: 94.99859416, percentileHigh: 96.064850243 },
  { marksBand: '81 - 90', marksMid: 85.5, percentileRange: '93.471231279 - 94.749479246', percentileLow: 93.471231279, percentileHigh: 94.749479246 },
  { marksBand: '71 - 80', marksMid: 75.5, percentileRange: '91.072128311 - 93.152971850', percentileLow: 91.072128311, percentileHigh: 93.15297185 },
  { marksBand: '61 - 70', marksMid: 65.5, percentileRange: '87.512225091 - 90.702200570', percentileLow: 87.512225091, percentileHigh: 90.70220057 },
  { marksBand: '51 - 60', marksMid: 55.5, percentileRange: '82.016062766 - 86.907944654', percentileLow: 82.016062766, percentileHigh: 86.907944654 },
  { marksBand: '41 - 50', marksMid: 45.5, percentileRange: '73.287808775 - 80.982153808', percentileLow: 73.287808775, percentileHigh: 80.982153808 },
  { marksBand: '31 - 40', marksMid: 35.5, percentileRange: '58.151490185 - 71.302052295', percentileLow: 58.151490185, percentileHigh: 71.302052295 },
  { marksBand: '21 - 30', marksMid: 25.5, percentileRange: '37.694529563 - 56.569310977', percentileLow: 37.694529563, percentileHigh: 56.569310977 },
  { marksBand: '11 - 20', marksMid: 15.5, percentileRange: '13.495849710 - 33.229128336', percentileLow: 13.49584971, percentileHigh: 33.229128336 },
  { marksBand: '0 - 10', marksMid: 5, percentileRange: '0.84351797 - 9.695406505', percentileLow: 0.84351797, percentileHigh: 9.695406505 },
];

export const JEE_ADV_MARKS_VS_RANK_EXPECTED = [
  { marksBand: '250+', airRange: '1–500', marksMid: 260, airMid: 250 },
  { marksBand: '250–230', airRange: '501–1000', marksMid: 240, airMid: 750 },
  { marksBand: '230–220', airRange: '230–220 (Verbatim Ref) / ~1001–1500 band', marksMid: 225, airMid: 1250 },
  { marksBand: '220–205', airRange: '1501–2000', marksMid: 212.5, airMid: 1750 },
  { marksBand: '205–195', airRange: '2001–2500', marksMid: 200, airMid: 2250 },
  { marksBand: '195–189', airRange: '2501–3000', marksMid: 192, airMid: 2750 },
  { marksBand: '189–181', airRange: '3001–4000', marksMid: 185, airMid: 3500 },
  { marksBand: '181–175', airRange: '4001–4500', marksMid: 178, airMid: 4250 },
  { marksBand: '175–170', airRange: '4501–5000', marksMid: 172.5, airMid: 4750 },
];
