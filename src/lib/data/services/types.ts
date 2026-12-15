export type ServiceDivisionId = "interior-design" | "architecture" | "construction";

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceSubpageRecord {
  divisionId: ServiceDivisionId;
  slug: string;
  title: string;
  subtitle: string;
  overview: string;
  idealFor: readonly string[];
  deliverables: readonly string[];
  coordinationFocus: string;
  faqs: readonly ServiceFaqItem[];
}

export interface ServiceHubRecord {
  id: ServiceDivisionId;
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  approachNote: string;
  scopePoints: readonly string[];
  faqs: readonly ServiceFaqItem[];
}
