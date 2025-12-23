import { test, expect } from '@playwright/test';

test.describe("Modal", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./cypress/setup/index.html");
  });

  test("should match the popup", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should set the position", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should update the modal after refresh(true)", async ({ page }) => {
    // TODO: Migrate page.then() - use locator.evaluate() or similar in Playwright;
  });

  test("should apply tooltipClass from step configuration over tour tooltipClass", async ({ page }) => {
    // TODO: Migrate .then() - use locator.evaluate() or similar in Playwright;
  });
});
