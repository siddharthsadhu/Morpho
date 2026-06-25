import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("navbar logo links to homepage", async ({ page }) => {
    await page.goto("/login");
    const logo = page.getByAltText("Morpho").first();
    await expect(logo).toBeVisible();
    await logo.click();
    await expect(page).toHaveURL("/");
  });

  test("has working skip-to-content link", async ({ page }) => {
    await page.goto("/");
    const skipLink = page.locator('a[href="#main"]');
    await expect(skipLink).toContainText("Skip to main content");
    await expect(skipLink).toHaveAttribute("href", "#main");
  });

  test("displays current year in footer", async ({ page }) => {
    await page.goto("/");
    const currentYear = new Date().getFullYear().toString();
    await expect(page.getByText(currentYear)).toBeVisible({ timeout: 10_000 });
  });

  test("login page has navbar with logo", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByAltText("Morpho").first()).toBeVisible();
  });

  test.describe("mobile navigation", () => {
    test.use({ viewport: { width: 375, height: 812 } });

    test("homepage has no bottom nav (unauthenticated)", async ({ page }) => {
      await page.goto("/");
      // BottomNav returns null on "/" - check no element with combined fixed + bottom-0 classes
      const bottomBars = page.locator('[class*="fixed"]').filter({
        has: page.locator('[class*="bottom-0"]'),
      });
      await expect(bottomBars).toHaveCount(0);
    });

    test("login page has no bottom nav (unauthenticated)", async ({ page }) => {
      await page.goto("/login");
      const bottomBars = page.locator('[class*="fixed"]').filter({
        has: page.locator('[class*="bottom-0"]'),
      });
      await expect(bottomBars).toHaveCount(0);
    });
  });
});
