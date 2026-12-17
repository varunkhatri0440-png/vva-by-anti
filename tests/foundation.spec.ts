import { expect, test } from "@playwright/test";

test.describe("Phase 1: Foundation", () => {
  test("renders SSR content cleanly, activates Lenis, and syncs ScrollTrigger", async ({
    page,
  }, testInfo) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.goto("/", { waitUntil: "load" });
    await page.waitForFunction(
      () =>
        document.documentElement.dataset.introState === "done" &&
        document.documentElement.dataset.lenisActive === "true",
      undefined,
      { timeout: 10_000 },
    );

    // Fonts & runtime motion bootstrap flags
    const flags = await page.evaluate(async () => {
      await document.fonts.ready;
      const root = document.documentElement;
      return {
        jsMotion: root.classList.contains("js-motion"),
        motionFailed: root.classList.contains("motion-failed"),
        motionReady: root.dataset.motionReady,
        lenisActive: root.dataset.lenisActive,
        overflowX: root.scrollWidth > window.innerWidth,
        scrollWidth: root.scrollWidth,
        innerWidth: window.innerWidth,
      };
    });

    expect(flags.jsMotion).toBe(true);
    expect(flags.motionFailed).toBe(false);
    expect(flags.motionReady).toBe("true");
    expect(flags.lenisActive).toBe("true");
    expect(flags.overflowX).toBe(false);

    // Brand and the server-rendered architectural drawing
    const h1 = page.getByRole("heading", { level: 1, name: /Spaces That Inspire/i });
    await expect(h1).toBeVisible();
    const h1Size = await h1.evaluate((el) =>
      Number.parseFloat(getComputedStyle(el).fontSize),
    );
    expect(h1Size).toBeGreaterThanOrEqual(44);
    await expect(page.locator(".residence [data-level]")).toHaveCount(3);
    await expect(page.locator("main img")).toHaveCount(0);

    // Scroll down with wheel/mouse and verify ScrollTrigger progress updates in sync
    const probe = page.locator("[data-scroll-probe]");
    await probe.scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 500);
    await expect
      .poll(async () => Number(await probe.getAttribute("data-progress")))
      .toBeGreaterThan(0);

    const progressAfterScroll = Number(await probe.getAttribute("data-progress"));
    expect(progressAfterScroll).toBeGreaterThan(0);

    // Skip link moves focus to #main-content on Tab + Enter
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();

    await page.screenshot({
      path: testInfo.outputPath(`phase1-${testInfo.project.name}.png`),
      fullPage: true,
    });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("prefers-reduced-motion disables Lenis and keeps content immediately visible", async ({
    browser,
  }, testInfo) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();

    await page.goto("/", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
      undefined,
      { timeout: 10_000 },
    );

    const state = await page.evaluate(() => {
      const root = document.documentElement;
      return {
        jsMotion: root.classList.contains("js-motion"),
        lenisActive: root.dataset.lenisActive,
        probeProgress: document
          .querySelector("[data-scroll-probe]")
          ?.getAttribute("data-progress"),
      };
    });

    expect(state.jsMotion).toBe(false);
    expect(state.lenisActive).toBe("false");
    expect(state.probeProgress).toBe("100");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    await page.screenshot({
      path: testInfo.outputPath("phase1-reduced-motion.png"),
      fullPage: true,
    });
    await context.close();
  });

  test("renders complete readable content with JavaScript disabled", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "domcontentloaded" });

    await expect(page.locator("main").getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      page
        .locator("main")
        .getByText(/Design Beyond Spaces/i)
        .first(),
    ).toBeVisible();
    await expect(page.locator(".arrival .residence")).toBeVisible();
    await expect(page.locator(".model-switch")).toBeHidden();
    await expect(page.locator(".division-track article")).toHaveCount(3);

    await context.close();
  });
});
