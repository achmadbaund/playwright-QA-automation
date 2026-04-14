import { Page } from "@playwright/test";
import { renderLoginDemoApp } from "../utils/mock-app";

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await renderLoginDemoApp(this.page);
  }

  async login(username: string, password: string) {
    await this.page.getByPlaceholder("Username").fill(username);
    await this.page.getByPlaceholder("Password").fill(password);
    await this.page.getByRole("button", { name: "Login" }).click();
  }

  get errorMessage() {
    return this.page.locator("[data-test='error']");
  }
}
