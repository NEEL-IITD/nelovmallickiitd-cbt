import { TestMetadata, TestPaper } from './testTypes';
import { jeeMainsPtm01Data } from './jee-mains/ptm01';
import { jeeMainsPtm02Data } from './jee-mains/ptm02';
import { jeeMainsPtm03Data } from './jee-mains/ptm03';
import { jeeMainsPtm04Data } from './jee-mains/ptm04';
import { jeeMainsPtm05Data } from './jee-mains/ptm05';
import { jeeMainsPtm07Data } from './jee-mains/ptm07';
import { jeeMainsPtm08Data } from './jee-mains/ptm08';

export const jeeMainsTests: TestMetadata[] = [
  {
    "id": "jee-mains-ptm-01",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 01",
    "title": "JEE Mains 2027 Test Series — PTM 01",
    "subtitle": "Part Test 03 Syllabus (KTG, Thermodynamics, Hydrocarbons, GOC, Trigonometry)",
    "status": "live",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. KTG, Thermodynamics, Hydrocarbons, GOC, Trigonometric Functions & Equations.",
    "isLive": true,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-02",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 02",
    "title": "JEE Mains 2027 Test Series — PTM 02",
    "subtitle": "Thermal Physics & Heat Transfer, GOC & Isomerism, Quadratic Equations & Sequences",
    "status": "live",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Thermal Properties & Conduction, GOC & Isomerism, Quadratic Equations & Progressions.",
    "isLive": true,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-03",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 03",
    "title": "JEE Mains 2027 Test Series — PTM 03",
    "subtitle": "Thermal Properties of Matter, Heat Transfer, IUPAC, GOC & Isomerism",
    "status": "live",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Thermal Properties of Matter, Heat Conduction, GOC, Isomerism, Matrices & Determinants.",
    "isLive": true,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-04",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 04",
    "title": "JEE Mains 2027 Test Series — PTM 04",
    "subtitle": "Electrostatics, Capacitors & Current Electricity, Alcohols, Phenols, Ethers & Stereochemistry, Permutations, Combinations & Counting",
    "status": "live",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Current Electricity, Capacitors & RC Networks, Alcohols/Phenols/Ethers & Stereochemistry, Permutations, Combinations & Matrix Counting.",
    "isLive": true,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-05",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 05",
    "title": "JEE Mains 2027 Test Series — PTM 05",
    "subtitle": "Moving Charges & Magnetism, Magnetism & Matter, Aldehydes, Ketones & Carboxylic Acids, Probability & Bayes' Theorem",
    "status": "live",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Moving Charges & Magnetism, Magnetism & Matter, Aldehydes/Ketones/Carboxylic Acids, Probability & Bayes' Theorem.",
    "isLive": true,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-06",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 06",
    "title": "JEE Mains 2027 Test Series — PTM 06",
    "subtitle": "Full Syllabus Comprehensive Mock Examination",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject.",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-07",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 07",
    "title": "JEE Mains 2027 Test Series — PTM 07",
    "subtitle": "Electromagnetic Induction (EMI) & LR/LC Circuits • Alternating Current (AC) | Amines & Diazonium Salts • Biomolecules | Binomial Theorem • Sets & Relations",
    "status": "live",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Electromagnetic Induction (EMI) & LR/LC Circuits • Alternating Current (AC); Chemistry: Amines & Diazonium Salts • Biomolecules; Mathematics: Binomial Theorem • Sets & Relations.",
    "isLive": true,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-08",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 08",
    "title": "JEE Mains 2027 Test Series — PTM 08",
    "subtitle": "Ray Optics & Optical Instruments | Mole Concept & Stoichiometry • Redox Reactions & Volumetric Analysis | Complex Numbers",
    "status": "live",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Ray Optics & Optical Instruments; Chemistry: Mole Concept & Stoichiometry • Redox Reactions & Volumetric Analysis; Mathematics: Complex Numbers.",
    "isLive": true,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-09",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 09",
    "title": "JEE Mains 2027 Test Series — PTM 09",
    "subtitle": "Units, Measurements, Errors & Experimental Physics • Simple Harmonic Motion (SHM) | Chemical Thermodynamics • Thermochemistry | Functions • Inverse Trigonometric Functions (ITF)",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Units, Measurements, Errors & Experimental Physics • Simple Harmonic Motion (SHM); Chemistry: Chemical Thermodynamics • Thermochemistry; Mathematics: Functions • Inverse Trigonometric Functions (ITF).",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-10",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 10",
    "title": "JEE Mains 2027 Test Series — PTM 10",
    "subtitle": "Mechanical Waves & Waves on a String • Sound Waves & Acoustics | Chemical Equilibrium • Ionic Equilibrium | Limits • Continuity • Differentiability & Methods of Differentiation",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Mechanical Waves & Waves on a String • Sound Waves & Acoustics; Chemistry: Chemical Equilibrium • Ionic Equilibrium; Mathematics: Limits • Continuity • Differentiability & Methods of Differentiation.",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-11",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 11",
    "title": "JEE Mains 2027 Test Series — PTM 11",
    "subtitle": "Wave Optics • Electromagnetic Waves | Atomic Structure • Chemical Kinetics | Indefinite Integration",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Wave Optics • Electromagnetic Waves; Chemistry: Atomic Structure • Chemical Kinetics; Mathematics: Indefinite Integration.",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-12",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 12",
    "title": "JEE Mains 2027 Test Series — PTM 12",
    "subtitle": "Kinematics (Motion in 1D & 2D) • Laws of Motion & Friction | Electrochemistry | Definite Integration",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Kinematics (Motion in 1D & 2D) • Laws of Motion & Friction; Chemistry: Electrochemistry; Mathematics: Definite Integration.",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-13",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 13",
    "title": "JEE Mains 2027 Test Series — PTM 13",
    "subtitle": "Work, Energy & Power • Units & Dimensions | Liquid Solutions & Colligative Properties | Area Under Curves • Differential Equations",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Work, Energy & Power • Units & Dimensions; Chemistry: Liquid Solutions & Colligative Properties; Mathematics: Area Under Curves • Differential Equations.",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-14",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 14",
    "title": "JEE Mains 2027 Test Series — PTM 14",
    "subtitle": "Centre of Mass (COM) & System of Particles • Linear Momentum, Impulse & Collisions | Classification of Elements & Periodicity • Chemical Bonding & Molecular Structure | Applications of Derivatives (AOD)",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Centre of Mass (COM) & System of Particles • Linear Momentum, Impulse & Collisions; Chemistry: Classification of Elements & Periodicity • Chemical Bonding & Molecular Structure; Mathematics: Applications of Derivatives (AOD).",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-15",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 15",
    "title": "JEE Mains 2027 Test Series — PTM 15",
    "subtitle": "Rotational Motion I (Moment of Inertia, Torque & Rigid Body Equilibrium) | d- and f-Block Elements • Coordination Compounds | Straight Lines • Circles",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Rotational Motion I (Moment of Inertia, Torque & Rigid Body Equilibrium); Chemistry: d- and f-Block Elements • Coordination Compounds; Mathematics: Straight Lines • Circles.",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-16",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 16",
    "title": "JEE Mains 2027 Test Series — PTM 16",
    "subtitle": "Rotational Motion II (Angular Momentum & Rolling Motion) | Qualitative Inorganic Analysis (Salt Analysis) • p-Block Elements (Group 18 — Noble Gases) | Conic Sections (Parabola, Ellipse & Hyperbola)",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Rotational Motion II (Angular Momentum & Rolling Motion); Chemistry: Qualitative Inorganic Analysis (Salt Analysis) • p-Block Elements (Group 18 — Noble Gases); Mathematics: Conic Sections (Parabola, Ellipse & Hyperbola).",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-17",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 17",
    "title": "JEE Mains 2027 Test Series — PTM 17",
    "subtitle": "Fluid Mechanics (Hydrostatics & Hydrodynamics) | Alcohols, Phenols, Ethers, Carbonyls & Grignard Reagents • p-Block Elements (Groups 13 & 14) | Vector Algebra",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject. Physics: Fluid Mechanics (Hydrostatics & Hydrodynamics); Chemistry: Alcohols, Phenols, Ethers, Carbonyls & Grignard Reagents • p-Block Elements (Groups 13 & 14); Mathematics: Vector Algebra.",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-18",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 18",
    "title": "JEE Mains 2027 Test Series — PTM 18",
    "subtitle": "Full Syllabus Comprehensive Mock Examination",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject.",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-19",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 19",
    "title": "JEE Mains 2027 Test Series — PTM 19",
    "subtitle": "Full Syllabus Comprehensive Mock Examination",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject.",
    "isLive": false,
    "isFree": true
  },
  {
    "id": "jee-mains-ptm-20",
    "examCategory": "jee-mains",
    "examType": "JEE Mains",
    "code": "PTM 20",
    "title": "JEE Mains 2027 Test Series — PTM 20",
    "subtitle": "Full Syllabus Comprehensive Mock Examination",
    "status": "coming_soon",
    "durationMinutes": 180,
    "totalMarks": 300,
    "totalQuestions": 75,
    "subjects": [
      "Physics (25 Qs)",
      "Chemistry (25 Qs)",
      "Mathematics (25 Qs)"
    ],
    "description": "Standard NTA JEE Mains CBT pattern: 20 Single Correct MCQs (+4, -1) and 5 Numerical Value questions (+4, -1) per subject.",
    "isLive": false,
    "isFree": true
  }
];

