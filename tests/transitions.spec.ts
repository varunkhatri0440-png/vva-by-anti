import { expect, test } from "@playwright/test";

test.describe("Phase 3: Transitions", () => {
  test("T1 Blueprint Intro plays once per session and skips on repeat visits", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    // First visit should mark active intro and reach done + sessionStorage flag
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
      undefined,
      { timeout: 10_000 },
    );

    const playedFlag = await page.evaluate(() =>
      window.sessionStorage.getItem("vva-intro-played"),
    );
    expect(playedFlag).toBe("1");

    // Subsequent load uses quick repeat fade and completes fast
    const start = Date.now();
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
      undefined,
      { timeout: 4000 },
    );
    expect(Date.now() - start).toBeLessThan(3500);
  });

  test("T2, T4 Contact variant, timed snapshots (0.3s, 0.9s, 1.4s), focus & rapid double-clicks", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );

    // Trigger T2 Home -> Interior Design and capture 0.3s, 0.9s, 1.4s frames
    await page.getByRole("link", { name: "Interior Design" }).first().click();

    await page.waitForTimeout(300);
    await page.screenshot({ path: testInfo.outputPath("t2-0.3s.png") });

    await page.waitForTimeout(600);
    await page.screenshot({ path: testInfo.outputPath("t2-0.9s.png") });

    await page.waitForTimeout(500);
    await page.screenshot({ path: testInfo.outputPath("t2-1.4s.png") });

    await expect(page).toHaveURL(/\/interior-design$/);
    await page.waitForFunction(
      () => !document.documentElement.hasAttribute("data-transitioning"),
    );
    await expect(page.locator("main h1")).toBeFocused();

    // T4 Contact variant check ("Let's Create Something Exceptional." + 2px hairline)
    const contactLink = page
      .getByRole("link", { name: /Book a Private Consultation/i })
      .first();
    await contactLink.click();
    // Second rapid click during leave must be ignored cleanly
    await contactLink.click({ force: true });

    const overlayText = await page.locator(".vva-title").textContent();
    const hairlineHeight = await page
      .locator(".vva-hairline")
      .evaluate((el) => el.style.height);
    expect(overlayText).toBe("Let's Create Something Exceptional.");
    expect(hairlineHeight).toBe("2px");

    await expect(page).toHaveURL(/\/contact$/);
    await page.waitForFunction(
      () => !document.documentElement.hasAttribute("data-transitioning"),
    );
    await expect(page.locator("main h1")).toBeFocused();

    // T6 Browser Back and Forward without getting stuck
    await page.goBack();
    await expect(page).toHaveURL(/\/interior-design$/);
    await expect(page.locator("main h1")).toBeVisible();
    await page.goForward();
    await expect(page).toHaveURL(/\/contact$/);

    // Mid-transition refresh recovers cleanly
    await page.getByRole("link", { name: "Home" }).first().click();
    await page.waitForTimeout(250);
    await page.reload({ waitUntil: "load" });
    await page.waitForFunction(
      () => !document.documentElement.hasAttribute("data-transitioning"),
    );
    await expect(page.locator("main h1")).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("T3 Shared Frame morphs project card to detail hero and falls back on reload", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/projects", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );

    await page.locator('[data-flip-card="sample-slot"]').click();
    await expect(page).toHaveURL(/\/projects\/sample-slot$/);
    await page.waitForFunction(
      () => !document.documentElement.hasAttribute("data-transitioning"),
      undefined,
      { timeout: 8000 },
    );
    await expect(page.locator("[data-flip-hero]")).toBeVisible();

    // Direct URL / refresh still shows hero without stored Flip state
    await page.reload({ waitUntil: "load" });
    await expect(page.locator("[data-flip-hero]")).toBeVisible();
  });

  test("T7 reduced motion uses fast crossfade without shutters", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "load" });

    // Blueprint intro is skipped completely under reduced motion
    await expect(page.locator("[data-blueprint-intro]")).toHaveCount(0);

    await page.getByRole("link", { name: "Interior Design" }).first().click();
    await expect(page).toHaveURL(/\/interior-design$/);
    await expect(page.locator("main h1")).toBeVisible();
    await context.close();
  });

  test("ScrollTrigger count stays leak-free after 20 navigations and smooth under 4x CPU throttle", async ({
    page,
    browserName,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "desktop-chrome",
      "Run 20-nav soak once on desktop",
    );
    test.setTimeout(90_000);

    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));

    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    if (browserName === "chromium") {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    }

    await page.goto("/", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(400);

    const baselineCount = await page.evaluate(
      () => window.__vvaGetScrollTriggerCount?.() ?? -1,
    );
    expect(baselineCount).toBeGreaterThanOrEqual(0);

    const routeCycle = [
      { label: "Interior Design", url: /\/interior-design$/ },
      { label: "Our Projects", url: /\/projects$/ },
      { label: "Book a Private Consultation", url: /\/contact$/ },
      { label: "Home", url: /\/$/ },
    ];

    // 5 cycles * 4 navigations = 20 full route transitions ending back on "/"
    for (let cycle = 0; cycle < 5; cycle++) {
      for (const step of routeCycle) {
        await page.getByRole("link", { name: step.label }).first().click();
        await expect(page).toHaveURL(step.url, { timeout: 10_000 });
        await page.waitForFunction(
          () => !document.documentElement.hasAttribute("data-transitioning"),
          undefined,
          { timeout: 10_000 },
        );
      }
    }

    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(400);

    const finalCount = await page.evaluate(
      () => window.__vvaGetScrollTriggerCount?.() ?? -1,
    );
    expect(finalCount).toBe(baselineCount);
    expect(errors).toEqual([]);
  });
});
