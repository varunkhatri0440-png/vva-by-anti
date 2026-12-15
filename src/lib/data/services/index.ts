import { ARCHITECTURE_SUBPAGES } from "@/lib/data/services/architecture";
import { CONSTRUCTION_SUBPAGES } from "@/lib/data/services/construction";
import { INTERIOR_DESIGN_SUBPAGES } from "@/lib/data/services/interiorDesign";
import type {
  ServiceDivisionId,
  ServiceHubRecord,
  ServiceSubpageRecord,
} from "@/lib/data/services/types";
import { SERVICE_DIVISIONS } from "@/lib/siteConfig";

export type {
  ServiceDivisionId,
  ServiceFaqItem,
  ServiceHubRecord,
  ServiceSubpageRecord,
} from "@/lib/data/services/types";

function pickDivision(id: ServiceDivisionId) {
  const match = SERVICE_DIVISIONS.find((d) => d.id === id);
  if (!match) {
    throw new Error(`Missing division configuration for ${id}`);
  }
  return match;
}

const divInterior = pickDivision("interior-design");
const divArchitecture = pickDivision("architecture");
const divConstruction = pickDivision("construction");

export const SERVICE_HUBS: Record<ServiceDivisionId, ServiceHubRecord> = {
  "interior-design": {
    id: "interior-design",
    number: divInterior.number,
    title: divInterior.label,
    eyebrow: "Division 01 / Interior Design",
    summary: divInterior.summary,
    approachNote:
      "Every interior commission pairs spatial flow and custom millwork architecture with sensory warmth-resolved down to hinge sightlines and dimming scenes.",
    scopePoints: [
      "Measured space planning and circulation ergonomics across every room",
      "Bespoke cabinetry, wardrobe partitioning, and monolithic kitchen design",
      "Natural stone book-matching, low-VOC timber finishes, and textile layering",
      "Lighting layer design (ambient, accent, and warm night pathways)",
    ],
    faqs: [
      {
        question: "Do you handle turnkey fit-outs alongside interior design?",
        answer:
          "Yes. Clients may commission design documentation alone or appoint VVA for unified turnkey fit-out execution alongside site engineering.",
      },
      {
        question: "Are projects designed for cities across India?",
        answer:
          "Yes. VVA undertakes private residential and commercial interior commissions pan-India.",
      },
    ],
  },
  architecture: {
    id: "architecture",
    number: divArchitecture.number,
    title: divArchitecture.label,
    eyebrow: "Division 02 / Architecture",
    summary: divArchitecture.summary,
    approachNote:
      "We shape built form around Indian daylight, monsoon weathering, privacy gradients, and honest tectonic structure.",
    scopePoints: [
      "Site feasibility, solar orientation, and cross-ventilation analysis",
      "Schematic massing, 2D/3D spatial visualisation, and area efficiency studies",
      "Sanction coordination and dimensional Good for Construction (GFC) sets",
      "Integrated structural, PHE, HVAC, facade, and landscape alignment",
    ],
    faqs: [
      {
        question: "Does VVA integrate Vastu preferences when requested?",
        answer:
          "When requested in the architectural brief, directional alignments are coordinated with natural daylighting and passive cross-ventilation.",
      },
      {
        question: "Can Architecture commission proceed before appointing a builder?",
        answer:
          "Yes. Complete architectural and consultant documentation enables transparent tender evaluation or smooth handoff into VVA Construction.",
      },
    ],
  },
  construction: {
    id: "construction",
    number: divConstruction.number,
    title: divConstruction.label,
    eyebrow: "Division 03 / Construction",
    summary: divConstruction.summary,
    approachNote:
      "Disciplined structural supervision, documented stage checklists, and clear bill governance bridge paper design into built permanence.",
    scopePoints: [
      "Strict adherence to structural drawings, reinforcement checks, and concrete curing",
      "Integral cellar, sunken slab, and terrace waterproofing verification",
      "Plumb brickwork, services pressure testing, and concealed conduit protection",
      "Progressive quality audits and measurement-backed milestone tracking",
    ],
    faqs: [
      {
        question: "Do you quote fixed construction timelines or costs upfront online?",
        answer:
          "No. Accurate scheduling and costing depend on soil data, plot access, stamped structural drawings, and approved material specifications.",
      },
      {
        question: "Can VVA build from drawings prepared by another architect?",
        answer:
          "Yes, subject to receipt of stamped structural and architectural GFC packages and constructability review.",
      },
    ],
  },
};

const ALL_SUBPAGES: Record<ServiceDivisionId, readonly ServiceSubpageRecord[]> = {
  "interior-design": INTERIOR_DESIGN_SUBPAGES,
  architecture: ARCHITECTURE_SUBPAGES,
  construction: CONSTRUCTION_SUBPAGES,
};

export function getDivisionSubpages(
  divisionId: ServiceDivisionId,
): readonly ServiceSubpageRecord[] {
  return ALL_SUBPAGES[divisionId];
}

export function getServiceSubpage(
  divisionId: ServiceDivisionId,
  slug: string,
): ServiceSubpageRecord | undefined {
  return ALL_SUBPAGES[divisionId].find((item) => item.slug === slug);
}

export function getDivisionNavLinks(divisionId: ServiceDivisionId) {
  return SERVICE_DIVISIONS.find((d) => d.id === divisionId)?.subpages ?? [];
}
