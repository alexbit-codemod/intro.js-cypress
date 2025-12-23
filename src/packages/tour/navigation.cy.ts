import { test, expect } from '@playwright/test';

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    // TODO: Migrate .then() - use locator.evaluate() or similar in Playwright;
  });

  test("should go to the next step", async ({ page }) => {
    page.locator(".introjs-tooltiptext").getByText("step one");
    cy.nextStep();
    page.locator(".introjs-tooltiptext").getByText("step two");
  });

  test("previous button should be disabled", async ({ page }) => {
    page.locator(".introjs-tooltiptext").getByText("step one");
    await expect(page.locator(".introjs-prevbutton")).toHaveClass(/introjs-disabled/);
    cy.prevStep();
    page.locator(".introjs-tooltiptext").getByText("step one");
  });

  test("should go to the previous step", async ({ page }) => {
    page.locator(".introjs-tooltiptext").getByText("step one");
    cy.nextStep();
    page.locator(".introjs-tooltiptext").getByText("step two");
    cy.prevStep();
    page.locator(".introjs-tooltiptext").getByText("step one");
  });

  test("should exit the tour after clicking on Done", async ({ page }) => {
    page.locator(".introjs-tooltiptext").getByText("step one");
    cy.nextStep();
    page.locator(".introjs-tooltiptext").getByText("step two");
    await expect(page.locator(".introjs-donebutton")).toBeAttached();
    await page.locator(".introjs-donebutton").click();
    await expect(page.locator(".introjs-showElement")).not.toBeAttached();
  });

  test("should close the tour after clicking on the exit button", async ({ page }) => {
    await expect(page.locator(".introjs-showElement")).toBeAttached();
    await page.locator(".introjs-skipbutton").click();
    await expect(page.locator(".introjs-showElement")).not.toBeAttached();
  });

  test("should navigate by clicking on the bullet items", async ({ page }) => {
    await expect(page.locator(".introjs-tooltiptext")).toContainText("step one");

    await page.locator(".introjs-bullets > ul > li:nth-child(1)").dispatchEvent('click');
    await expect(page.locator(".introjs-tooltiptext")).toContainText("step one");

    await page.locator(".introjs-bullets > ul > li:nth-child(2)").dispatchEvent('click');

    await expect(page.locator(".introjs-tooltiptext"))./* TODO: migrate '($el) => {
      expect($el.text().trim()).to.eq("step two");
    }' */ toPass();
  });
});
