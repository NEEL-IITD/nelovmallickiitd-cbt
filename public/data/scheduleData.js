// public/data/scheduleData.js
// Standalone client bundle for JEE Mains 2027 (January Attempt) 20-Test PTM Schedule
// Curated by Nelov Mallick (IIT Delhi) - 100% Free Forever

(function() {
  const JEE_MAINS_2027_SCHEDULE = [
    // Phase 1 — Nov 22 to Dec 13, 2026 (2 Tests / Week)
    {
      id: "jee-mains-ptm-01",
      code: "PTM 01",
      num: 1,
      phase: 1,
      dateStr: "Sun, Nov 22, 2026",
      windowStr: "10:00 AM – 8:00 PM IST",
      startIso: "2026-11-22T10:00:00+05:30",
      endIso: "2026-11-22T20:00:00+05:30",
      route: "/test/jee-mains/ptm-01",
      hashRoute: "#/test/jee-mains/ptm-01",
      syllabus: {
        physics: [
          "Kinetic Theory of Gases (degrees of freedom, RMS, average and most probable speeds, Maxwell distribution, mean free path, relaxation time)",
          "Thermodynamics (First Law of Thermodynamics, work done in isobaric, isothermal, adiabatic, isochoric and cyclic processes, Carnot engine efficiency, adiabatic bulk modulus)"
        ],
        chemistry: [
          "Hydrocarbons (alkanes, alkenes, alkynes, free-radical halogenation, oxymercuration-demercuration, conjugated dienes, Wurtz-Fittig reaction)",
          "General Organic Chemistry (Aromaticity, Huckel's rule, acidic strength and pKa, dipole moment of alkyl halides)",
          "Purification & Separation Methods (distillation types: simple, fractional, steam, vacuum; chromatography: TLC; Kjeldahl's method)"
        ],
        mathematics: [
          "Trigonometric Ratios & Identities (compound angles, multiple & submultiple angles, transformation formulas, summation of trigonometric series)",
          "Trigonometric Functions & Properties (domain, range, periodicity, greatest integer combinations)",
          "Trigonometric Equations (number of roots, general solutions, system of equations)"
        ]
      }
    },
    {
      id: "jee-mains-ptm-02",
      code: "PTM 02",
      num: 2,
      phase: 1,
      dateStr: "Wed, Nov 25, 2026",
      windowStr: "9:00 AM – 9:00 PM IST",
      startIso: "2026-11-25T09:00:00+05:30",
      endIso: "2026-11-25T21:00:00+05:30",
      route: "/test/jee-mains/ptm-02",
      hashRoute: "#/test/jee-mains/ptm-02",
      syllabus: {
        physics: [
          "Thermal Expansion of Solids and Liquids (linear, superficial, and cubical expansion; bimetallic strips, apparent expansion)",
          "Calorimetry and Heat Transfer (principle of calorimetry, water equivalent, latent heat of fusion and vaporization, phase change)",
          "Heat Conduction (Fourier's law, steady state heat current, thermal resistance of series and parallel composite rods, spherical and cylindrical shells)",
          "Thermal Radiation (Stefan-Boltzmann law, Wien's displacement law, Newton's law of cooling, blackbody radiation)"
        ],
        chemistry: [
          "IUPAC Nomenclature & Structural Basics (rules of IUPAC naming for polyfunctional organic compounds, bond line notation, sigma and pi bond counts, hybridization)",
          "General Organic Chemistry (Electronic effects: Inductive, Resonance/Mesomeric, Hyperconjugation, and Electromeric effects; Aromaticity and Hückel's 4n+2 rule; Reaction intermediates: stability of carbocations, carbanions, and free radicals; Acidic and basic strengths of organic compounds)",
          "Isomerism in Organic Compounds (Structural isomerism: chain, position, functional, metamerism, tautomerism; Stereoisomerism: geometrical cis/trans isomerism, optical isomerism, enantiomers, diastereomers, meso compounds, conformers of cyclohexane and ethane)"
        ],
        mathematics: [
          "Quadratic Equations & Expressions (relations between roots and coefficients, nature of roots, common roots, sign of quadratic expressions, location of roots, reducible quadratic equations)",
          "Logarithms & Inequalities (properties of logarithms, logarithmic equations and inequalities, base transformations, domain restrictions)",
          "Sequences & Series (Arithmetic Progression: general term, sum of n terms, arithmetic mean; Geometric Progression: finite and infinite sums, geometric mean; Arithmetico-Geometric Progression (AGP), Telescoping series summation, Newton's sums for polynomial roots)"
        ]
      }
    },
    {
      id: "jee-mains-ptm-03",
      code: "PTM 03",
      num: 3,
      phase: 1,
      dateStr: "Sun, Nov 29, 2026",
      windowStr: "9:00 AM – 6:00 PM IST",
      startIso: "2026-11-29T09:00:00+05:30",
      endIso: "2026-11-29T18:00:00+05:30",
      tag: "All-India",
      route: "/test/jee-mains/ptm-03",
      hashRoute: "#/test/jee-mains/ptm-03",
      syllabus: {
        physics: [
          "Thermal Properties of Matter (Thermometry: linear and faulty scales; linear, superficial, and volume thermal expansion: composite rods, thermal stress, apparent expansion of liquids in vessels, buoyancy, and moment of inertia effects; calorimetry: principle of mixtures, water equivalent, latent heat of fusion and vaporization, power-driven heating)",
          "Heat Transfer (Thermal conduction: variable thermal conductivity, series and parallel slabs, steady-state junction temperatures in rod networks, radial conduction through spherical shells; thermal radiation: Stefan–Boltzmann law, Wien's displacement law, and solar intensity)"
        ],
        chemistry: [
          "**Haloalkanes & Haloarenes:** Common names, physical properties (boiling points), preparation from alkenes and alcohols (SOCl<sub>2</sub>/pyridine), substitution mechanisms (S<sub>N</sub>1, S<sub>N</sub>2, Finkelstein reaction, solvent effects, stereochemistry, rearrangements/ring expansion), elimination reactions (E1, E2, Saytzeff vs. Hofmann products), and reactivity/electrophilic substitution of haloarenes.",
          "**Grignard Reagents:** Acid–base reactions (D<sub>2</sub>O, -COOH vs. -SO<sub>3</sub>H), nucleophilic addition to carbonyl/acid derivatives, and epoxide ring opening.",
          "**Polymers:** Natural rubber (hydrogenation) and biodegradable polymers."
        ],
        mathematics: [
          "Matrices & Matrix Algebra (Types of matrices: symmetric, skew-symmetric, orthogonal, idempotent, and nilpotent; matrix multiplication, powers of matrices, trace of matrix powers tr(A^n), and polynomial matrix expressions)",
          "Determinants & Matrix Inversion (Properties of determinants, minors and cofactors, adjoint of a matrix and its iterative properties: |adj A| = |A|^(n-1), |adj(adj A)| = |A|^((n-1)^2), and matrix inverse A^(-1) = adj A / |A|)",
          "System of Linear Equations (Cramer's rule, consistency and inconsistency of linear non-homogeneous and homogeneous systems, conditions for unique solution, infinitely many solutions, and trivial/non-trivial solutions)"
        ]
      }
    },
    {
      id: "jee-mains-ptm-04",
      code: "PTM 04",
      num: 4,
      phase: 1,
      dateStr: "Wed, Dec 2, 2026",
      windowStr: "9:00 AM – 9:00 PM IST",
      startIso: "2026-12-02T09:00:00+05:30",
      endIso: "2026-12-02T21:00:00+05:30",
      route: "/test/jee-mains/ptm-04",
      hashRoute: "#/test/jee-mains/ptm-04",
      syllabus: {
        physics: [
          "Electrostatics & Capacitors (Charge redistribution and energy loss on touching identical conducting spheres; work done in separating plates of an isolated capacitor; series and parallel combinations of dielectrics; variable triangular dielectric wedge integration; interleaved multi-plate and floating-conductor systems; asymmetrically charged parallel-plate capacitors in RC circuits)",
          "Current Electricity & DC Circuits (Electrical power scaling with voltage, temperature coefficient of resistance referenced to 0°C, wire stretching at constant density, non-uniform cylindrical current density integration J(x), electron drift mobility, mixed grouping of cells for maximum current, Kirchhoff's junction & loop conservation laws, balanced and anti-symmetric Wheatstone bridges, resistor ladders & short-wire symmetric networks, meter bridge null-point shifts, potentiometer internal resistance, finite-resistance voltmeter loading, and initial t=0+ vs. steady-state RC capacitor charges)"
        ],
        chemistry: [
          "**Alcohols, Phenols & Ethers:** Cleavage of mixed aryl-alkyl and benzylic ethers with hot HI; acid-catalyzed dehydration rates (3° benzylic vs. 2° vs. 1° & carbocation rearrangements/spiro ring expansion & Bredt's rule resistance at bicyclic bridgeheads); chemoselective allylic oxidation with MnO<sub>2</sub> vs. PCC and chromic acid oxidation to p-benzoquinone; Lucas reagent reactivity (cyclopropylmethyl, cyclopropenyl, and tropylium cations); epoxide ring opening and Lindlar reduction; relative acidity of substituted phenols, picric acid with NaHCO<sub>3</sub>, distinction tests (neutral FeCl<sub>3</sub>, Liebermann's nitroso, Na, Br<sub>2</sub>/CS<sub>2</sub>, Zn dust, PCl<sub>5</sub>, HBr inertness); Reimer–Tiemann, Gattermann formylation, oxymercuration–demercuration cyclization, and intramolecular Friedel–Crafts alkylation.",
          "**Haloalkanes & Stereochemistry:** Stereochemical course of SOCl<sub>2</sub> (S<sub>N</sub>i retention vs. S<sub>N</sub>2 inversion with pyridine), Finkelstein S<sub>N</sub>2 inversion (NaI/acetone), anti-periplanar E2 elimination selectivity, iodoform test (I<sub>2</sub>+NaOH), and optical/diastereomeric isomer counting."
        ],
        mathematics: [
          "Permutations & Combinations (Fundamental counting principle for alternative questions, digit pairs without borrowing, digit-product multisets; restricted arrangements of INEFFECTIVE and dictionary rank of MONDAY; non-consecutive identical digits and odd digits at even places; circular seating avoiding adjacent same-nationality pairs; block-constrained multiset arrangements; committee selection, non-decreasing onto functions, grid rectangles excluding squares, diagonals of polygons, parallel-line segment intersections, and lattice-point integer-area triangle counting)",
          "Matrices & Number Theory Counting (Counting 3×3 matrices with zero trace and 2×2 matrices with prime entry sums; divisibility by 9, Legendre's formula on 33!, inclusion–exclusion on positive divisors of 10^10, 15^7, 18^11, GCD-constrained 4-digit numbers, and digit-sum parity counts)"
        ]
      }
    },
    {
      id: "jee-mains-ptm-05",
      code: "PTM 05",
      num: 5,
      phase: 1,
      dateStr: "Sun, Dec 6, 2026",
      windowStr: "9:00 AM – 6:00 PM IST",
      startIso: "2026-12-06T09:00:00+05:30",
      endIso: "2026-12-06T18:00:00+05:30",
      tag: "All-India",
      route: "/test/jee-mains/ptm-05",
      hashRoute: "#/test/jee-mains/ptm-05",
      syllabus: {
        physics: [
          "Moving Charges & Magnetism (Circular motion in equilateral triangular and semi-infinite magnetic regions; rotation axis torque on planar loops; magnetic Lorentz force direction, gyroradius ratio r<sub>1</sub>/r<sub>2</sub> in uniform E vs. B fields, undeviated motion v ∥ B, and a ⊥ B; Biot–Savart law for hexagram star-shaped loop, tightly wound spiral coil B = (μ<sub>0</sub>NI / 2(b−a)) ln(b/a), and 3x-4x-5x right-triangular loop; antiparallel wire force equilibrium, tension reduction (Mg − BIL)/2 in suspended bar, magnetic torque on rotating charged disc qωr<sup>2</sup>B sinθ / 4, and gyromagnetic ratio M/L = q/2m for rotating rod)",
          "Magnetism & Matter (Curie/Curie–Weiss temperature dependence of paramagnetic & ferromagnetic susceptibility; orbital electron motion in diamagnetism; intensity of magnetization I = M/V & magnetic induction B = μ<sub>0</sub>(H + I); work done MB(1 − cosθ) & torque at 60°; deformation work of current loops; dipole-dipole end-on force F ∝ X<sup>−4</sup>; resultant axial field of perpendicular short bar magnets; torsional oscillation period scaling T = 2π√(I/MB<sub>H</sub>))"
        ],
        chemistry: [
          "**Aldehydes & Ketones:** Chemoselective Wolff–Kishner reduction (NH<sub>2</sub>NH<sub>2</sub>/OH<sup>−</sup>) preserving acid-sensitive alcohols; positive iodoform test in ethanal (CH<sub>3</sub>CHO); intramolecular aldol condensations of o-phenylenediacetaldehyde and bicyclic diketones; crossed + self-aldol stereoisomer counting (acetaldehyde + acetophenone); Cannizzaro hydride-transfer RDS, crossed Cannizzaro selectivity with HCHO, and m-chlorobenzaldehyde disproportionation; oxime syn/anti isomerism; PhMgBr reactivity order; σ/π/lone-pair counting in acetone enol; stable hydrate equilibria (chloral, CF<sub>3</sub>CHO, triketone, ninhydrin, cyclopropanone); Gattermann–Koch, benzal chloride hydrolysis, Rosenmund, and DIBAL-H syntheses.",
          "**Carboxylic Acids & Derivatives:** Vigorous KMnO<sub>4</sub>/KOH side-chain oxidation vs. tert-butylbenzene stability after Friedel–Crafts rearrangement; dinitrile hydrolysis to succinic acid; alkaline ester hydrolysis rate with p-NO<sub>2</sub>, p-Cl, p-OCH<sub>3</sub> groups; selective neutralization of salicylic acid by NaHCO<sub>3</sub>; Hell–Volhard–Zelinsky (α-H requirement); inductive K<sub>a</sub> ranking in haloacids; SOCl<sub>2</sub> acid chloride prep, propyne carboxylation, and cyclic nitrile hydrolysis."
        ],
        mathematics: [
          "Classical & Counting Probability (At least 7 consecutive heads in 13 fair coin tosses; derangements of 6 glove pairs and 5-element bijections; birthdays of 6 people in exactly 3 calendar months; hypergeometric lottery comparison; onto vs. one-one finite-set mapping counts; units digit product probability in {1, 3, 7, 9}; quadratic positivity x<sup>2</sup> + αx + β > 0 over dice rolls; wavy-curve inequality (x−15)/((x−10)(x−20)) > 0; multiples of 3 avoiding 5 and 7 via inclusion–exclusion; order statistics x<sub>2</sub> = 7, x<sub>4</sub> = 11; weighted die P(n) ∝ n<sup>2</sup>; non-identical faces across 6 dice)",
          "Conditional Probability, Independence & Bayes' Theorem (Two-stage noisy relay signal transmission; independent event identities P(A|B') & P(A|(A<sup>c</sup> ∪ B<sup>c</sup>)); testing 2 faulty out of 5 machines; late arrival transport Bayes inference; uniform mixture black/white ball hypergeometric draws; missing-spade Bayesian inference after n spade draws; alternating dice game winning on 3rd throw; 3-event inclusion–exclusion from pairwise XOR probabilities)"
        ]
      }
    },
    {
      id: "jee-mains-ptm-06",
      code: "PTM 06",
      num: 6,
      phase: 1,
      dateStr: "Wed, Dec 9, 2026",
      windowStr: "9:00 AM – 9:00 PM IST",
      startIso: "2026-12-09T09:00:00+05:30",
      endIso: "2026-12-09T21:00:00+05:30",
      route: "/test/jee-mains/ptm-06",
      hashRoute: "#/test/jee-mains/ptm-06"
    },
    {
      id: "jee-mains-ptm-07",
      code: "PTM 07",
      num: 7,
      phase: 1,
      dateStr: "Sun, Dec 13, 2026",
      windowStr: "9:00 AM – 6:00 PM IST",
      startIso: "2026-12-13T09:00:00+05:30",
      endIso: "2026-12-13T18:00:00+05:30",
      tag: "All-India",
      route: "/test/jee-mains/ptm-07",
      hashRoute: "#/test/jee-mains/ptm-07",
      syllabus: {
        "physics": [
          "**1. Electromagnetic Induction (EMI) & LR/LC Circuits**\n**Faraday's Law & Lenz's Law:** Direction of induced current under changing magnetic field and shrinking loops, magnetic repulsion of a conducting ring near a switched solenoid, and induced electric fields / potential differences in triangular wire frames placed in time-varying magnetic fields (dB/dt).\n**Motional EMF:** Sliding conductors on multi-rail tracks, conducting rods rotating about off-center axes and along ring diameters with stationary resistors, and string-tethered rotating rods in uniform magnetic fields.\n**Self & Mutual Inductance:** Mutual inductance of concentric coplanar circular loops (R<sub>1</sub> ≫ R<sub>2</sub>) and self-inductance per unit length of parallel-plate transmission lines (h ≪ b).\n**LR, LRC Transients & Energy:** Initial currents immediately after switching (t = 0), steady-state magnetic flux change (Δφ), current growth ratios (I<sub>∞</sub> / I<sub>t</sub>), bulb brightness comparison in parallel LR–R branches, and total heat dissipated in parallel LR networks driven by an ideal constant-current source.\n**LC Oscillations:** Energy sharing between an inductor and capacitor (voltage at partial energy transfer) and maximum inductor current in multi-plate charged capacitor–inductor systems.",
          "**2. Alternating Current (AC)**\n**Waveforms & Averages:** Average value of periodic non-sinusoidal (sawtooth) current waveforms.\n**Series & Parallel AC Circuits:** Impedance of ideal parallel LC circuits, DC vs. AC response of resistive solenoids (impedance and inductance), frequency-dependent impedance in series RC circuits, and matching power dissipation when adding series capacitance to an LR coil.\n**Series LCR Resonance & Power:** Power factor from phase differences on removing L or C, active power in real coils (P = V<sub>rms</sub> I<sub>rms</sub> cos φ), resonant frequency behavior, phase leading/lagging below resonance, and minimum impedance conditions."
        ],
        "chemistry": [
          "**1. Amines & Diazonium Salts**\n**Preparation Methods:** Reduction of nitro compounds (H<sub>2</sub>/Pd, Sn/HCl, H<sub>2</sub>/Ni), LiAlH<sub>4</sub> reduction of nitriles and amides, Gabriel phthalimide synthesis, and Hoffmann bromamide degradation (stoichiometry, substrate scope, and byproducts).\n**Basic Strength Comparisons:** Aqueous basicity order of ethylamines and comparative basicity of aniline, benzylamine, substituted anilines (–NO<sub>2</sub>, –Cl, –OCH<sub>3</sub>, –CH<sub>3</sub>), amides, guanidine, pyrrole, and piperidine.\n**Characteristic Reactions & Tests:** Carbylamine (isocyanide) reaction, Hinsberg's test across primary/secondary/tertiary amines and amides, bromination of aniline (Br<sub>2</sub>/H<sub>2</sub>O), non-reactivity of aniline in Friedel–Crafts alkylation (AlCl<sub>3</sub> complexation), and Stork enamine acylation.\n**Diazonium Salts:** Stability comparison of aliphatic vs. aromatic diazonium salts (273–278 K), benzenediazonium fluoroborate properties, deamination/ring-rearrangement with NaNO<sub>2</sub>/H<sub>2</sub>SO<sub>4</sub>, reduction with H<sub>3</sub>PO<sub>2</sub>/H<sub>2</sub>O (including equivalent weight of H<sub>3</sub>PO<sub>3</sub>), and azo coupling with α-naphthol.",
          "**2. Biomolecules**\n**Carbohydrates:** Monosaccharides (α- and β-D-glucopyranose crystallization and melting points, anomers of furanose rings), structural deduction of D-aldotetroses via Tollens' test, acetylation (Ac<sub>2</sub>O), Br<sub>2</sub>/H<sub>2</sub>O, and HNO<sub>3</sub> oxidation, osazone formation, and reducing vs. non-reducing disaccharides/polysaccharides (sucrose, lactose, maltose, cellulose — α/β and C<sub>1</sub>–C<sub>2</sub> / C<sub>1</sub>–C<sub>4</sub> glycosidic linkages).\n**Amino Acids & Proteins:** Classification of essential vs. non-essential amino acids, calculation of isoelectric point (pI) for acidic amino acids (glutamic acid), side-chain chemical tests (glutamine, lysine, tyrosine, serine), peptide bond and stereoisomer counting in tripeptides (Ala-Gly-Phe), and solubility of fibrous vs. globular proteins.\n**Vitamins & Nucleic Acids:** Chemical names of water-soluble vitamins (B<sub>1</sub>, B<sub>2</sub>, B<sub>6</sub>, C) and hybridization (sp<sup>2</sup> carbon count) in nitrogenous bases (Adenine)."
        ],
        "mathematics": [
          "**1. Binomial Theorem**\n**General Term & Coefficients:** Finding specific powers of x and terms independent of x in rational/fractional/logarithmic binomial expansions, consecutive terms with equal coefficients, ratios of three successive binomial coefficients, and coefficients in A.P.\n**Binomial Series & Identities:** Alternating binomial sums, Pascal's / hockey-stick summation identities, geometric progressions of binomial powers, products of ratios of consecutive coefficients, and polynomial-weighted alternating binomial series.\n**Applications:** Integral and fractional part relations for (√2 + 1)<sup>2n+1</sup>, divisibility/set inclusion using binomial expansion (4<sup>n</sup> − 3n − 1), and remainder problems involving factorial sums (mod 10<sup>2</sup>).",
          "**2. Sets & Relations**\n**Set Theory & Cardinality:** Inclusion–exclusion word problems (two-set percentages), complement cardinality n((A ∪ B)<sup>c</sup>), subset counting on Cartesian products (A × B), and common elements between A × B and B × A.\n**Relations:** Testing reflexivity, symmetry, transitivity, and equivalence relations on finite sets, natural numbers (x<sup>2</sup> − 4xy + 3y<sup>2</sup> = 0), and real numbers (sec<sup>2</sup>a − tan<sup>2</sup>b = 1)."
        ]
      }
    },

    // Phase 2 — Dec 15, 2026 to Jan 3, 2027 (3 Tests / Week)
    {
      id: "jee-mains-ptm-08",
      code: "PTM 08",
      num: 8,
      phase: 2,
      dateStr: "Tue, Dec 15, 2026",
      windowStr: "9:00 AM – 9:00 PM IST",
      startIso: "2026-12-15T09:00:00+05:30",
      endIso: "2026-12-15T21:00:00+05:30",
      route: "/test/jee-mains/ptm-08",
      hashRoute: "#/test/jee-mains/ptm-08",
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
      }
    },
    {
      id: "jee-mains-ptm-09",
      code: "PTM 09",
      num: 9,
      phase: 2,
      dateStr: "Thu, Dec 17, 2026",
      windowStr: "9:00 AM – 9:00 PM IST",
      startIso: "2026-12-17T09:00:00+05:30",
      endIso: "2026-12-17T21:00:00+05:30",
      route: "/test/jee-mains/ptm-09",
      hashRoute: "#/test/jee-mains/ptm-09",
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
      }
    },
    {
      id: "jee-mains-ptm-10",
      code: "PTM 10",
      num: 10,
      phase: 2,
      dateStr: "Sun, Dec 20, 2026",
      windowStr: "9:00 AM – 6:00 PM IST",
      startIso: "2026-12-20T09:00:00+05:30",
      endIso: "2026-12-20T18:00:00+05:30",
      tag: "All-India",
      route: "/test/jee-mains/ptm-10",
      hashRoute: "#/test/jee-mains/ptm-10",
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
      }
    },
    {
      id: "jee-mains-ptm-11",
      code: "PTM 11",
      num: 11,
      phase: 2,
      dateStr: "Tue, Dec 22, 2026",
      windowStr: "9:00 AM – 9:00 PM IST",
      startIso: "2026-12-22T09:00:00+05:30",
      endIso: "2026-12-22T21:00:00+05:30",
      route: "/test/jee-mains/ptm-11",
      hashRoute: "#/test/jee-mains/ptm-11",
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
      }
    },
    {
      id: "jee-mains-ptm-12",
      code: "PTM 12",
      num: 12,
      phase: 2,
      dateStr: "Thu, Dec 24, 2026",
      windowStr: "9:00 AM – 9:00 PM IST",
      startIso: "2026-12-24T09:00:00+05:30",
      endIso: "2026-12-24T21:00:00+05:30",
      route: "/test/jee-mains/ptm-12",
      hashRoute: "#/test/jee-mains/ptm-12",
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
      }
    },
    {
      id: "jee-mains-ptm-13",
      code: "PTM 13",
      num: 13,
      phase: 2,
      dateStr: "Sun, Dec 27, 2026",
      windowStr: "9:00 AM – 6:00 PM IST",
      startIso: "2026-12-27T09:00:00+05:30",
      endIso: "2026-12-27T18:00:00+05:30",
      tag: "All-India",
      route: "/test/jee-mains/ptm-13",
      hashRoute: "#/test/jee-mains/ptm-13",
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
      }
    },
    {
      id: "jee-mains-ptm-14",
      code: "PTM 14",
      num: 14,
      phase: 2,
      dateStr: "Tue, Dec 29, 2026",
      windowStr: "9:00 AM – 9:00 PM IST",
      startIso: "2026-12-29T09:00:00+05:30",
      endIso: "2026-12-29T21:00:00+05:30",
      route: "/test/jee-mains/ptm-14",
      hashRoute: "#/test/jee-mains/ptm-14",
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
      }
    },
    {
      id: "jee-mains-ptm-15",
      code: "PTM 15",
      num: 15,
      phase: 2,
      dateStr: "Thu, Dec 31, 2026",
      windowStr: "9:00 AM – 9:00 PM IST",
      startIso: "2026-12-31T09:00:00+05:30",
      endIso: "2026-12-31T21:00:00+05:30",
      route: "/test/jee-mains/ptm-15",
      hashRoute: "#/test/jee-mains/ptm-15",
      syllabus: {
        "physics": [
          "**1. Rotational Motion (Part I — Moment of Inertia, Torque & Rigid Body Equilibrium)**\n**Moment of Inertia (MOI):** Standard bodies (ring, disc, sphere, rod, square lamina), parallel and perpendicular axes theorems, cavity subtraction (solid sphere with off-center cavity), quarter disc sector, right-angled and isosceles triangular plates, circular wire loops about tangents and diameters, square wire frames, tilted axis through center of a ring (45°) and in-plane axis of a square plate, four spheres at square corners, and H/I-shaped rod assemblies.\n**Rotational Kinematics & Torque Dynamics:** Constant angular deceleration (ceiling fan rotations to rest) and initial angular/linear acceleration of hinged rods and flagpoles released from inclined, horizontal, or unstable vertical equilibrium.\n**Static Rotational Equilibrium:** Torque balance and hinge/cable reactions (right triangular plate, stick held by string and horizontal force, hinged beam with cable and load, two-person beam load sharing), tipping/overturning thresholds (wheel pulled over a step, overhanging meter scale), and minimum friction for equilibrium (thin hoop on rough incline, rod against smooth wall and 45° incline)."
        ],
        "chemistry": [
          "**1. d- and f-Block Elements**\n**3d Transition Elements & KMnO<sub>4</sub>:** Standard reduction potentials (E°) and reducing agent order, colored salts, interstitial compounds, amphoteric vs. acidic/basic oxides, mixed oxides (Mn<sub>3</sub>O<sub>4</sub>, Fe<sub>3</sub>O<sub>4</sub>, Co<sub>3</sub>O<sub>4</sub>), industrial catalysts (syngas, Co/Ni catalysts, brine), KMnO<sub>4</sub> oxidations in acidic (H<sub>2</sub>S, I<sup>−</sup>, interference of HCl), faintly alkaline (I<sup>−</sup>, S<sub>2</sub>O<sub>3</sub><sup>2−</sup>), and strongly alkaline media, and explosive Mn<sub>2</sub>O<sub>7</sub> formation.\n**Lanthanoids & Actinoids:** Identifying actinoid vs. lanthanoid members, 4f<sup>7</sup> elemental configurations, and chemical reactivity of lanthanoids (acids, O<sub>2</sub>, N<sub>2</sub>, water).",
          "**2. Coordination Compounds**\n**Oxidation States, Coordination Number & Werner's Theory:** Oxidation state and coordination number across complexes (including metal carbonyls and Prussian blue Fe<sub>4</sub>[Fe(CN)<sub>6</sub>]<sub>3</sub>) and AgCl precipitation stoichiometry.\n**Isomerism, CFT, Colour & Magnetism:** Geometrical and optical isomerism ([NiCl<sub>2</sub>Br<sub>2</sub>]<sup>2−</sup> vs. [PtCl<sub>2</sub>Br<sub>2</sub>]<sup>2−</sup>, cis/trans chelates), fac-isomer bond angles, spectrochemical series and wavelength absorption, unpaired electrons under strong-field vs. weak-field ligands, spin-only magnetic moments, diamagnetism, and CFSE (Δ<sub>0</sub>) calculations."
        ],
        "mathematics": [
          "**1. Straight Lines**\n**Line Geometry & Triangles:** Harmonic division by quadratic roots, triangle centres (centroid, circumcentre, orthocentre / Euler line), equilateral triangle area between parallel lines, normal form, rotation of lines, point-side conditions, perpendicular intersections, optical ray reflection, angle bisectors, family of lines (locus of point reflection), and midpoint locus of axis intercepts.",
          "**2. Circles**\n**Circle Equations, Tangency & Chords:** Circles touching coordinate axes (external tangency, quadrant containment, radii identity 1/√a = 1/√b + 1/√c for three mutually tangent circles), diameter-intersection centres, chord lengths from axis intercepts and subtended central angles, bisected chords, diameter of one circle as chord of another, locus of intersecting perpendicular-arc chords, and mirror image of a circle across a line."
        ]
      }
    },
    {
      id: "jee-mains-ptm-16",
      code: "PTM 16",
      num: 16,
      phase: 2,
      dateStr: "Sun, Jan 3, 2027",
      windowStr: "9:00 AM – 6:00 PM IST",
      startIso: "2027-01-03T09:00:00+05:30",
      endIso: "2027-01-03T18:00:00+05:30",
      tag: "All-India",
      route: "/test/jee-mains/ptm-16",
      hashRoute: "#/test/jee-mains/ptm-16",
      syllabus: {
        "physics": [
          "**1. Rotational Motion (Part II — Angular Momentum & Rolling Motion)**\n**Angular Momentum & Conservation:** ln L vs. ln P graphs, angular momentum of a conical pendulum, frame independence when P<sub>net</sub> = 0, rolling spherical shell angular momentum about origin, coaxial dropping of a stationary disc onto a rotating disc (energy loss), rim-to-rim coupling of parallel discs, contracting Earth (duration of day), and impact on rods (bullet embedded in hinged rod, elastic hit on free rod).\n**Pure Rolling Dynamics & Energy:** Translational vs. rotational kinetic energy split, radius of gyration from rolling vs. frictionless sliding speeds, incline climbing height ratios (h<sub>sph</sub>/h<sub>cyl</sub>), rolling vs. slipping descent time ratio, tangential force at top of sphere/ring (acceleration and friction force), maximum incline angle for pure rolling, mechanical energy conservation in pure rolling, and acceleration–time graph on an incline.\n**Impulse & Transition to Pure Rolling:** Horizontal impulse height (h/R) for immediate pure rolling, impulse on a hinged rod, sphere with backward spin reaching pure rolling, elastic collision of a rolling cylinder with a frictionless wall, and elastic head-on collision between rolling and stationary spheres on a rough floor."
        ],
        "chemistry": [
          "**1. Qualitative Inorganic Analysis (Salt Analysis)**\n**Anion Analysis:** dil. H<sub>2</sub>SO<sub>4</sub> effervescence (CO<sub>3</sub><sup>2−</sup>), Zn + acidified SO<sub>3</sub><sup>2−</sup> (H<sub>2</sub>S lead acetate test), chromyl chloride test (Cl<sup>−</sup>), nitrate solubility and brown ring test exceptions (Pb(NO<sub>3</sub>)<sub>2</sub>).\n**Cation Analysis & Confirmatory Tests:** Group I (dil. HCl, Pb<sup>2+</sup> with K<sub>2</sub>CrO<sub>4</sub>/NaOH, Ag<sup>+</sup> tests), Group II separation with yellow ammonium sulphide (CdS vs. As<sub>2</sub>S<sub>3</sub>), Group III (Fe<sup>3+</sup> one-step separation with NH<sub>3</sub>, NaAlO<sub>2</sub> + NH<sub>4</sub>Cl, Fe<sup>3+</sup> with K<sub>3</sub>[Fe(CN)<sub>6</sub>] and sodium acetate), Group IV (Ni<sup>2+</sup>–DMG rose-red complex, amphoteric Zn(OH)<sub>2</sub>), Group V (Na<sub>2</sub>CO<sub>3</sub> vs. (NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub> precipitating MgCO<sub>3</sub>), dry borax bead test (metaborates), and K<sub>4</sub>[Fe(CN)<sub>6</sub>] detection across cations.",
          "**2. p-Block Elements — Group 18 (Noble Gases)**\n**Properties & Xenon Compounds:** Atmospheric abundance (Ar), radioactive Rn, boiling point order, water solubility, liquefiability, monoatomic γ = 1.66, xenon fluoride redox vs. hydrolysis/donor reactions (XeF<sub>4</sub> + O<sub>2</sub>F<sub>2</sub>, XeF<sub>4</sub> + SbF<sub>5</sub>, XeF<sub>6</sub> hydrolysis), lone pairs (XeOF<sub>4</sub>), and molecular shapes ([XeF<sub>5</sub>]<sup>−</sup>, XeO<sub>3</sub>F<sub>2</sub>)."
        ],
        "mathematics": [
          "**1. Conic Sections (Parabola, Ellipse & Hyperbola)**\n**Parabola:** Focus, directrix, and latus rectum of shifted parabolas, focal chord properties (SP, SQ, internal ratio division), parametric chord length and PA · PB product, angle subtended by a chord at the vertex, and area of an inscribed equilateral triangle.\n**Ellipse:** Real ellipse parameter condition, foci, directrices, eccentricity, and latus rectum, focal-distance sum locus and enclosed area (πab), eccentricity from optimization, and ellipse passing through four foci of confocal/linked conics.\n**Hyperbola:** Standard equation from vertex–focus midpoint, eccentricity from conjugate axis & focal distance, angle subtended by latus rectum at the other focus, directrix-based eccentricity equations, parametric line-intersection locus, confocal ellipse–hyperbola relations, and focal triangle ΔPSS' area."
        ]
      }
    },

    // Phase 3 — Jan 6 to Jan 17, 2027 (NTA Shift Simulation)
    {
      id: "jee-mains-ptm-17",
      code: "PTM 17",
      num: 17,
      phase: 3,
      dateStr: "Wed, Jan 6, 2027",
      windowStr: "9:00 AM – 12:00 PM IST",
      startIso: "2027-01-06T09:00:00+05:30",
      endIso: "2027-01-06T12:00:00+05:30",
      tag: "Shift 1 Sim",
      route: "/test/jee-mains/ptm-17",
      hashRoute: "#/test/jee-mains/ptm-17",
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
      }
    },
    {
      id: "jee-mains-ptm-18",
      code: "PTM 18",
      num: 18,
      phase: 3,
      dateStr: "Sun, Jan 10, 2027",
      windowStr: "3:00 PM – 6:00 PM IST",
      startIso: "2027-01-10T15:00:00+05:30",
      endIso: "2027-01-10T18:00:00+05:30",
      tag: "Shift 2 Sim",
      route: "/test/jee-mains/ptm-18",
      hashRoute: "#/test/jee-mains/ptm-18"
    },
    {
      id: "jee-mains-ptm-19",
      code: "PTM 19",
      num: 19,
      phase: 3,
      dateStr: "Wed, Jan 13, 2027",
      windowStr: "9:00 AM – 12:00 PM IST",
      startIso: "2027-01-13T09:00:00+05:30",
      endIso: "2027-01-13T12:00:00+05:30",
      tag: "Shift 1 Sim",
      route: "/test/jee-mains/ptm-19",
      hashRoute: "#/test/jee-mains/ptm-19"
    },
    {
      id: "jee-mains-ptm-20",
      code: "PTM 20",
      num: 20,
      phase: 3,
      dateStr: "Sun, Jan 17, 2027",
      windowStr: "9:00 AM – 6:00 PM IST",
      startIso: "2027-01-17T09:00:00+05:30",
      endIso: "2027-01-17T18:00:00+05:30",
      tag: "Grand Finale",
      route: "/test/jee-mains/ptm-20",
      hashRoute: "#/test/jee-mains/ptm-20"
    }
  ];

  const FINAL_REVISION_CARD = {
    dateStr: "Jan 18 – Jan 20, 2027",
    title: "Final Formula Vault & Mental Rehearsal",
    description: "Formula sheets, inorganic tables, error logs & light revision before exam day.",
    route: "/resources",
    hashRoute: "#/resources"
  };

  const ASTRA_2027_SLOTS = Array.from({ length: 20 }, (_, i) => {
    const n = i + 1;
    const pad = String(n).padStart(2, '0');
    return {
      id: `astra-${pad}`,
      code: `FTM ${pad}`,
      num: n,
      series: "astra",
      examCategory: "jee-mains",
      examType: "JEE Mains",
      title: `ASTRA 2027 — Full Test ${pad}`,
      subtitle: "Full Syllabus · NTA 300-Mark Pattern",
      durationMinutes: 180,
      totalMarks: 300,
      totalQuestions: 75,
      marking: "+4 / -1",
      subjects: ["Physics (25 Qs)", "Chemistry (25 Qs)", "Mathematics (25 Qs)"],
      syllabusTag: "Full Syllabus — Physics, Chemistry & Mathematics (JEE Main Pattern)",
      tag: `Full Test ${pad}`,
      status: "coming_soon",
      isLive: false,
      isFree: true,
      route: `/test/jee-mains/astra-${pad}`,
      hashRoute: `#/test/jee-mains/astra-${pad}`
    };
  });

  const KARNA_2027_SLOTS = Array.from({ length: 20 }, (_, i) => {
    const n = i + 1;
    const pad = String(n).padStart(2, '0');
    return {
      id: `karna-${pad}`,
      code: `FTA ${pad}`,
      num: n,
      series: "karna",
      examCategory: "jee-advanced",
      examType: "JEE Advanced",
      title: `KARNA 2027 — Full Test ${pad}`,
      subtitle: "Full Syllabus · Paper 1 & Paper 2 · 3 Hrs Each · JEE Advanced Pattern",
      durationStr: "Paper 1 & Paper 2 · 3 Hrs Each",
      formatStr: "Full Syllabus · Paper 1 & Paper 2 · 3 Hrs Each · JEE Advanced Pattern",
      durationMinutes: 180,
      totalMarks: 360,
      marking: "Multi-Format Adv",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      syllabusTag: "Full Syllabus — Physics, Chemistry & Mathematics (JEE Advanced Pattern)",
      tag: `Full Test ${pad}`,
      status: "coming_soon",
      isLive: false,
      isFree: true,
      route: `/test/jee-advanced/karna-${pad}`,
      hashRoute: `#/test/jee-advanced/karna-${pad}`
    };
  });

  window.JEE_MAINS_2027_SCHEDULE = JEE_MAINS_2027_SCHEDULE;
  window.FINAL_REVISION_CARD = FINAL_REVISION_CARD;
  window.ASTRA_2027_SLOTS = ASTRA_2027_SLOTS;
  window.KARNA_2027_SLOTS = KARNA_2027_SLOTS;
})();
