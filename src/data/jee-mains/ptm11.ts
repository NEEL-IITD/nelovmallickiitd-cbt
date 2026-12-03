import { TestPaper } from '../testTypes';

export const jeeMainsPtm11Data: TestPaper = {
  id: "jee-mains-ptm-11",
  aliasId: "ptm-11",
  examCategory: "jee-mains",
  examType: "JEE Mains",
  code: "PTM 11",
  title: "JEE Mains 2027 Test Series — PTM 11",
  subtitle: "Wave Optics • Electromagnetic Waves | Atomic Structure • Chemical Kinetics | Indefinite Integration",
  status: "coming_soon",
  durationMinutes: 180,
  maxMarks: 300,
  totalQuestions: 75,
  syllabus: {
    "physics": [
      "**1. Wave Optics**\n**Wavefronts & Optical Path:** Direction of light propagation from plane wavefront equations (x + 2y + 3z = c) and optical path / wave-count differences between air and vacuum columns.\n**Interference & Young's Double-Slit Experiment (YDSE):** Coherent vs. incoherent superposition of n waves, intensity–phase difference relations (I = I<sub>max</sub> cos<sup>2</sup>(Δφ/2)), unequal slit widths (I<sub>min</sub>/I<sub>max</sub>), coinciding bright fringes for multiple visible wavelengths, time-varying slit separation d(t), and linear/fringe shift caused by introducing one or two transparent slabs/mica sheets (including wavelength independence of linear shift).\n**Thin-Film Interference:** Minimum coating thickness for maximum transmission on glass substrates and evaporation rate of a circular liquid film from periodic transmission minima.\n**Diffraction:** Single-slit diffraction minima separation, overlapping minimum and secondary maximum of two wavelengths, and counting YDSE bright fringes within diffraction minima envelopes.\n**Polarization:** Malus's law across sequential polarizers (including YDSE with orthogonal polarizers, n-sheet stacks at 45°, crossed polarizers with a rotating middle sheet, and energy transmitted per revolution), Brewster's law, and combining Brewster's angle with critical angle / reflection geometry.",
      "**2. Electromagnetic Waves**\n**Spectrum & Properties:** Applications of electromagnetic wave bands (radio, infrared, UV, X-rays), vacuum propagation characteristics (constant speed, in-phase E⃗ and B⃗, energy, momentum, and radiation pressure).\n**Field Directions & Forces:** Determining E⃗ and B⃗ orientations from propagation direction (E⃗ × B⃗) and comparing maximum electric vs. magnetic forces on a moving electron in a plane EM wave."
    ],
    "chemistry": [
      "**1. Atomic Structure**\n**Photoelectric Effect & Bohr Model:** Work function calculations from maximum kinetic energies at two wavelengths, Bohr orbit electron velocity from the Rydberg constant, and kinetic vs. total energy relations in excited states of hydrogen.\n**Hydrogen & Hydrogen-Like Spectra:** Rydberg formula, shortest wavelength ratios across spectral series (Lyman, Balmer, Paschen, Brackett, Pfund), frequency matching between He<sup>+</sup> and H transitions, and series limit wavelength comparisons.\n**Wave-Particle Duality & Quantum Mechanical Model:** de Broglie wavelength comparisons (including Bohr orbits via magnetic quantum number), Heisenberg uncertainty principle (Δx · Δp ≥ h/4π), four quantum numbers, Aufbau principle violations in orbital diagrams, radial (n − l − 1) and angular (l) node counting, and 1s orbital probability density / energy features.",
      "**2. Chemical Kinetics**\n**Rate Laws, Order & Molecularity:** Rate of disappearance in reversible reactions, determining reaction order from initial rate data, rate changes after partial reactant consumption, distinguishing molecularity and order in elementary vs. zero-order reactions, and validating multi-step mechanisms via the rate-determining step.\n**Integrated Rate Equations & Half-Life:** Zero-order reactions (half-life and completion time), first-order reactions (99% completion time, equal-concentration fractional-order laws reducing to first-order kinetics, and gaseous polymerization reactions nA(g) → A<sub>n</sub>(g) tracked via total pressure).\n**Temperature Dependence:** Arrhenius equation, calculating activation energy (E<sub>a</sub>) from half-lives at two temperatures, and universal increase of reaction rate with temperature for both exothermic and endothermic reactions."
    ],
    "mathematics": [
      "**1. Indefinite Integration**\n**Standard & Algebraic Substitutions:** Primitives involving square-root denominators, quartic polynomial grouping (x(x + 2)(x + 4)(x + 6) + 16), high-power rational forms (∫ dx / (x<sup>2008</sup> + x)), exact-derivative polynomial products, irrational binomial substitutions (∫ dx / ((x − 1)<sup>4</sup>(x + 3)<sup>6</sup>)<sup>1/5</sup>, ∫ (1 + x<sup>4</sup>) / (1 − x<sup>4</sup>)<sup>3/2</sup> dx), linear-quadratic radicals (x + 1 = 1/t), and abstract functional substitutions (f(x)/x − 1 = t<sup>2</sup>).\n**Trigonometric & Exponential Integrals:** Linear combinations of sin x, cos x and e<sup>x</sup>, e<sup>−x</sup>, tangent/secant power reduction (I<sub>2024</sub> + I<sub>2026</sub>), multiple-angle identities (∫ (sin<sup>2</sup>nx / sin<sup>2</sup>x) dx, (3 cot 3x − cot x)/(tan x − 3 tan 3x)), half-angle tangent substitutions, dividing by high powers of cos x, trigonometric radicals (√(1 + csc x)), and rational quadratic powers via tan θ substitution.\n**Integration by Parts & Special Forms:** Classic ∫ e<sup>x</sup>(f(x) + f'(x)) dx integrals, inverse trigonometric integrands after trigonometric substitution, cancellation-by-parts integrals (∫ (csc<sup>2</sup>x − 2005) / cos<sup>2005</sup>x dx), and specialized algebraic-trigonometric forms (∫ x<sup>2</sup> / (x cos x − sin x)<sup>2</sup> dx, ∫ (1 + 2 cos x) / (cos x + 2)<sup>2</sup> dx)."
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
