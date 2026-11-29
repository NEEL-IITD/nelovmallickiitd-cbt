// ==============================================================================
// JEE Counselling Calendar 2026–27 (100% Verbatim Official Reference Data)
// Sources: JoSAA (josaa.nic.in), CSAB (csab.nic.in), & Participating Portals
// Curated for JEE Aspirants by Nelov Mallick (IIT Delhi) · 100% Free Forever
// ==============================================================================

export interface ScheduleRow {
  type: 'divider' | 'event';
  date?: string;
  timeIST?: string;
  event: string;
  gcalISO?: string;
  gcalEndISO?: string;
  gcalUrl?: string;
}

export interface KeyValueRow {
  label: string;
  value: string;
}

export interface InstituteNirfRow {
  institute: string;
  nirf2024: string;
}

export interface CsabSrefRow {
  candidateType: string;
  description: string;
  genFeeAdjusted: string;
  genSref: string;
  reservedFeeAdjusted: string;
  reservedSref: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface OtherCounsellingPortal {
  id: string;
  name: string;
  shortCode: string;
  conductingBody: string;
  admissionBasis: string;
  collegesCovered: string;
  expectedTimeline: string;
  keyHighlights: string;
  officialUrl: string;
  accentHex: string;
}

export const COUNSELLING_OFFICIAL_LINKS = {
  josaa: 'https://josaa.nic.in/',
  csab: 'https://csab.nic.in/',
  jacDelhi: 'https://jacdelhi.admissions.nic.in/',
  bits: 'https://www.bitsadmission.com/',
  wbjee: 'https://wbjeeb.nic.in/',
  mhtCet: 'https://cetcell.mahacet.org/',
  comedk: 'https://www.comedk.org/',
  kcet: 'https://cetonline.karnataka.gov.in/kea/',
  keam: 'https://cee.kerala.gov.in/',
  iiser: 'https://iiseradmission.in/',
};

export const JOSAA_HIGHLIGHTS: KeyValueRow[] = [
  { label: 'Admission process', value: 'Joint Seat Allocation Authority (JoSAA)' },
  { label: 'Popularly known as', value: 'JoSAA Counselling' },
  { label: 'Conducting body', value: 'Joint Seat Allocation Authority (JoSAA)' },
  { label: 'Level of counselling', value: 'National' },
  { label: 'Admission channel', value: 'JEE Advanced & JEE Main' },
  { label: 'Candidates registering', value: '2,07,241 (2024) · 1,92,779 (2023) · 2,14,067 (2022)' },
  { label: 'JoSAA processing fee', value: 'INR 5,000 (deducted upon seat withdrawal / adjustment)' },
  { label: 'Participating colleges', value: '23 IITs · 31 NITs · IIEST Shibpur · 26 IIITs · 40+ Other GFTIs (138 Institutes in 2026 OR-CR)' },
  { label: 'Seats offered (matrix ref)', value: 'IITs — 17,760 · NITs — 24,229 · IIITs — 8,546 · Other GFTIs — 9,402' },
  { label: 'Registration fee', value: 'INR 0 (Zero registration fee — SAF paid only after allotment)' },
  { label: 'Counselling mode', value: 'Online' },
];

export const JOSAA_2026_SCHEDULE: ScheduleRow[] = [
  { type: 'event', date: 'Mon, 20 Apr 2026', timeIST: '10:00', event: 'Joint Apex Board declared JEE (Main) 2026 Ranks', gcalISO: '2026-04-20' },
  { type: 'event', date: 'Mon, 1 Jun 2026', timeIST: '10:00', event: 'Announcement of JEE (Advanced) 2026 Result', gcalISO: '2026-06-01' },
  { type: 'divider', event: 'Candidate Registration & Choice Filling' },
  { type: 'event', date: 'Tue, 2 Jun 2026', timeIST: '17:00', event: '1. Registration / choice filling under JoSAA STARTS; AAT-qualified candidates fill AAT-specific choices from 7 Jun 2026 (after AAT result). 2. Pre-payment of seat acceptance fee & pre-upload of documents start.', gcalISO: '2026-06-02' },
  { type: 'event', date: 'Mon, 8 Jun 2026', timeIST: '14:00', event: 'Display of Mock Seat Allocation-1 (choices as on 7 Jun 2026, 20:00 IST)', gcalISO: '2026-06-08' },
  { type: 'event', date: 'Wed, 10 Jun 2026', timeIST: '13:00', event: 'Display of Mock Seat Allocation-2 (choices as on 9 Jun 2026, 17:00 IST). Candidates can Lock Choices.', gcalISO: '2026-06-10' },
  { type: 'event', date: 'Thu, 11 Jun 2026', timeIST: '17:00', event: '1. Registration & choice filling ENDS (Auto/System Locking). 2. Pre-payment of fee & pre-upload of documents end.', gcalISO: '2026-06-11' },
  { type: 'event', date: 'Fri, 12 Jun 2026', timeIST: '—', event: 'Reconciliation, verification & validation by JoSAA', gcalISO: '2026-06-12' },
  { type: 'divider', event: 'Round 1' },
  { type: 'event', date: 'Sat, 13 Jun 2026', timeIST: '10:00', event: 'Seat Allocation (Round 1)', gcalISO: '2026-06-13' },
  { type: 'event', date: 'Sat 13 Jun – Fri 26 Jun 2026', timeIST: 'By 17:00', event: 'Online reporting: fee payment* / document upload / response to queries (Round 1)', gcalISO: '2026-06-13', gcalEndISO: '2026-06-26' },
  { type: 'event', date: 'Fri, 26 Jun 2026', timeIST: 'By 17:00', event: '*Last date for fee payment (Round 1)', gcalISO: '2026-06-26' },
  { type: 'event', date: 'Mon, 29 Jun 2026', timeIST: 'By 13:00', event: 'Resolution of Fee Payment Issues (payment attempts before deadline)', gcalISO: '2026-06-29' },
  { type: 'event', date: 'Mon, 29 Jun 2026', timeIST: 'By 17:00', event: 'Last day to respond to Withdrawal Query (Round 1)', gcalISO: '2026-06-29' },
  { type: 'divider', event: 'Round 2' },
  { type: 'event', date: 'Tue, 30 Jun 2026', timeIST: '17:00', event: 'Seat Allocation (Round 2)', gcalISO: '2026-06-30' },
  { type: 'event', date: 'Tue 30 Jun – Fri 3 Jul 2026', timeIST: 'By 17:00', event: 'Online reporting: fee payment* / document upload / response to query (Round 2)', gcalISO: '2026-06-30', gcalEndISO: '2026-07-03' },
  { type: 'event', date: 'Wed, 1 Jul 2026', timeIST: '10:00', event: 'Initiation of Withdrawal / Exit (Round 2): 1 Jul 10:00 – 3 Jul 17:00 IST', gcalISO: '2026-07-01', gcalEndISO: '2026-07-03' },
  { type: 'event', date: 'Fri, 3 Jul 2026', timeIST: 'By 17:00', event: '*Last date for fee payment (Round 2)', gcalISO: '2026-07-03' },
  { type: 'event', date: 'Sat, 4 Jul 2026', timeIST: 'By 17:00', event: 'Resolution of Fee Payment Issues (Round 2)', gcalISO: '2026-07-04' },
  { type: 'event', date: 'Sun, 5 Jul 2026', timeIST: 'By 17:00', event: 'Last day to respond to Withdrawal Query & queries (Round 2)', gcalISO: '2026-07-05' },
  { type: 'divider', event: 'Round 3' },
  { type: 'event', date: 'Mon, 6 Jul 2026', timeIST: '17:00', event: 'Seat Allocation (Round 3)', gcalISO: '2026-07-06' },
  { type: 'event', date: 'Mon 6 Jul – Wed 8 Jul 2026', timeIST: 'By 17:00', event: 'Online reporting: fee payment* / document upload / response to query (Round 3)', gcalISO: '2026-07-06', gcalEndISO: '2026-07-08' },
  { type: 'event', date: 'Tue, 7 Jul 2026', timeIST: '10:00', event: 'Initiation of Withdrawal / Exit (Round 3): 7 Jul 10:00 – 8 Jul 17:00 IST', gcalISO: '2026-07-07', gcalEndISO: '2026-07-08' },
  { type: 'event', date: 'Wed, 8 Jul 2026', timeIST: 'By 17:00', event: '*Last date for fee payment (Round 3)', gcalISO: '2026-07-08' },
  { type: 'event', date: 'Thu, 9 Jul 2026', timeIST: 'By 17:00', event: 'Resolution of Fee Payment Issues & last day to respond to Withdrawal Query / queries (Round 3)', gcalISO: '2026-07-09' },
  { type: 'divider', event: 'Round 4' },
  { type: 'event', date: 'Fri, 10 Jul 2026', timeIST: '17:00', event: 'Seat Allocation (Round 4)', gcalISO: '2026-07-10' },
  { type: 'event', date: 'Fri 10 Jul – Mon 13 Jul 2026', timeIST: 'By 17:00', event: 'Online reporting: fee payment* / document upload / response to query (Round 4)', gcalISO: '2026-07-10', gcalEndISO: '2026-07-13' },
  { type: 'event', date: 'Sat, 11 Jul 2026', timeIST: '10:00', event: 'Initiation of Withdrawal / Exit (Round 4): 11 Jul 10:00 – 14 Jul 17:00 IST (IIT/IISc Withdrawal Window closes 14 Jul)', gcalISO: '2026-07-11', gcalEndISO: '2026-07-14' },
  { type: 'event', date: 'Mon, 13 Jul 2026', timeIST: 'By 17:00', event: '*Last date for fee payment (Round 4)', gcalISO: '2026-07-13' },
  { type: 'event', date: 'Tue, 14 Jul 2026', timeIST: 'By 17:00', event: 'Resolution of Fee Payment Issues (Round 4)', gcalISO: '2026-07-14' },
  { type: 'event', date: 'Wed, 15 Jul 2026', timeIST: 'By 17:00', event: 'Last day to respond to Withdrawal Query & queries (Round 4)', gcalISO: '2026-07-15' },
  { type: 'divider', event: 'Round 5 — Final Round for IITs / IISc' },
  { type: 'event', date: 'Thu, 16 Jul 2026', timeIST: '17:00', event: 'Seat Allocation (Round 5) — FINAL ROUND for IITs/IISc', gcalISO: '2026-07-16' },
  { type: 'event', date: 'Thu 16 Jul – Mon 20 Jul 2026', timeIST: 'By 17:00', event: 'Online reporting: fee payment* / document upload / response to query (Round 5)', gcalISO: '2026-07-16', gcalEndISO: '2026-07-20' },
  { type: 'event', date: 'Mon, 20 Jul 2026', timeIST: 'By 17:00', event: '*Last date for fee payment (Round 5)', gcalISO: '2026-07-20' },
  { type: 'event', date: 'Tue, 21 Jul 2026', timeIST: 'By 17:00', event: 'Resolution of Fee Payment Issues / last day to respond to queries (Round 5). FINAL ROUND for IITs/IISc Ends.', gcalISO: '2026-07-21' },
  { type: 'divider', event: 'For NIT+ System Only (Post-Round 5)' },
  { type: 'event', date: 'Thu 16 Jul – Tue 21 Jul 2026', timeIST: 'By 17:00', event: '1. Initiation of Withdrawal of seat (Round 5): 16–20 Jul, 17:00 IST · 2. Withdrawal Query Response: 17–21 Jul, 17:00 IST', gcalISO: '2026-07-16', gcalEndISO: '2026-07-21' },
  { type: 'event', date: 'Wed 22 Jul – Fri 24 Jul 2026', timeIST: 'By 17:00', event: 'Online payment of Partial Admission Fee (PAF). Visit CSAB 2026 (csab.nic.in) for institute reporting & special rounds.', gcalISO: '2026-07-22', gcalEndISO: '2026-07-24' },
];

export const JOSAA_2025_REFERENCE_SCHEDULE: ScheduleRow[] = [
  { type: 'event', date: '09 Jun 2025', event: 'Display of Mock Seat Allocation-1' },
  { type: 'event', date: '11 Jun 2025', event: 'Display of Mock Seat Allocation-2' },
  { type: 'event', date: '14 – 20 Jun 2025', event: 'Round 1 Seat Allocation, online reporting & query response' },
  { type: 'event', date: '21 – 27 Jun 2025', event: 'Round 2 Seat Allocation, reporting & withdrawal initiation' },
  { type: 'event', date: '28 Jun – 03 Jul 2025', event: 'Round 3 Seat Allocation, reporting & query resolution' },
  { type: 'event', date: '04 – 09 Jul 2025', event: 'Round 4 Seat Allocation, reporting & query resolution' },
  { type: 'event', date: '10 – 15 Jul 2025', event: 'Round 5 Seat Allocation, reporting & withdrawal query' },
  { type: 'event', date: '16 – 22 Jul 2025', event: 'Round 6 Seat Allocation — FINAL ROUND for IITs (2025 had 6 rounds)' },
  { type: 'event', date: '23 – 28 Jul 2025', event: '[NIT+ System Only] Online payment of Partial Admission Fee (PAF) & resolution' },
];

export const JOSAA_SEVEN_STEPS = [
  { step: '01', title: 'Get Registered', desc: "Log in to JoSAA portal with JEE Main application number, name, mother's name & DOB. Verify & confirm all details (only contact info editable)." },
  { step: '02', title: 'Fill Choices', desc: 'Enter branch & college choices in preference order. Use "Arrange Filled Choices" to reorder carefully.' },
  { step: '03', title: 'Lock Choices', desc: 'Review OTP & lock your choices before deadline (unlocked saved choices auto-lock). Take a printout for reference.' },
  { step: '04', title: 'Seat Allocation', desc: 'Seats allotted strictly by JEE rank, category & choices filled. Download Initial Seat Allotment Intimation Slip.' },
  { step: '05', title: 'Pay Acceptance Fee', desc: 'Choose Freeze / Float / Slide and pay Seat Acceptance Fee (SAF) online. Non-payment cancels the seat.' },
  { step: '06', title: 'Document Verification', desc: 'Upload scanned certificates online & respond promptly to any officer query within deadline.' },
  { step: '07', title: 'Report at Institute', desc: 'Pay Partial Admission Fee (PAF for NIT+), report to allotted institute with original certificates & complete admission.' },
];

export const JOSAA_WILLINGNESS_OPTIONS = [
  {
    key: 'freeze',
    title: 'Freeze',
    badge: 'Lock Current Seat',
    accent: '#10B981',
    summary: 'Accept allotted seat & exit upgradation rounds.',
    flow: 'Allotted Seat Confirmed -> Document Verified + SAF Paid -> Stay in this exact Institute & Programme -> Pay PAF / Report at Institute.',
    whenToChoose: 'Choose ONLY when you got your top preferred college + branch and want zero further changes.',
  },
  {
    key: 'float',
    title: 'Float',
    badge: 'Upgrade Across ANY Institute',
    accent: '#22D3EE',
    summary: 'Accept current seat provisionally & stay eligible for higher choices across all institutes.',
    flow: 'Seat Held Safely + SAF Paid -> Considered for Higher Preferences in ANY IIT/NIT/IIIT/GFTI -> If upgraded, old seat releases; if not, current seat stays intact.',
    whenToChoose: 'Best default if higher choices on your priority list belong to better institutes or better branches anywhere.',
  },
  {
    key: 'slide',
    title: 'Slide',
    badge: 'Upgrade Within SAME Institute',
    accent: '#8B5CF6',
    summary: 'Accept current institute & stay eligible ONLY for higher-preference branches within the same institute.',
    flow: 'Same Institute Locked + SAF Paid -> Considered only for higher branches inside that same IIT/NIT/IIIT -> Can later switch to Freeze.',
    whenToChoose: 'Ideal when you are happy with the allotted campus (e.g., NIT Trichy / IIT Roorkee) and only want a better branch there.',
  },
  {
    key: 'withdraw',
    title: 'Withdraw / Exit',
    badge: 'Before Final Cut-off',
    accent: '#FB7185',
    summary: 'Relinquish allotted seat & opt out of subsequent JoSAA rounds.',
    flow: 'Initiate Withdrawal online within round deadline -> Answer verification query -> SAF refunded minus JoSAA INR 5,000 processing fee (IIT deadline Round 4; NIT+ Round 5).',
    whenToChoose: 'Use before IIT Round 4 deadline if preparing to drop / join BITS or CSAB without holding a JoSAA IIT seat.',
  },
];

export const JOSAA_FEE_TABLES = {
  saf: [
    { category: 'SC, ST, GEN-PwD, GEN-EWS-PwD, OBC-NCL-PwD, SC-PwD, ST-PwD', fee: 'INR 20,000 (JoSAA 2026 Guide) · INR 15,000 (OR-CR note)' },
    { category: 'All other candidates (GEN, GEN-EWS, OBC-NCL)', fee: 'INR 40,000 (JoSAA 2026 Guide) · INR 35,000 (OR-CR note)' },
  ],
  paf: [
    { category: 'SC, ST, GEN-PwD, GEN-EWS-PwD, OBC-NCL-PwD, SC-PwD, ST-PwD', fee: 'INR 20,000 (NIT+ System Only)' },
    { category: 'All other candidates (GEN, GEN-EWS, OBC-NCL)', fee: 'INR 45,000 (NIT+ System Only)' },
  ],
};

export const JOSAA_DOCUMENTS_NIT_PLUS = [
  'Class X marksheet / Aadhaar / birth certificate (Proof of Date of Birth)',
  'Class XII marksheet & pass certificate (Qualifying examination)',
  'JEE Main 2026 Admit Card',
  'Valid Category Certificate (SC / ST / OBC-NCL / GEN-EWS), if applicable',
  'PwD Certificate, if applicable',
  'Certificate for <40% disability with writing difficulty, if applicable',
  'Crossed cheque copy / bank passbook image (refund / bank details)',
  'Medical Certificate (in prescribed JoSAA Annexure format)',
  'OCI / PIO card, if applicable',
  'Passport / citizenship certificate, if applicable',
];

export const JOSAA_DOCUMENTS_IIT = [
  'Class X marksheet / Aadhaar / birth certificate (Proof of Date of Birth)',
  'Class XII marksheet (Qualifying examination)',
  'Valid Category Certificate (SC / ST / OBC-NCL / GEN-EWS), if applicable',
  'PwD Certificate, if applicable',
  'Certificate for <40% disability with writing difficulty, if applicable',
  'Crossed cheque copy / bank passbook image (refund / bank details)',
  'Medical Certificate (in prescribed JoSAA Annexure format)',
  'OCI / PIO card, if applicable',
  'Passport / citizenship certificate, if applicable',
];

export const PARTICIPATING_IITS_NIRF: InstituteNirfRow[] = [
  { institute: 'IIT Madras', nirf2024: '1' },
  { institute: 'IIT Delhi', nirf2024: '2' },
  { institute: 'IIT Bombay', nirf2024: '3' },
  { institute: 'IIT Kanpur', nirf2024: '4' },
  { institute: 'IIT Roorkee', nirf2024: '5' },
  { institute: 'IIT Kharagpur', nirf2024: '6' },
  { institute: 'IIT Guwahati', nirf2024: '7' },
  { institute: 'IIT Hyderabad', nirf2024: '8' },
  { institute: 'IIT BHU', nirf2024: '10' },
  { institute: 'IIT ISM Dhanbad', nirf2024: '15' },
  { institute: 'IIT Indore', nirf2024: '16' },
  { institute: 'IIT Gandhinagar', nirf2024: '18' },
  { institute: 'IIT Ropar', nirf2024: '22' },
  { institute: 'IIT Jodhpur', nirf2024: '28' },
  { institute: 'IIT Mandi', nirf2024: '31' },
  { institute: 'IIT Patna', nirf2024: '34' },
  { institute: 'IIT Bhubaneshwar', nirf2024: '54' },
  { institute: 'IIT Tirupati', nirf2024: '61' },
  { institute: 'IIT Jammu', nirf2024: '62' },
  { institute: 'IIT Palakkad', nirf2024: '64' },
  { institute: 'IIT Bhilai', nirf2024: '73' },
  { institute: 'IIT Dharwad', nirf2024: 'Band 101–150' },
];

export const PARTICIPATING_NITS_NIRF: InstituteNirfRow[] = [
  { institute: 'NIT Trichy (NITT)', nirf2024: '9' },
  { institute: 'NIT Karnataka (NITK)', nirf2024: '17' },
  { institute: 'NIT Rourkela (NITRKL)', nirf2024: '19' },
  { institute: 'NIT Warangal (NITW)', nirf2024: '21' },
  { institute: 'NIT Calicut (NITC)', nirf2024: '25' },
  { institute: 'NIT Nagpur (VNIT)', nirf2024: '39' },
  { institute: 'NIT Silchar (NITS)', nirf2024: '40' },
  { institute: 'NIT Jaipur (MNIT)', nirf2024: '43' },
  { institute: 'NIT Durgapur (NITDGP)', nirf2024: '44' },
  { institute: 'NIT Delhi (NITD)', nirf2024: '45' },
  { institute: 'IIEST Shibpur', nirf2024: '49' },
  { institute: 'NIT Patna (NITP)', nirf2024: '55' },
  { institute: 'NIT Jalandhar (NITJ)', nirf2024: '58' },
  { institute: 'NIT Surat (SVNIT)', nirf2024: '59' },
  { institute: 'NIT Allahabad (MNNIT)', nirf2024: '60' },
  { institute: 'NIT Raipur (NITRR)', nirf2024: '71' },
  { institute: 'NIT Bhopal (MANIT)', nirf2024: '72' },
  { institute: 'NIT Srinagar (NITSRI)', nirf2024: '79' },
  { institute: 'NIT Kurukshetra (NITKKR)', nirf2024: '81' },
  { institute: 'NIT Agartala (NITA)', nirf2024: '82' },
  { institute: 'NIT Puducherry (NITPY)', nirf2024: '97' },
  { institute: 'NIT Goa · Jamshedpur · Manipur · Hamirpur · Uttarakhand · Arunachal · Mizoram', nirf2024: 'Band 101–150' },
  { institute: 'NIT Sikkim · Nagaland', nirf2024: 'Band 151–200' },
  { institute: 'NIT Meghalaya (NITM) · NIT Andhra Pradesh (NITANP)', nirf2024: 'NA' },
];

export const PARTICIPATING_IIITS_NIRF: InstituteNirfRow[] = [
  { institute: 'IIIT Allahabad', nirf2024: '87' },
  { institute: 'ABV IIIT Gwalior · IIITDM Jabalpur · IIITDM Kanchipuram', nirf2024: 'Band 101–150' },
  { institute: 'IIIT Guwahati', nirf2024: 'Band 151–200' },
  { institute: 'IIIT Hyderabad · IIIT Bangalore (Separate Admission)', nirf2024: 'Not ranked / Separate' },
  { institute: 'IIIT Bhubaneshwar · Pune · Kota · Sri City · Vadodara · Nagpur · Kalyani · Lucknow · Dharwad · Bhagalpur · Bhopal · Kottayam · Ranchi · Una · Surat · Manipur · Kurnool · Tiruchirapalli · Sonepat · Agartala · Karnataka', nirf2024: 'Not ranked' },
];

export const CSAB_HIGHLIGHTS: KeyValueRow[] = [
  { label: 'Name of the admission process', value: 'Central Seat Allocation Board (CSAB) Counselling' },
  { label: 'Popularly known as', value: 'CSAB Counselling' },
  { label: 'Conducting body', value: 'Central Seat Allocation Board (CSAB)' },
  { label: 'Level of counselling', value: 'Undergraduate Level' },
  { label: 'Year of counselling', value: '2026 Official Reference Cycle' },
  { label: 'Counselling mode', value: 'Online' },
  { label: 'Admission channel', value: 'JEE Main 2026 (NIT+ System ONLY — IITs NOT included)' },
  { label: 'Counselling channels', value: 'Special Round · NEUT Round · Supernumerary Round' },
  { label: 'Supernumerary colleges', value: 'NIT Calicut, NIT Durgapur, SVNIT Surat' },
  { label: 'Registration opens (2026)', value: '28 July 2026 (Special Round Registration)' },
  { label: 'Official website', value: 'https://csab.nic.in' },
];

export const CSAB_2026_SCHEDULE: ScheduleRow[] = [
  { type: 'event', date: '16 Jul 2026', event: 'JoSAA 2026 Round 5 result · NIT+ withdrawal (16–20 Jul)', gcalISO: '2026-07-16' },
  { type: 'event', date: '22–24 Jul 2026', event: 'Partial Admission Fee (PAF) payment for continuing JoSAA candidates', gcalISO: '2026-07-22', gcalEndISO: '2026-07-24' },
  { type: 'event', date: '28 Jul 2026', event: 'CSAB 2026 Special Round registration opens at csab.nic.in', gcalISO: '2026-07-28' },
  { type: 'event', date: '31 Jul 2026', event: 'Mock seat allotment (tentative)', gcalISO: '2026-07-31' },
  { type: 'event', date: '03 Aug 2026', event: 'Last date for registration & SREF payment (tentative)', gcalISO: '2026-08-03' },
  { type: 'event', date: '05 Aug 2026', event: 'Choice filling & locking closes', gcalISO: '2026-08-05' },
  { type: 'event', date: '06–11 Aug 2026', event: 'Special Round 1 — seat allotment, online reporting & document upload', gcalISO: '2026-08-06', gcalEndISO: '2026-08-11' },
  { type: 'event', date: '12–17 Aug 2026', event: 'Special Round 2 — seat allotment & online reporting', gcalISO: '2026-08-12', gcalEndISO: '2026-08-17' },
  { type: 'event', date: '13–18 Aug 2026', event: 'Physical reporting at the allotted institute', gcalISO: '2026-08-13', gcalEndISO: '2026-08-18' },
  { type: 'event', date: 'Jul–Aug 2026', event: 'CSAB NEUT & Supernumerary rounds — registration, choice filling, allotment & reporting (alongside Special Round)' },
];

export const CSAB_SREF_FEE_MATRIX: CsabSrefRow[] = [
  { candidateType: 'Type 1', description: 'Did not register for JoSAA 2026 (eligible)', genFeeAdjusted: 'NIL', genSref: 'INR 45,000', reservedFeeAdjusted: 'NIL', reservedSref: 'INR 25,000' },
  { candidateType: 'Type 2', description: 'Participated in JoSAA 2026, got NO seat allotment', genFeeAdjusted: 'NIL', genSref: 'INR 45,000', reservedFeeAdjusted: 'NIL', reservedSref: 'INR 25,000' },
  { candidateType: 'Type 3', description: 'Allotted seat in JoSAA, cancelled due to non-payment of SAF', genFeeAdjusted: 'NIL', genSref: 'INR 45,000', reservedFeeAdjusted: 'NIL', reservedSref: 'INR 25,000' },
  { candidateType: 'Type 4', description: 'Used EXIT option during JoSAA 2026', genFeeAdjusted: 'NIL', genSref: 'INR 45,000', reservedFeeAdjusted: 'NIL', reservedSref: 'INR 25,000' },
  { candidateType: 'Type 5', description: 'Allotted IIT seat (cancelled / withdrew / accepted admission)', genFeeAdjusted: 'NIL', genSref: 'INR 45,000', reservedFeeAdjusted: 'NIL', reservedSref: 'INR 25,000' },
  { candidateType: 'Type 6', description: 'Secured NIT+ admission by paying both SAF & PAF in JoSAA', genFeeAdjusted: 'INR 75,000', genSref: 'INR 5,000', reservedFeeAdjusted: 'INR 32,000', reservedSref: 'INR 5,000' },
  { candidateType: 'Type 7', description: 'Allotted NIT+ seat in JoSAA and later withdrew', genFeeAdjusted: 'INR 28,000', genSref: 'INR 17,000', reservedFeeAdjusted: 'INR 10,500', reservedSref: 'INR 14,000' },
  { candidateType: 'Type 8', description: 'NIT+ seat cancelled after doc verification, no later seat', genFeeAdjusted: 'INR 30,000', genSref: 'INR 15,000', reservedFeeAdjusted: 'INR 12,500', reservedSref: 'INR 12,500' },
  { candidateType: 'Type 9', description: 'Paid SAF & verified NIT+ seat, cancelled for non-payment of PAF', genFeeAdjusted: 'INR 28,000', genSref: 'INR 17,000', reservedFeeAdjusted: 'INR 10,500', reservedSref: 'INR 14,000' },
];

export const CSAB_NEUT_DOCUMENTS = [
  'Any valid government Photo ID proof',
  'JEE Main 2026 Admit Card (not applicable for Pharmacy)',
  'Class X (High School) Board Certificate as proof of Date of Birth',
  'Certificate and Marksheet of the qualifying examination (Class XII)',
  'Certificate of Category / sub-category / caste (if applicable), issued by competent authority',
  'Certificate for Persons with Disabilities (PwD) and/or UDID (if applicable)',
  'Proof of place of examination centre (if qualifying exam passed from NIOS)',
  'Permanent Resident Certificate (PRC) / Domicile certificate (if applicable)',
  'Medical Certificate (in prescribed CSAB format)',
  'Declaration / Undertaking from the candidate',
  'Undertaking by Parents / Guardian (Annexure-V) & Special Benefit claim certificate',
  'Any additional documents specified by State/UT DTEs or NERIST',
];

export const JOSAA_FAQS: FaqEntry[] = [
  {
    q: 'What is the difference between opening and closing rank in JoSAA?',
    a: 'Opening rank is the best (highest) rank that got a seat in a given institute, branch, category and round. Closing rank is the last (lowest) rank that secured admission. Compare your rank against the final round closing rank for a realistic safe target.',
  },
  {
    q: "Which round's closing rank should I trust when making choices?",
    a: 'The final round closing rank (Round 5 in JoSAA 2026). Round 1 ranks are tightest and relax across subsequent rounds as candidates Float, Slide or Withdraw.',
  },
  {
    q: 'Does JoSAA charge a registration fee, and what are SAF & PAF?',
    a: 'Registration for JoSAA is free (INR 0 registration fee). After seat allotment, candidates pay the Seat Acceptance Fee (SAF: INR 40,000 General/EWS/OBC-NCL; INR 20,000 SC/ST/PwD per 2026 guide). For NIT+ system seats only, continuing candidates also pay Partial Admission Fee (PAF: INR 45,000 / INR 20,000) after Round 5.',
  },
  {
    q: 'Are IIT and NIT ranks measured using the same exam?',
    a: 'No. IIT seats are allotted strictly on JEE Advanced All India Rank (AIR), whereas NITs, IIEST Shibpur, IIITs and Other GFTIs use JEE Main Common Rank List (CRL) / category ranks.',
  },
  {
    q: 'What happens to my NIT+ seat if I participate in CSAB after JoSAA Round 5?',
    a: 'Your JoSAA NIT+ seat stays safe unless CSAB Special Round allots you a higher choice. Once CSAB allots a new seat, the previous JoSAA seat automatically cancels.',
  },
];

export const CSAB_FAQS: FaqEntry[] = [
  {
    q: 'Is there any reservation in CSAB 2026 counselling?',
    a: 'Yes. CSAB follows Government of India reservation norms under the JoSAA/NIT+ framework: 15% SC, 7.5% ST, 27% OBC-NCL, 10% EWS, 5% horizontal PwD reservation, plus Home State (HS) and Other State (OS) quotas for NITs.',
  },
  {
    q: 'Does CSAB include IITs?',
    a: 'No. CSAB ONLY covers the NIT+ System — NITs, IIITs, IIEST Shibpur and GFTIs. IITs fill 100% of their seats within JoSAA rounds and do not participate in CSAB.',
  },
  {
    q: 'When will CSAB Special, NEUT and Supernumerary counselling start?',
    a: 'In the 2026 cycle, CSAB Special Round registration opens on 28 July 2026 at csab.nic.in after JoSAA Round 5 concludes, running across 28 July – 18 August 2026 alongside NEUT and Supernumerary rounds.',
  },
  {
    q: 'What is the registration fee for CSAB counselling?',
    a: 'There is NO fee just to register on csab.nic.in. Candidates pay SREF (INR 45,000 General/OBC-NCL/EWS or INR 25,000 SC/ST/PwD, adjusted for prior JoSAA payments) for Special Rounds, SAF of INR 5,000 for NEUT, or SSAF for Supernumerary rounds.',
  },
  {
    q: 'Can I lose my existing JoSAA NIT+ seat during CSAB?',
    a: 'No, your JoSAA NIT+ seat (Type-6 candidate) stays completely safe UNLESS CSAB Special Round allots you a newly chosen seat — in which case the JoSAA seat is automatically released and the new CSAB seat becomes yours.',
  },
  {
    q: 'Do my JoSAA choice lists carry over automatically to CSAB?',
    a: 'No. All previously filled JoSAA choices become null and void. You must register fresh on csab.nic.in and fill a brand-new choice order for CSAB Special Rounds.',
  },
  {
    q: 'Who is eligible for CSAB NEUT and CSAB Supernumerary rounds?',
    a: 'CSAB NEUT covers candidates domiciled in 08 North-Eastern states (Arunachal Pradesh, Assam, Meghalaya, Mizoram, Manipur, Nagaland, Sikkim, Tripura) and 05 UTs (Dadra & Nagar Haveli, Daman & Diu, A&N Islands, Lakshadweep, Ladakh). CSAB Supernumerary offers dedicated seats at NIT Calicut, NIT Durgapur and SVNIT Surat for candidates with State Code of Eligibility in A&N Islands, Lakshadweep, Daman & Diu, or Dadra & Nagar Haveli.',
  },
  {
    q: 'Can I change my category from General to OBC-NCL during CSAB?',
    a: 'Category follows the validated JEE Main record and competent-authority certificate. If category restoration/rectification is permitted, candidates must submit valid certificates within the designated CSAB portal verification window.',
  },
];

export const OTHER_COUNSELLING_PORTALS: OtherCounsellingPortal[] = [
  {
    id: 'jac-delhi',
    name: 'JAC Delhi Counselling',
    shortCode: 'JAC',
    conductingBody: 'Joint Admission Counselling Committee (Delhi)',
    admissionBasis: 'JEE Main Paper-1 CRL Rank',
    collegesCovered: 'DTU, NSUT, IIIT-Delhi, IGDTUW, DSEU (~85% Delhi Region / 15% Outside Delhi)',
    expectedTimeline: 'Expected May – July 2027',
    keyHighlights: 'Separate portal mandatory outside JoSAA; multiple regular rounds plus physical spot round.',
    officialUrl: 'https://jacdelhi.admissions.nic.in/',
    accentHex: '#22D3EE',
  },
  {
    id: 'bitsat-iterations',
    name: 'BITS Pilani Iterations',
    shortCode: 'BITS',
    conductingBody: 'Birla Institute of Technology & Science',
    admissionBasis: 'BITSAT Score (out of 390) + Class 12 PCM (75% agg.)',
    collegesCovered: 'BITS Pilani, K K Birla Goa Campus, BITS Hyderabad (B.E. / M.Sc. Dual / B.Pharm)',
    expectedTimeline: 'Expected June – August 2027 (Iterations 1 to 6+)',
    keyHighlights: 'No reservation policy; purely merit-based iterations with dual-degree CGPA branch assignment after Year 1.',
    officialUrl: 'https://www.bitsadmission.com/',
    accentHex: '#8B5CF6',
  },
  {
    id: 'wbjee-counselling',
    name: 'WBJEE Centralised Counselling',
    shortCode: 'WB',
    conductingBody: 'WBJEEB — West Bengal',
    admissionBasis: 'WBJEE GMR + Limited JEE Main Quota (10% private colleges)',
    collegesCovered: 'Jadavpur University, IEM, Heritage, Kalyani Govt Engg College & WB Engineering Institutes',
    expectedTimeline: 'Expected June – August 2027',
    keyHighlights: 'Two main allotment rounds + Mop-Up round; Jadavpur University seats fill strictly via WBJEE GMR.',
    officialUrl: 'https://wbjeeb.nic.in/',
    accentHex: '#38BDF8',
  },
  {
    id: 'mht-cet-cap',
    name: 'MHT CET CAP Portal',
    shortCode: 'MH',
    conductingBody: 'State CET Cell — Maharashtra',
    admissionBasis: 'MHT CET Percentile + All-India JEE Main Score Quota (15%–20% AI)',
    collegesCovered: 'COEP Tech Pune, VJTI Mumbai, ICT Mumbai, SPIT, PICT & Maharashtra Govt/Private Colleges',
    expectedTimeline: 'Expected June – August 2027 (CAP Rounds I, II, III)',
    keyHighlights: 'Higher percentile of Attempt 1/2 counts; All-India candidates eligible via JEE Main CRL or MHT CET.',
    officialUrl: 'https://cetcell.mahacet.org/',
    accentHex: '#F97316',
  },
  {
    id: 'comedk-uget',
    name: 'COMEDK UGET Counselling',
    shortCode: 'CK',
    conductingBody: 'COMEDK — Karnataka',
    admissionBasis: 'COMEDK UGET Rank (Open All-India Merit)',
    collegesCovered: 'RVCE, BMSCE, MSRIT, Dayananda Sagar, BIT Bengaluru & 150+ Karnataka Colleges',
    expectedTimeline: 'Expected June – August 2027 (Mock + Rounds 1–3)',
    keyHighlights: 'Accept & Freeze, Accept & Upgrade, Reject & Upgrade options; open without state domicile.',
    officialUrl: 'https://www.comedk.org/',
    accentHex: '#14B8A6',
  },
  {
    id: 'kcet-kea',
    name: 'KCET Seat Allotment',
    shortCode: 'KA',
    conductingBody: 'KEA — Karnataka',
    admissionBasis: '50% Class XII PCM + 50% KCET Score (Karnataka Domicile)',
    collegesCovered: 'UVCE, RVCE, BMSCE, MSRIT, PES Univ (Government quota low-fee seats)',
    expectedTimeline: 'Expected June – August 2027',
    keyHighlights: 'Mandatory document verification + option entry on KEA portal.',
    officialUrl: 'https://cetonline.karnataka.gov.in/kea/',
    accentHex: '#F59E0B',
  },
  {
    id: 'keam-cee',
    name: 'KEAM Centralised Allotment (CAP)',
    shortCode: 'KL',
    conductingBody: 'CEE — Kerala',
    admissionBasis: 'Normalized 50% KEAM Score + 50% Class XII PCM',
    collegesCovered: 'CET Trivandrum, GEC Thrissur, TKM Kollam, MEC Kochi & Kerala Govt/Aided Colleges',
    expectedTimeline: 'Expected June – August 2027',
    keyHighlights: 'Online option registration through CEE Kerala candidate portal across multiple allotment phases.',
    officialUrl: 'https://cee.kerala.gov.in/',
    accentHex: '#0EA5E9',
  },
  {
    id: 'iiser-admission',
    name: 'IISER IAT Counselling',
    shortCode: 'IS',
    conductingBody: 'IISER Joint Admission Committee',
    admissionBasis: 'IISER Aptitude Test (IAT) Rank',
    collegesCovered: 'IISER Pune, Kolkata, Mohali, Bhopal (BS-MS & B.Tech), Thiruvananthapuram, Tirupati, Berhampur (+ IISc Bengaluru)',
    expectedTimeline: 'Expected June – August 2027',
    keyHighlights: 'Multiple admission rounds with Float & Freeze choices for pure science & engineering sciences.',
    officialUrl: 'https://iiseradmission.in/',
    accentHex: '#06B6D4',
  },
];

export function buildCounsellingGCalUrl(opts: {
  title: string;
  startDateISO: string;
  endDateISO?: string;
  details: string;
  officialUrl: string;
}): string {
  const toGCal = (iso: string, addDays = 0) => {
    const [y, m, d] = iso.split('-').map((n) => parseInt(n, 10));
    const dt = new Date(y, (m || 1) - 1, (d || 1) + addDays);
    return `${dt.getFullYear()}${String(dt.getMonth() + 1).padStart(2, '0')}${String(dt.getDate()).padStart(2, '0')}`;
  };
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: opts.title,
    dates: `${toGCal(opts.startDateISO, 0)}/${toGCal(opts.endDateISO || opts.startDateISO, 1)}`,
    details: `${opts.details}\n\nOfficial Counselling Portal: ${opts.officialUrl}`,
    location: opts.officialUrl,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
