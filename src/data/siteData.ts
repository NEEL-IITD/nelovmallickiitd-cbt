import { ComparisonRow } from '../types';

export interface LiveTestInfo {
  id: string;
  code: string;
  title: string;
  tag: string;
  exam: string;
  date: string;
  durationMinutes: number;
  maxMarks: number;
  totalQuestions: number;
  subjects: string[];
  description: string;
  isLive: boolean;
  isFree: boolean;
}

export const liveTestsList: LiveTestInfo[] = [
  {
    id: "jee-mains-ptm-01",
    code: "PTM 01",
    title: "PARTH 2027 Series — PTM 01",
    tag: "LIVE NOW · 100% FREE",
    exam: "JEE Mains",
    date: "22-11-2026",
    durationMinutes: 180,
    maxMarks: 300,
    totalQuestions: 75,
    subjects: ["Physics (25 Qs)", "Chemistry (25 Qs)", "Mathematics (25 Qs)"],
    description: "Full NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject across KTG, Thermodynamics, Hydrocarbons, GOC & Trigonometry.",
    isLive: true,
    isFree: true
  },
  {
    id: "jee-mains-ptm-08",
    code: "PTM 08",
    title: "PARTH 2027 Series — PTM 08",
    tag: "LIVE NOW · 100% FREE",
    exam: "JEE Mains",
    date: "17-12-2026",
    durationMinutes: 180,
    maxMarks: 300,
    totalQuestions: 75,
    subjects: ["Physics (25 Qs)", "Chemistry (25 Qs)", "Mathematics (25 Qs)"],
    description: "Structured cumulative part test under PARTH 2027 with step-by-step KaTeX solutions, time-per-question analytics, and crowd benchmarks.",
    isLive: true,
    isFree: true
  }
];

export interface FounderProfile {
  name: string;
  college: string;
  role: string;
  avatar: string;
  bio: string;
  highlights: string[];
  socials: {
    instagram: string;
    youtube: string;
    linkedin: string;
  };
}

export const founderData: FounderProfile = {
  name: "Nelov Mallick",
  college: "IIT Delhi",
  role: "Founder & Academic Director · 8+ yrs Mentoring JEE Aspirants",
  avatar: "/images/nelov-mallick.png",
  bio: "IIT Delhi alumnus dedicated to democratizing top-tier competitive exam preparation. Has guided thousands of students to double-digit and triple-digit JEE Advanced ranks through scientific problem-solving frameworks, real exam simulators, and error diagnostic analytics.",
  highlights: [
    "Mentored 10,000+ JEE Aspirants",
    "Pioneered AI-Driven CBT Error Diagnosis",
    "100% Free Advanced Test Series Initiative"
  ],
  socials: {
    instagram: "850K+ Aspirants",
    youtube: "650K+ Subscribers",
    linkedin: "Nelov Mallick (IIT Delhi)"
  }
};

export const featuresData = [
  {
    id: 1,
    title: "Exact JEE Advanced CBT Interface",
    description: "Authentic exam-hall screen layout, real section switching, countdown timer, question status palette, and virtual numeric keypad.",
    icon: "Monitor",
    badge: "100% Authentic"
  },
  {
    id: 2,
    title: "Free Live Test Series (PARTH, ASTRA & KARNA 2027)",
    description: "Direct access to 20 Part Test Mains in PARTH 2027 plus 20 Full Test slots each in ASTRA & KARNA without any payment or paywall.",
    icon: "FileCheck",
    badge: "Free for All"
  },
  {
    id: 3,
    title: "Instant Scoring & Partial Marking",
    description: "Exact JEE Advanced marking scheme computation: single correct, multiple correct with partial marks (+1, +2, +3, -2), numerical, and matching lists.",
    icon: "Brain",
    badge: "Instant Evaluation"
  },
  {
    id: 4,
    title: "Detailed Question-by-Question Solutions",
    description: "Step-by-step mathematical derivations, chemical mechanisms, and physics free-body diagrams for every question.",
    icon: "BookOpen"
  },
  {
    id: 5,
    title: "Diagnostic Mistake Analyzer",
    description: "Analyze accuracy, time spent per question, unattempted questions, and negative marks to optimize exam temperament.",
    icon: "LineChart"
  },
  {
    id: 6,
    title: "KaTeX Mathematical Fidelity",
    description: "High-resolution LaTeX rendering of complex matrix equations, calculus integrals, and chemical structures.",
    icon: "Sparkles"
  }
];

