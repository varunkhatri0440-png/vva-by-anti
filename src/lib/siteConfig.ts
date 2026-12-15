export const BRAND_FACTS = {
  name: "VVA Interiors & Architects",
  shortName: "VVA",
  descriptor: "Interiors & Architects",
  tagline: "Design Beyond Spaces. Build Beyond Expectations.",
  brandLine: "Creating Timeless Spaces Through Design, Architecture & Construction.",
  positioning: "Premium luxury brand, pan-India",
  primaryCta: "Book a Private Consultation",
  shortCta: "Book a Consultation",
} as const;

export interface NavServiceLink {
  label: string;
  href: string;
  slug: string;
}

export interface NavDivision {
  id: "interior-design" | "architecture" | "construction";
  number: string;
  label: string;
  href: string;
  summary: string;
  subpages: readonly NavServiceLink[];
}

export const SERVICE_DIVISIONS: readonly NavDivision[] = [
  {
    id: "interior-design",
    number: "01",
    label: "Interior Design",
    href: "/interior-design",
    summary:
      "Thoughtfully crafted interiors that balance luxury, comfort and functionality.",
    subpages: [
      {
        label: "Residential Interiors",
        slug: "residential-interiors",
        href: "/interior-design/residential-interiors",
      },
      {
        label: "Luxury Villas & Bungalows",
        slug: "luxury-villas-and-bungalows",
        href: "/interior-design/luxury-villas-and-bungalows",
      },
      {
        label: "Apartment Interiors",
        slug: "apartment-interiors",
        href: "/interior-design/apartment-interiors",
      },
      {
        label: "Modular Kitchens",
        slug: "modular-kitchens",
        href: "/interior-design/modular-kitchens",
      },
      {
        label: "Bedroom & Living Spaces",
        slug: "bedroom-and-living-spaces",
        href: "/interior-design/bedroom-and-living-spaces",
      },
      {
        label: "Commercial & Office Interiors",
        slug: "commercial-and-office-interiors",
        href: "/interior-design/commercial-and-office-interiors",
      },
      {
        label: "Retail & Hospitality Interiors",
        slug: "retail-and-hospitality-interiors",
        href: "/interior-design/retail-and-hospitality-interiors",
      },
      {
        label: "Renovation & Turnkey Interiors",
        slug: "renovation-and-turnkey-interiors",
        href: "/interior-design/renovation-and-turnkey-interiors",
      },
    ],
  },
  {
    id: "architecture",
    number: "02",
    label: "Architecture",
    href: "/architecture",
    summary:
      "Distinctive architectural solutions shaped around your vision, space and lifestyle.",
    subpages: [
      {
        label: "Residential Architecture",
        slug: "residential-architecture",
        href: "/architecture/residential-architecture",
      },
      {
        label: "Commercial Architecture",
        slug: "commercial-architecture",
        href: "/architecture/commercial-architecture",
      },
      {
        label: "Architectural Planning",
        slug: "architectural-planning",
        href: "/architecture/architectural-planning",
      },
      {
        label: "2D & 3D Design",
        slug: "2d-and-3d-design",
        href: "/architecture/2d-and-3d-design",
      },
      {
        label: "Elevation Design",
        slug: "elevation-design",
        href: "/architecture/elevation-design",
      },
      {
        label: "Space Planning",
        slug: "space-planning",
        href: "/architecture/space-planning",
      },
      {
        label: "Landscape Design",
        slug: "landscape-design",
        href: "/architecture/landscape-design",
      },
    ],
  },
  {
    id: "construction",
    number: "03",
    label: "Construction",
    href: "/construction",
    summary:
      "Quality-driven construction and project execution with attention to every detail.",
    subpages: [
      {
        label: "Luxury Home Construction",
        slug: "luxury-home-construction",
        href: "/construction/luxury-home-construction",
      },
      {
        label: "Bungalow Construction",
        slug: "bungalow-construction",
        href: "/construction/bungalow-construction",
      },
      {
        label: "Residential Projects",
        slug: "residential-projects",
        href: "/construction/residential-projects",
      },
      {
        label: "Commercial Construction",
        slug: "commercial-construction",
        href: "/construction/commercial-construction",
      },
      {
        label: "Turnkey Construction",
        slug: "turnkey-construction",
        href: "/construction/turnkey-construction",
      },
      {
        label: "Renovation & Civil Works",
        slug: "renovation-and-civil-works",
        href: "/construction/renovation-and-civil-works",
      },
      {
        label: "Project Management",
        slug: "project-management",
        href: "/construction/project-management",
      },
    ],
  },
] as const;

