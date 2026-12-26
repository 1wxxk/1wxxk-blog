import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("full-text search", async ({ page }) => {
  await page.goto("/blog");
  await page.getByRole("searchbox").fill("영속성 컨텍스트");
  await expect(page.locator(".article-list > *")).toHaveCount(0);
  await page.getByRole("link", { name: "전체 본문 검색" }).click();
  await expect(page).toHaveURL(/\/search$/);
  await page
    .getByRole("searchbox", { name: "글·학습·프로젝트 본문 검색" })
    .fill("영속성 컨텍스트");
  await page.getByRole("button", { name: "검색", exact: true }).click();
  await expect(page.locator(".full-search-hit a").first()).toHaveAttribute(
    "href",
    "/blog/jpa-n-plus-one",
  );
});
test("fixed architecture and mobile", async ({ page }) => {
  for (const slug of ["my-cheongyak", "nemo", "aimong", "replynoti"]) {
    await page.goto("/projects/" + slug);
    await expect(
      page.locator(".project-flow .fixed-diagram-node").first(),
    ).toBeVisible();
    await expect(page.locator(".react-flow")).toHaveCount(0);
    const node = page.locator(".project-flow .fixed-diagram-node").last();
    await node.scrollIntoViewIfNeeded();
    const before = await node.boundingBox();
    await node.click();
    await expect(node).toHaveAttribute("aria-pressed", "true");
    expect(await node.boundingBox()).toEqual(before);
    await expect(page.locator(".project-flow figcaption strong")).toHaveText(
      await node.locator("strong").innerText(),
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/my-cheongyak");
  const liveCta = page.locator(
    '.portfolio-actions a[href="https://mycheongyak.1wxxk.com"]',
  );
  await expect(liveCta).toBeVisible();
  await expect(liveCta).toHaveAttribute("target", "_blank");
  await expect(
    page.locator('.portfolio-actions a[href="/my-cheongyak/"]'),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
  await page.getByText("정확한 연결 구조 보기 (Mermaid)").click();
  await expect(page.locator(".architecture")).toBeVisible();
  await page.goto("/search");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
});
test("public housing guide", async ({ page }) => {
  await page.goto("/my-cheongyak/#/cheongyak");
  await expect(page.locator(".fixed-diagram")).toHaveCount(4);
  await expect(page.locator(".react-flow")).toHaveCount(0);
  const graph = page.locator(".fixed-diagram").first();
  await graph
    .getByRole("button", { name: "임대 집을 빌려 사는 방식", exact: true })
    .click();
  await expect(graph.locator(".fixed-diagram-detail strong")).toHaveText(
    "임대",
  );
  await expect(page.locator("img.brand-mark")).toBeVisible();
  await page.locator("#cg-region").selectOption("gyeonggi");
  await expect(page.locator("#cg-residence-result")).toHaveText("조건 충족");
  await expect(page.locator("#cg-priority-result")).toHaveText(
    "우선 대상 아님",
  );
});
test("WCAG regression scan", async ({ page }, testInfo) => {
  const baseline: Record<string, Record<string, number>> = {
    "/": { "label-content-name-mismatch": 4 },
    "/blog": { "color-contrast": 20 },
    "/blog/jpa-n-plus-one": { "color-contrast": 48 },
    "/projects/my-cheongyak": { "color-contrast": 6 },
    "/search": {},
  };
  for (const [route, allowed] of Object.entries(baseline)) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    await testInfo.attach("axe-" + route.replaceAll("/", "-"), {
      body: JSON.stringify(result.violations, null, 2),
      contentType: "application/json",
    });
    for (const v of result.violations)
      expect(
        v.nodes.length,
        route +
          " " +
          v.id +
          " " +
          v.nodes
            .map((n) => n.target.join(" ") + " " + n.failureSummary)
            .join("; "),
      ).toBeLessThanOrEqual(allowed[v.id] ?? 0);
  }
});
