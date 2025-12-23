import { test, expect } from '@playwright/test';

test.describe("ProgressBar", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./cypress/setup/index.html");
  });

  test("should match the popup", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });
});
