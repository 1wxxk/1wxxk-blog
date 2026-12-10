import { test, expect } from "@playwright/test";
type PortalTestData = {
  glossary: { aliases?: string[]; term: string }[];
  documents: {
    id: string;
    apiLearning?: {
      schemas: { name: string; properties: { field: string }[] }[];
      ops: Record<string, { parameters: { name: string }[] }>;
    };
  }[];
};

test("portal theme matches blog across navigation and tabs", async ({
  page,
  context,
}) => {
  await page.emulateMedia({
    colorScheme: "light",
    reducedMotion: "no-preference",
  });
  await page.goto("/");
  const tokens = () =>
    page.evaluate(() =>
      [
        "--bg",
        "--surface",
        "--soft",
        "--ink",
        "--muted",
        "--line",
        "--accent",
        "--accent-soft",
        "--radius",
      ].map((k) =>
        getComputedStyle(document.documentElement).getPropertyValue(k).trim(),
      ),
    );
  const light = await tokens();
  await page
    .getByRole("button", { name: "밝은 모드와 어두운 모드 전환" })
    .click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-theme-transition",
    /./,
  );
  const dark = await tokens();
  await page.goto("/my-cheongyak/#/cheongyak");
  await expect(page.locator("html")).toHaveClass(/dark/);
  // 포털은 블로그와 독립된 모던 토큰을 쓴다: 다크 배경과 강조색이 포털 값으로 적용되어야 한다.
  expect(dark).not.toEqual(await tokens());
  expect((await tokens())[0]).toBe("#1f2422");
  const btn = page.locator("#theme-toggle-btn");
  await expect(btn.locator(".sun")).toBeVisible();
  await expect(btn.locator(".moon")).toBeHidden();
  const second = await context.newPage();
  await second.goto("/");
  await expect(second.locator("html")).toHaveClass(/dark/);
  await btn.click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme-transition",
    "light",
  );
  const anim = await page.evaluate(
    () =>
      getComputedStyle(document.documentElement, "::view-transition-new(root)")
        .animationName,
  );
  expect(anim).toBe("theme-circle-open");
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-theme-transition",
    /./,
  );
  expect((await tokens())[0]).toBe("#f8f9f9");
  expect(light).not.toEqual(await tokens());
  await expect(btn.locator(".moon")).toBeVisible();
  await expect(btn.locator(".sun")).toBeHidden();
  await expect(second.locator("html")).toHaveClass(/dark/);
  await btn.click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme-transition",
    "dark",
  );
  expect(
    await page.evaluate(
      () =>
        getComputedStyle(
          document.documentElement,
          "::view-transition-old(root)",
        ).animationName,
    ),
  ).toBe("theme-circle-close");
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-theme-transition",
    /./,
  );
  await btn.click();
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-theme-transition",
    /./,
  );
  await page.getByRole("link", { name: "1wxxk 블로그 홈" }).click();
  await expect(page.locator("html")).toHaveClass(/light/);
  await second.close();
});
test("portal TOC follows reading and works on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/docs/security");
  for (const mode of ["beginner", "original"]) {
    if (mode === "original") await page.locator("#tab-original").click();
    const toc = page.locator(".doc-toc-list");
    await expect(toc).toBeVisible();
    const target = toc.locator("a").nth(2);
    const id = await target.getAttribute("data-toc-target");
    await target.click();
    await expect(target).toHaveAttribute("aria-current", "location");
    expect(
      await page.evaluate(
        (id) => document.getElementById(id!)!.getBoundingClientRect().top,
        id,
      ),
    ).toBeLessThan(160);
    await page.waitForTimeout(220);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(toc.locator("a").first()).toHaveAttribute(
      "aria-current",
      "location",
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/my-cheongyak/#/docs/security");
  await expect(page.locator(".doc-mobile-toc")).toBeVisible();
  await page.locator(".doc-mobile-toc summary").click();
  const target = page.locator(".doc-mobile-toc a").nth(2);
  await target.click();
  await expect(target).toHaveAttribute("aria-current", "location");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
  await page.locator("#toggle-sidebar-btn").click();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
});

