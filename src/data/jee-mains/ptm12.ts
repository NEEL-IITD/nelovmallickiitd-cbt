import { TestPaper } from '../testTypes';

export const jeeMainsPtm12Data: TestPaper = {
  id: "jee-mains-ptm-12",
  aliasId: "ptm-12",
  examCategory: "jee-mains",
  examType: "JEE Mains",
  code: "PTM 12",
  title: "JEE Mains 2027 Test Series — PTM 12",
  subtitle: "Kinematics (Motion in 1D & 2D) • Laws of Motion & Friction | Electrochemistry | Definite Integration",
  status: "coming_soon",
  durationMinutes: 180,
  maxMarks: 300,
  totalQuestions: 75,
  syllabus: {
    "physics": [
      "**1. Kinematics (Motion in 1D & 2D)**\n**Motion in a Straight Line & Graphs:** Uniformly accelerated motion (multi-stage acceleration–constant velocity–deceleration), average speed over equal distances and equal time intervals, vertical motion under gravity (stopping mid-fall, |v| = g height), and interpreting velocity–time (v–t) graphs (meeting time of cyclists, vertically thrown ball).\n**Motion in a Plane & Projectile Motion:** 2D constant-acceleration vector kinematics, parametric projectile motion (x(t), y(t)), equation of trajectory (y = Ax − Bx<sup>2</sup>), horizontal projection between cliffs, projectile motion up an inclined plane, projectile launched from an accelerating trolley (frame invariants like time of flight), explosion into horizontal fragments (time to perpendicular velocities), and average velocity of an infinitely rebounding projectile.\n**Relative Motion:** Crossing trains accelerating in opposite directions, river–boat problems (minimum time vs. shortest path), rain–train relative velocity vectors, and relative speed between particles moving along perpendicular axes.",
      "**2. Laws of Motion & Friction**\n**Newton's Laws, Equilibrium & Constraints:** Equilibrium of a block on a smooth inclined plane under a horizontal force, variable-mass thrust of a machine gun firing bullets, string tension ratios in connected hanging masses, and acceleration/constraint relations in movable–fixed pulley systems.\n**Friction:** Properties of static, kinetic, and non-conservative frictional forces, two-block friction systems on a rough horizontal table (maximum force without slipping), and determining μ<sub>k</sub> from sliding time ratios on rough vs. smooth inclined planes."
    ],
    "chemistry": [
      "**1. Electrochemistry**\n**Galvanic Cells, Electrode Potentials & Nernst Equation:** Standard cell potential (E°<sub>cell</sub>), electrochemical series (relative oxidizing/reducing power and ease of deposition), Daniell cell behavior under external opposing potential (E<sub>ext</sub> ⋚ 1.1 V), role of KNO<sub>3</sub> in salt bridges, oxidation potential of hydrogen electrodes as a function of pH, and combining half-cell potentials via ΔG°.\n**Thermodynamics of Cells:** Standard Gibbs free energy change (ΔG° = −nFE°<sub>cell</sub>) and equilibrium constant calculations (K<sub>c</sub> from ln K = nFE°/RT and E° = (0.059/n) log K<sub>c</sub>).\n**Electrolysis & Faraday's Laws:** Faraday's first and second laws (electrochemical equivalent Z, series electrolytic cells molar deposition ratios, time to form Na–Hg amalgam, Ni(NO<sub>3</sub>)<sub>2</sub> deposition, O<sub>2</sub> evolution current at STP, aqueous K<sub>2</sub>SO<sub>4</sub> gas stoichiometry, post-electrolysis pH of aqueous KCl, and solution mass change during AgNO<sub>3</sub> electrolysis).\n**Conductance & Kohlrausch's Law:** Cell constant, specific conductivity (κ), molar/equivalent conductivity (Λ<sub>m</sub>, Λ<sub>eq</sub>), effect of dilution on κ and Λ, exceptionally high ionic mobility of H<sup>+</sup> (Grotthuss mechanism), and Kohlrausch's law for limiting molar conductivity and degree of dissociation (α) of weak electrolytes.\n**Commercial Cells & Corrosion:** Electrolytes and features of primary/secondary batteries (Leclanché cell, mercury cell, lead storage battery, Ni–Cd cell) and sacrificial/cathodic protection of iron using zinc."
    ],
    "mathematics": [
      "**1. Definite Integration**\n**Fundamental Theorem & Newton–Leibniz Rule:** Finding local maxima and minima of integral-defined functions, differentiating integral equations (∫<sub>0</sub><sup>36</sup> f(tx/36) dt, convolution integral equations f(x) = x<sup>2</sup> + ∫<sub>0</sub><sup>x</sup> e<sup>−t</sup>f(x − t) dt), and piecewise integration after imposing continuity/differentiability.\n**Properties of Definite Integrals:** King's property (∫<sub>a</sub><sup>b</sup> f(x) dx = ∫<sub>a</sub><sup>b</sup> f(a + b − x) dx, including composite functions f(f(x)) and reciprocal substitution x = 1/t), odd–even symmetry on [−a, a], periodic functions and double-axis symmetry (f(2 − x) = f(2 + x), f(4 − x) = f(4 + x)), standard logarithmic-trigonometric integrals (∫<sub>0</sub><sup>4π</sup> ln|a sin x + b cos x| dx), and inverse function area identity (∫<sub>0</sub><sup>a</sup> f(x) dx + ∫<sub>0</sub><sup>b</sup> f<sup>−1</sup>(x) dx = ab).\n**Piecewise, Modulus, GIF & Fractional Part Integrals:** Evaluating integrals containing |x|, [x], {x}, {x[x]}, [tan<sup>−1</sup>x], tan<sup>−1</sup>(tan x), and tan<sup>−1</sup>x + tan<sup>−1</sup>(1/x), plus minimizing parameter-dependent modulus integrals (∫<sub>0</sub><sup>1</sup> |t − x|t dt).\n**Reduction, Estimation & Limit of a Sum:** Integration-by-parts ratios of Beta-type integrals, e<sup>x</sup>(g(x) + g'(x)) definite integrals, geometric semicircle integrals, recurrence summations (∑ V<sub>r</sub> for ∫<sub>0</sub><sup>π/2</sup> (sin<sup>2</sup>nx / sin<sup>2</sup>x) dx), definite integral bounds/estimation (m ≤ ∫ f(x) dx ≤ M), and left/right Riemann sum inequalities as limits of sums."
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
