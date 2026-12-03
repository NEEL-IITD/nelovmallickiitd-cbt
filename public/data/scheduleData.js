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
      hashRoute: "#/test/jee-mains/ptm-11"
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
      hashRoute: "#/test/jee-mains/ptm-12"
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
      hashRoute: "#/test/jee-mains/ptm-13"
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
      hashRoute: "#/test/jee-mains/ptm-14"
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
      hashRoute: "#/test/jee-mains/ptm-15"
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
      hashRoute: "#/test/jee-mains/ptm-16"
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
      hashRoute: "#/test/jee-mains/ptm-17"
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

  window.JEE_MAINS_2027_SCHEDULE = JEE_MAINS_2027_SCHEDULE;
  window.FINAL_REVISION_CARD = FINAL_REVISION_CARD;
})();
