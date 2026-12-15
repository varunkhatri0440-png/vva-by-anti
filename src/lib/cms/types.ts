export type ProjectCategory =
  "interior-design" | "architecture" | "construction" | "turnkey";

export interface CmsImageAsset {
  url: string;
  alt: string;
  caption?: string;
  usageRightsConfirmed: boolean;
}

export interface ProjectMaterialNote {
  name: string;
  application: string;
}

export interface CmsProject {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  propertyType: string;
  city: string;
  state?: string;
  areaDisplay?: string;
  year?: string;
  archived: boolean;
  featured: boolean;
  summary: string;
  clientBrief?: string;
  concept: string;
  scopeDelivered: readonly string[];
  heroImage: CmsImageAsset | null;
  gallery: readonly CmsImageAsset[];
  floorPlans: readonly CmsImageAsset[];
  materialsPalette: readonly ProjectMaterialNote[];
}

export interface CmsTestimonial {
  id: string;
  quote: string;
  authorLabel: string;
  projectType?: string;
  city?: string;
  permissionConfirmed: boolean;
}

export interface InsightSectionBlock {
  id: string;
  heading: string;
  body: string;
}

export interface CmsInsightArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  publishedAt: string;
  excerpt: string;
  coverImage: CmsImageAsset | null;
  sections: readonly InsightSectionBlock[];
}

export interface CmsCityPage {
  id: string;
  city: string;
  slug: string;
  genuinelyServed: boolean;
  headline: string;
  localContext: string;
  climaticConsiderations: string;
  serviceFocus: string;
  uniqueNarrative: string;
  faqs: readonly { question: string; answer: string }[];
}

export interface CmsTeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  bio: string;
  portrait: CmsImageAsset | null;
}

export interface CmsSiteSettings {
  phone?: string;
  email?: string;
  whatsappUrl?: string;
  officeAddress?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
}
