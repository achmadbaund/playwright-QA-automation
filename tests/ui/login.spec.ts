import { expect, test } from "@playwright/test";
import { LoginPage } from "../../pages/login.page";
import { users } from "../../utils/test-data";

test.describe("Login - UI", () => {
  test("User login success", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(users.valid.email, users.valid.password);

    await expect(page.locator("[data-test='page-title']")).toHaveText("Products");
  });

  test("Login fails with wrong password", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(users.invalid.email, users.invalid.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      "Username and password do not match"
    );
  });
});
