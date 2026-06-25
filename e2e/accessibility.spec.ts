import { test, expect } from "@playwright/test";

test.describe("Accessibility", () => {
  test("skip-to-content link is present", async ({ page }) => {
    await page.goto("/");
    const skipLink = page.locator('a[href="#main"]');
    await expect(skipLink).toContainText("Skip to main content");
    await expect(skipLink).toHaveAttribute("href", "#main");
  });

  test("all images have alt text", async ({ page }) => {
    await page.goto("/");
    const images = page.locator("img");
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute("alt");
      // Images can have empty alt (decorative) but not missing alt
      expect(alt).not.toBeNull();
    }
  });

  test("login page has proper heading hierarchy", async ({ page }) => {
    await page.goto("/login");
    const heading = page.locator("h1");
    await expect(heading).toBeVisible();
    await expect(heading).toContainText(/Sign in/i);
  });

  test("homepage has proper heading hierarchy", async ({ page }) => {
    await page.goto("/");
    const h1 = page.locator("h1");
    await expect(h1).toBeVisible();

    const h2s = page.locator("h2");
    const h2Count = await h2s.count();
    expect(h2Count).toBeGreaterThanOrEqual(2);
  });
});
