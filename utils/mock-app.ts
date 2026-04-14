import { Page } from "@playwright/test";

export async function renderLoginDemoApp(page: Page) {
  await page.setContent(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Swag Labs Demo</title>
      </head>
      <body>
        <main>
          <h1 class="login_logo">Swag Labs</h1>
          <form id="login-form">
            <input id="username" placeholder="Username" />
            <input id="password" type="password" placeholder="Password" />
            <button type="submit">Login</button>
          </form>

          <p data-test="error" style="display:none; color:#b91c1c;">
            Epic sadface: Username and password do not match any user in this service
          </p>

          <h2 class="title" data-test="page-title" style="display:none;">Products</h2>
        </main>

        <script>
          const form = document.getElementById("login-form");
          const username = document.getElementById("username");
          const password = document.getElementById("password");
          const error = document.querySelector("[data-test='error']");
          const title = document.querySelector("[data-test='page-title']");

          form.addEventListener("submit", (event) => {
            event.preventDefault();

            if (
              username.value === "standard_user" &&
              password.value === "secret_sauce"
            ) {
              error.style.display = "none";
              title.style.display = "block";
            } else {
              title.style.display = "none";
              error.style.display = "block";
            }
          });
        </script>
      </body>
    </html>
  `);
}
