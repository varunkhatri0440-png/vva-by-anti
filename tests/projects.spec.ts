import { expect, test } from "@playwright/test";

test("the unpublished portfolio routes visitors to matching services and remembers the division", async ({
  page,
}) => {
  await page.goto("/projects");
  await expect(page.locator("main h1")).toHaveText("Our Projects");
  const panel = page.locator(".finder");
  const matches = panel.locator(".finder-list a:visible");
  await expect(panel.getByRole("button", { name: "Homes" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  for (const type of ["Commercial", "Renovation", "Turnkey"]) {
    await panel.getByRole("button", { name: type }).click();
    await expect(matches.first()).toContainText(type);
  }
  await panel.getByRole("link", { name: /Turnkey Construction/ }).click();
  await expect(page).toHaveURL(/construction\/turnkey-construction$/);
  await expect(page.locator("main h1")).toBeFocused();
  await page.getByRole("link", { name: "Book a Private Consultation" }).click();
  await expect(page.locator("#quick-division")).toHaveValue("construction");
  await page.getByRole("tab", { name: "Guided Project Brief" }).click();
  await expect(page.locator("#brief-division")).toHaveValue("construction");
});

test("stage navigation works without a scroll trap", async ({ page }, info) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 8 }),
  );
  await page.goto("/process");
  const link = page.getByRole("link", { name: /Costing/ });
  await link.click();
  await expect(page.locator("#stage-05 h2")).toBeInViewport();
  if (info.project.name === "desktop-chrome")
    await expect(link).toHaveAttribute("aria-current", "step");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".process-guide nav")).toHaveCSS("position", "static");
  await expect(page.locator(".process-guide article")).toHaveCount(8);
});
