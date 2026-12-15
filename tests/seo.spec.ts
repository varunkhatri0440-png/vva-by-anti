import { expect, test } from "@playwright/test";

test.describe("Phase 9: SEO, Structured Data, Locations & Consent Mode", () => {
  test("publishes valid sitemap.xml & robots.txt excluding dev routes", async ({
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("Disallow: /api/");
    expect(robotsTxt).toContain("Disallow: /dev/");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const xml = await sitemapRes.text();
    expect(xml).toContain("/interior-design/residential-interiors</loc>");
    expect(xml).toContain("/architecture/architectural-planning</loc>");
    expect(xml).toContain("/construction/turnkey-construction</loc>");
    expect(xml).not.toContain("/dev/motion");
    expect(xml).not.toContain("/api/");
    expect(xml).not.toContain("/locations/");
  });

  test("returns 404 for unserved city routes (zero doorway pages)", async ({
    request,
  }) => {
    const res = await request.get("/locations/ahmedabad");
    expect(res.status()).toBe(404);
  });

  test("outputs JSON-LD schemas & Consent Mode v2 default-denied bootstrap", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/", { waitUntil: "load" });
    const homeLd = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(homeLd.some((t) => t.includes("ArchitectureFirm"))).toBe(true);

    const dataLayerSnapshot = await page.evaluate(() => window.dataLayer ?? []);
    expect(JSON.stringify(dataLayerSnapshot)).toContain('"analytics_storage":"denied"');

    await page.goto("/interior-design", { waitUntil: "load" });
    const serviceLd = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(serviceLd.some((t) => t.includes('"Service"'))).toBe(true);
    expect(serviceLd.some((t) => t.includes('"FAQPage"'))).toBe(true);
    expect(serviceLd.some((t) => t.includes('"BreadcrumbList"'))).toBe(true);
  });
});
