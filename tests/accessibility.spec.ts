import { expect, test } from "@playwright/test";

const CORE_ROUTES = [
  "/",
  "/about",
  "/interior-design",
  "/interior-design/modular-kitchens",
  "/architecture",
  "/architecture/residential-architecture",
  "/construction",
  "/construction/turnkey-construction",
  "/projects",
  "/projects/sample-slot",
  "/process",
  "/sustainability",
  "/insights",
  "/insights/sample-article",
  "/contact",
  "/privacy-policy",
  "/terms",
] as const;

test.describe("Phase 10: Accessibility, Responsive Viewports & Route Sweep", () => {
  test("all public routes render single H1, landmark, skip-link, zero overflow, and zero errors", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(`${page.url()}: ${msg.text()}`);
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(`${page.url()}: ${err.message}`);
    });

    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    for (const route of CORE_ROUTES) {
      await page.goto(route, { waitUntil: "load" });
      await page.waitForFunction(
        () => document.documentElement.dataset.introState === "done",
      );

      // Single H1 inside main landmark
      const h1Count = await page.locator("main h1").count();
      expect(h1Count, `Expected exactly 1 <h1> on ${route}`).toBe(1);
      await expect(page.locator("main h1")).toBeVisible();

      // Skip link exists
      await expect(
        page.getByRole("link", { name: "Skip to main content" }),
      ).toHaveAttribute("href", "#main-content");

      // Zero horizontal overflow
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `Horizontal overflow detected on ${route}`).toBe(false);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("tablet breakpoint (768px) renders cleanly without horizontal overflow", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 768, height: 1024 },
    });
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    for (const route of ["/", "/interior-design", "/projects", "/contact"]) {
      await page.goto(route, { waitUntil: "load" });
      await expect(page.locator("main h1")).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `Tablet 768px overflow on ${route}`).toBe(false);
    }

    await context.close();
  });

  test("keyboard navigation reaches primary interactive controls with visible focus rings", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/contact", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );

    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();

    // Keyboard tab until an interactive control reaches focus with visible ring
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const activeTag = await page.evaluate(() => document.activeElement?.tagName);
      if (activeTag === "INPUT" || activeTag === "BUTTON" || activeTag === "A") {
        const outlineStyle = await page.evaluate(() =>
          document.activeElement
            ? getComputedStyle(document.activeElement).outlineStyle
            : "none",
        );
        if (outlineStyle !== "none") {
          expect(outlineStyle).not.toBe("none");
          return;
        }
      }
    }
    throw new Error(
      "Expected at least one keyboard-focused element with visible focus ring",
    );
  });
});
