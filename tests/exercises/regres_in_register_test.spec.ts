// projekt/tests/exercises/regres_in_register_test.spec.ts

import { test, expect } from "@playwright/test";

test("Cvičení: posílání API", async ({ page }) => {
  const response = await page.request.post("https://reqres.in/api/register", {
    headers: {
      "Accept-Encoding": "gzip, deflate, br",
      "x-api-key": "reqres-free-v1",
    },
    data: {
      email: "eve.holt@reqres.in",
      password: "pistol",
    },
  });

  // Kontrola, že request proběhl OK
  expect(response.ok()).toBeTruthy();

  // Vypsání response body do konzole
  const body = await response.json();
  console.log("Response body:", body);

  // Příklad ověření, že obsahuje token
  expect(body).toHaveProperty("token");
});
