import { expect, test } from "@playwright/test";

test("global search supports kind filters, keyboard navigation and examples", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/");
  await page.locator("#open-search-btn").click();
  const input = page.locator("#global-search-input");
  await expect(input).toBeFocused();

  // 입력 전에는 예시 칩이 나오고, 누르면 바로 검색된다.
  await page.locator("[data-search-suggest]").first().click();
  await expect(page.locator(".search-hit").first()).toBeVisible();
  await expect(page.locator(".search-count")).toContainText("건");

  // 종류 필터는 결과를 좁히고 선택 상태를 표시한다.
  await input.fill("공고");
  const kinds = page.locator("[data-search-kind]");
  expect(await kinds.count()).toBeGreaterThan(2);
  const second = kinds.nth(1);
  const kindName = (await second.getAttribute("data-search-kind")) || "";
  await second.click();
  await expect(
    page.locator(`[data-search-kind="${kindName}"]`),
  ).toHaveAttribute("aria-pressed", "true");
  const badges = await page.locator(".search-hit .badge").allInnerTexts();
  expect(badges.length).toBeGreaterThan(0);
  for (const b of badges) expect(b.split(" · ")[0]).toBe(kindName);

  // 일치한 글자는 강조된다.
  await expect(page.locator(".search-hit mark").first()).toBeVisible();

  // ↓로 결과로 이동하고 ↑로 입력창으로 돌아온다.
  await input.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator(".search-hit").first()).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(input).toBeFocused();

  // 입력창에서 Enter를 누르면 첫 결과로 이동하고 모달이 닫힌다.
  const href = await page.locator(".search-hit").first().getAttribute("href");
  await page.keyboard.press("Enter");
  await expect(page.locator("#search-modal")).toHaveCount(0);
  expect(page.url()).toContain(href!.replace(/^#/, "#"));

  // 결과가 없으면 입력한 검색어를 보여 주며 안내한다.
  await page.locator("#open-search-btn").click();
  await page.locator("#global-search-input").fill("zzqxj-없는검색어");
  await expect(page.locator(".modal-results .empty-state")).toContainText(
    "zzqxj-없는검색어",
  );
});

test("document catalog and glossary filters report counts and can be reset", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/docs");
  const count = page.locator("#catalog-results .result-count");
  await expect(count).toContainText("총");
  const totalText = await count.innerText();
  await expect(page.locator("[data-catalog-reset]")).toHaveCount(0);

  await page.locator('[data-filter-imp="필수"]').click();
  await expect(page.locator("[data-catalog-reset]")).toBeVisible();
  expect(await count.innerText()).not.toBe(totalText);

  // 여러 단어는 순서와 상관없이 모두 포함된 문서를 찾는다.
  await page.locator("#catalog-search-input").fill("openapi 첫");
  await expect(page.locator(".catalog-card").first()).toBeVisible();

  await page.locator("[data-catalog-reset]").click();
  await expect(page.locator("#catalog-search-input")).toHaveValue("");
  await expect(page.locator("[data-catalog-reset]")).toHaveCount(0);
  await expect(page.locator("#catalog-results .result-count")).toContainText(
    totalText.split(" · ")[0],
  );

  // 담당을 고르면 "내 담당 문서" 필터가 생겨 문서 수를 좁힌다.
  await page.locator("[data-set-my-track]").first().click();
  const mine = page.locator("[data-filter-mine]");
  await expect(mine).toBeVisible();
  await mine.click();
  await expect(mine).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-catalog-reset]")).toBeVisible();

  // 용어 사전도 건수를 알려 주고 검색어를 강조한다.
  await page.goto("/my-cheongyak/#/glossary");
  await expect(page.locator("#glossary-results .result-count")).toContainText(
    "용어",
  );
  await page.locator("#glossary-search-input").fill("쿠키");
  await expect(page.locator("#glossary-results .result-count")).toContainText(
    "일치",
  );
  await expect(page.locator("#glossary-results mark").first()).toBeVisible();
});