export const rankerStrategyInsights = [
  {
    id: 1,
    tag: "Pacing Discipline",
    badge: "Round 1 · 75 Mins",
    title: "2-Round Attempt Strategy",
    metric: "+18 to +28 Net Marks",
    summary: "Sweep all direct, single-step questions across Chemistry → Physics → Maths in Round 1 inside 75 minutes, flagging medium problems as Answered & Marked for Review instead of stalling."
  },
  {
    id: 2,
    tag: "Crowd Intelligence",
    badge: "Missed Easy Fix",
    title: "Eliminating Silly Mistakes via Crowd Accuracy",
    metric: ">70% Crowd Check",
    summary: "After submitting, filter your review for questions where Crowd Accuracy exceeded 70% yet you lost marks—turning unforced sign/reading errors into permanent free marks."
  },
  {
    id: 3,
    tag: "Time-Sink Control",
    badge: "90s Cutoff Rule",
    title: "Time-Sink Control",
    metric: "Save 25+ Mins/Paper",
    summary: "Use Time-Per-Question & Time-Sink analytics to identify ego-trap problems stealing 4+ minutes. Skipping a dead-end at 90s protects 3 clean questions elsewhere."
  },
  {
    id: 4,
    tag: "NTA Section B",
    badge: "Zero Guesswork",
    title: "Section B Compulsory Numerical Accuracy",
    metric: "5-Mark Swing Protection",
    summary: "Under compulsory Section B (+4 / -1), verify units, significant digits, and negative signs before saving numerical keypad inputs—preventing avoidable -5 mark swings."
  }
];

export const studentResults = rankerStrategyInsights;

export const faqsData = [
  {
    question: "What are PARTH 2027, ASTRA 2027, and KARNA 2027?",
    answer: "PARTH 2027 (Green) is the 20-test Part-Syllabus JEE Main series; ASTRA 2027 (Blue) is the 20-test Full-Syllabus JEE Main mock series (300 marks, 3 hrs); KARNA 2027 (Red) is the 20-test Full-Syllabus JEE Advanced mock series (Paper 1 & 2)."
  },
  {
    question: "Is this JEE 2027 test portal really 100% free?",
    answer: "Yes — every mock test, detailed solution, syllabus, chapterwise vault, video lecture hub, cutoff explorer, and analytics tool is 100% free with zero hidden paywalls under the mentorship of Nelov Mallick (IIT Delhi)."
  },
  {
    question: "Why do I need to log in to start a test? Will I have to log in repeatedly?",
    answer: "Only a one-time free login is required to open tests so your attempts, detailed analytics, saved timings, and official leaderboard rank sync securely to your account. You can browse the schedule, syllabi, calendars, and cutoffs without logging in, and once signed in you stay logged in across refreshes and sessions."
  },
  {
    question: "What happens if I close the tab, refresh, or leave mid-test?",
    answer: "To keep the leaderboard authentic like a real exam hall, once you open a test it must be submitted. Closing the website or browser tab automatically submits your latest saved answers (including 0 if none are answered) and records your official attempt on the leaderboard."
  },
  {
    question: "Are \"Answered & Marked for Review\" questions evaluated?",
    answer: "Yes. The CBT engine follows the exact NTA marking scheme (+4 correct, -1 incorrect, 0 unattempted), including evaluating questions marked as Answered & Marked for Review."
  },
  {
    question: "How accurate are the Live Percentile, College Predictor, and Crowd Benchmarks?",
    answer: "Score-to-percentile bands and college closing ranks come directly from official NTA and JoSAA reference data on /cut-offs-ranks (shift-dependent indicative estimates). Question-level crowd accuracy (% got it right) and average time spent are calculated anonymously from real submitted student attempts."
  },
  {
    question: "What if I find a wrong answer key, typo, or unclear diagram in a test?",
    answer: "Click the Report Error button directly inside the live CBT screen or on the Results & Answer Review card. Once verified and updated by Admin, every submitted student's score and the leaderboard are automatically re-evaluated."
  },
  {
    question: "How is the Live Leaderboard ranked?",
    answer: "Individual test leaderboards rank students by highest official marks achieved on each submitted attempt, while the homepage podium ranks top performers by cumulative official marks across submitted tests—updating automatically on submission or answer-key re-grading."
  }
];

export const comparisonRows = (_exam?: any): ComparisonRow[] => [
  { feature: "Full CBT Screen & Palette Simulation", otherCreators: false, otherCoaching: true, ourPlatform: true },
  { feature: "100% Free Part & Full Test Series (60 Slots)", otherCreators: false, otherCoaching: false, ourPlatform: true },
  { feature: "Exact Partial Marking & Negative Marking", otherCreators: false, otherCoaching: true, ourPlatform: true },
  { feature: "Step-by-step KaTeX LaTeX Solutions", otherCreators: false, otherCoaching: false, ourPlatform: true },
  { feature: "Instant Projected AIR & Error Diagnosis", otherCreators: false, otherCoaching: false, ourPlatform: true },
  { feature: "Zero Paywalls, Ads, or Upsells", otherCreators: false, otherCoaching: false, ourPlatform: true },
];
