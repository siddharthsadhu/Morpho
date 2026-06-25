import { test, expect } from "@playwright/test";

test.describe("Authentication Flows", () => {
  test("unauthenticated access to /find-jobs redirects to /login", async ({ page }) => {
    await page.goto("/find-jobs");
    await expect(page).toHaveURL(/\/login/);
  });

  test("unauthenticated access to /dashboard redirects to /login", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login/);
  });

  test("unauthenticated access to /applications redirects to /login", async ({ page }) => {
    await page.goto("/applications");
    await expect(page).toHaveURL(/\/login/);
  });

  test("unauthenticated access to /profile redirects to /login", async ({ page }) => {
    await page.goto("/profile");
    await expect(page).toHaveURL(/\/login/);
  });

  test("unauthenticated access to job details redirects to /login", async ({ page }) => {
    await page.goto("/find-jobs/some-job-id");
    await expect(page).toHaveURL(/\/login/);
  });
});
