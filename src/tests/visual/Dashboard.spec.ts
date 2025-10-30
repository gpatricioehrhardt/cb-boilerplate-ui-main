import { test, expect } from "@playwright/test";

test("Dashboard @visual", async ({ page, viewport, isMobile }) => {
  await page.goto("/dashboard");
  const screenshotName = `dashboard-${viewport?.width}x${viewport?.height}${isMobile ? "-mobile" : ""}.png`;
  await expect(page).toHaveScreenshot(screenshotName);
});
