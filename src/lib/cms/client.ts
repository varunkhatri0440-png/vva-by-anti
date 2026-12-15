import { createClient, type SanityClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

const projectId = process.env.CMS_PROJECT_ID?.trim() ?? "";
const dataset = process.env.CMS_DATASET?.trim() || "production";
const readToken = process.env.CMS_READ_TOKEN?.trim() || undefined;
const writeToken = process.env.CMS_WRITE_TOKEN?.trim() || undefined;

export function isCmsConfigured(): boolean {
  return Boolean(
    projectId && /^[a-z0-9-]+$/.test(projectId) && projectId !== "vva-unconfigured",
  );
}

let cachedReadClient: SanityClient | null = null;

export function getReadClient(): SanityClient | null {
  if (!isCmsConfigured()) return null;
  if (!cachedReadClient) {
    cachedReadClient = createClient({
      projectId,
      dataset,
      apiVersion: "2025-02-19",
      useCdn: !readToken,
      token: readToken,
      perspective: "published",
    });
  }
  return cachedReadClient;
}

export function getWriteClient(): SanityClient | null {
  if (!isCmsConfigured() || !writeToken) return null;
  return createClient({
    projectId,
    dataset,
    apiVersion: "2025-02-19",
    useCdn: false,
    token: writeToken,
  });
}

export function buildCmsImageUrl(source: unknown, width = 1600): string | null {
  if (!isCmsConfigured() || !source) return null;
  const builder = createImageUrlBuilder({ projectId, dataset });
  return builder.image(source).auto("format").width(width).fit("max").url();
}
