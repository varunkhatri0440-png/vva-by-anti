import type { CmsSiteSettings } from "@/lib/cms/types";
import { getSiteUrl } from "@/lib/seo";
import { BRAND_FACTS } from "@/lib/siteConfig";

export function buildOrganizationSchema(settings?: CmsSiteSettings | null) {
  const siteUrl = getSiteUrl();
  const sameAs = [settings?.instagramUrl, settings?.linkedinUrl].filter(
    (u): u is string => Boolean(u && u.trim()),
  );

  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ArchitectureFirm", "HomeAndConstructionBusiness"],
    name: BRAND_FACTS.name,
    description: BRAND_FACTS.brandLine,
    url: siteUrl,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };

  if (settings?.phone?.trim()) org.telephone = settings.phone.trim();
  if (settings?.email?.trim()) org.email = settings.email.trim();
  if (settings?.officeAddress?.trim()) {
    org.address = {
      "@type": "PostalAddress",
      streetAddress: settings.officeAddress.trim(),
      addressCountry: "IN",
    };
  }
  if (sameAs.length > 0) org.sameAs = sameAs;

  return org;
}

export function buildServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${siteUrl}${path}`,
    areaServed: "India",
    provider: {
      "@type": "Organization",
      name: BRAND_FACTS.name,
      url: siteUrl,
    },
  };
}

export function buildFaqSchema(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleSchema({
  headline,
  description,
  path,
  datePublished,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    datePublished,
    mainEntityOfPage: `${siteUrl}${path}`,
    author: {
      "@type": "Organization",
      name: BRAND_FACTS.name,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND_FACTS.name,
    },
  };
}