test("housing guide shares desktop and mobile TOC, preserves interactive state", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/cheongyak");
  const toc = page.locator(".doc-toc-list");
  await expect(toc).toBeVisible();
  await expect(toc.locator("a")).toHaveCount(10);
  const target = toc.locator('[data-toc-target="cg-types"]');
  await target.click();
  await expect(target).toHaveAttribute("aria-current", "location");
  const rent = page.locator(".fixed-d3-tree [data-fixed-node=rent]");
  await rent.click();
  await expect(rent).toHaveAttribute("aria-pressed", "true");
  await toc.locator('[data-toc-target="cg-money"]').click();
  await expect(toc.locator('[data-toc-target="cg-money"]')).toHaveAttribute(
    "aria-current",
    "location",
  );
  await expect(rent).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(250);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(toc.locator("a").first()).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/my-cheongyak/#/cheongyak#cg-rules");
  await expect(page.locator(".doc-mobile-toc")).toBeVisible();
  await expect(page.locator(".doc-mobile-toc a")).toHaveCount(10);
  await page.locator(".doc-mobile-toc summary").click();
  const mobile = page.locator('.doc-mobile-toc [data-toc-target="cg-notice"]');
  await mobile.click();
  await expect(mobile).toHaveAttribute("aria-current", "location");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
  await page.goto("/my-cheongyak/#/docs/security");
  await expect(
    page.getByRole("tab", { name: "쉽게 읽기", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await page.getByRole("tab", { name: "원본 문서", exact: true }).click();
  await expect(
    page.getByRole("tab", { name: "원본 문서", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
});

test("readable documents retain source structure without lesson overlays", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/my-cheongyak/#/docs/security");
  await expect(page.locator(".readable-document")).toBeVisible();
  await expect(
    page.locator(".reading-intro,.reading-extras,#toggle-read-btn"),
  ).toHaveCount(0);
  const anchors = await page
    .locator(".doc-toc-list a")
    .evaluateAll((xs) => xs.map((x) => x.getAttribute("data-toc-target")));
  expect(anchors.length).toBeGreaterThan(2);
  expect(
    await page.evaluate(
      (ids) => ids.every((id) => !!document.getElementById(id!)),
      anchors,
    ),
  ).toBeTruthy();
  const tables = await page.locator(".readable-document table").count();
  await page.locator("#tab-original").click();
  expect(
    await page
      .locator(".doc-toc-list a")
      .evaluateAll((xs) => xs.map((x) => x.getAttribute("data-toc-target"))),
  ).toEqual(anchors);
  expect(await page.locator('[role="tabpanel"] table').count()).toBe(tables);
  await page.goto("/my-cheongyak/#/docs/openapi-first");
  await expect(page.locator(".readable-document .api-op")).toHaveCount(7);
  await expect(
    page
      .locator(".readable-document")
      .getByRole("heading", { name: "요청", exact: true }),
  ).toHaveCount(7);
  await page.goto("/my-cheongyak/#/docs/architecture");
  await expect(page.locator(".readable-document")).toBeVisible();
  for (const id of [
    "service-plan",
    "architecture",
    "team-guide",
    "team-prep",
    "data-api-research",
  ]) {
    await page.goto("/my-cheongyak/#/docs/" + id);
    await expect(page.locator(".readable-document")).toBeVisible();
    const anchors = await page
      .locator(".doc-toc-list a")
      .evaluateAll((xs) => xs.map((x) => x.getAttribute("data-toc-target")));
    expect(anchors.length).toBeGreaterThan(0);
    await page.locator("#tab-original").click();
    await expect(page.locator("#tab-original")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(page.locator('[role="tabpanel"]')).not.toContainText(
      "공개 빌드에서 제외된 항목",
    );
    expect(
      await page
        .locator(".doc-toc-list a")
        .evaluateAll((xs) => xs.map((x) => x.getAttribute("data-toc-target"))),
    ).toEqual(anchors);
  }
  expect(errors).toEqual([]);
});

test("all document diagrams render in both modes and enlarge without dragging", async ({
  page,
}) => {
  const expected: Record<string, number> = {
    architecture: 8,
    "erd-schema": 3,
    "eligibility-rules": 5,
    security: 3,
    "mvp-spec": 2,
    "service-plan": 2,
    "team-prep": 3,
    "data-api-research": 3,
    "deliverables-readme": 1,
  };
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const mode of ["beginner", "original"]) {
    for (const [id, count] of Object.entries(expected)) {
      await page.goto(
        "/my-cheongyak/#/docs/" +
          id +
          (mode === "original" ? "?tab=original" : ""),
      );
      await expect(page.locator(".source-diagram")).toHaveCount(count);
      await expect(
        page.locator(".code-block").filter({ hasText: "원본 Mermaid 소스" }),
      ).toHaveCount(0);
      expect(
        await page
          .locator(".source-diagram img")
          .evaluateAll((xs) =>
            xs.every(
              (el) =>
                (el as HTMLImageElement).complete &&
                (el as HTMLImageElement).naturalWidth > 0,
            ),
          ),
      ).toBeTruthy();
    }
  }
  await page.goto("/my-cheongyak/#/docs/architecture");
  await page.setViewportSize({ width: 390, height: 844 });
  const first = page.locator(".source-diagram").first();
  await expect(first).toBeVisible();
  expect(
    await first.evaluate(
      (el) =>
        el.querySelector("img")!.getBoundingClientRect().width <=
        el.clientWidth,
    ),
  ).toBeTruthy();
  await first.getByRole("button", { name: "크게 보기" }).click();
  await expect(page.locator(".diagram-dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".diagram-dialog")).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
  expect(errors).toEqual([]);
});

test("diagram explanations, real connections and API flows remain interactive", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/docs/architecture");
  const fig = page.locator(
    '.source-diagram[data-diagram-id="b790d3178e49e33d"]',
  );
  await expect(fig.locator(".diagram-select option")).toHaveCount(16);
  await fig.locator(".diagram-select").selectOption("Housing");
  await expect(fig.locator(".diagram-inspector-detail")).toContainText(
    "공고, 단지, 주택형",
  );
  await expect(
    fig.locator('.diagram-hit[data-diagram-node="Housing"]:visible'),
  ).toHaveAttribute("aria-pressed", "true");
  expect(
    await fig.locator(".diagram-stage:visible polyline.is-active").count(),
  ).toBeGreaterThan(0);
  const selected = fig.locator(
    '.diagram-hit[data-diagram-node="Housing"]:visible',
  );
  const bounds = await selected.boundingBox();
  await fig.locator(".diagram-select").selectOption("DB");
  expect(await selected.boundingBox()).toEqual(bounds);
  await fig.getByRole("button", { name: "상세 구조 접기" }).click();
  await expect(fig.locator(".diagram-scroll")).toBeHidden();
  await fig.getByRole("button", { name: "상세 구조 펼치기" }).click();
  await expect(fig.locator(".diagram-scroll")).toBeVisible();
  await fig.getByRole("button", { name: "크게 보기" }).click();
  await page
    .locator(".diagram-dialog .diagram-select")
    .selectOption("Eligibility");
  await page.keyboard.press("Escape");
  await expect(fig.locator(".diagram-select")).toHaveValue("Eligibility");
  await page.locator("#tab-original").click();
  await expect(fig.locator(".diagram-select option")).toHaveCount(16);
  const seq = page.locator(
    '.source-diagram[data-diagram-id="a94292d529a5f7d8"]',
  );
  await seq.getByRole("button", { name: "다음 동작" }).click();
  await expect(seq.locator(".diagram-select")).toHaveValue("i0");
  await page.goto("/my-cheongyak/#/docs/openapi-first");
  await expect(page.locator("[data-api-flow]")).toHaveCount(7);
  const api = page.locator('[data-api-flow="op-getAnnouncement"]');
  await api.locator("[data-next]").click();
  await expect(api.locator('[aria-pressed="true"]')).toHaveAttribute(
    "data-step",
    "1",
  );
  await page.goto("/my-cheongyak/#/docs/erd-schema");
  await expect(page.locator(".erd-data-example")).toContainText(
    "notice_complex_id",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/my-cheongyak/#/docs/security");
  const security = page.locator(".source-diagram").first();
  await security.locator(".diagram-select").selectOption("F");
  await expect(security.locator(".diagram-inspector-detail")).toContainText(
    "최초 저장 기준 7일",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
});

test("readable glossary covers prose, API fields, dynamic explanations and preserves original mode", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/docs/architecture");
  const data = await page.evaluate(() => {
    const d = (window as unknown as { __PORTAL_DATA__: PortalTestData })
      .__PORTAL_DATA__;
    const names = new Set(d.glossary.flatMap((g) => g.aliases || [g.term]));
    const fields = new Set<string>();
    for (const doc of d.documents) {
      if (!doc.apiLearning) continue;
      for (const schema of doc.apiLearning.schemas) {
        fields.add(schema.name);
        for (const p of schema.properties) fields.add(p.field);
      }
      for (const o of Object.values(doc.apiLearning.ops))
        for (const p of o.parameters) fields.add(p.name);
    }
    return {
      count: d.glossary.length,
      missing: [...fields].filter((x) => !names.has(x)),
    };
  });
  expect(data.count).toBeGreaterThan(1000);
  expect(data.missing).toEqual([]);
  const boot = page
    .locator(".readable-document")
    .getByRole("button", { name: "Spring Boot 용어 설명", exact: true })
    .first();
  await boot.click();
  await expect(page.locator(".glossary-popover")).toContainText("자바");
  await page.keyboard.press("Escape");
  await expect(boot).toBeFocused();
  const fig = page.locator(
    '.source-diagram[data-diagram-id="b790d3178e49e33d"]',
  );
  await fig.locator(".diagram-select").selectOption("DB");
  await fig
    .locator(".diagram-inspector-detail")
    .getByRole("button", { name: "PostGIS 용어 설명", exact: true })
    .first()
    .click();
  await expect(page.locator(".glossary-popover")).toContainText("PostGIS");
  await page.keyboard.press("Escape");
  await page.goto("/my-cheongyak/#/docs/openapi-first");
  await page
    .locator("#op-getAnnouncement")
    .getByRole("button", { name: "announcementId 용어 설명", exact: true })
    .first()
    .click();
  await expect(page.locator(".glossary-popover")).toContainText("공고");
  await page.keyboard.press("Escape");
  await expect(page.locator("pre .readable-term")).toHaveCount(0);
  await page.locator("#tab-original").click();
  await expect(page.locator(".readable-document")).toHaveCount(0);
  await expect(page.locator(".readable-term")).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/my-cheongyak/#/docs/security");
  const cookie = page
    .locator(".readable-document")
    .getByRole("button", { name: "쿠키 용어 설명", exact: true })
    .first();
  await cookie.click();
  const pop = page.locator(".glossary-popover");
  await expect(pop).toBeVisible();
  expect(
    await pop.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return (
        r.left >= 0 &&
        r.right <= innerWidth + 1 &&
        r.top >= 0 &&
        r.bottom <= innerHeight + 1
      );
    }),
  ).toBeTruthy();
});

test("Korean glossary matches login as a whole word and does not treat quantities as HTTP codes", async ({
  page,
}) => {
  await page.goto("/my-cheongyak/#/docs/service-plan");
  const term = page
    .locator(".readable-document")
    .getByRole("button", { name: "로그인 용어 설명", exact: true })
    .first();
  await term.click();
  await expect(page.locator(".glossary-popover")).toContainText(
    "본인임을 확인",
  );
  await page.keyboard.press("Escape");
  const docs = await page.evaluate(() =>
    (
      window as unknown as { __PORTAL_DATA__: PortalTestData }
    ).__PORTAL_DATA__.documents.map((d) => d.id),
  );
  for (const id of docs) {
    await page.goto("/my-cheongyak/#/docs/" + id);
    await expect(page.locator(".readable-document")).toBeVisible();
    const invalid = await page
      .locator(".readable-document .readable-term")
      .evaluateAll(
        (xs) =>
          xs.filter((x) => {
            const term = x.textContent || "",
              after = x.nextSibling?.textContent || "";
            return (
              (term === "로그" && after.startsWith("인")) ||
              (/^\d+$/.test(term) &&
                /^\s*(?:건|개|명|행|회|원|만원|세대|초|분|일|년|개월|%|㎡)/.test(
                  after,
                ))
            );
          }).length,
      );
    expect(invalid, id).toBe(0);
  }
});

test("portal diagram hover preserves selected paths and highlights only titles", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/cheongyak");
  const tree = page
    .locator(".fixed-d3-tree")
    .filter({ has: page.locator("[data-fixed-node=rent]") });
  const rent = tree.locator("[data-fixed-node=rent]");
  await rent.click();
  const node = tree
    .locator(".fixed-diagram-node[aria-pressed=false]:not(.is-related)")
    .first();
  const title = node.locator("strong");
  const subtitle = node.locator("small");
  for (const mode of ["light", "dark"] as const) {
    await page.evaluate((mode) => window.__tabTheme?.set(mode), mode);
    await page.mouse.move(0, 0);
    await expect(rent).toHaveAttribute("aria-pressed", "true");
    const active = await tree.locator("path.is-active").count();
    const base = await node.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    const border = await node.evaluate(
      (el) => getComputedStyle(el).borderColor,
    );
    const sub = await subtitle.evaluate((el) => getComputedStyle(el).color);
    const bounds = await node.boundingBox();
    await node.hover();
    expect(
      await node.evaluate((el) => getComputedStyle(el).backgroundColor),
    ).toBe(base);
    expect(
      await node.evaluate((el) => getComputedStyle(el).borderColor),
    ).not.toBe(border);
    expect(
      await title.evaluate((el) => getComputedStyle(el).backgroundColor),
    ).not.toBe("rgba(0, 0, 0, 0)");
    expect(await subtitle.evaluate((el) => getComputedStyle(el).color)).toBe(
      sub,
    );
    expect(await node.boundingBox()).toEqual(bounds);
    await expect(rent).toHaveAttribute("aria-pressed", "true");
    await expect(node).toHaveAttribute("aria-pressed", "false");
    expect(await tree.locator("path.is-active").count()).toBe(active);
    await tree.screenshot({
      path: testInfo.outputPath("portal-hover-" + mode + ".png"),
    });
    await page.mouse.move(0, 0);
    expect(
      await title.evaluate((el) => getComputedStyle(el).backgroundColor),
    ).toBe("rgba(0, 0, 0, 0)");
  }
  await node.focus();
  await page.keyboard.press("Enter");
  await expect(rent).toHaveAttribute("aria-pressed", "false");
  await expect(tree.locator("[aria-pressed=true]")).toHaveCount(1);
});

test("portal toggles share blog theme tokens and preserve behavior", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/my-cheongyak/#/docs");
  const chips = page.locator("[data-filter-imp]");
  await expect(chips.first()).toBeVisible();
  for (const mode of ["light", "dark"] as const) {
    await page.evaluate((mode) => window.__tabTheme?.set(mode), mode);
    const selected = chips.locator("xpath=self::*[@aria-pressed='true']");
    await expect(selected).toHaveCount(1);
    expect(
      await selected.evaluate((el) => {
        const cs = getComputedStyle(el);
        const probe = document.createElement("span");
        probe.style.color = "var(--accent)";
        probe.style.backgroundColor = "var(--accent-soft)";
        probe.style.borderTop = "1px solid var(--accent-line)";
        el.append(probe);
        const ps = getComputedStyle(probe);
        const ok =
          cs.color === ps.color &&
          cs.backgroundColor === ps.backgroundColor &&
          cs.borderTopColor === ps.borderTopColor;
        probe.remove();
        return ok;
      }),
    ).toBe(true);
    await chips.locator("xpath=self::*[@aria-pressed='false']").first().click();
    await expect(
      chips.locator("xpath=self::*[@aria-pressed='true']"),
    ).toHaveCount(1);
  }
  for (const mode of ["light", "dark"] as const) {
    await page.goto(
      "/my-cheongyak/?theme-test=" + mode + "#/docs/openapi-first",
    );
    await page.evaluate((mode) => window.__tabTheme?.set(mode), mode);
    await page.locator("#tab-beginner").click();
    await expect(page.locator("#tab-beginner")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const summary = page
      .locator(".readable-document details.fold > summary")
      .filter({ hasText: "요청 데이터 예시" })
      .first();
    await expect(summary).toBeVisible();
    const fold = summary.locator("..");
    if ((await fold.getAttribute("open")) === null) await summary.click();
    await expect(fold).toHaveAttribute("open", "");
    expect(
      await summary.evaluate((el) => {
        const p = document.createElement("span");
        p.style.color = "var(--accent)";
        el.append(p);
        const ok = getComputedStyle(el).color === getComputedStyle(p).color;
        p.remove();
        return ok;
      }),
    ).toBe(true);
    await summary.focus();
    await summary.press("Enter");
    await expect(fold).not.toHaveAttribute("open", "");
    const other = page.locator(".tab-btn[aria-selected=false]").first();
    await other.click();
    await expect(page.locator(".tab-btn[aria-selected=true]")).toHaveCount(1);
  }
});
