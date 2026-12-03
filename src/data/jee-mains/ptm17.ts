import { TestPaper } from '../testTypes';

export const jeeMainsPtm17Data: TestPaper = {
  id: "jee-mains-ptm-17",
  aliasId: "ptm-17",
  examCategory: "jee-mains",
  examType: "JEE Mains",
  code: "PTM 17",
  title: "JEE Mains 2027 Test Series — PTM 17",
  subtitle: "Fluid Mechanics (Hydrostatics & Hydrodynamics) | Alcohols, Phenols, Ethers, Carbonyls & Grignard Reagents • p-Block Elements (Groups 13 & 14) | Vector Algebra",
  status: "coming_soon",
  durationMinutes: 180,
  maxMarks: 300,
  totalQuestions: 75,
  syllabus: {
    "physics": [
      "**1. Fluid Mechanics (Hydrostatics & Hydrodynamics)**\n**Fluid Pressure & Pascal's Law:** U-tube manometers with immiscible liquids, connected hydraulic cylinders with pistons (h<sub>1</sub> + h<sub>2</sub>), hydrostatic force on vertical walls, hydrostatic paradox (conical flask bottom force vs. liquid weight), isothermal atmospheric pressure and density variation (P = P<sub>0</sub> e<sup>−kh</sup>), and liquid surface tilt under 2D horizontal acceleration.\n**Buoyancy & Archimedes' Principle:** Weighing-machine reading for a spring-suspended submerged cylinder, floating depth invariance in an accelerating elevator, fractional weight loss on submersion, apparent weight across three different fluids, cavity volume in a hollow iron sphere, and floating rectangular plank displacement.\n**Continuity & Bernoulli's Principle:** Streamline properties, aerofoil lift, pressure–velocity relation in variable-diameter tubes, work done by gravity vs. pressure in an inclined tapered pipe, piezometer heights in an inclined uniform tube, kinetic head vs. mercury column, venturimeter speed and U-tube immiscible-liquid flow rate, and Torricelli's theorem (efflux with weighted piston, efflux thrust on a balanced draining cylinder, steady-state inflow–outflow height, and equal-range hole depths)."
    ],
    "chemistry": [
      "**1. Organic Chemistry (Alcohols, Phenols, Ethers, Carbonyls & Grignard Reagents)**\n**Reactions, Mechanisms & Diagnostic Tests:** Comparative dehydration of alcohols (conc. H<sub>2</sub>SO<sub>4</sub> [E1], Al<sub>2</sub>O<sub>3</sub> [E2], ThO<sub>2</sub> [E1cb]) and relative dehydration rates, alkene hydration (acid-catalyzed, oxymercuration–demercuration, hydroboration–oxidation), selective PCC oxidation, peracid anti-hydroxylation (CF<sub>3</sub>CO<sub>3</sub>H/H<sub>3</sub>O<sup>+</sup>), ether cleavage with excess HI and HBr, diagnostic tests (ceric ammonium nitrate + iodoform test), quantitative Grignard protonation, allylic bromination + Grignard + dehydration, 1,4-conjugate addition of CH<sub>3</sub>MgBr/CuCl, acetal protection of aldehydes, hydrate formation K<sub>eq</sub>, Kolbe–Schmitt + bromination (Br<sub>2</sub>/CS<sub>2</sub>), and nitrile hydrolysis → SOCl<sub>2</sub> → Rosenmund reduction.",
      "**2. p-Block Elements — Groups 13 & 14 (Boron & Carbon Families)**\n**Group 13:** Atomic/covalent radius anomalies (Ga vs. Al, d-orbital shielding), electronegativity, standard reduction potentials (E°<sub>M<sup>3+</sup>/M</sub>), boron isotope neutron count and oxide formation, inability of B to form [BF<sub>6</sub>]<sup>3−</sup>, [Al(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> hybridization, passivity of Al in conc. HNO<sub>3</sub>, and inert-pair effect (Tl<sup>3+</sup> as oxidizing agent).\n**Group 14:** Ionization enthalpy and stable oxidation states (Ge, Sn, Pb), catenation bond enthalpy order (C–C to Sn–Sn), fullerene (C<sub>60</sub>) rings, carbon hybridization in CO, CO<sub>2</sub>, C<sub>3</sub>O<sub>2</sub>, and oxidizing tendency of Pb<sup>4+</sup>."
    ],
    "mathematics": [
      "**1. Vector Algebra**\n**Basic Operations, Section Formula & Linear Systems:** Section formula with magnitude inequalities, internal angle bisector length, non-trivial solution of linear vector equations (determinant condition), and triangle/parallelogram vector geometry (orthocentre reflection HD = DT, diagonal ratio intersections, right-triangle condition from unit vectors).\n**Dot Product & Projections:** Orthogonal vector projection from vertex to side, angle between rotated vectors, counting integer perpendicular vectors, unit-vector squared-difference extrema, orthogonal rectangle side relations, scalar projection, and Cauchy–Schwarz minimum projection length.\n**Cross Product, Scalar & Vector Triple Products:** Constructing perpendicular vectors via a × b, solving a × b + c = 0 with a · b, parallel conditions from cross products, triangle area via (1/2)|AB × AC| and interior-point area ratios, scalar triple product (a × b) · c, and vector triple product (a × b) × c identities."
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
