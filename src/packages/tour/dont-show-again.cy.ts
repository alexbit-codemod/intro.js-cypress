import { test, expect } from '@playwright/test';

test.describe("Don't show again checkbox", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./cypress/setup/index.html");
    await page.context().clearCookies();
  });

  test("should render the 'Dont show Again' checkbox", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should not display the tour if checkbox is clicked", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });
});
