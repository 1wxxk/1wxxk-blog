import fs from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const syncMeta = JSON.parse(
  fs.readFileSync("public/my-cheongyak/data/sync-meta.json", "utf8"),
) as {
  backendCommitShort: string;
  counts: {
    productionClasses: number;
    productionTodos: number;
    documents: number;
    tables: number;
    implementedApis: number;
    totalMvpApis: number;
    firstIntegrationApis: number;
  };
};
const portalSource = fs.readFileSync("public/my-cheongyak/data.js", "utf8");
const portalApiCounts = (
  JSON.parse(
    portalSource
      .replace(/^window\.__PORTAL_DATA__ = /, "")
      .replace(/;\s*$/, ""),
  ) as {
    backendFacts: {
      apis: {
        counts: {
          implemented: number;
          skeletonGuarded: number;
          plannedMvp: number;
          totalMvp: number;
        };
      };
    };
  }
).backendFacts.apis.counts;

test("development and learning portal syncs latest skeleton facts, tracks, code studio, and simulators", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/");

  // 1. Home view: live backend commit, honest KPI counts, milestones, zero PII/reading-time leaks
  await expect(page.locator(".sync-pill")).toContainText(
    `develop@${syncMeta.backendCommitShort}`,
  );
  const expectedApiRatio =
    syncMeta.counts.implementedApis > syncMeta.counts.firstIntegrationApis
      ? `${syncMeta.counts.implementedApis} / ${syncMeta.counts.totalMvpApis}`
      : `${syncMeta.counts.implementedApis} / ${syncMeta.counts.firstIntegrationApis}`;
  await expect(page.locator(".home-facts")).toContainText(expectedApiRatio);
  await expect(page.locator(".home-facts")).toContainText(
    `코드 TODO ${syncMeta.counts.productionTodos}`,
  );
  await expect(page.locator(".track-card")).toHaveCount(5);
  const homeText = await page.locator("main").innerText();
  for (const name of ["강영훈", "김동윤", "박상민", "심민승", "김한욱"]) {
    expect(homeText).toContain(name);
  }
  expect(homeText).not.toMatch(/약\s*\d+\s*분\s*읽기|\(약\s*\d+\s*분\)/);
  await page.screenshot({ path: "test-results/portal-home-light.png" });

  // 2. Feature Track Guide: progressive-disclosure tabs, live TODOs, persistent checklist
  await page.goto("/my-cheongyak/#/features/announcement-api");
  await expect(page.locator("main h1")).toContainText("공고 목록·상세 API");
  await expect(page.locator("main")).toContainText("#61");
  await expect(page.locator("main")).toContainText("#62");

  const firstCheck = page.locator("input[data-check-key]").first();
  await expect(firstCheck).not.toBeChecked();
  await firstCheck.check();
  await expect(firstCheck).toBeChecked();
  await page.reload();
  await expect(page.locator("input[data-check-key]").first()).toBeChecked();

  await page.locator("#ftab-concepts").click();
  await expect(page.locator("main")).toContainText("핵심 백엔드 개념 해설");
  await page.locator("#ftab-verification").click();
  await expect(page.locator("main")).toContainText("Definition of Done");
  await page.locator("#ftab-prompts").click();
  await expect(page.locator("[data-copy-text]").first()).toBeVisible();

  // 3. Code & Flow Studio: 7-stage execution trace, 55-class explorer, ArchUnit, 42-API honest status
  await page.goto("/my-cheongyak/#/code");
  await expect(page.locator(".trace-step-btn")).toHaveCount(7);
  await page.locator("#trace-scenario-select").selectOption("bad-id-abc");
  await expect(page.locator(".trace-header-box")).toContainText("HTTP 400");
  expect(
    await page.locator(".trace-step-btn.is-skipped").count(),
  ).toBeGreaterThan(0);

  await page.locator("#ctab-explorer").click();
  await expect(page.locator("main")).toContainText(
    `전체 (${syncMeta.counts.productionClasses})`,
  );
  await page
    .locator(".explorer-item", { hasText: "AnnouncementQueryService" })
    .click();
  await expect(page.locator("main h2").first()).toHaveText(
    "AnnouncementQueryService",
  );
  await expect(page.locator("main")).toContainText("ArchitectureTest.java");

  await page.locator("#ctab-scope").click();
  await expect(page.locator("main")).toContainText(
    `구현 완료 (${portalApiCounts.implemented})`,
  );
  await expect(page.locator("main")).toContainText(
    `501 스켈레톤 (${portalApiCounts.skeletonGuarded})`,
  );
  await expect(page.locator("main")).toContainText(
    `후속 MVP 미구현 초안 (${portalApiCounts.plannedMvp})`,
  );
  await page.screenshot({ path: "test-results/portal-code-studio.png" });

  // 4. Local Setup & Branch Validator
  await page.goto("/my-cheongyak/#/start");
  await expect(page.locator("main")).toContainText("15432");
  await expect(page.locator("main")).toContainText("SampleDataLoader");
  await expect(page.locator("#branch-validator-output")).toContainText(
    "branch-name.yml 통과",
  );
  await page.locator("#br-slug").fill("invalid slug!");
  await expect(page.locator("#branch-validator-output")).toContainText(
    "브랜치 규칙 불일치",
  );
  await page.locator("#br-slug").fill("announcement-list");
  await expect(page.locator("#branch-validator-output")).toContainText(
    "Closes #61",
  );

  // 5. Visuals & Simulators Lab: simulation banner, Flyway 8-table ERD, API guard simulator, S03, S06
  await page.goto("/my-cheongyak/#/visuals");
  await expect(page.locator(".sim-disclaimer").first()).toContainText(
    "실제 서버 실행 아님",
  );
  const erdBox = page.locator('[data-viz-widget="erd-explorer"]');
  await expect(erdBox.locator("[data-erd-table]")).toHaveCount(
    syncMeta.counts.tables,
  );
  await expect(erdBox).toContainText("speculative_overheated");
  await erdBox.locator('[data-erd-table="guest_draft"]').click();
  await expect(erdBox).toContainText("guest_draft_expires_at_idx");

  const apiBox = page.locator('[data-viz-widget="api-sim"]');
  await apiBox.locator("#asim-op").selectOption("createGuestDraft");
  await expect(apiBox.locator(".sim-output-box")).toContainText("HTTP 501");
  await apiBox.locator("#asim-origin").selectOption("https://evil.example");
  await expect(apiBox.locator(".sim-output-box")).toContainText("HTTP 403");
  await apiBox.locator('[data-asim-mode="contract"]').click();
  await apiBox.locator("#asim-origin").selectOption("http://localhost:8080");
  await expect(apiBox.locator(".sim-output-box")).toContainText("HTTP 201");

  const eligBox = page.locator('[data-viz-widget="eligibility-sim"]');
  await expect(eligBox.locator(".sim-output-box")).toContainText("LOCAL");
  await eligBox.locator("#esim-preset").selectOption("seoulNextDay");
  await expect(eligBox.locator(".sim-output-box")).toContainText(
    "METROPOLITAN_OTHER",
  );

  const seqBox = page.locator('[data-viz-widget="seq-player"]');
  await seqBox.locator('[data-seq-step="5"]').click();
  await expect(seqBox.locator(".sim-output-box")).toContainText(
    "MISSING_UNCONFIRMED",
  );
  await page.screenshot({ path: "test-results/portal-visuals-light.png" });

  // 6. Search modal keyboard shortcut (/), focus trap, and Escape focus restore
  await page.locator("body").click({ position: { x: 10, y: 10 } });
  await page.keyboard.press("/");
  const modal = page.locator("#search-modal");
  await expect(modal).toBeVisible();
  await expect(page.locator("#global-search-input")).toBeFocused();
  await page.locator("#global-search-input").fill("SampleDataLoader");
  await expect(modal.locator(".search-hit").first()).toContainText(
    "SampleDataLoader",
  );
  await page.keyboard.press("Escape");
  await expect(modal).toHaveCount(0);
  await expect(page.locator("#open-search-btn")).toBeFocused();

  expect(errors).toEqual([]);
});

