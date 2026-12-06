import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("context benchmark charts render accurate labels in both themes and widths", async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/blog/ai-agent-context-optimization");
  const diagram = page.locator("figure.architecture");
  await expect(diagram).toHaveCount(1);
  await expect(diagram.locator("svg")).toBeVisible({ timeout: 15000 });
  await expect(diagram.locator("details, pre")).toHaveCount(0);
  await expect(diagram).not.toContainText("flowchart TD");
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

test("diagram loading and error fallback never display Mermaid source", async ({ page }) => {
  await page.route("**/_next/static/chunks/**", route => route.abort());
  await page.goto("/blog/ai-agent-context-optimization");
  const diagram = page.locator("figure.architecture");
  await expect(diagram).toBeVisible();
  await expect(diagram).not.toContainText("flowchart TD");
  await expect(diagram.locator("details, pre")).toHaveCount(0);
  await expect(diagram).toContainText("새 세션에는 전역 지침과 도구 발견 정보가 포함되며");
});
