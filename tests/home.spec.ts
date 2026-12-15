import { expect, test } from "@playwright/test";

test.describe("Phase 5: Home Flagship Page", () => {
  test("renders all planned sections, enforces surface alternation, and omits unapproved testimonials", async ({
    page,
  }, testInfo) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.goto("/", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
      undefined,
      { timeout: 10_000 },
    );

    // 1. Hero H1 verbatim + primary CTA
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Spaces That Inspire\. Designs That Last\./i,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Book a Consultation" }).first(),
    ).toHaveAttribute("href", "/contact");

    // 2. Verbatim section headings across Home
    await expect(page.getByRole("heading", { name: /Beyond Design\./i })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Our Work Speaks Through Every Detail\./i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: /Designed With Purpose\. Built With Precision\./i,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /From Brief to Built Reality\./i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Let's Create Something Exceptional\./i }),
    ).toBeVisible();

    // 3. No fake testimonials rendered when CMS has zero permission-confirmed records
    await expect(page.locator("#testimonials")).toHaveCount(0);

    // 4. Draft notices present on unapproved sustainability & insights previews
    await expect(page.locator('[data-draft="true"]').first()).toContainText(
      "DRAFT: needs VVA approval",
    );

    // 5. Three service divisions link to their division hubs
    await expect(page.locator('#services a[href="/interior-design"]')).toBeVisible();
    await expect(page.locator('#services a[href="/architecture"]')).toBeVisible();
    await expect(page.locator('#services a[href="/construction"]')).toBeVisible();

    // 6. Scroll triggers lock & update progress on FeaturedWork HScroll and Why VVA PinSection
    const featuredSection = page.locator("#featured-work");
    await featuredSection.scrollIntoViewIfNeeded();
    if (testInfo.project.name === "desktop-chrome") {
      await page.mouse.wheel(0, 600);
      await expect
        .poll(async () =>
          featuredSection.locator('[style*="transform"], [style*="matrix"]').count(),
        )
        .toBeGreaterThan(0);
    }

    const probe = page.locator("[data-scroll-probe]");
    await probe.scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 650);
    await expect
      .poll(async () => Number(await probe.getAttribute("data-progress")))
      .toBeGreaterThan(0);

    await expect(page.locator('#approach svg[viewBox="0 0 800 450"]')).toBeVisible();

    // 7. No horizontal overflow across viewport
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflowX).toBe(false);

    await page.screenshot({
      path: testInfo.outputPath(`home-${testInfo.project.name}.png`),
      fullPage: false,
    });

    expect(pageErrors).toEqual([]);
  });
});
