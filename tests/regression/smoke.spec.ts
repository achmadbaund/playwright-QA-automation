import { expect, test } from "@playwright/test";
import { renderLoginDemoApp } from "../../utils/mock-app";

test.describe("Smoke Regression", () => {
  test("Login page essentials are visible", async ({ page }) => {
    await renderLoginDemoApp(page);

    await expect(page.locator("body")).toBeVisible();
    await expect(page.getByText("Swag Labs")).toBeVisible();
    await expect(page.getByPlaceholder("Username")).toBeVisible();
  });
});
