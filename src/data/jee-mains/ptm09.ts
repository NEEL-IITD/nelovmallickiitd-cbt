import { TestPaper } from '../testTypes';

export const jeeMainsPtm09Data: TestPaper = {
  id: "jee-mains-ptm-09",
  aliasId: "ptm-09",
  examCategory: "jee-mains",
  examType: "JEE Mains",
  code: "PTM 09",
  title: "JEE Mains 2027 Test Series — PTM 09",
  subtitle: "Units, Measurements, Errors & Experimental Physics • Simple Harmonic Motion (SHM) | Chemical Thermodynamics • Thermochemistry | Functions • Inverse Trigonometric Functions (ITF)",
  status: "coming_soon",
  durationMinutes: 180,
  maxMarks: 300,
  totalQuestions: 75,
  syllabus: {
    "physics": [
      "**1. Units, Measurements, Error Analysis & Experimental Physics**\n**Significant Figures & Least Count:** Rules for counting significant figures, estimating least count from experimental readings, and matching measurement precision to instruments.\n**Measuring Instruments:** Vernier calipers (generalized N MSD = (N + 1) VSD least count) and screw gauge (pitch, circular-scale least count, and positive/negative zero error).\n**Propagation of Errors:** Maximum percentage and fractional errors in cylinder/sphere density, power-law expressions (z = a<sup>2</sup>b<sup>2/3</sup> / (√c d<sup>3</sup>)), parallel resistor combinations via differentiation, simple pendulum determination of g, and Young's modulus (Y = MgL<sup>3</sup> / (4bd<sup>3</sup>δ)).\n**Laboratory Experiments:** Ohm's law verification (V–I slope resistance calculation) and resonance column tube experiment (first/second resonance lengths and end correction e = 0.6r).",
      "**2. Simple Harmonic Motion (SHM) & Oscillations**\n**Kinematics, Graphs & Energy:** Velocity–displacement relation, extracting SHM equations from displacement–time graphs, phase and time intervals between equal-velocity points, effect of impulsive kinetic energy addition on amplitude, and kinetic vs. potential energy graphs against displacement.\n**Spring–Block Systems:** Symmetric multi-spring horizontal oscillations (120° arrangement) and maximum amplitude for no slipping in a two-block spring system on a frictionless inclined plane.\n**Pendulums:** Simple pendulum (mass independence of time period, net radial + tangential acceleration vector at intermediate positions, and elastic collision with an inclined wall at θ/2), physical/compound pendulum (uniform rod + bob), and torsional pendulum (two point masses on a rigid massless rod suspended at the center of mass)."
    ],
    "chemistry": [
      "**1. Chemical Thermodynamics**\n**First Law & Work Calculations:** ΔU = q + w, molar heat capacities (C<sub>P</sub> − C<sub>V</sub> = R), ΔH − ΔU = Δn<sub>g</sub>RT, reversible and irreversible isothermal/adiabatic expansions and compressions (including ΔH = γΔU for ideal gases), and P–V work/heat analysis for linear, cyclic, and comparative isothermal vs. adiabatic curves.\n**Second Law, Entropy & Spontaneity:** System, surroundings, and total entropy changes (ΔS<sub>total</sub>) in irreversible isothermal expansion, adiabatic free expansion, phase transitions (melting/vaporization equilibrium where ΔG = 0 and ΔS<sub>total</sub> = 0), Gibbs free energy relations (ΔG<sub>sys</sub> = −TΔS<sub>total</sub>, [∂(ΔG)/∂T]<sub>P</sub> = −ΔS<sub>sys</sub>, non-useful work TΔS), and equilibrium temperature determination from ΔH° and standard molar entropies.",
      "**2. Thermochemistry**\n**Calorimetry & Hess's Law:** Bomb calorimeter (ΔU of combustion), standard enthalpy of combustion from enthalpies of formation, reaction enthalpy from combustion data, enthalpy of hydration from enthalpies of solution, and ionic formation enthalpy (Δ<sub>f</sub>H°(OH<sup>−</sup><sub>aq</sub>) from water dissociation).\n**Bond Enthalpies & Resonance Energy:** Bond enthalpy calculations from reaction enthalpy and heats of atomization (ethane/propane), and resonance energy of benzene from enthalpies of hydrogenation."
    ],
    "mathematics": [
      "**1. Functions**\n**Domain & Range:** Domains involving binomial coefficients and nested logarithms, ranges via quadratic discriminants, trigonometric parameterization (||x| − |y|| on a circle), rational quadratic functions, and removable-discontinuity trigonometric composites.\n**Classification & Composition:** Testing injectivity (one-one/many-one) and surjectivity (onto/into) using monotonicity and derivatives (f(x) = |x|(x − sin x)), onto parameter conditions, and counting solutions of n-fold absolute-value compositions (f(x) = |x − 2|).\n**Functional Equations & Polynomials:** Paired symmetry summations (f(x) + f(1 − x) = 1), odd-plus-constant symmetry, two-variable functional equations, monic degree-4 polynomial reconstruction, and f(x) + f(1/x) = f(x)f(1/x) polynomial characterization.",
      "**2. Inverse Trigonometric Functions (ITF)**\n**Principal Values & Graphs:** Simplifying sin<sup>−1</sup>(sin θ), tan<sup>−1</sup>(tan θ), and cos<sup>−1</sup>(cos x) outside principal branches (including factorial-sum arguments and graphical intersection counting on [0, 4π]).\n**Identities, Equations & Extrema:** Converting inverse trigonometric sums and multiple-angle forms (cos<sup>−1</sup>(3x − 4x<sup>3</sup>), cos<sup>−1</sup>(1 − 2x<sup>2</sup>), tan<sup>−1</sup> identities with cubic root bounds), solving ITF equations, domain-restricted ranges, quadratic positivity with ITF constants, and maximizing/bounding sums of squares like (sin<sup>−1</sup>x)<sup>2</sup> + (cos<sup>−1</sup>x)<sup>2</sup>."
    ]
  },
  sectionsSummary: [
    {
      subject: "Physics",
      sections: [
        { name: "Section A: Single Correct (20 Qs)", questionCount: 20, marking: "+4, -1" },
        { name: "Section B: Numerical Value (5 Qs)", questionCount: 5, marking: "+4, -1" }
      ]
    },
    {
      subject: "Chemistry",
      sections: [
        { name: "Section A: Single Correct (20 Qs)", questionCount: 20, marking: "+4, -1" },
        { name: "Section B: Numerical Value (5 Qs)", questionCount: 5, marking: "+4, -1" }
      ]
    },
    {
      subject: "Mathematics",
      sections: [
        { name: "Section A: Single Correct (20 Qs)", questionCount: 20, marking: "+4, -1" },
        { name: "Section B: Numerical Value (5 Qs)", questionCount: 5, marking: "+4, -1" }
      ]
    }
  ],
  questions: []
};
