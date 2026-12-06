import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("profile visuals render and controls work across themes and widths", async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/blog/ai-agent-profile-isolation");
  const architecture = page.locator('[data-agent-visual="architecture"]');
  const playground = page.locator('[data-agent-visual="playground"]');
  const benchmark = page.locator('[data-agent-visual="benchmark"]');
  await expect(architecture).toBeVisible();
  await expect(benchmark).toContainText("79,819");
  await expect(benchmark).toContainText("0.87%");
  const spring = playground.locator('[data-group="백엔드"]').first();
  const product = playground.locator('[data-group="제품"]').first();
  await expect(spring.getByText("노출", { exact: true })).toBeVisible();
  await expect(product.getByText("제한", { exact: true })).toBeVisible();
  await playground.getByText("Product", { exact: true }).click();
  await expect(spring.getByText("제한", { exact: true })).toBeVisible();
  await expect(product.getByText("노출", { exact: true })).toBeVisible();
  await playground.getByText("All", { exact: true }).click();
  await expect(spring.getByText("노출", { exact: true })).toBeVisible();
  await expect(product.getByText("노출", { exact: true })).toBeVisible();
  await playground.getByRole("radio", {name:"All",exact:true}).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(playground.getByRole("radio", {name:"Product",exact:true})).toBeChecked();
  await expect(spring.getByText("제한", { exact: true })).toBeVisible();
  for (const width of [1440, 390]) {
    await page.setViewportSize({width, height:900});
    for (const dark of [false, true]) {
      await page.evaluate(value => document.documentElement.classList.toggle("dark", value), dark);
      for (const visual of [architecture, playground, benchmark]) {
        await expect(visual).toBeVisible();
        expect(await visual.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
        await visual.screenshot({path:testInfo.outputPath((await visual.getAttribute("data-agent-visual")) + "-" + width + "-" + (dark ? "dark" : "light") + ".png")});
      }
      const result = await new AxeBuilder({page}).include("[data-agent-visual]").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
      expect(result.violations.map(v=>v.id + ": " + v.nodes.map(n=>n.target.join(" ")).join(", "))).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});
