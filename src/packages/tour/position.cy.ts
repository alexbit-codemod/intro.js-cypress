import { test, expect } from '@playwright/test';

test.describe("Intro.js tooltip position with scrollable container", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./cypress/setup/index.html");

    // scrollable container and target element
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("scrolls and ensures tooltip is correctly positioned near target", async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 0));

    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });
});
