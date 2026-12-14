import { expect, test } from "@playwright/test";

test.describe("Phase 2: Motion Engine", () => {
  test("excludes /dev/motion in default production mode and demos M1-M17 when enabled", async ({
    page,
  }, testInfo) => {
    const enabled = process.env.VVA_ENABLE_PLAYGROUND === "1";
    const response = await page.goto("/dev/motion", { waitUntil: "networkidle" });

    if (!enabled) {
      expect(response?.status()).toBe(404);
      return;
    }

    expect(response?.status()).toBe(200);

    // M1 SplitText splits lines cleanly and remains visible after resize
    const h1 = page.locator("h1[data-split]");
    await expect(h1).toBeVisible();
    await expect
      .poll(async () =>
        h1.evaluate((el) => Number.parseFloat(getComputedStyle(el).opacity)),
      )
      .toBe(1);

    const splitLineCountBefore = await h1.evaluate(
      (el) => el.querySelectorAll("div, span").length,
    );
    expect(splitLineCountBefore).toBeGreaterThan(0);

    // Resize triggers SplitText autoSplit without breaking visibility
    await page.setViewportSize({ width: 900, height: 900 });
    await page.waitForTimeout(300);
    await expect
      .poll(async () =>
        h1.evaluate((el) => Number.parseFloat(getComputedStyle(el).opacity)),
      )
      .toBe(1);

    // Scroll to M5 & M2/M6/M3 section and verify all batch cards pass top 85% and reveal
    await page.locator("[data-reveal]").last().scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 260);
    await expect
      .poll(
        async () =>
          page
            .locator("[data-reveal]")
            .evaluateAll((els) =>
              els.every((el) => Number.parseFloat(getComputedStyle(el).opacity) > 0.95),
            ),
        { timeout: 3000 },
      )
      .toBe(true);

    await page.screenshot({
      path: testInfo.outputPath(`motion-${testInfo.project.name}.png`),
      fullPage: true,
    });
  });
});
