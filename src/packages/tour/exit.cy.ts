import { test, expect } from '@playwright/test';

test.describe("Exit", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./cypress/setup/index.html");
  });

  test("should remove leftovers from the DOM", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should exit the tour after clicking on the skip icon", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should exit the tour after clicking on the overlay layer", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should not exit the tour after clicking on the tooltip layer", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });
});