test("portal new views meet WCAG 2AA in light/dark modes and prevent mobile horizontal overflow", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));

  const routes = [
    "/my-cheongyak/#/",
    "/my-cheongyak/#/features",
    "/my-cheongyak/#/features/eligibility",
    "/my-cheongyak/#/code",
    "/my-cheongyak/#/start",
    "/my-cheongyak/#/visuals",
    "/my-cheongyak/#/docs/local-setup",
    "/my-cheongyak/#/docs/learning-guide",
  ];

  for (const mode of ["light", "dark"] as const) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/my-cheongyak/#/");
    await page.evaluate((m) => window.__tabTheme?.set(m), mode);

    for (const route of [
      "/my-cheongyak/#/",
      "/my-cheongyak/#/features/eligibility",
      "/my-cheongyak/#/code",
      "/my-cheongyak/#/start",
      "/my-cheongyak/#/visuals",
    ]) {
      await page.goto(route);
      await expect(page.locator("main h1").first()).toBeVisible();
      // 라우트 전환 모션이 끝난 뒤 측정한다.
      await expect(page.locator("html")).not.toHaveAttribute(
        "data-route-enter",
      );
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      expect(axe.violations, `${mode} ${route}`).toEqual([]);
    }
    if (mode === "dark") {
      await page.goto("/my-cheongyak/#/");
      await page.screenshot({ path: "test-results/portal-home-dark.png" });
      await page.goto("/my-cheongyak/#/code");
      await page.screenshot({ path: "test-results/portal-code-dark.png" });
    }
  }

  // Mobile 390x844 responsive check + hamburger menu
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("main h1").first()).toBeVisible();
    const fitsViewport = await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    );
    expect(fitsViewport, `mobile overflow on ${route}`).toBe(true);
  }
  await page.goto("/my-cheongyak/#/");
  await page.locator("#menu-toggle-btn").click();
  await expect(page.locator("#main-nav")).toHaveClass(/is-open/);
  await page.screenshot({ path: "test-results/portal-mobile-menu.png" });
  await page.keyboard.press("Escape");
  await expect(page.locator("#main-nav")).not.toHaveClass(/is-open/);

  expect(errors).toEqual([]);
});

