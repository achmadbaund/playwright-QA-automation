import { expect, test } from "@playwright/test";
import { apiEndpoints } from "../../utils/test-data";

test.describe("Users API", () => {
  test("GET users API returns valid payload", async ({ request }) => {
    const response = await request.get(apiEndpoints.users);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty("email");
  });
});
