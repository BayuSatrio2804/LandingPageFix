import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => {
    const layer = document.querySelector<HTMLElement>("[data-transition-layer]");
    return !layer || layer.getBoundingClientRect().bottom <= 1;
  });
});

test("renders a fullscreen, overflow-safe journey with working booking", async ({ page }) => {
  const viewport = page.viewportSize();
  if (!viewport) throw new Error("Viewport is required");

  const stage = await page.locator("#hero > div").first().boundingBox();
  expect(Math.round(stage?.height ?? 0)).toBe(viewport.height);

  const overflow = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(overflow.scroll).toBe(overflow.client);

  await page.getByRole("button", { name: /book the flight/i }).click();
  const dialog = page.getByRole("dialog", { name: "Contact" });
  await expect(dialog).toBeVisible();
  await page.getByLabel("Name").fill("Avery Stone");
  await page.getByLabel("Email").fill("avery@example.com");
  await page.getByLabel("Phone").fill("+971 50 123 4567");
  await page.getByLabel("Arriving").fill("Dubai, UAE");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Submit booking inquiry" }).click();
  await expect(page.getByRole("heading", { name: "Inquiry received" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  const globe = page.locator(
    '[aria-label="Interactive global flight network"], img[alt="Global flight network"]',
  );
  await globe.first().scrollIntoViewIfNeeded();
  await expect(globe.first()).toBeVisible();

  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.locator("#contact")).toBeVisible();
});

test("matches the measured desktop section topology", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Desktop geometry contract");

  const geometry = await page.evaluate(() => {
    const top = (selector: string) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Missing ${selector}`);
      return element.getBoundingClientRect().top + window.scrollY;
    };

    return {
      hero: top("#hero"),
      flight: top("#flight"),
      benefits: top("#benefits"),
      data: top("#data"),
      global: top("#global"),
      contact: top("#contact"),
      documentHeight: document.documentElement.scrollHeight,
    };
  });

  const expected = {
    hero: 0,
    flight: 3600,
    benefits: 7200,
    data: 8100,
    global: 8196,
    contact: 10416,
    documentHeight: 10896,
  };

  for (const [key, value] of Object.entries(expected)) {
    expect(Math.abs(geometry[key as keyof typeof geometry] - value)).toBeLessThanOrEqual(2);
  }
});

test("compact navigation opens and closes", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) > 390, "Mobile viewport only");

  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog", { name: "Navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Navigation" })).toBeHidden();
});

test("reduced motion keeps all primary content readable", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Desktop reduced-motion audit");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();

  await expect(page.getByRole("heading", { name: "We are movement" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Fly anywhere", exact: true }),
  ).toBeAttached();
  await expect(page.locator('img[alt="Global flight network"]')).toBeAttached();
});
