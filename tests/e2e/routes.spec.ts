import { expect, test } from "@playwright/test";

test("shows consent banner and persists choice", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByLabel("Analytics consent")).toBeVisible();
  await page.getByRole("button", { name: "Accept analytics" }).click();
  await expect(page.getByLabel("Analytics consent")).toBeHidden();

  await page.reload();
  await expect(page.getByLabel("Analytics consent")).toBeHidden();
});

test("redirects signed-out users from /app to /sign-in", async ({ page }) => {
  await page.goto("/app");
  await expect(page).toHaveURL(/\/sign-in/);
});

test("all archived design routes remain accessible", async ({ page }) => {
  for (const route of ["/archive/1", "/archive/2", "/archive/3", "/archive/4", "/archive/5"] as const) {
    await page.goto(route);
    await expect(page.getByRole("link", { name: "Back to hub" })).toBeVisible();
  }
});
