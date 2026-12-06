import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("project diagram hover highlights only the title and preserves selection", async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const slug of ["my-cheongyak", "nemo", "aimong", "replynoti"]) {
    await page.goto("/projects/" + slug);
    const flow = page.locator(".project-flow");
    const node = flow.locator(".fixed-diagram-node").last();
    const initial = flow.locator(".fixed-diagram-node").first();
    const title = node.locator("strong");
    const subtitle = node.locator("small");
    for (const dark of [false, true]) {
      await page.mouse.move(0, 0);
      await page.evaluate(value => document.documentElement.classList.toggle("dark", value), dark);
      await initial.click();
      await page.mouse.move(0, 0);
      await expect(node).toHaveAttribute("aria-pressed", "false");
      const base = await node.evaluate(el => getComputedStyle(el).backgroundColor);
      const subtitleColor = await subtitle.evaluate(el => getComputedStyle(el).color);
      const border = await node.evaluate(el => getComputedStyle(el).borderTopColor);
      const box = await node.boundingBox();
      await node.hover();
      expect(await node.evaluate(el => getComputedStyle(el).backgroundColor)).toBe(base);
      expect(await node.evaluate(el => getComputedStyle(el).borderTopColor)).not.toBe(border);
      expect(await subtitle.evaluate(el => getComputedStyle(el).color)).toBe(subtitleColor);
      expect(await title.evaluate(el => getComputedStyle(el).backgroundColor)).not.toBe("rgba(0, 0, 0, 0)");
      expect(await node.boundingBox()).toEqual(box);
      await expect(initial).toHaveAttribute("aria-pressed", "true");
      await expect(node).toHaveAttribute("aria-pressed", "false");
      if (slug === "my-cheongyak") {
        await flow.screenshot({ path: testInfo.outputPath(dark ? "hover-dark.png" : "hover-light.png") });
        const result = await new AxeBuilder({ page }).include(".project-flow").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        expect(result.violations.map(v => v.id)).toEqual([]);
      }
      await node.click();
      await expect(node).toHaveAttribute("aria-pressed", "true");
      await expect(flow.locator("figcaption strong")).toHaveText(await title.innerText());
      const hoveredSelected = await node.evaluate(el => getComputedStyle(el).backgroundColor);
      await page.mouse.move(0, 0);
      expect(await node.evaluate(el => getComputedStyle(el).backgroundColor)).toBe(hoveredSelected);
      expect(hoveredSelected).not.toBe(base);
      await initial.focus();
      await page.keyboard.press("Enter");
      await expect(initial).toHaveAttribute("aria-pressed", "true");
    }
  }
  expect(errors).toEqual([]);
});
