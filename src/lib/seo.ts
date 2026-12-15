import type { Metadata } from "next";
import { BRAND_FACTS } from "@/lib/siteConfig";

const DEFAULT_FALLBACK_URL = "https://vvainteriors.in";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return DEFAULT_FALLBACK_URL;
  try {
    return new URL(configured).toString().replace(/\/$/, "");
  } catch {
    return DEFAULT_FALLBACK_URL;
  }
}

export function buildPageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const baseUrl = getSiteUrl();
  const canonicalUrl = `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BRAND_FACTS.name,
      title,
      description,
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
