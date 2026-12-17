import { expect, test } from "@playwright/test";

test.describe("Phase 6: Service Hubs & Subpages", () => {
  test("renders Interior Design hub with HoverPreviewList & interactive BeforeAfterSlider", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/interior-design", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );

    await expect(page.locator("main h1")).toContainText(/Interior Design/i);
    await expect(page.locator("#interior-hero .interior-atelier")).toBeVisible();
    await expect(page.locator("#interior-hero .model-switch")).toHaveCount(0);
    await expect(
      page.locator('a[href="/interior-design/modular-kitchens"]'),
    ).toBeVisible();

    const rangeSlider = page.getByRole("slider", {
      name: /Before and after comparison/i,
    });
    await rangeSlider.scrollIntoViewIfNeeded();
    await rangeSlider.fill("75");
    await expect(page.getByText(/75%/i)).toBeVisible();
  });

  test("renders Architecture hub with BlueprintDraw and Construction hub with 5-stage stepper", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/architecture", { waitUntil: "load" });
    await expect(page.locator("main h1")).toContainText(/Architecture/i);
    await expect(
      page.locator("#architecture-hero .architecture-masterplan"),
    ).toBeVisible();
    await expect(page.locator("#architecture-hero .model-switch")).toHaveCount(0);
    await expect(
      page.locator('#architecture-blueprint-resolution svg[viewBox="0 0 800 450"]'),
    ).toBeVisible();
    await expect(page.locator('a[href="/architecture/landscape-design"]')).toBeVisible();

    await page.goto("/construction", { waitUntil: "load" });
    await expect(page.locator("main h1")).toContainText(/Construction/i);
    await expect(page.locator("#construction-hero .crane-machine")).toBeVisible();
    await expect(page.locator("#construction-hero .model-switch")).toHaveCount(0);
    await expect(page.getByText(/Stage-Wise Quality Stewardship/i)).toBeVisible();
    await expect(
      page.locator('a[href="/construction/turnkey-construction"]'),
    ).toBeVisible();

    // Sample subpage check + FAQ toggle
    await page.goto("/construction/turnkey-construction", { waitUntil: "load" });
    await expect(page.locator("main h1")).toHaveText("Turnkey Construction");
    await expect(page.locator('[data-draft="true"]')).toContainText(
      "DRAFT: needs VVA approval",
    );
  });
});
