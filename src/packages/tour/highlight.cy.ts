import { test, expect } from '@playwright/test';

test.describe("Highlight", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./cypress/setup/index.html");
  });

  test("should highlight the target element", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should let user interact with the target element", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("interaction with the target element should be disabled when disabledInteraction is true", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should interaction with the target element the parent element has positive: relative", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should not be able to interaction with the target element the parent element has positive: relative and z-index", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should interaction with the target element the parent element has positive: absolute", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should not be able to interaction with the target element the parent element has positive: absolute and z-index", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should highlight a fixed element correctly", async ({ page }) => {
    await page.setViewportSize({ width: 550, height: 750 });

    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should highlight a fixed element correctly after scroll", async ({ page }) => {
    await page.setViewportSize({ width: 550, height: 750 });

    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should highlight a fixed parent element correctly after scroll", async ({ page }) => {
    await page.setViewportSize({ width: 550, height: 750 });

    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });
});
