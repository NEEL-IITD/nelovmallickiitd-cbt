import { TestPaper } from '../testTypes';

export const jeeMainsPtm08Data: TestPaper = {
  id: "jee-mains-ptm-08",
  aliasId: "ptm-08",
  examCategory: "jee-mains",
  examType: "JEE Mains",
  code: "PTM 08",
  title: "JEE Mains 2027 Test Series — PTM 08",
  subtitle: "Ray Optics & Optical Instruments | Mole Concept & Stoichiometry • Redox Reactions & Volumetric Analysis | Complex Numbers",
  status: "coming_soon",
  durationMinutes: 180,
  maxMarks: 300,
  totalQuestions: 75,
  syllabus: {
    "physics": [
      "**1. Ray Optics & Optical Instruments**\n**Plane Mirrors:** Field of view of a point source, multiple reflections between inclined and parallel mirrors, image velocity with moving object and mirror, and vector form of the law of reflection (r̂ = ê − 2(ê · n̂)n̂).\n**Spherical Mirrors:** Mirror formula, longitudinal magnification of short axial objects, image diameter of the Sun at the focal plane, object/image distances measured from the center of curvature, coinciding images in plane–concave mirror combinations, and average object speed from image motion in a convex mirror.\n**Refraction at Plane Surfaces & Total Internal Reflection (TIR):** Snell's law, optical path length, lateral shift through a parallel-sided glass slab, apparent depth from opposite faces of a transparent cube, and critical angle / TIR across multi-layered parallel media.\n**Refraction at Spherical Surfaces & Lenses:** Single spherical refracting surface formula, refraction and internal reflection in a solid glass sphere, lens-maker's formula (plano-convex lens and focal length change upon immersion in water), and separated thin-lens combinations (convex + concave).\n**Prisms & Dispersion:** Maximum refractive index for transmission without TIR (μ<sub>max</sub> = csc(A/2)), TIR in a right-angled prism coated with a liquid layer, and relationships between dispersive power, angular dispersion, and mean deviation.\n**Optical Instruments:** Angular magnification of a simple microscope (in air and water), magnifying power and minimum eye-strain (normal adjustment) object distance in a compound microscope, and effect of objective focal length on microscopes vs. telescopes."
    ],
    "chemistry": [
      "**1. Mole Concept & Stoichiometry**\n**Fundamental Calculations:** Moles of atoms in compounds, Principle of Atom Conservation (POAC), limiting reagent problems, percentage composition, empirical and molecular formula determination, and thermogravimetric analysis (water of crystallization in hydrated salts).\n**Gas Stoichiometry & Sequential Reactions:** Volume of O<sub>2</sub> required for complete combustion of hydrocarbon mixtures (CH<sub>4</sub> + C<sub>2</sub>H<sub>4</sub>), gravimetric stoichiometry of metal oxalate complexes, and multi-step sequential reactions with fixed percentage yields.",
      "**2. Redox Reactions & Volumetric Analysis**\n**Oxidation Numbers & Balancing:** Oxidation states of individual carbon atoms in unsaturated hydrocarbons, electron transfer counts, and balancing redox equations in acidic and basic media (including stoichiometric coefficient sums).\n**Equivalent Concept & n-Factor:** Equivalent weight of polyprotic acids in specific neutralizations (H<sub>3</sub>PO<sub>4</sub>), redox n-factors of simple and complex species (K<sub>4</sub>[Fe(CN)<sub>6</sub>], FeS<sub>2</sub>, Cu<sub>2</sub>S, KMnO<sub>4</sub>, N<sub>2</sub>H<sub>4</sub>, KIO<sub>3</sub>), and disproportionation reactions (Cl<sub>2</sub> in OH<sup>−</sup>).\n**Titrations & Concentration Terms:** Iodometric titrations (H<sub>2</sub>O<sub>2</sub>, CuSO<sub>4</sub>, and standardization of Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> with KBrO<sub>3</sub>), volume strength of H<sub>2</sub>O<sub>2</sub>, redox titration with Ce<sup>4+</sup>, acid–base neutralization and density-based percentage purity of H<sub>2</sub>SO<sub>4</sub>, back titration of (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>, and double-indicator titration (Na<sub>2</sub>CO<sub>3</sub> + NaHCO<sub>3</sub> with phenolphthalein)."
    ],
    "mathematics": [
      "**1. Complex Numbers**\n**Algebra & Standard Forms:** Rationalization, equating real and imaginary parts, integral powers of i (i<sup>n!</sup> summations), square roots of complex numbers (√(a ± ib)), conditions for purely real (z = z̄) and purely imaginary (z + z̄ = 0) expressions, and complex expansion constraints ((a + ib)<sup>3</sup>).\n**Modulus, Conjugate & Inequalities:** Properties of conjugates and unimodular numbers (zz̄ = |z|<sup>2</sup>), parallelogram law, orthogonality condition (|aw<sub>1</sub> + bw<sub>2</sub>| = |aw<sub>1</sub> − bw<sub>2</sub>|), triangle inequality extrema (maximum and minimum values of |z<sub>1</sub> − z<sub>2</sub>| and distance sums), and equality conditions in the triangle inequality.\n**Polar / Euler Form & De Moivre's Theorem:** Principal argument, polar / cis form simplifications, smallest positive integral powers for purely imaginary or real outputs, and periodicity of unit-circle point sets (rational vs. irrational multiples of π).\n**Cube Roots of Unity & Complex Polynomials:** Properties of ω and ω<sup>2</sup>, periodic summations and geometric series involving (−ω)<sup>n</sup>, solving quadratic equations with complex coefficients, and conjugate root theorem for real-coefficient quartic equations.\n**Geometry in the Argand Plane:** Collinearity of points, locus of circles, perpendicular bisectors, and ellipses (|z − z<sub>1</sub>| + |z − z<sub>2</sub>| = 2a), intersection of circles and ellipses, chord-length vs. arc-length inequalities on the unit circle, and semicircular arc loci from amplitude conditions (arg((z − z<sub>1</sub>)/(z − z<sub>2</sub>)) = ±π/2)."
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