export const MENU_PAGES = [
  { number: "01", label: "Home", href: "/", slot: "menu-home" },
  { number: "02", label: "About", href: "/about", slot: "menu-about" },
  {
    number: "03",
    label: "Interior Design",
    href: "/interior-design",
    slot: "menu-interior-design",
  },
  {
    number: "04",
    label: "Architecture",
    href: "/architecture",
    slot: "menu-architecture",
  },
  {
    number: "05",
    label: "Construction",
    href: "/construction",
    slot: "menu-construction",
  },
  {
    number: "06",
    label: "Our Projects",
    href: "/projects",
    slot: "menu-projects",
  },
  {
    number: "07",
    label: "Our Process",
    href: "/process",
    slot: "menu-process",
  },
  {
    number: "08",
    label: "Sustainability",
    href: "/sustainability",
    slot: "menu-sustainability",
  },
  {
    number: "09",
    label: "Insights",
    href: "/insights",
    slot: "menu-insights",
  },
  {
    number: "10",
    label: "Contact",
    href: "/contact",
    slot: "menu-contact",
  },
] as const;

export const NEXT_CHAPTER_MAP: Record<
  string,
  { eyebrow: string; title: string; href: string }
> = {
  "/about": {
    eyebrow: "Next Chapter",
    title: "Interior Design",
    href: "/interior-design",
  },
  "/interior-design": {
    eyebrow: "Next Chapter",
    title: "Architecture",
    href: "/architecture",
  },
  "/architecture": {
    eyebrow: "Next Chapter",
    title: "Construction",
    href: "/construction",
  },
  "/construction": {
    eyebrow: "Next Chapter",
    title: "Our Projects",
    href: "/projects",
  },
  "/projects": {
    eyebrow: "Next Chapter",
    title: "Our Process",
    href: "/process",
  },
  "/process": {
    eyebrow: "Next Chapter",
    title: "Sustainability",
    href: "/sustainability",
  },
  "/sustainability": {
    eyebrow: "Next Chapter",
    title: "Insights",
    href: "/insights",
  },
  "/insights": {
    eyebrow: "Next Chapter",
    title: "Let's Create Something Exceptional.",
    href: "/contact",
  },
};

export interface ContactDetails {
  phoneDisplay: string;
  phoneHref: string | null;
  whatsappHref: string | null;
  emailDisplay: string;
  emailHref: string | null;
  officeAddress: string;
  mapHref: string | null;
  isDraft: boolean;
}

/**
 * Fallback contact metadata before VVA populates live Sanity Site Settings.
 * Keeps explicit DRAFT labels and avoids inventing fake phone numbers or addresses.
 */
export const DEFAULT_CONTACT_DETAILS: ContactDetails = {
  phoneDisplay: "DRAFT: VVA phone number pending",
  phoneHref: null,
  whatsappHref: null,
  emailDisplay: "DRAFT: VVA enquiry email pending",
  emailHref: null,
  officeAddress: "DRAFT: VVA studio address pending",
  mapHref: null,
  isDraft: true,
};

export const CANDIDATE_CITIES = [
  "Ahmedabad",
  "Vadodara",
  "Surat",
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Pune",
] as const;
