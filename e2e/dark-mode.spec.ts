import { test, expect } from "@playwright/test";

test.describe("Dark Mode", () => {
  test("can toggle dark mode via console", async ({ page }) => {
    await page.goto("/");
    // Default should be light - check html doesn't have class="dark"
    const hasDarkBefore = await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    );
    expect(hasDarkBefore).toBe(false);

    // Toggle dark mode
    await page.evaluate(() => {
      document.documentElement.classList.add("dark");
    });

    const hasDarkAfter = await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    );
    expect(hasDarkAfter).toBe(true);
  });

  test("dark mode changes background color", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      document.documentElement.classList.add("dark");
    });

    // The body should not be white in dark mode
    const bodyBg = await page.locator("body").evaluate((el) =>
      window.getComputedStyle(el).backgroundColor,
    );
    expect(bodyBg).not.toBe("rgb(255, 255, 255)");
    // Should be a darker color (not pure black, might be rgb(15, 23, 42) for bg-background)
    expect(bodyBg).not.toBe("rgb(0, 0, 0)");
  });

  test("can toggle back to light mode", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Wait for html element to be available and add dark class
    await page.waitForSelector("html");
    const initialClass = await page.evaluate(() => document.documentElement.className);

    // Add dark class
    await page.evaluate(() => document.documentElement.classList.add("dark"));
    const hasDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    );
    expect(hasDark).toBe(true);

    // Remove dark class
    await page.evaluate(() => document.documentElement.classList.remove("dark"));
    const hasDarkAfter = await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    );
    expect(hasDarkAfter).toBe(false);
  });
});