export const astraTests: TestMetadata[] = Array.from({ length: 20 }, (_, i) => {
  const pad = String(i + 1).padStart(2, '0');
  return {
    id: `astra-${pad}`,
    examCategory: 'jee-mains',
    examType: 'JEE Mains',
    code: `FTM ${pad}`,
    title: `ASTRA 2027 — Full Test ${pad}`,
    subtitle: 'Full Syllabus — Physics, Chemistry & Mathematics (JEE Main Pattern)',
    status: 'coming_soon',
    durationMinutes: 180,
    totalMarks: 300,
    totalQuestions: 75,
    subjects: ['Physics (25 Qs)', 'Chemistry (25 Qs)', 'Mathematics (25 Qs)'],
    description: 'Full-syllabus 300-mark NTA JEE Main CBT mock inside ASTRA 2027.',
    isLive: false,
    isFree: true
  };
});

export const karnaTests: TestMetadata[] = Array.from({ length: 20 }, (_, i) => {
  const pad = String(i + 1).padStart(2, '0');
  return {
    id: `karna-${pad}`,
    examCategory: 'jee-advanced',
    examType: 'JEE Advanced',
    code: `FTA ${pad}`,
    title: `KARNA 2027 — Full Test ${pad}`,
    subtitle: 'Full Syllabus — Paper 1 & Paper 2 · 3 Hrs Each (JEE Advanced Pattern)',
    status: 'coming_soon',
    durationMinutes: 180,
    totalMarks: 360,
    totalQuestions: 54,
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    description: 'Full-syllabus Paper 1 & Paper 2 JEE Advanced simulator mock inside KARNA 2027.',
    isLive: false,
    isFree: true
  };
});

