import type { ServiceSubpageRecord } from "@/lib/data/services/types";

export const ARCHITECTURE_SUBPAGES: readonly ServiceSubpageRecord[] = [
  {
    divisionId: "architecture",
    slug: "residential-architecture",
    title: "Residential Architecture",
    subtitle:
      "Independent homes, townhouses, and family estates shaped around climate, privacy gradients, and natural light.",
    overview:
      "Every private residence responds directly to its site orientation, monsoon wind direction, surrounding setback, and how the family gathers or retreats across generations.",
    idealFor: [
      "Urban residential plots building bespoke multi-storey family residences",
      "Peri-urban villa plots seeking courtyard-oriented passive cooling",
      "Families wanting interiors and architecture planned simultaneously",
    ],
    deliverables: [
      "Site climate analysis, solar path study, and setback zoning diagrams",
      "Conceptual architectural massing models and schematic floor plans",
      "Sanction drawing coordination and full construction-ready working drawings",
      "Structural, PHE, HVAC, and interior alignment throughout execution",
    ],
    coordinationFocus:
      "Resolving structural column grids alongside interior furnishing layouts early prevents exposed beams or awkward corner pillars inside key rooms.",
    faqs: [
      {
        question: "How do you account for Indian heat and monsoon conditions?",
        answer:
          "Deep recessed verandahs, shaded glazing ratios, solar chimney stairwells, and durable drip-mould stonework reduce thermal gain and weather exposure passively.",
      },
      {
        question: "Does VVA design both architectural shell and interior fit-out?",
        answer:
          "Yes. Integrated commissions unify structural massing, fenestration rhythm, lighting slots, and interior millwork under one design direction.",
      },
    ],
  },
  {
    divisionId: "architecture",
    slug: "commercial-architecture",
    title: "Commercial Architecture",
    subtitle:
      "Measured commercial buildings balancing clear structural bays, daytime daylighting, and operational efficiency.",
    overview:
      "Boutique commercial towers, corporate headquarters, and mixed-use retail shells thrive on flexible structural spans, generous floor-to-floor heights, and calm civic street presence.",
    idealFor: [
      "Standalone corporate offices and owner-occupied business headquarters",
      "High-street boutique retail buildings and curated showroom blocks",
      "Hospitality properties requiring distinct architectural arrival sequences",
    ],
    deliverables: [
      "Zoning study, core-to-facade depth analysis, and vertical circulation planning",
      "Architectural facade articulation, shading fins, and acoustic envelope specs",
      "Parking circulation, fire egress, and barrier-free accessibility integration",
      "Core-and-shell working drawings integrated with MEP shaft risers",
    ],
    coordinationFocus:
      "Clean utility core stacking, chiller plant screening, and service entry separation keep working facades uncluttered from street level.",
    faqs: [
      {
        question: "How is flexibility protected for future tenant or team changes?",
        answer:
          "Perimeter structural framing, demountable service paths, and centralised wet cores allow internal floors to adapt without structural alterations.",
      },
      {
        question: "Can architectural facades manage glare without looking mirror-sealed?",
        answer:
          "Yes. Louvres, perforated masonry screens, deep stone reveals, and double-glazed units filter western sun while maintaining human warmth.",
      },
    ],
  },
  {
    divisionId: "architecture",
    slug: "architectural-planning",
    title: "Architectural Planning",
    subtitle:
      "Feasibility, zoning analysis, FSI optimisation, and structured phasing before groundbreaking begins.",
    overview:
      "Sound buildings begin on paper well before excavation. Architectural planning studies parcel geometry, permissible development controls, soil constraints, and programme viability.",
    idealFor: [
      "Landowners evaluating buildable potential across residential or mixed plots",
      "Institutions or multi-family groups planning multi-phase site development",
      "Clients requiring structured spatial briefs before full GFC detailing",
    ],
    deliverables: [
      "Site constraint mapping, ingress/egress access, and slope evaluation",
      "Bubble zoning diagrams testing alternative massing configurations",
      "Area statements separating carpet, built-up, and circulation efficiency",
      "Consultant coordination brief for geotechnical and structural engineers",
    ],
    coordinationFocus:
      "Testing alternate footprints during schematic feasibility identifies dead corridors, awkward vehicular turns, and service pinch points early.",
    faqs: [
      {
        question: "Why separate architectural planning before locking elevations?",
        answer:
          "A building only succeeds when daylight, breeze, privacy, and functional flow work on plan; external form then grows naturally out of honest planning.",
      },
      {
        question: "Do you review Vastu principles when requested by clients?",
        answer:
          "Yes. When requested in the brief, zonal orientations are integrated harmoniously with passive daylighting, cross-ventilation, and proportion.",
      },
    ],
  },
  {
    divisionId: "architecture",
    slug: "2d-and-3d-design",
    title: "2D & 3D Design",
    subtitle:
      "Precise CAD documentation paired with calibrated spatial visualisation to eliminate site ambiguity.",
    overview:
      "Misunderstandings happen when drawings are abstract. Our 2D and 3D design workflow translates architectural plans into accurate proportion studies, daytime lighting renders, and section details.",
    idealFor: [
      "Clients wanting clear 3D volumetric foresight before approving execution drawings",
      "Complex double-height spaces, staircases, and custom ceiling transitions",
      "Project stakeholders aligning remotely across cities before site work starts",
    ],
    deliverables: [
      "Dimensioned architectural floor plans, reflected ceiling plans, and sections",
      "Massing models and eye-level interior/exterior spatial studies",
      "Material, light-temperature, and shadow-study views matching proposed specs",
      "Revision-controlled GFC drawing packages aligned with 3D model geometry",
    ],
    coordinationFocus:
      "Every 3D render we issue reflects real beam depths, window mullion sizes, and stone slab formats so the finished room honours the preview.",
    faqs: [
      {
        question: "Are 3D visuals kept aligned with structural and MEP reality?",
        answer:
          "Yes. Rather than decorative stage visuals, models incorporate actual ceiling heights, duct zones, and structural columns.",
      },
      {
        question: "When are working 2D drawings issued to site contractors?",
        answer:
          "Once design stages and material palettes are frozen, dimensioned Good for Construction (GFC) sheets are issued sequentially ahead of each trade.",
      },
    ],
  },
  {
    divisionId: "architecture",
    slug: "elevation-design",
    title: "Elevation Design",
    subtitle:
      "Restrained architectural facades built with deep reveals, honest materials, and weathered elegance.",
    overview:
      "An enduring facade avoids short-lived cladding trends. We compose exterior elevations around structural rhythm, window-to-wall balance, rainwater drip detailing, and exterior night illumination.",
    idealFor: [
      "New residential bungalows and villa compounds seeking calm street presence",
      "Commercial buildings requiring cohesive identity and solar glare control",
      "Existing structurally sound buildings undertaking an exterior architectural refresh",
    ],
    deliverables: [
      "Scaled north/south/east/west elevations and partial section details",
      "Cladding junction drawings showing mechanical fixing and expansion joints",
      "Parapet flashing, sill drip-grooves, and concealed AC ledge screening",
      "Exterior architectural facade lighting layouts preventing night glare",
    ],
    coordinationFocus:
      "Detailing water-shedding drips, masonry reveals, and clean AC condenser enclosures protects the facade from premature monsoon streaking.",
    faqs: [
      {
        question: "What exterior materials age well across Indian monsoons and heat?",
        answer:
          "Natural split-face or flamed granite, mineral lime plasters, architectural concrete, and thermally treated exterior metals or timber louvres.",
      },
      {
        question: "Can an existing structure receive a refined new elevation?",
        answer:
          "Subject to structural verification of slab cantilevers and wall loads, screen louvres, window frames, and plaster profiles can transform older shells.",
      },
    ],
  },
  {
    divisionId: "architecture",
    slug: "space-planning",
    title: "Space Planning",
    subtitle:
      "Intentional zoning, ergonomic clearances, and intuitive movement from arrival threshold to private rooms.",
    overview:
      "Square footage alone never makes a space feel generous. Space planning organises thresholds, vistas, acoustic buffers, and utility access so every square metre serves daily ease.",
    idealFor: [
      "Irregularly shaped plots or deep floor plates with dark central pockets",
      "Large residences separating public hosting wings from family quarters",
      "Multi-functional workplaces and hospitality layouts needing fluid flow",
    ],
    deliverables: [
      "Adjacency matrices and circulation flow diagrams",
      "Anthropometric furniture spacing and door-swing clearance audits",
      "Daylight penetration mapping and internal courtyard placement",
      "Zoning options comparing efficiency prior to architectural lock-in",
    ],
    coordinationFocus:
      "Eliminating wasted corridor area allows generous bedroom wardrobes, service lobbies, and serene visual views down major axes.",
    faqs: [
      {
        question: "How early should space planning occur relative to buying finishes?",
        answer:
          "Space planning comes first—locking doors, partitions, storage walls, and furniture clearances ensures material quantities are ordered accurately.",
      },
      {
        question: "Can space planning assist before purchasing or leasing a property?",
        answer:
          "Yes. Test-fit feasibility studies clarify whether an apartment shell or office floor genuinely supports your programme before commitment.",
      },
    ],
  },
  {
    divisionId: "architecture",
    slug: "landscape-design",
    title: "Landscape Design",
    subtitle:
      "Courtyards, native planting beds, permeable paving, and shaded outdoor rooms continuous with interior floors.",
    overview:
      "In warm Indian climates, verandahs, terraces, and landscaped courts are living rooms under the sky. Our landscape architecture choreographs shade canopies, drainage grading, and low-glare pathways.",
    idealFor: [
      "Bungalow gardens, central courtyards, and arrival forecourts",
      "Penthouse and duplex terrace gardens respecting slab waterproofing",
      "Hospitality courtyards and commercial entry plazas",
    ],
    deliverables: [
      "Softscape and hardscape site masterplans with finished ground levels",
      "Native and climate-adapted planting palettes balancing canopy and fragrance",
      "Root-barrier, drainage cell, and terrace planter waterproofing sections",
      "Stepping-stone paths, pergola framing, and warm pathway luminaire locations",
    ],
    coordinationFocus:
      "Integrating root barriers, rainwater percolation pits, and concealed drip lines beneath honed granite pavers keeps courtyards lush year-round.",
    faqs: [
      {
        question: "How are terrace gardens protected against long-term seepage?",
        answer:
          "Multi-layer waterproofing, protective screed slopes, geotextile filters, and raised drainage cells are specified prior to topsoil placement.",
      },
      {
        question: "Do you prioritise low-water regional plant species?",
        answer:
          "Yes. Regionally adapted trees and hardy groundcovers establish stronger root health and thrive naturally across seasonal heat cycles.",
      },
    ],
  },
] as const;
