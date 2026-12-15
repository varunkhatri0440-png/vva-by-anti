import { getReadClient } from "@/lib/cms/client";
import {
  ACTIVE_CITIES_QUERY,
  CITY_BY_SLUG_QUERY,
  INSIGHT_BY_SLUG_QUERY,
  INSIGHTS_LIST_QUERY,
  PROJECT_BY_SLUG_QUERY,
  PROJECTS_LIST_QUERY,
  SITE_SETTINGS_QUERY,
  TEAM_MEMBERS_QUERY,
  TESTIMONIALS_QUERY,
} from "@/lib/cms/queries";
import type {
  CmsCityPage,
  CmsInsightArticle,
  CmsProject,
  CmsSiteSettings,
  CmsTeamMember,
  CmsTestimonial,
} from "@/lib/cms/types";

export async function getPublishedProjects(): Promise<CmsProject[]> {
  const client = getReadClient();
  if (!client) return [];
  try {
    const rows = await client.fetch<CmsProject[]>(PROJECTS_LIST_QUERY);
    return rows.filter(
      (p) =>
        !p.archived &&
        Array.isArray(p.gallery) &&
        p.gallery.some((img) => img.usageRightsConfirmed && Boolean(img.url)),
    );
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<CmsProject | null> {
  const client = getReadClient();
  if (!client) return null;
  try {
    const project = await client.fetch<CmsProject | null>(PROJECT_BY_SLUG_QUERY, {
      slug,
    });
    if (!project || project.archived) return null;
    const hasConfirmedImage = project.gallery?.some(
      (img) => img.usageRightsConfirmed && Boolean(img.url),
    );
    return hasConfirmedImage ? project : null;
  } catch {
    return null;
  }
}

export async function getConfirmedTestimonials(): Promise<CmsTestimonial[]> {
  const client = getReadClient();
  if (!client) return [];
  try {
    const rows = await client.fetch<CmsTestimonial[]>(TESTIMONIALS_QUERY);
    return rows.filter((t) => t.permissionConfirmed === true && Boolean(t.quote));
  } catch {
    return [];
  }
}

export async function getPublishedInsights(): Promise<CmsInsightArticle[]> {
  const client = getReadClient();
  if (!client) return [];
  try {
    return await client.fetch<CmsInsightArticle[]>(INSIGHTS_LIST_QUERY);
  } catch {
    return [];
  }
}

export async function getInsightBySlug(slug: string): Promise<CmsInsightArticle | null> {
  const client = getReadClient();
  if (!client) return null;
  try {
    return await client.fetch<CmsInsightArticle | null>(INSIGHT_BY_SLUG_QUERY, {
      slug,
    });
  } catch {
    return null;
  }
}

export async function getServedCities(): Promise<Array<{ slug: string; city: string }>> {
  const client = getReadClient();
  if (!client) return [];
  try {
    return await client.fetch<Array<{ slug: string; city: string }>>(ACTIVE_CITIES_QUERY);
  } catch {
    return [];
  }
}

export async function getCityPageBySlug(slug: string): Promise<CmsCityPage | null> {
  const client = getReadClient();
  if (!client) return null;
  try {
    const city = await client.fetch<CmsCityPage | null>(CITY_BY_SLUG_QUERY, {
      slug,
    });
    if (!city || !city.genuinelyServed) return null;
    if (
      !city.headline?.trim() ||
      !city.localContext?.trim() ||
      !city.climaticConsiderations?.trim() ||
      !city.uniqueNarrative?.trim()
    ) {
      return null;
    }
    return city;
  } catch {
    return null;
  }
}

export async function getTeamMembers(): Promise<CmsTeamMember[]> {
  const client = getReadClient();
  if (!client) return [];
  try {
    return await client.fetch<CmsTeamMember[]>(TEAM_MEMBERS_QUERY);
  } catch {
    return [];
  }
}

export async function getSiteSettings(): Promise<CmsSiteSettings | null> {
  const client = getReadClient();
  if (!client) return null;
  try {
    return await client.fetch<CmsSiteSettings | null>(SITE_SETTINGS_QUERY);
  } catch {
    return null;
  }
}
