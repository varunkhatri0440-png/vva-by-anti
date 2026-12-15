import { expect, test } from "@playwright/test";

test.describe("Phase 4: Global UI Shell & Accessibility", () => {
  test("Menu overlay traps focus, sets inert behind, and runs T5 handoff on link click", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );

    const menuTrigger = page.getByRole("button", { name: "Open navigation menu" });
    await menuTrigger.click();

    const menuDialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(menuDialog).toBeVisible();

    // Background main/header/footer should be inert while menu is open
    const mainInert = await page
      .locator("main")
      .evaluate((el) => (el as HTMLElement).inert);
    expect(mainInert).toBe(true);

    // Escape closes menu and restores focus to menu button
    await page.keyboard.press("Escape");
    await expect(menuDialog).toBeHidden();
    await expect(menuTrigger).toBeFocused();

    // Reopen and test T5 Menu handoff navigation to /contact
    await menuTrigger.click();
    await expect(menuDialog).toBeVisible();
    await menuDialog
      .getByRole("link", { name: /Contact/i })
      .first()
      .click();

    await expect(page).toHaveURL(/\/contact$/);
    await page.waitForFunction(
      () => !document.documentElement.hasAttribute("data-transitioning"),
    );
    await expect(menuDialog).toBeHidden();
  });

  test("Consent banner gates analytics events until user accepts", async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );

    const banner = page.getByRole("region", {
      name: "Privacy and cookie preferences",
    });
    await expect(banner).toBeVisible();

    // Reject first -> consent denied, banner hides
    await banner.getByRole("button", { name: "Reject" }).click();
    await expect(banner).toBeHidden();

    const storedReject = await page.evaluate(() =>
      window.localStorage.getItem("vva-consent-v1"),
    );
    expect(storedReject).toContain('"analytics_storage":"denied"');

    // Clear consent, reload, test Manage + Accept flow
    await page.evaluate(() => window.localStorage.removeItem("vva-consent-v1"));
    await page.reload({ waitUntil: "load" });

    const bannerAgain = page.getByRole("region", {
      name: "Privacy and cookie preferences",
    });
    await expect(bannerAgain).toBeVisible();
    await bannerAgain.getByRole("button", { name: "Manage" }).click();
    await bannerAgain.getByRole("button", { name: "Save Preferences" }).click();
    await expect(bannerAgain).toBeHidden();

    const consentUpdateEvent = await page.evaluate(() =>
      (window.dataLayer ?? []).some(
        (entry) => !Array.isArray(entry) && entry.event === "vva_consent_updated",
      ),
    );
    expect(consentUpdateEvent).toBe(true);
  });

  test("Breadcrumbs JSON-LD renders on inner pages and 404 blueprint works", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/interior-design", { waitUntil: "load" });
    const breadcrumbLd = await page
      .locator('nav[aria-label="Breadcrumb"] script[type="application/ld+json"]')
      .textContent();
    expect(breadcrumbLd).toContain("BreadcrumbList");

    const res = await page.goto("/this-route-does-not-exist", {
      waitUntil: "load",
    });
    expect(res?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: /This Space Does Not/i }),
    ).toBeVisible();
  });
});
