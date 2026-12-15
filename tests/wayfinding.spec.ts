import { expect, test } from "@playwright/test";

test("service tour tracks scroll, keyboard focus and live motion preferences", async ({
  page,
}, info) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 8 }),
  );
  await page.goto("/");
  const tour = page.locator(".division-tour");
  const meter = page.locator("#why-vva [data-step-number]");
  const cards = tour.locator("article");
  await expect(cards).toHaveCount(3);
  if (info.project.name === "desktop-chrome") {
    await expect(tour).toHaveAttribute("data-pinned", "true");
    const tab = tour.getByRole("button", { name: "Architecture" });
    await tab.click();
    await expect(tab).toHaveAttribute("aria-pressed", "true");
    await expect(cards.nth(1)).toBeInViewport({ ratio: 0.95 });
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(cards.first().locator("h3 a")).toBeFocused();
    await expect(cards.first()).toBeInViewport({ ratio: 0.95 });
    for (const index of [2, 4, 1]) {
      await page
        .locator("#why-vva [data-pin-step]")
        .nth(index)
        .evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect(meter).toHaveText(String(index + 1).padStart(2, "0"));
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
  }
  await expect(tour).not.toHaveAttribute("data-pinned", "true");
  await expect(tour.locator(".division-track")).toHaveCSS("transform", "none");
  await expect(meter).toBeHidden();
  for (const card of await cards.all()) {
    await card.scrollIntoViewIfNeeded();
    await expect(card).toBeInViewport();
  }
});

test("each division opens with its own transition and restores reading focus", async ({
  page,
}, info) => {
  test.skip(
    info.project.name !== "desktop-chrome",
    "Uses the expanded primary navigation",
  );
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("console", (msg) => {
    if (msg.text().includes("Invalid property scrollTrigger")) problems.push(msg.text());
  });
  await page.goto("/");
  await page.waitForFunction(
    () => document.documentElement.dataset.motionReady === "true",
  );
  for (const [path, cut] of [
    ["interior-design", "interior"],
    ["architecture", "architecture"],
    ["construction", "construction"],
  ] as const) {
    await page.locator('header a[href="/' + path + '"]').click();
    await expect(page.locator("html")).toHaveAttribute("data-cut", cut);
    await expect(page).toHaveURL(new RegExp("/" + path + "$"));
    await expect(page.locator("html")).not.toHaveAttribute("data-transitioning", "true");
    await expect(page.locator("main h1")).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  }
  expect(problems).toEqual([]);
});
