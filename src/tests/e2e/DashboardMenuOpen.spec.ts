import { test, expect } from "@playwright/test";

test("Menu items visibility @e2e", async ({ page }) => {
  await page.goto("/dashboard");
  await page.locator("button[aria-label='Open menu']").click();
  await page.locator("ul[role='menu']").waitFor({ state: "visible", timeout: 5000 });
  await expect(page.getByRole("button", { name: "Profile" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Logout" })).toBeVisible();
});