test("lazily loaded document chunks stay inert even if a chunk is tampered with", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const payload =
    '<h2 id="x">악성 청크</h2><p><a id="js-link" href=" java\tscript:window.__pwned=1">링크</a>' +
    '<img id="evil-img" src="data:image/gif;base64,AA" onerror="window.__pwned=2">' +
    '<a id="ok-link" href="https://github.com/kt-techup-back1/my-cheongyak">정상</a></p>' +
    '<script>window.__pwned=3</script><iframe srcdoc="<script>parent.__pwned=4</script>"></iframe>';
  await page.route("**/my-cheongyak/data/docs/security.json", (route) =>
    route.fulfill({
      contentType: "application/json",
      body: JSON.stringify({
        id: "security",
        easyHtml: payload,
        originalHtml: payload,
      }),
    }),
  );
  await page.goto("/my-cheongyak/#/docs/security?tab=original");
  await page.getByRole("tab", { name: "원본 문서", exact: true }).click();
  const panel = page.locator("#original-prose");
  await expect(panel.locator("#ok-link")).toHaveAttribute(
    "href",
    "https://github.com/kt-techup-back1/my-cheongyak",
  );
  await expect(panel.locator("#js-link")).not.toHaveAttribute("href", /./);
  await expect(panel.locator("#evil-img")).not.toHaveAttribute("onerror", /./);
  await expect(panel.locator("script, iframe")).toHaveCount(0);
  await panel.locator("#js-link").click();
  expect(
    await page.evaluate(
      () => (window as unknown as { __pwned?: number }).__pwned,
    ),
  ).toBeUndefined();
  expect(errors).toEqual([]);
});

test("DOMPurify leaves every synced document chunk intact", async ({
  page,
}) => {
  await page.goto("/my-cheongyak/#/");
  const docIds = fs
    .readdirSync("public/my-cheongyak/data/docs")
    .filter((name) => name.endsWith(".json"))
    .map((name) => name.replace(/\.json$/, ""));
  expect(docIds.length).toBe(syncMeta.counts.documents);
  const changed = await page.evaluate(async (ids) => {
    const { default: DOMPurify } = await import("dompurify");
    const normalize = (html: string) =>
      new DOMParser().parseFromString(html, "text/html").body.innerHTML;
    const out: string[] = [];
    for (const id of ids) {
      const chunk = await (await fetch(`./data/docs/${id}.json`)).json();
      for (const key of ["easyHtml", "originalHtml"] as const) {
        const clean = DOMPurify.sanitize(chunk[key], {
          ADD_ATTR: ["target"],
          FORBID_TAGS: ["form"],
        });
        if (clean !== normalize(chunk[key])) out.push(`${id}.${key}`);
      }
    }
    return out;
  }, docIds);
  expect(changed).toEqual([]);
});
