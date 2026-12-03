import { TestPaper } from '../testTypes';

export const jeeMainsPtm10Data: TestPaper = {
  id: "jee-mains-ptm-10",
  aliasId: "ptm-10",
  examCategory: "jee-mains",
  examType: "JEE Mains",
  code: "PTM 10",
  title: "JEE Mains 2027 Test Series — PTM 10",
  subtitle: "Mechanical Waves & Waves on a String • Sound Waves & Acoustics | Chemical Equilibrium • Ionic Equilibrium | Limits • Continuity • Differentiability & Methods of Differentiation",
  status: "coming_soon",
  durationMinutes: 180,
  maxMarks: 300,
  totalQuestions: 75,
  syllabus: {
    "physics": [
      "**1. Mechanical Waves & Waves on a String**\n**Transverse Wave Speed:** Wave velocity on uniform strings under tension (including accelerated elevator frames) and integration for travel time on a non-uniform hanging wire (μ = μ<sub>0</sub>x).\n**Progressive Waves & Kinematics:** Writing progressive wave equations from y–x snapshots, determining particle velocity and acceleration directions from wave profiles, and phase relationships.\n**Superposition & Standing Waves:** Superposition of identical triangular wave pulses, laws of vibrating strings and sonometer wire segmentation (bridge placement, percentage changes in tension and length, guitar fretting), coupled rod-and-string harmonic equilibrium, and standing waves/loop counting on composite wires with a node at the junction.",
      "**2. Sound Waves & Acoustics**\n**Speed of Sound & Longitudinal Waves:** Speed of sound in ideal gases (√(γRT/M) and equal-compressibility density comparisons √(B/ρ)), longitudinal standing waves in midpoint-clamped elastic rods (√(Y/ρ)), intensity, pressure amplitude (ΔP)<sub>m</sub>, and displacement equations of plane longitudinal waves.\n**Organ Pipes & Resonance Column:** Fundamental frequencies, harmonics, overtones, and particle displacement amplitude profiles in open and closed organ pipes; resonance tube experiments (successive resonance lengths, pipe immersion shifts, and end correction adjustments).\n**Interference, Beats & Echoes:** Path difference and destructive interference in Quincke's tube, beat frequency progressions across tuning fork series, and multiple echo timing between parallel vertical walls."
    ],
    "chemistry": [
      "**1. Chemical Equilibrium**\n**Equilibrium Constants (K<sub>c</sub>, K<sub>p</sub>) & Calculations:** Law of mass action (K = k<sub>f</sub> / k<sub>b</sub>), combining stepwise equilibrium constants (β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub>), degree of dissociation (PCl<sub>5</sub>, N<sub>2</sub>O<sub>4</sub>), equilibrium concentration calculations, K<sub>p</sub>–K<sub>c</sub> conversions for forward/reverse reactions, and heterogeneous equilibria (NH<sub>4</sub>HS(s), AB(s) total pressure).\n**Thermodynamics of Equilibrium:** Relation between standard free energy change and K<sub>p</sub> (ΔG° = −RT ln K<sub>p</sub>) and temperature dependence of K<sub>p</sub> via the van 't Hoff equation (Δ<sub>r</sub>H°).\n**Le Chatelier's Principle:** Effects of pressure, temperature, concentration, solid reactant addition, inert gas, and catalysts on equilibrium shifts (including the Haber process and exothermic/endothermic reactions).",
      "**2. Ionic Equilibrium**\n**Acids, Bases & pH Calculations:** Brønsted–Lowry conjugate acid–base pairs, ionic product of water (K<sub>w</sub>), pH of strong acids, strong bases (Ba(OH)<sub>2</sub>, NaOH), strong acid mixtures, weak monoprotic acids (HCOOH, CH<sub>3</sub>COOH), and neutral salts.\n**Common Ion Effect & Salt Hydrolysis:** Suppression of weak acid ionization (H<sub>2</sub>S in HCl), acidic/basic/neutral nature of aqueous salt solutions, and hydrolysis of weak acid–weak base salts (NH<sub>4</sub>CH<sub>3</sub>COO).\n**Buffer Solutions & Acid–Base Titrations:** Identifying buffer mixtures, Henderson–Hasselbalch pH/pOH calculations (including half-equivalence points), weak acid–strong base and weak base–strong acid titration curves, end-point hydrolysis pH, and indicator selection (methyl orange vs. phenolphthalein).\n**Solubility & Solubility Product (K<sub>sp</sub>):** Comparing molar solubilities of AB vs. A<sub>2</sub>B sparingly soluble salts (AgCl, AgI, PbCrO<sub>4</sub>, Ag<sub>2</sub>CO<sub>3</sub>) and solubility reduction under the common ion effect."
    ],
    "mathematics": [
      "**1. Limits**\n**Standard Indeterminate Forms:** Evaluating trigonometric, logarithmic, exponential, and algebraic limits (0/0, 1<sup>∞</sup> forms), ordering multiple limits, and simplifying products/sums inside limits (sec, cos, ln).\n**One-Sided, Periodic & Series Limits:** Left-hand vs. right-hand limit existence (including fractional part {x} and x<sup>2n</sup>-type limit-defined functions), limits involving periodic functions f(x + T) = f(x), and telescoping series limits (∑ r/(1 + r<sup>2</sup> + r<sup>4</sup>)).",
      "**2. Continuity**\n**Piecewise & Parametric Continuity:** Finding unknown constants for continuity at a point (algebraic, trigonometric, exponential, and 1<sup>∞</sup> piecewise functions) and continuity of parametrically defined curves.\n**Rational/Irrational Splits & Composites:** Finding points of continuity/discontinuity for Dirichlet-type functions (± sin<sup>2</sup>x) and composite functions f(f(x)).",
      "**3. Differentiability & Methods of Differentiation**\n**Differentiability Analysis:** Checking differentiability at critical points for modulus functions, nested modulus polynomials (||x<sup>2</sup> − 10x + 21| − p|), modulus-trigonometric combinations (cos|x| ± |x|, sin|x| ± |x|), max/min functions, parametric forms, and composite piecewise functions g(f(x)).\n**Differentiation Techniques:** Piecewise derivatives of modulus sums, logarithmic differentiation of rational-radical products, parametric differentiation (dy/dx identities), derivative of inverse functions (g'(y) = 1/f'(x)), and algebraic simplification before differentiation."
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
