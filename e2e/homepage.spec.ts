import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("loads with correct title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Morpho/);
  });

  test("displays hero heading", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByText(/Job hunting is hard/),
    ).toBeVisible({ timeout: 10_000 });
  });

  test("has skip-to-content link", async ({ page }) => {
    await page.goto("/");
    const skipLink = page.locator('a[href="#main"]');
    await expect(skipLink).toContainText("Skip to main content");
    await expect(skipLink).toHaveAttribute("href", "#main");
  });

  test("displays 'Start for free' button for unauthenticated users", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.locator('a[href="/login"]').filter({ hasText: /Start for free/i }).first(),
    ).toBeVisible();
  });

  test("'Start for free' navigates to login", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    // Navigate via direct DOM evaluation to bypass motion wrapper interception
    const navigated = await page.evaluate(() => {
      const link = document.querySelector('a[href="/login"]');
      if (!link) return false;
      (link as HTMLAnchorElement).click();
      return true;
    });
    expect(navigated).toBe(true);
    await page.waitForURL(/\/login/, { timeout: 15_000 });
  });

  test("'Get Started' navigates to login", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const navigated = await page.evaluate(() => {
      const links = document.querySelectorAll('a[href="/login"]');
      // Find the one with "Get Started" text
      for (const link of links) {
        if (link.textContent?.includes("Get Started")) {
          (link as HTMLAnchorElement).click();
          return true;
        }
      }
      return false;
    });
    expect(navigated).toBe(true);
    await page.waitForURL(/\/login/, { timeout: 15_000 });
  });

  test("displays dynamically-loaded sections", async ({ page }) => {
    await page.goto("/");

    // How It Works section
    await expect(
      page.getByText(/Manage Your Job Search With Ease/i),
    ).toBeVisible({ timeout: 10_000 });

    // Features section
    await expect(
      page.getByText(/Apply With More Confidence, Every Time/i),
    ).toBeVisible({ timeout: 10_000 });

    // CTA section
    await expect(
      page.getByText(/Your next job search can feel a lot less overwhelming/i),
    ).toBeVisible({ timeout: 10_000 });
  });

  test("displays footer with links", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("contentinfo"),
    ).toBeVisible({ timeout: 10_000 });

    const footer = page.getByRole("contentinfo");
    await expect(footer.getByText(/Privacy/i)).toBeVisible();
    await expect(footer.getByText(/Terms/i)).toBeVisible();
  });

  test("displays the Morpho logo", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByAltText("Morpho").first()).toBeVisible();
  });

  test.describe("mobile responsive", () => {
    test.use({ viewport: { width: 375, height: 812 } });

    test("homepage layout holds at 375px width", async ({ page }) => {
      await page.goto("/");
      await expect(
        page.getByText(/Job hunting is hard/),
      ).toBeVisible({ timeout: 15_000 });

      // BottomNav returns null on "/" so no fixed bottom nav should exist
      const bottomBars = page.locator("nav").filter({ has: page.locator('a[href="/dashboard"]') });
      await expect(bottomBars.filter({ hasText: /Home/i })).toHaveCount(0);
    });
  });
});
