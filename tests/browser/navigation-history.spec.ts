import { test, expect } from "@playwright/test";

test("article fragment history restores the correct page in both directions", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of [
    "/learn/java-basics/classes-and-data",
    "/blog/ai-agent-context-optimization",
  ]) {
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const heading = await page.locator("h1").innerText();
      const toc =
        width === 1440
          ? page.locator(".article-toc-list")
          : page.locator("details.mobile-toc");
      if (width !== 1440) await toc.locator("summary").click();
      const anchor = toc.locator('a[href*="#"]').nth(1);
      await expect(anchor).toBeVisible();
      await anchor.click();
      await expect(page).toHaveURL(/#/);
      const anchored = page.url();
      const anchorId = decodeURIComponent(new URL(anchored).hash.slice(1));
      const headingInView = () =>
        page.evaluate((id) => {
          const target = document.getElementById(id);
          if (!target) return false;
          const r = target.getBoundingClientRect();
          return r.top >= -8 && r.top < innerHeight / 2;
        }, anchorId);
      await expect.poll(headingInView).toBe(true);
      await expect
        .poll(() => page.evaluate(() => history.state !== null))
        .toBe(true);
      await page.getByRole("link", { name: "전체 본문 검색" }).click();
      await expect(page.locator("h1")).toHaveText("필요한 지식 찾기");
      await page.goBack();
      await expect(page).toHaveURL(anchored);
      await expect(page.locator("h1")).toHaveText(heading);
      await expect.poll(headingInView).toBe(true);
      await page.goForward();
      await expect(page).toHaveURL(/\/search$/);
      await expect(page.locator("h1")).toHaveText("필요한 지식 찾기");
      await page.goBack();
      await expect(page.locator("h1")).toHaveText(heading);
      await page.goBack();
      await expect(page).toHaveURL(new RegExp(path + "$"));
      await expect(page.locator("h1")).toHaveText(heading);
    }
  }
  expect(errors).toEqual([]);
});
test("learn topic anchors restore page after opening a series and lesson", async ({
  page,
}) => {
  await page.goto("/learn");
  await page.locator('.learn-topics a[href="#java"]').click();
  await expect(page).toHaveURL(/#java$/);
  const before = page.url();
  await page.locator('a[href="/learn/java-basics"]').first().click();
  await expect(page.locator("h1")).toHaveText("Java 기본");
  await page
    .locator('a[href="/learn/java-basics/classes-and-data"]')
    .first()
    .click();
  await expect(page.locator("h1")).toHaveText("클래스와 데이터");
  await page.goBack();
  await expect(page).toHaveURL(/\/learn\/java-basics$/);
  await expect(page.locator("h1")).toHaveText("Java 기본");
  await page.goBack();
  await expect(page).toHaveURL(before);
  await expect(page.locator(".learn-topics")).toBeVisible();
});
