import type { MetadataRoute } from "next";
import {
  getPublishedInsights,
  getPublishedProjects,
  getServedCities,
} from "@/lib/cms/repository";
import { getSiteUrl } from "@/lib/seo";
import { SERVICE_DIVISIONS } from "@/lib/siteConfig";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const staticPaths = [
    "/",
    "/about",
    "/interior-design",
    "/architecture",
    "/construction",
    "/projects",
    "/process",
    "/sustainability",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  const serviceSubpaths = SERVICE_DIVISIONS.flatMap((div) =>
    div.subpages.map((sub) => sub.href),
  );

  const [projects, insights, servedCities] = await Promise.all([
    getPublishedProjects(),
    getPublishedInsights(),
    getServedCities(),
  ]);

  const dynamicPaths = [
    ...projects.map((p) => `/projects/${p.slug}`),
    ...insights.map((a) => `/insights/${a.slug}`),
    ...servedCities.map((c) => `/locations/${c.slug}`),
  ];

  const allPaths = [...new Set([...staticPaths, ...serviceSubpaths, ...dynamicPaths])];

  return allPaths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : serviceSubpaths.includes(path) ? 0.8 : 0.7,
  }));
}
