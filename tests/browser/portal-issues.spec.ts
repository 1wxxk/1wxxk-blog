import fs from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

type Track = { id: string; ownerRole: string; subIssues: { number: number }[] };

const portalSource = fs.readFileSync("public/my-cheongyak/data.js", "utf8");
const portalData = JSON.parse(
  portalSource.replace(/^window\.__PORTAL_DATA__ = /, "").replace(/;\s*$/, ""),
) as { features: Track[]; decisions: { id: string; title: string }[] };
const issuesSnapshot = JSON.parse(
  fs.readFileSync("public/my-cheongyak/data/issues.json", "utf8"),
) as { issues: { number: number; state: string }[] };
const tracks = portalData.features.filter((t) => t.ownerRole);

test("모든 담당 역할의 이슈 작업대가 30초 요약·시작하기·완료 기준을 제공한다", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  expect(tracks.length).toBeGreaterThanOrEqual(5);

  for (const track of tracks) {
    for (const sub of track.subIssues) {
      await page.goto(`/my-cheongyak/#/issues/${sub.number}`);
      await expect(page.locator("main h1")).toContainText(`#${sub.number}`);
      const quick = page.locator(".quick-panel");
      for (const label of ["무엇을", "어디서", "왜", "지금 상태", "막힌 곳"]) {
        await expect(quick.locator("dt", { hasText: label })).toBeVisible();
      }
      await expect(page.locator("#work-start")).toBeVisible();
      await expect(page.locator("#work-done")).toBeVisible();
      await expect(page.locator("#work-understand")).toBeVisible();
      const text = await page.locator("main").innerText();
      expect(text).not.toMatch(/강영훈|김동윤|박상민|심민승|김한욱/);
      expect(text).not.toMatch(/약\s*\d+\s*분\s*읽기/);
      expect(text).not.toMatch(/undefined|\[object Object\]/);
      const issue = issuesSnapshot.issues.find((i) => i.number === sub.number);
      if (issue?.state === "open") {
        await expect(page.locator("#work-start")).toContainText("git switch");
      }
    }
  }
  expect(errors).toEqual([]);
});

test("내 담당 선택은 새로고침 후에도 유지되고 스크롤 위치를 보존한다", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/issues");
  const track = tracks[1];
  await page.locator(`.side-role[data-set-my-track="${track.id}"]`).click();
  await expect(page.locator(".side-my-role")).toContainText(track.ownerRole);
  await expect(page.locator(".my-work-panel h2")).toContainText(
    track.ownerRole,
  );
  await expect(page.locator(".my-issue-row")).toHaveCount(
    track.subIssues.length,
  );

  await page.reload();
  await expect(page.locator(".side-my-role")).toContainText(track.ownerRole);

  await page.goto("/my-cheongyak/#/");
  await expect(page.locator(".home-work .my-work-panel")).toBeVisible();

  // 선택 변경이 페이지 맨 위로 튀지 않아야 한다.
  await page.goto("/my-cheongyak/#/issues");
  await page.mouse.wheel(0, 180);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(150);
  const before = await page.evaluate(() => scrollY);
  await page.locator(".side-change").click();
  await page.locator(`.side-role[data-set-my-track="${tracks[2].id}"]`).click();
  await expect(page.locator(".side-my-role")).toContainText(
    tracks[2].ownerRole,
  );
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(before - 40);
});

const fixtureIssuesJson = fs.readFileSync(
  "tests/fixtures/portal-issues-snapshot.json",
  "utf8",
);

test("선행 대기 목록·뒤로 가기·해시 직접 접근이 동작한다", async ({ page }) => {
  await page.route("**/my-cheongyak/data/issues.json", (route) =>
    route.fulfill({
      contentType: "application/json",
      body: fixtureIssuesJson,
    }),
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/issues");
  const link = page.locator(".waiting-list li > div > a").first();
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.locator("main h1")).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/#\/issues$/);
  await expect(page.locator("main h1")).toContainText("내 업무");
  await page.goForward();
  await expect(page).toHaveURL(new RegExp(`${href}$`));

  await page.goto("/my-cheongyak/#/issues/61#work-done");
  await expect(page.locator("#work-done")).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator("#work-done")
        .evaluate((el) => el.getBoundingClientRect().top),
    )
    .toBeLessThan(300);
});

test("설계 근거 목록·상세·검색이 동작하고 일반론을 구분해 표시한다", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/decisions");
  await expect(page.locator(".decision-card")).toHaveCount(
    portalData.decisions.length,
  );
  const firstChip = page.locator(".filter-chip").nth(1);
  await firstChip.click();
  await expect(firstChip).toHaveAttribute("aria-current", "true");
  expect(await page.locator(".decision-card").count()).toBeLessThan(
    portalData.decisions.length + 1,
  );

  await page.goto("/my-cheongyak/#/decisions/modular-monolith");
  await expect(page.locator("main h1")).toBeVisible();
  await expect(page.locator("main")).toContainText("대안과 비교");
  await expect(page.locator("main")).toContainText("트레이드오프");
  await expect(page.locator("main")).toContainText("다시 판단해야 하는 조건");

  await page.keyboard.press("/");
  await page.locator("#global-search-input").fill("#61");
  await expect(page.locator(".search-hit").first()).toContainText("#61");
  await page
    .locator("#global-search-input")
    .fill(portalData.decisions[0].title);
  await expect(
    page.locator(".search-hit", { hasText: "설계 근거" }).first(),
  ).toBeVisible();
});

test("이슈 화면은 라이트·다크·모바일에서 접근성 위반과 가로 넘침이 없다", async ({
  page,
}) => {
  const routes = [
    "#/issues",
    "#/issues/61",
    "#/decisions",
    "#/decisions/modular-monolith",
    "#/",
  ];
  for (const [width, scheme] of [
    [1440, "light"],
    [1440, "dark"],
    [375, "light"],
  ] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(`/my-cheongyak/${route}`);
      await expect(page.locator("main h1").first()).toBeVisible();
      // 라우트 전환 모션이 끝난 뒤 측정한다.
      await expect(page.locator("html")).not.toHaveAttribute(
        "data-route-enter",
      );
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      expect(overflow, `${route} @${width}`).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.map((v) => `${route}:${v.id}`),
        `${route} @${width} ${scheme}`,
      ).toEqual([]);
    }
  }
});
