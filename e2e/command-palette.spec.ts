import { test, expect } from "@playwright/test";

test.describe("Command Palette", () => {
  test("opens with Cmd+K shortcut", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Meta+k");
    await expect(
      page.getByPlaceholder("Search pages and actions..."),
    ).toBeVisible({ timeout: 10_000 });
  });

  test("opens with Ctrl+K shortcut", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    await expect(
      page.getByPlaceholder("Search pages and actions..."),
    ).toBeVisible({ timeout: 10_000 });
  });

  test("shows navigation items when open", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Meta+k");

    const searchInput = page.getByPlaceholder("Search pages and actions...");
    await expect(searchInput).toBeVisible({ timeout: 10_000 });

    // Check the command list items (scoped to cmdk-group)
    const navigationGroup = page.locator('[cmdk-group]').filter({ hasText: /Navigation/ });
    await expect(navigationGroup.getByText("Dashboard")).toBeVisible();
    await expect(navigationGroup.getByText("Find Jobs")).toBeVisible();
    await expect(navigationGroup.getByText("Applications")).toBeVisible();
    await expect(navigationGroup.getByText("Profile")).toBeVisible();
  });

  test("shows action items when open", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Meta+k");
    await expect(
      page.getByPlaceholder("Search pages and actions..."),
    ).toBeVisible({ timeout: 10_000 });

    const actionsGroup = page.locator('[cmdk-group]').filter({ hasText: /Actions/ });
    await expect(actionsGroup.getByText(/Dark Mode|Light Mode/)).toBeVisible();
    await expect(actionsGroup.getByText("Sign Out")).toBeVisible();
  });

  test("closes on second Cmd+K press", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Meta+k");
    const searchInput = page.getByPlaceholder("Search pages and actions...");
    await expect(searchInput).toBeVisible({ timeout: 10_000 });

    // Press Cmd+K again to toggle close
    await page.keyboard.press("Meta+k");
    await expect(searchInput).not.toBeVisible({ timeout: 5_000 });
  });

  test("filters items when typing", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Meta+k");

    const searchInput = page.getByPlaceholder("Search pages and actions...");
    await expect(searchInput).toBeVisible({ timeout: 10_000 });
    await searchInput.fill("dash");

    const navigationGroup = page.locator('[cmdk-group]').filter({ hasText: /Navigation/ });
    await expect(navigationGroup.getByText("Dashboard")).toBeVisible();
  });

  test("shows 'No results' for unrecognized search", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Meta+k");

    const searchInput = page.getByPlaceholder("Search pages and actions...");
    await expect(searchInput).toBeVisible({ timeout: 10_000 });
    await searchInput.fill("zzzzzzzzz_not_exists");

    await expect(
      page.getByText("No results found for this search."),
    ).toBeVisible({ timeout: 5_000 });
  });
});
