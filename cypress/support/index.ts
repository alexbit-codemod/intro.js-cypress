import { test, expect } from '@playwright/test';

/// <reference types="./index.d.ts" />

import { addCompareSnapshotCommand } from "cypress-visual-regression/dist/command";

addCompareSnapshotCommand({
  capture: "fullPage",
  errorThreshold: 0.09,
});

Cypress.Commands.add("nextStep", () => {
  await page.locator(".introjs-nextbutton").click();
});

Cypress.Commands.add("prevStep", () => {
  await page.locator(".introjs-prevbutton").click();
});

Cypress.on("window:before:load", (win) => {
  const htmlNode = win.document.querySelector("html");
  const node = win.document.createElement("style");
  node.innerHTML = "html { scroll-behavior: inherit !important; }";
  htmlNode?.appendChild(node);
});

import "cypress-real-events/support";
