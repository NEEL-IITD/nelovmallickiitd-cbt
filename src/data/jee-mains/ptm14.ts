import { TestPaper } from '../testTypes';

export const jeeMainsPtm14Data: TestPaper = {
  id: "jee-mains-ptm-14",
  aliasId: "ptm-14",
  examCategory: "jee-mains",
  examType: "JEE Mains",
  code: "PTM 14",
  title: "JEE Mains 2027 Test Series — PTM 14",
  subtitle: "Centre of Mass (COM) & System of Particles • Linear Momentum, Impulse & Collisions | Classification of Elements & Periodicity • Chemical Bonding & Molecular Structure | Applications of Derivatives (AOD)",
  status: "coming_soon",
  durationMinutes: 180,
  maxMarks: 300,
  totalQuestions: 75,
  syllabus: {
    "physics": [
      "**1. Centre of Mass (COM) & System of Particles**\n**COM Calculations:** Discrete masses at right-triangle corners, non-uniform rod (λ = α + βx), bent wire (60°), L-shaped composite plate, and cavity/cut-out bodies (shifted disc cut-out, square plate with one-fourth removed, rectangle with semicircular cut-out).\n**Motion of COM:** Velocity of COM for multi-particle systems, zero external force invariance (blocks moving in opposite directions, wedge displacement with a ball sliding in a hemispherical groove), and landing distance after mid-air projectile explosion at maximum height.",
      "**2. Linear Momentum, Impulse & Collisions**\n**Impulse & Explosions:** Impulse from periodic position–time (x–t) graphs, kinetic energy–momentum percentage relation, and 2D explosion of stationary bombs/shells into three fragments.\n**Elastic & Inelastic Collisions:** 1D elastic collisions of identical masses (marble row / Newton's cradle, repeated collisions on a circular track), oblique bounce inside a smooth circular wall (e = tan<sup>2</sup>α), ballistic pendulum (bullet emerging vs. embedded), 2D completely inelastic collisions (final direction & kinetic energy loss), sequential inelastic block collisions (m, 2m, 4m, 8m), and elastic collisions coupled with spring compression (frictionless two-block spring system and rough-surface pendulum–block–spring system)."
    ],
    "chemistry": [
      "**1. Classification of Elements & Periodicity**\n**Periodic Trends & Anomalies:** Moseley's law (√ν vs. Z), transuranium/superheavy elements (Z = 117), block identification (s, p, d, f) from atomic numbers, low-melting metals (Ga, Cs), isoelectronic ionic radii, Period 3 first ionization enthalpy anomalies (Na, Mg, Al, Si), electron gain enthalpy (Δ<sub>eg</sub>H) trends and exceptions, hydration enthalpy order, amphoteric oxides (Be, Al, Sn, Pb, Zn), and anomalous properties of second-period elements.",
      "**2. Chemical Bonding & Molecular Structure**\n**Ionic & Covalent Concepts:** Fajans' rules, σ vs. π orbital overlap and bond rotation, electron-deficient monomers (BF<sub>3</sub>, BeCl<sub>2</sub>, AlCl<sub>3</sub>), formal charges and bond length/energy equivalence in Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>, and maximum coplanar atoms in butane.\n**VSEPR, Hybridization & Geometry:** Lone pair counts on central atoms (IF<sub>7</sub>, SCl<sub>4</sub>, ICl<sub>2</sub><sup>−</sup>, XeF<sub>4</sub>, XeF<sub>6</sub>, XeO<sub>2</sub>F<sub>2</sub>, XeOF<sub>4</sub>, XeO<sub>3</sub>, XeO<sub>6</sub><sup>4−</sup>), Bent's rule & axial vs. equatorial stability in TBP (ClF<sub>3</sub>, SF<sub>4</sub>), counting 90° bond angles, octahedral SF<sub>6</sub>, and identifying planar molecules.\n**Polarity, Hydrogen Bonding & MOT:** Dipole moment order (H<sub>2</sub>O, HF, NH<sub>3</sub>, HCl, CHCl<sub>3</sub>, H<sub>2</sub>S), boiling point anomalies from intermolecular H-bonding, and Molecular Orbital Theory (paramagnetism, bond length/energy order across B<sub>2</sub>–F<sub>2</sub>, and non-existence of Ne<sub>2</sub>)."
    ],
    "mathematics": [
      "**1. Applications of Derivatives (AOD)**\n**Rate of Change:** Related rates for cones (semi-vertical angle & base radius), sliding ladder, expanding cube volume vs. surface area, perpendicular separating paths, and vertical missile height.\n**Monotonicity:** Intervals of increase/decrease for logarithmic, polynomial, trigonometric, and rational-log functions (ln(π + x) / ln(e + x)), strict monotonicity parameters (cos x + a<sup>2</sup>x + b), and counting/locating real roots of cubic and transcendental equations via monotonicity and MVT/IVT.\n**Maxima & Minima:** First and second derivative tests for polynomial, trigonometric, exponential-polynomial, and piecewise modulus functions, parameter bounds from extrema, AM–GM constrained optimization (3x + 2y with xy<sup>2</sup> = 10), geometric optimization (right triangle area, wire cut into square + circle, shortest distance between circle and ellipse), and minimizing symmetric quadratic root expressions."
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
