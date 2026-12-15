import { expect, test } from "@playwright/test";

test.describe("Phase 7: Projects Catalogue & Case Study", () => {
  test("filters project slots cleanly and opens shared-frame case study", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/projects", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );

    await expect(page.locator("main h1")).toHaveText("Our Projects");

    // Initially all 4 category slots appear
    await expect(page.locator("[data-flip-item]")).toHaveCount(4);

    // Filter to Architecture -> narrows visible items smoothly via Flip
    await page.getByRole("tab", { name: "Architecture" }).click();
    await expect(page.locator("[data-flip-item]")).toHaveCount(1);

    // Reset to All Commissions
    await page.getByRole("tab", { name: "All Commissions" }).click();
    await expect(page.locator("[data-flip-item]")).toHaveCount(4);

    // T3 Shared Frame transition to case study
    await page.locator('[data-flip-card="sample-slot"]').click();
    await expect(page).toHaveURL(/\/projects\/sample-slot$/);
    await page.waitForFunction(
      () => !document.documentElement.hasAttribute("data-transitioning"),
      undefined,
      { timeout: 8000 },
    );
    await expect(page.locator("[data-flip-hero]")).toBeVisible();
    await expect(page.getByText("Materials & Palette")).toBeVisible();
    await expect(page.locator('[data-draft="true"]')).toContainText(
      "DRAFT: needs VVA approval",
    );
  });
});
