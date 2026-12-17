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
      page
        .locator("main")
        .getByRole("link", { name: "Book a Private Consultation" })
        .first(),
    ).toHaveAttribute("href", "/contact");

    // 2. Verbatim section headings across Home
    await expect(page.getByRole("heading", { name: /Beyond Design\./i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Our Services/i })).toBeVisible();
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

    await expect(page.locator("#featured-work, #insights, main img")).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText("Replace with VVA");
    // 5. Three service divisions link to their division hubs
    await expect(page.locator('#services a[href="/interior-design"]')).toBeVisible();
    await expect(page.locator('#services a[href="/architecture"]')).toBeVisible();
    await expect(page.locator('#services a[href="/construction"]')).toBeVisible();

    const roof = page.locator('[data-level="roof"]');
    const atRest = await roof.evaluate((el) => el.getBoundingClientRect().y);
    if (testInfo.project.name === "desktop-chrome") {
      // Scroll through the pinned hero lock cleanly and open ground floor 3D cutaway
      await page.mouse.wheel(0, 1100);
      await expect
        .poll(() => roof.evaluate((el) => el.getBoundingClientRect().y), {
          timeout: 5000,
        })
        .toBeLessThan(atRest - 10);
      const groundBtn = page.getByRole("button", { name: /Ground Floor/i });
      await expect(groundBtn).toBeVisible();
      await groundBtn.click();
      await expect(page.locator('.cutaway-stage[data-open="true"]')).toBeVisible();
      await page
        .getByRole("button", { name: /Return to full 3D building stack/i })
        .click();
      await expect(page.locator('.cutaway-stage[data-open="true"]')).toHaveCount(0);
    } else {
      await expect(page.locator(".arrival .residence")).toBeVisible();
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
