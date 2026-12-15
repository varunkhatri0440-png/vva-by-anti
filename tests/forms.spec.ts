import { expect, test } from "@playwright/test";

test.describe("Phase 8: Consultation Forms & Enquiry API", () => {
  test("validates and submits Quick Consultation form cleanly", async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/contact", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );

    // Trigger client Zod validation errors on invalid phone/empty fields
    await page.fill("#quick-name", "Aarav Mehta");
    await page.fill("#quick-email", "aarav@example.com");
    await page.fill("#quick-phone", "123");
    await page.fill("#quick-city", "Ahmedabad");
    await page.fill(
      "#quick-message",
      "Planning interiors for a four-bedroom family residence.",
    );
    await page.getByRole("button", { name: "Request Consultation" }).click();

    await expect(page.locator("#quick-phone-error")).toContainText(/valid phone number/i);

    // Correct phone number & wait past minimum human fill threshold
    await page.fill("#quick-phone", "+91 98765 43210");
    await page.waitForTimeout(600);
    await page.getByRole("button", { name: "Request Consultation" }).click();

    const status = page.getByRole("status");
    await expect(status).toContainText("Consultation Request Received");
    await expect(status).toContainText(/VVA-/);
  });

  test("navigates Guided 3-step Project Brief flow and submits", async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("vva-intro-played", "1");
    });

    await page.goto("/contact", { waitUntil: "load" });
    await page.waitForFunction(
      () => document.documentElement.dataset.introState === "done",
    );

    await page.getByRole("tab", { name: "Guided Project Brief" }).click();
    await expect(page.getByText("Step 01 of 03")).toBeVisible();
    await page.getByRole("button", { name: /Continue to Site Context/i }).click();

    await expect(page.getByText("Step 02 of 03")).toBeVisible();
    await page.fill("#brief-city", "Bengaluru");
    await page.fill(
      "#brief-message",
      "Full architectural planning and turnkey interior design for a plotted home.",
    );
    await page.getByRole("button", { name: /Continue to Contact Details/i }).click();

    await expect(page.getByText("Step 03 of 03")).toBeVisible();
    await page.fill("#brief-name", "Meera Nair");
    await page.fill("#brief-email", "meera@example.com");
    await page.fill("#brief-phone", "9876543210");
    await page.waitForTimeout(600);
    await page.getByRole("button", { name: "Submit Project Brief" }).click();

    await expect(page.getByRole("status")).toContainText("Consultation Request Received");
  });

  test("enforces server Zod validation, honeypot, fill-time & IP rate limit on /api/enquiry", async ({
    request,
  }, testInfo) => {
    const uniqueOctet =
      (testInfo.project.name === "desktop-chrome" ? 10 : 120) +
      Math.floor(Math.random() * 80);
    const rateIp = `198.51.100.${uniqueOctet}`;

    const validBase = {
      formType: "quick",
      name: "Kiran Desai",
      email: "kiran@example.com",
      phone: "+91 98250 12345",
      city: "Vadodara",
      division: "architecture",
      message: "Looking for residential architecture consultation.",
      websiteUrl: "",
      startedAt: Date.now() - 5000,
    };

    // 1. Honeypot rejection
    const honeypotRes = await request.post("/api/enquiry", {
      headers: { "x-forwarded-for": `198.51.101.${uniqueOctet}` },
      data: { ...validBase, websiteUrl: "https://bot-link.invalid" },
    });
    expect(honeypotRes.status()).toBe(400);

    // 2. Minimum fill-time check (< 500ms)
    const fastRes = await request.post("/api/enquiry", {
      headers: { "x-forwarded-for": `198.51.102.${uniqueOctet}` },
      data: { ...validBase, startedAt: Date.now() },
    });
    expect(fastRes.status()).toBe(400);

    // 3. Invalid phone rejected
    const badPhoneRes = await request.post("/api/enquiry", {
      headers: { "x-forwarded-for": `198.51.103.${uniqueOctet}` },
      data: { ...validBase, phone: "0000" },
    });
    expect(badPhoneRes.status()).toBe(400);

    // 4. Rate limit kicks in after 5 requests from same IP
    for (let i = 0; i < 5; i++) {
      const okRes = await request.post("/api/enquiry", {
        headers: { "x-forwarded-for": rateIp },
        data: validBase,
      });
      expect(okRes.status()).toBe(200);
    }
    const blockedRes = await request.post("/api/enquiry", {
      headers: { "x-forwarded-for": rateIp },
      data: validBase,
    });
    expect(blockedRes.status()).toBe(429);
  });
});
