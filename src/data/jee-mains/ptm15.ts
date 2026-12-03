import { TestPaper } from '../testTypes';

export const jeeMainsPtm15Data: TestPaper = {
  id: "jee-mains-ptm-15",
  aliasId: "ptm-15",
  examCategory: "jee-mains",
  examType: "JEE Mains",
  code: "PTM 15",
  title: "JEE Mains 2027 Test Series — PTM 15",
  subtitle: "Rotational Motion I (Moment of Inertia, Torque & Rigid Body Equilibrium) | d- and f-Block Elements • Coordination Compounds | Straight Lines • Circles",
  status: "coming_soon",
  durationMinutes: 180,
  maxMarks: 300,
  totalQuestions: 75,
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
