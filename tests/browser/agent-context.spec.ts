import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("context benchmark charts render accurate labels in both themes and widths", async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/blog/ai-agent-context-optimization");
  const visuals = page.locator("[data-context-visual]");
  await expect(visuals).toHaveCount(4);
  await expect(page.locator('[data-context-visual="ablation"]')).toContainText("36.2k");
  await expect(page.locator('[data-context-visual="progress"]')).toContainText("24.4k");
  await expect(page.locator('[data-context-visual="skills"]')).toContainText("73.6%");
  await expect(page.locator('[data-context-visual="input"]')).toContainText("+10.8%");
  await expect(page.locator('[data-context-visual="input"]')).toContainText("490,760");
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const dark of [false, true]) {
      await page.evaluate(value => document.documentElement.classList.toggle("dark", value), dark);
      for (const visual of await visuals.all()) {
        await expect(visual).toBeVisible();
        expect(await visual.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
        await visual.screenshot({ path: testInfo.outputPath((await visual.getAttribute("data-context-visual")) + "-" + width + "-" + (dark ? "dark" : "light") + ".png") });
      }
      const result = await new AxeBuilder({ page }).include("[data-context-visual]").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(result.violations.map(v => v.id + ": " + v.nodes.map(n => n.target.join(" ")).join(", "))).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});