export const allTests: TestMetadata[] = [...jeeMainsTests, ...astraTests, ...karnaTests];

export const liveTests: TestMetadata[] = allTests.filter(t => t.status === 'live');

export function getTestById(id: string): TestMetadata | undefined {
  const clean = String(id || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!clean) return undefined;
  return allTests.find(
    (t) =>
      t.id === id ||
      t.id.toLowerCase().replace(/[^a-z0-9]/g, '') === clean ||
      t.code.toLowerCase().replace(/[^a-z0-9]/g, '') === clean ||
      t.id.toLowerCase().replace(/^jee-(?:mains|advanced)-/, '').replace(/[^a-z0-9]/g, '') === clean
  );
}

export function getLiveTestPaper(id: string): TestPaper | undefined {
  if (id === 'jee-mains-ptm-01' || id === 'ptm-01' || id === 'ptm01') {
    return jeeMainsPtm01Data;
  }
  if (id === 'jee-mains-ptm-02' || id === 'ptm-02' || id === 'ptm02') {
    return jeeMainsPtm02Data;
  }
  if (id === 'jee-mains-ptm-03' || id === 'ptm-03' || id === 'ptm03') {
    return jeeMainsPtm03Data;
  }
  if (id === 'jee-mains-ptm-04' || id === 'ptm-04' || id === 'ptm04') {
    return jeeMainsPtm04Data;
  }
  if (id === 'jee-mains-ptm-05' || id === 'ptm-05' || id === 'ptm05') {
    return jeeMainsPtm05Data;
  }
  if (id === 'jee-mains-ptm-07' || id === 'ptm-07' || id === 'ptm07') {
    return jeeMainsPtm07Data;
  }
  if (id === 'jee-mains-ptm-08' || id === 'ptm-08' || id === 'ptm08') {
    return jeeMainsPtm08Data;
  }
  return undefined;
}
