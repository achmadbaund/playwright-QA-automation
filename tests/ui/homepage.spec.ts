import { expect, test } from "@playwright/test";
import { renderLoginDemoApp } from "../../utils/mock-app";

test.describe("Homepage - UI", () => {
  test("Homepage loads correctly", async ({ page }) => {
    await renderLoginDemoApp(page);

    await expect(page.locator(".login_logo")).toBeVisible();
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });
});
