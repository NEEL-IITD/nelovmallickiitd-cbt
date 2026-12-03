import { TestPaper } from '../testTypes';

export const jeeMainsPtm13Data: TestPaper = {
  id: "jee-mains-ptm-13",
  aliasId: "ptm-13",
  examCategory: "jee-mains",
  examType: "JEE Mains",
  code: "PTM 13",
  title: "JEE Mains 2027 Test Series — PTM 13",
  subtitle: "Work, Energy & Power • Units & Dimensions | Liquid Solutions & Colligative Properties | Area Under Curves • Differential Equations",
  status: "coming_soon",
  durationMinutes: 180,
  maxMarks: 300,
  totalQuestions: 75,
  syllabus: {
    "physics": [
      "**1. Work, Energy & Power**\n**Work Done by Constant & Variable Forces:** Dot product along constrained paths (F⃗ · s⃗), non-linear elastic restoring forces (F = ax + bx<sup>2</sup>), area under Force–Distance (F–x) graphs, and work done pulling a hanging chain onto a table.\n**Work–Energy Theorem & Kinetic Energy:** Motion with v = a√s, kinetic energy–momentum percentage relations, bowling-machine launch force, energy transferred by raindrops per unit area, and minimum launch speed under position-dependent friction (μ = a/r<sup>2</sup>).\n**Conservative Forces & Potential Energy:** Deriving U(x, y) from force vectors (F⃗ = 4xy î + 2x<sup>2</sup> ĵ), kinetic energy from U = α(x<sup>2</sup> + y<sup>2</sup>), diatomic molecular potential (U = a/x<sup>12</sup> − b/x<sup>6</sup>, equilibrium & dissociation energy), spring–block lift-off condition, connected pulley–block speeds via energy conservation, and a flexible chain sliding through a smooth circular channel.\n**Power:** Constant-power kinematics (v = √(2Pt/M), position x(t)), Power–Position (P–x) graphs, and uphill vs. downhill power on rough inclined roads.\n**Vertical Circular Motion:** Nail–pendulum minimum distance to complete a vertical circle, minimum speed of a water bucket at the highest point, and angular velocity from string tension at the lowest point.",
      "**2. Units & Dimensions**\n**Dimensional Analysis & Applications:** Dimensional analysis of kinematic equations (v = at + b/(t + c)) and logarithmic arguments, deriving dimensions in non-standard fundamental bases (F, W, V), and limitations of dimensional analysis for trigonometric ratios."
    ],
    "chemistry": [
      "**1. Liquid Solutions & Colligative Properties**\n**Concentration Terms & Gas Solubility:** Density-based conversions (w/w% to molarity, molarity to molality), Henry's law (P = K<sub>H</sub> X), temperature dependence of K<sub>H</sub>, and dissolved O<sub>2</sub> / ethane partial pressure calculations.\n**Vapour Pressure, Raoult's Law & Non-Ideal Solutions:** Liquid vs. vapour phase mole fractions (Y<sub>A</sub>/Y<sub>B</sub> vs. X<sub>A</sub>/X<sub>B</sub>), binary volatile mixtures (benzene–toluene), non-volatile solute lowering (urea, 1 molal aqueous solution at 100°C), positive and negative deviations (ethanol–water, phenol–aniline, chloroform–acetone), and azeotropic mixtures.\n**Colligative Properties & Van 't Hoff Factor (i):** Boiling point elevation (saline water cooking, atomic mass determination from AB and AB<sub>2</sub> solutes), freezing point depression (mass of ice separated at sub-zero temperature, boiling-to-freezing point conversion, thermodynamic expression for K<sub>f</sub>, cryoscopic molar mass, salt-ice freezing depression), osmotic pressure (π–C slope for insulin, isotonic solutions), and abnormal molar masses / degree of ionization (α, coordination complex formula CoCl<sub>3</sub>·xNH<sub>3</sub>, monoprotic acid dissociation, equimolal freezing point order)."
    ],
    "mathematics": [
      "**1. Area Under Curves**\n**Bounded Regions & Inequalities:** Areas bounded by parabolas, lines, circles, and inequalities (y ≤ x<sup>2</sup> + 1, y ≤ 2|x| + 1, y ≥ √x with x<sup>2</sup> + y<sup>2</sup> < 2), inverse logarithmic/exponential curves, tangent to y = tan x, trigonometric and modulus curves (|y| = sin 2x, cos x vs. |cos x|, max{sin x, cos x}), annular sectors bounded by circles and a pair of lines, quadratic Simpson's rule area form, and variable-limit area equations.",
      "**2. Differential Equations**\n**First-Order ODEs:** Forming first-order ODEs from functional limits and geometric slope conditions, variable separable equations (including asymptotic limit lim<sub>x→∞</sub> y(x) and radical substitutions), homogeneous differential equations, and linear first-order differential equations (integrating factor in x and y, exact/product-rule forms)."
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
