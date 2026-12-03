import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  "/",
  "/docs",
  "/guides/getting-started",
  "/reference/components",
  "/changelog",
  "/404",
] as const;

for (const theme of ["light", "dark"] as const) {
  for (const path of ROUTES) {
    test(`${theme}: ${path} has no serious/critical axe violations`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.emulateMedia({ colorScheme: theme });
      await page.addInitScript(
        (value) => localStorage.setItem("vanduo-theme-preference", value),
        theme,
      );
      await page.goto(path, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const blocking = results.violations.filter((v) =>
        ["serious", "critical"].includes(v.impact ?? ""),
      );
      expect(blocking).toEqual([]);
    });
  }
}

test("sidebar mode switch and global search modal work", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/guides/getting-started", { waitUntil: "networkidle" });
  const toggle = page.locator(".doc-water-toggle");
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator(".doc-nav-link", { hasText: "Components Example" })).toBeVisible();

  await page.locator(".vd-site-dock-search").click();
  const input = page.locator(".vd-global-search-input");
  await expect(input).toBeVisible();
  await input.fill("Getting Started");
  await expect(page.locator(".vd-global-search-result").first()).toBeVisible();
});
