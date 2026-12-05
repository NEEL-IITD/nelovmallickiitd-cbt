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

export const studentResults = [
  {
    id: 1,
    rank: "AIR 48",
    exam: "JEE Advanced",
    quote: "Attempting the PARTH part tests in this authentic CBT interface helped me master time allocation across Physics, Chemistry, and Math. The exam simulation mirrors actual exam day perfectly."
  },
  {
    id: 2,
    rank: "AIR 112",
    exam: "JEE Advanced",
    quote: "Nelov Mallick's question selections in the PTM mock series reflect real NTA toughness and multi-concept depth. The instant analysis after submission was invaluable."
  },
  {
    id: 3,
    rank: "AIR 234",
    exam: "JEE Advanced",
    quote: "Zero paywalls, zero distractions. Just genuine, high-standard mock tests with an exact NTA computer interface. A must-attempt platform for every serious IIT aspirant."
  }
];

export const faqsData = [
  {
    question: "Are all PARTH, ASTRA, and KARNA 2027 tests completely free to attempt?",
    answer: "Yes, 100% free. There are no fees, hidden charges, paywalls, or premium tiers. Anyone can sign in once and attempt live tests right away."
  },
  {
    question: "Do I need to enter payment details to start?",
    answer: "No. There are zero payments or subscriptions. Sign in once with your free student account to save your progress, crowd benchmarks, and official leaderboard rank."
  },
  {
    question: "Does the test interface support partial marking for Multiple Correct questions?",
    answer: "Yes. Our evaluation engine strictly follows official NTA (+4/-1) and JEE Advanced multi-format scoring rules across all series."
  },
  {
    question: "What happens if I accidentally refresh my browser during the test?",
    answer: "Your test progress (timer, selected responses, question visit status, and review flags) is automatically backed up in real time in your local browser storage. Refreshing the page safely resumes your session without losing answers."
  },
  {
    question: "What question formats are covered across PARTH, ASTRA & KARNA?",
    answer: "PARTH & ASTRA follow official NTA JEE Main format (Single Correct MCQ + Numerical), while KARNA covers full JEE Advanced formats including Single Correct, Multiple Correct, Integer, and Matching List types."
  },
  {
    question: "Can I review solutions and my score report after submitting?",
    answer: "Yes. Immediately upon submitting, you receive a full diagnostic scorecard showing total marks, subject-wise scores, accuracy percentage, time spent, and a complete question-by-question review with correct answers and step-by-step explanations."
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
