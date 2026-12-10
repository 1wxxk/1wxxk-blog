import { expect, test } from "@playwright/test";

test("문서 본문은 절 개요·코드 복사·표 가로 스크롤을 제공한다", async ({
  page,
}) => {
  await page.goto("/my-cheongyak/#/docs/local-setup");
  const doc = page.locator(".readable-document");
  await expect(doc).toBeVisible();

  const outline = page.locator(".doc-outline");
  await expect(outline).toContainText("한눈에 보기");
  await outline.locator("summary").click();
  await outline.locator("li a").nth(1).click();
  await expect(page).toHaveURL(/#\/docs\/local-setup#/);

  const code = page.locator(".doc-code").first();
  await expect(code.locator(".doc-code-lang")).not.toHaveText("");
  await expect(code.locator(".doc-code-lines")).toContainText("줄");
  await expect(code.locator("[data-copy-text]")).toBeVisible();
  await expect(
    page.locator(".readable-document .table-wrap").first(),
  ).toBeVisible();
});

test("긴 문서의 절 개요는 접힌 채 시작하고 펼치면 절 링크가 보인다", async ({
  page,
}) => {
  await page.goto("/my-cheongyak/#/docs/learning-guide");
  const outline = page.locator(".doc-outline");
  await expect(outline).toBeVisible();
  await expect(outline).not.toHaveAttribute("open", "");
  await outline.locator("summary").click();
  await expect(outline.locator("li a").first()).toBeVisible();
});
