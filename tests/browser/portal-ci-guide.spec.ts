import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("CI/CD guide exposes both source and visual reading modes", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/docs");
  await page
    .getByRole("link", { name: /CI\/CD 운영 기준/ })
    .first()
    .click();
  await expect(page.locator(".readable-document")).toBeVisible();
  await expect(page.locator(".ci-summary > div")).toHaveCount(3);
  await expect(page.locator(".ci-flow")).toHaveCount(3);
  // 목차 항목 수는 백엔드 문서가 바뀌면 달라지므로 고정하지 않고 두 읽기 모드가 같은지 본다.
  await expect(page.locator(".doc-toc-list a").first()).toBeVisible();
  const tocCount = await page.locator(".doc-toc-list a").count();
  expect(tocCount).toBeGreaterThanOrEqual(8);
  const anchors = await page
    .locator(".doc-toc-list a")
    .evaluateAll((links) =>
      links.map((link) => link.getAttribute("data-toc-target")!),
    );
  expect(
    await page.evaluate(
      (ids) => ids.every((id) => !!document.getElementById(id)),
      anchors,
    ),
  ).toBeTruthy();
  await page.locator("#tab-original").click();
  await expect(page.locator(".doc-toc-list a")).toHaveCount(tocCount);
  expect(
    await page.evaluate(
      (ids) => ids.every((id) => !!document.getElementById(id)),
      anchors,
    ),
  ).toBeTruthy();
  await page.locator("#tab-beginner").click();
  await expect(page.locator(".ci-summary")).toBeVisible();
  await page.locator(".doc-toc-list a").nth(2).click();
  await expect(page.locator(".doc-toc-list a").nth(2)).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.goto("/my-cheongyak/#/docs/ci-cd");
  await page.screenshot({ path: "test-results/ci-guide-light.png" });
  await page.locator("#theme-toggle-btn").click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.screenshot({ path: "test-results/ci-guide-dark.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/my-cheongyak/#/docs/ci-cd");
  await expect(page.locator(".doc-mobile-toc")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
  await page.screenshot({ path: "test-results/ci-guide-mobile.png" });
  const results = await new AxeBuilder({ page })
    .include(".doc-main")
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  expect(errors).toEqual([]);
});
