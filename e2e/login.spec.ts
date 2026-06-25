import { test, expect } from "@playwright/test";

test.describe("Login Page", () => {
  test("displays login page with heading", async ({ page }) => {
    await page.goto("/login");
    await expect(
      page.getByText(/Sign in and let the agent/i),
    ).toBeVisible({ timeout: 10_000 });
  });

  test("displays Google OAuth button", async ({ page }) => {
    await page.goto("/login");
    await expect(
      page.getByRole("button", { name: /Continue with Google/i }),
    ).toBeVisible();
  });

  test("displays GitHub OAuth button", async ({ page }) => {
    await page.goto("/login");
    await expect(
      page.getByRole("button", { name: /Continue with GitHub/i }),
    ).toBeVisible();
  });

  test('displays "OAuth secured by InsForge" badge', async ({ page }) => {
    await page.goto("/login");
    await expect(
      page.getByText("OAuth secured by InsForge"),
    ).toBeVisible();
  });

  test("Google OAuth form has correct action", async ({ page }) => {
    await page.goto("/login");
    const googleForm = page.locator('form[action="/api/auth/oauth/google"]');
    await expect(googleForm).toBeVisible();
  });

  test("GitHub OAuth form has correct action", async ({ page }) => {
    await page.goto("/login");
    const githubForm = page.locator('form[action="/api/auth/oauth/github"]');
    await expect(githubForm).toBeVisible();
  });

  test("displays Morpho logo", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByAltText("Morpho").first()).toBeVisible();
  });

  test("renders the 'Welcome to' text with logo", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByText("Welcome to")).toBeVisible();
  });

  test("has skip-to-content link", async ({ page }) => {
    await page.goto("/login");
    const skipLink = page.locator('a[href="#main"]');
    await expect(skipLink).toContainText("Skip to main content");
    await expect(skipLink).toHaveAttribute("href", "#main");
  });

  test.describe("error states", () => {
    test("shows callback error message", async ({ page }) => {
      await page.goto("/login?error=callback");
      await expect(
        page.getByText(/could not finish signing you in/i),
      ).toBeVisible();
    });

    test("shows oauth error message", async ({ page }) => {
      await page.goto("/login?error=oauth");
      await expect(
        page.getByText(/could not start that sign-in method/i),
      ).toBeVisible();
    });

    test("shows provider error message", async ({ page }) => {
      await page.goto("/login?error=provider");
      await expect(
        page.getByText(/that sign-in method is not available/i),
      ).toBeVisible();
    });

    test("does not show error message without error param", async ({ page }) => {
      await page.goto("/login");
      await expect(
        page.getByText(/could not finish signing you in/i),
      ).not.toBeVisible();
    });
  });

  test.describe("mobile responsive", () => {
    test.use({ viewport: { width: 375, height: 812 } });

    test("login page layout holds at 375px", async ({ page }) => {
      await page.goto("/login");
      await expect(
        page.getByText(/Sign in and let the agent/i),
      ).toBeVisible({ timeout: 10_000 });
      await expect(
        page.getByRole("button", { name: /Continue with Google/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: /Continue with GitHub/i }),
      ).toBeVisible();
    });
  });
});
