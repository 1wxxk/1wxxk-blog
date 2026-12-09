import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
import {
  esc,
  githubBlobUrl,
  renderBadge,
  renderPlainTable,
  renderSimulationBanner,
} from "../public/my-cheongyak/modules/ui-helpers.js";
import {
  buildCodeHref,
  buildDocHref,
  buildFeatureHref,
  parseRoute,
} from "../public/my-cheongyak/modules/router.js";
import {
  createPortalStore,
  validateBranchName,
} from "../public/my-cheongyak/modules/state.js";
import {
  compileGlossaryIndex,
  findGlossaryMatches,
  isReadableBoundary,
  searchPortal,
} from "../public/my-cheongyak/modules/search-glossary.js";
import {
  calculateHousingFunds,
  evaluateHousingPrimerResidence,
  S03_PRESETS,
  S06_TRANSITION_STEPS,
  simulateS03Eligibility,
  simulateSkeletonApi,
} from "../public/my-cheongyak/modules/simulators.js";
import {
  renderHomeView,
  renderLayoutFooter,
  renderLayoutHeader,
  renderSearchModalHtml,
  renderStartView,
} from "../public/my-cheongyak/modules/views-home-start.js";
import {
  renderFeatureDetailView,
  renderFeaturesListView,
} from "../public/my-cheongyak/modules/views-features.js";
import { renderCodeStudioView } from "../public/my-cheongyak/modules/views-code.js";
import {
  renderCatalogView,
  renderCheongyakView,
  renderDocDetailView,
  renderErdDataExample,
  renderGlossaryView,
} from "../public/my-cheongyak/modules/views-docs.js";
import {
  renderApiSimWidgetHtml,
  renderArchWidgetHtml,
  renderDocGraphWidgetHtml,
  renderEligibilitySimWidgetHtml,
  renderErdWidgetHtml,
  renderSeqPlayerWidgetHtml,
  renderVisualsLabView,
} from "../public/my-cheongyak/modules/visuals.js";

function loadPortalData() {
  const sandbox = { window: {} };
  vm.runInNewContext(
    fs.readFileSync("public/my-cheongyak/data.js", "utf8"),
    sandbox,
  );
  return (sandbox.window as { __PORTAL_DATA__: Record<string, unknown> })
    .__PORTAL_DATA__;
}

test("ui-helpers escape HTML entities and build GitHub blob links safely", () => {
  assert.equal(esc(null), "");
  assert.equal(
    esc("<script>\"x\"&'y'</script>"),
    "&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;",
  );
  assert.match(renderBadge("기본"), /class="badge"/);
  assert.match(renderBadge("구현 완료", "ok"), /badge ok/);
  assert.match(renderSimulationBanner(), /시뮬레이션/);
  assert.equal(renderPlainTable(["A"], []), "");
  assert.match(renderPlainTable(["컬럼"], [["<code>id</code>"]]), /<table>/);
  assert.equal(
    githubBlobUrl("", "", "src/Main.java"),
    "https://github.com/kt-techup-back1/my-cheongyak/blob/develop/src/Main.java",
  );
  assert.equal(
    githubBlobUrl(
      "https://github.com/kt-techup-back1/my-cheongyak/",
      "163c391",
      "src/Main.java",
      42,
    ),
    "https://github.com/kt-techup-back1/my-cheongyak/blob/163c391/src/Main.java#L42",
  );
});

test("router parses double-hash anchors, query strings, and builds canonical links", () => {
  const r1 = parseRoute("#/docs/security?tab=original#2-첫-통합-임시-입력");
  assert.deepEqual(r1.parts, ["docs", "security"]);
  assert.equal(r1.query.tab, "original");
  assert.equal(r1.anchor, "2-첫-통합-임시-입력");

  const r2 = parseRoute("#/cheongyak#cg-types");
  assert.deepEqual(r2.parts, ["cheongyak"]);
  assert.equal(r2.anchor, "cg-types");

  const r3 = parseRoute("");
  assert.deepEqual(r3.parts, []);
  assert.equal(r3.path, "/");

  const rPlainAnchor = parseRoute("#plain-anchor");
  assert.equal(rPlainAnchor.path, "/");
  assert.equal(rPlainAnchor.anchor, "plain-anchor");

  const rBadPct = parseRoute("#/docs/%E0%A4%A#%E0%A4%A");
  assert.equal(rBadPct.parts[1], "%E0%A4%A");
  assert.equal(rBadPct.anchor, "%E0%A4%A");

  const rEmptyHash = parseRoute("#/docs/security#");
  assert.equal(rEmptyHash.anchor, null);

  assert.equal(buildDocHref("security", "beginner", null), "#/docs/security");
  assert.equal(
    buildDocHref("security", "original", "sec-1"),
    "#/docs/security?tab=original#sec-1",
  );
  assert.equal(buildFeatureHref("eligibility"), "#/features/eligibility");
  assert.equal(
    buildFeatureHref("eligibility", "concepts"),
    "#/features/eligibility?tab=concepts",
  );
  assert.equal(
    buildCodeHref("explorer", {
      domain: "housing",
      cls: "AnnouncementQueryService",
      empty: "",
    }),
    "#/code?tab=explorer&domain=housing&cls=AnnouncementQueryService",
  );
  assert.equal(buildCodeHref(), "#/code?tab=trace");
});

test("state store persists checklists, falls back when storage fails, and validates branch names", () => {
  const map = new Map<string, string>();
  let failWrites = false;
  const mockStorage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (failWrites) throw new Error("quota");
      map.set(k, v);
    },
  };
  map.set(
    "mycheongyak_portal_state_v1",
    JSON.stringify({
      theme: "invalid-theme",
      readDocs: null,
      checklists: null,
      quizAnswers: { q1: 1 },
      lastLocation: 123,
      sidebarCollapsed: 1,
    }),
  );
  const store = createPortalStore(mockStorage);
  assert.equal(store.getState().theme, "system");
  assert.equal(store.getState().sidebarCollapsed, true);
  assert.equal(store.isUsingMemoryFallback(), false);
  store.toggleChecklist("eligibility:0");
  assert.equal(store.getState().checklists["eligibility:0"], true);
  const exported = store.exportProgressJson();
  store.resetProgress();
  assert.equal(store.getState().checklists["eligibility:0"], undefined);
  store.importProgressJson(exported);
  assert.equal(store.getState().checklists["eligibility:0"], true);
  assert.throws(() => store.importProgressJson('{"schema":"wrong"}'));
  assert.throws(() => store.importProgressJson("null"));

  failWrites = true;
  store.markDocRead("architecture");
  assert.equal(store.isUsingMemoryFallback(), true);

  const nullStore = createPortalStore(null);
  assert.equal(nullStore.isUsingMemoryFallback(), true);
  nullStore.update(
    () => null as unknown as ReturnType<typeof nullStore.getState>,
  );
  assert.equal(nullStore.getState().lastLocation, "#/");

  const throwingStorage = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
  };
  const fallbackStore = createPortalStore(throwingStorage);
  assert.equal(fallbackStore.isUsingMemoryFallback(), true);
  fallbackStore.markDocRead("security");
  assert.equal(fallbackStore.getState().readDocs.security, true);

  const validBranch = validateBranchName("feature/공고/61-announcement-list");
  assert.equal(validBranch.valid, true);
  assert.equal(validBranch.issueNumber, "61");

  assert.equal(validateBranchName("").valid, false);
  assert.equal(
    validateBranchName("feature/공고/announcement-list").valid,
    false,
  );
  assert.equal(validateBranchName("hotfix/공고/61-list").valid, false);
});

test("search-glossary respects Korean word boundaries and searches code, TODOs, APIs, docs, and terms", () => {
  assert.equal(isReadableBoundary("로그인 화면", 0, "로그"), false);
  assert.equal(isReadableBoundary("로그를 남긴다", 0, "로그"), true);
  assert.equal(isReadableBoundary("앞로그를", 1, "로그"), false);
  assert.equal(isReadableBoundary("userId 값", 0, "user"), false);
  assert.equal(isReadableBoundary("my_user 값", 3, "user"), false);
  assert.equal(isReadableBoundary("user 값", 0, "user"), true);

  const emptyIdx = compileGlossaryIndex([]);
  assert.equal(emptyIdx.pattern, null);
  assert.deepEqual(findGlossaryMatches("", emptyIdx), []);

  const index = compileGlossaryIndex([
    { id: "t-login", term: "로그인", aliases: ["로그인"], simple: "본인 확인" },
    { id: "t-log", term: "로그", simple: "기록" },
    {
      id: "t-ctx",
      term: "id",
      aliases: ["id"],
      contextAliases: ["id"],
      simple: "식별자",
    },
    { id: "t-404", term: "404", aliases: ["404"], simple: "없음" },
  ]);
  assert.deepEqual(
    findGlossaryMatches("일반 문장의 id 표기", index, { isCode: false }).map(
      (x: { term: string }) => x.term,
    ),
    [],
  );
  assert.deepEqual(
    findGlossaryMatches("id", index, { isCode: true }).map(
      (x: { term: string }) => x.term,
    ),
    ["id"],
  );
  assert.deepEqual(findGlossaryMatches("404", index), []);
  const checker = (txt: string, i: number) =>
    txt.slice(Math.max(0, i - 5), i).includes("HTTP");
  const m1 = findGlossaryMatches(
    "로그인 후 404건 조회 실패 시 HTTP 404 로그를 확인합니다.",
    index,
    {},
    checker,
  );
  assert.deepEqual(
    m1.map((x: { term: string }) => x.term),
    ["로그인", "404", "로그"],
  );

  const data = loadPortalData();
  assert.deepEqual(searchPortal(data, "   "), []);
  assert.deepEqual(searchPortal({}, "공고"), []);
  const classHits = searchPortal(data, "AnnouncementQueryService", 10);
  assert.ok(classHits.some((h: { kind: string }) => h.kind === "클래스"));
  const issueHits = searchPortal(data, "#61", 10);
  assert.ok(issueHits.length > 0);
  const apiHits = searchPortal(data, "login", 20);
  assert.ok(apiHits.some((h: { kind: string }) => h.kind === "API 계약"));
  const docHits = searchPortal(data, "보안", 10);
  assert.ok(docHits.some((h: { href: string }) => h.href.includes("#/docs/")));
});

test("simulators accurately distinguish skeleton behavior vs target contract and S03/S06 fixtures", () => {
  assert.equal(
    simulateSkeletonApi({
      opId: "getAnnouncement",
      input: { announcementId: "9223372036854775807" },
    }).status,
    404,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "getAnnouncement",
      input: { announcementId: "9223372036854775808" },
    }).status,
    400,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "getAnnouncement",
      mode: "skeleton",
      input: { announcementId: "1024" },
    }).status,
    200,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "getAnnouncement",
      mode: "skeleton",
      input: { announcementId: "1025" },
    }).status,
    200,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "getAnnouncement",
      mode: "skeleton",
      input: { announcementId: "0" },
    }).status,
    400,
  );

  assert.equal(
    simulateSkeletonApi({
      opId: "listAnnouncements",
      mode: "skeleton",
      input: { region: "BUSAN" },
    }).status,
    400,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "listAnnouncements",
      mode: "skeleton",
      input: { unknownQueryKey: true },
    }).status,
    400,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "listAnnouncements",
      mode: "skeleton",
      input: { region: "SEOUL" },
    }).status,
    501,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "listAnnouncements",
      mode: "contract",
      input: { region: "SEOUL" },
    }).status,
    200,
  );
  assert.equal(
    (
      simulateSkeletonApi({
        opId: "listAnnouncements",
        mode: "contract",
        input: { region: "GYEONGGI" },
      }).body as { totalElements?: number }
    ).totalElements,
    0,
  );

  assert.equal(
    simulateSkeletonApi({
      opId: "createGuestDraft",
      mode: "skeleton",
      input: { origin: "https://attacker.example", hasValidBody: true },
    }).status,
    403,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "createGuestDraft",
      mode: "skeleton",
      input: { origin: "http://localhost:8080", hasValidBody: false },
    }).status,
    400,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "createGuestDraft",
      mode: "skeleton",
      input: { origin: "http://localhost:8080", hasValidBody: true },
    }).status,
    501,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "createGuestDraft",
      mode: "contract",
      input: { origin: "http://localhost:8080", cookieState: "none" },
    }).status,
    201,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "createGuestDraft",
      mode: "contract",
      input: { origin: "http://localhost:8080", cookieState: "active" },
    }).status,
    409,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "createGuestDraft",
      mode: "contract",
      input: { origin: "http://localhost:8080", rateLimited: true },
    }).status,
    429,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "deleteGuestDraft",
      mode: "contract",
      input: { origin: "http://localhost:8080" },
    }).status,
    204,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "getGuestDraft",
      mode: "contract",
      input: { cookieState: "expired" },
    }).status,
    404,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "replaceGuestDraft",
      mode: "contract",
      input: { origin: "http://localhost:8080", cookieState: "active" },
    }).status,
    200,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "analyzeGuestEligibility",
      mode: "skeleton",
      input: { origin: "http://localhost:8080", announcementId: "bad" },
    }).status,
    400,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "analyzeGuestEligibility",
      mode: "contract",
      input: {
        origin: "http://localhost:8080",
        cookieState: "active",
        announcementId: "9999",
        supplyId: "2050",
      },
    }).status,
    404,
  );
  assert.equal(
    simulateSkeletonApi({
      opId: "analyzeGuestEligibility",
      mode: "contract",
      input: {
        origin: "http://localhost:8080",
        cookieState: "active",
        announcementId: "1024",
        supplyId: "2050",
      },
    }).status,
    200,
  );

  // Exercise all 7 S03 presets + non-met metropolitan/outside/public/missing cases
  assert.equal(S03_PRESETS.length, 7);
  for (const preset of S03_PRESETS) {
    assert.equal(simulateS03Eligibility(preset.params).status, "NEEDS_REVIEW");
  }
  assert.equal(
    simulateS03Eligibility({
      ...S03_PRESETS[0].params,
      sourceStatus: "CANCELED_CONFIRMED",
    }).reason,
    "NOTICE_CANCELED",
  );
  assert.equal(
    simulateS03Eligibility({
      ...S03_PRESETS[0].params,
      sourceStatus: "MISSING_UNCONFIRMED",
    }).reason,
    "MISSING_NOTICE_EVIDENCE",
  );
  assert.equal(
    simulateS03Eligibility({
      ...S03_PRESETS[0].params,
      housingClassification: "NATIONAL",
    }).reason,
    "UNSUPPORTED_RULE_SCOPE",
  );
  assert.equal(
    simulateS03Eligibility({ ...S03_PRESETS[0].params, sidoCode: "26" })
      .priorityGroup,
    "NONE",
  );

  assert.equal(S06_TRANSITION_STEPS.length, 11);

  assert.equal(
    evaluateHousingPrimerResidence("unknown", "long").eligibleKind,
    "unknown",
  );
  assert.equal(
    evaluateHousingPrimerResidence("other", "long").eligibleKind,
    "no",
  );
  assert.equal(
    evaluateHousingPrimerResidence("seoul", "long").priorityKind,
    "ok",
  );
  assert.equal(
    evaluateHousingPrimerResidence("seoul", "unknown").priorityKind,
    "unknown",
  );
  assert.equal(
    evaluateHousingPrimerResidence("seoul", "short").priorityKind,
    "no",
  );
  assert.equal(
    evaluateHousingPrimerResidence("gyeonggi", "short").eligible,
    "조건 충족",
  );
  assert.match(calculateHousingFunds(80000, 60, 10, 4.2).priceLabel, /8억/);
  assert.equal(calculateHousingFunds(0, 0, 0, 0).priceLabel, "0원");
});

test("view renderers produce accessible, progressive-disclosure HTML for all routes and fallback inputs", () => {
  const data = loadPortalData();
  const store = createPortalStore({
    getItem: () => null,
    setItem: () => {},
  });
  store.toggleChecklist("announcement-api:0");
  const st = {
    ...store.getState(),
    lastLocation: "#/code",
    sidebarCollapsed: true,
  };
  const route = parseRoute("#/");

  const headerHtml = renderLayoutHeader(route, data, { mobileMenuOpen: false });
  assert.match(headerHtml, /1wxxk 블로그 홈/);
  assert.match(
    renderLayoutHeader(parseRoute("#/docs"), {}, { mobileMenuOpen: true }),
    /is-open/,
  );

  const shortSha = String(data.sourceHeadShort || "develop");
  const homeHtml = renderHomeView(data, st);
  assert.match(homeHtml, new RegExp(shortSha));
  assert.match(homeHtml, /CI\/CD 운영 기준/);
  assert.match(renderHomeView({}, {}), /develop/);

  const startHtml = renderStartView(data, {
    type: "feature",
    domain: "공고",
    issue: "61",
    slug: "announcement-list",
  });
  assert.match(startHtml, /15432/);
  assert.match(startHtml, /feature\/공고\/61-announcement-list/);
  assert.match(
    renderStartView({}, { type: "invalid", slug: "bad slug!" }),
    /브랜치 규칙 불일치/,
  );

  assert.match(renderFeaturesListView(data, st), /announcement-api/);
  assert.match(renderFeaturesListView({}, {}), /담당 기능별 개발 가이드/);
  assert.match(
    renderFeatureDetailView(data, st, "unknown-track"),
    /찾을 수 없습니다/,
  );

  for (const tab of [
    "overview",
    "concepts",
    "verification",
    "prompts",
    "unknown",
  ]) {
    assert.match(
      renderFeatureDetailView(data, st, "announcement-api", tab),
      /공고 목록·상세 API/,
    );
  }
  assert.match(
    renderFeatureDetailView(data, st, "followup-mvp", "overview"),
    /후속/,
  );
  assert.match(
    renderFeatureDetailView(
      {
        sourceRepo: "https://github.com/kt-techup-back1/my-cheongyak",
        features: [
          {
            id: "custom-stale",
            title: "리뷰 필요 트랙",
            stage: "첫 통합",
            statusBadge: "검토",
            roleLabel: "담당",
            reviewerRole: "리뷰어",
            purpose: "목적",
            needsReview: true,
            changedWatchedFiles: ["src/A.java"],
            parentIssue: null,
            visualId: null,
            subIssues: [],
            quickStart: ["1단계"],
            implementationOrder: [{ step: "S1", detail: "D1", links: [] }],
            todos: [
              {
                file: "src/A.java",
                line: 10,
                summary: "작업",
                resolvedIssueNumber: null,
                tag: "",
                steps: [],
              },
            ],
            checklist: ["항목"],
            prerequisites: ["사전"],
            concepts: [],
            testingAndDone: { scenarios: [], doneCriteria: [] },
            troubleshooting: [],
            aiPrompts: [],
          },
        ],
      },
      {},
      "custom-stale",
      "overview",
    ),
    /감시 중인 원본 코드가 변경됨/,
  );
  assert.match(
    renderFeatureDetailView(
      {
        features: [
          {
            id: "no-viz",
            title: "개념",
            stage: "첫 통합",
            statusBadge: "검토",
            roleLabel: "담당",
            reviewerRole: "리뷰어",
            purpose: "목적",
            visualId: null,
            prerequisites: [],
            concepts: [],
          },
        ],
      },
      {},
      "no-viz",
      "concepts",
    ),
    /핵심 백엔드 개념 해설/,
  );

  // Exercise trace step=0, last step, explorer stub/all/no-annotations/interface, scope stages
  assert.match(
    renderCodeStudioView(data, { tab: "trace", step: "0" }),
    /disabled>← 이전 단계/,
  );
  assert.match(
    renderCodeStudioView(data, { tab: "trace", step: "99" }),
    /disabled>마지막 단계/,
  );
  assert.match(renderCodeStudioView(data, { tab: "explorer" }), /ArchUnit/);
  assert.match(
    renderCodeStudioView(data, { tab: "explorer", cls: "CheongyakHomeClient" }),
    /인터페이스 계약|메서드/,
  );
  assert.match(
    renderCodeStudioView(data, { tab: "explorer", cls: "ScaffoldingProfiles" }),
    /ScaffoldingProfiles/,
  );
  assert.match(renderCodeStudioView(data, { tab: "scope" }), /전체/);
  assert.match(
    renderCodeStudioView(data, { tab: "scope", stage: "skeleton-guarded" }),
    /501/,
  );
  assert.match(
    renderCodeStudioView(data, { tab: "scope", stage: "planned-mvp" }),
    /미구현/,
  );

  for (const tab of ["trace", "explorer", "common", "scope"]) {
    const codeHtml = renderCodeStudioView(data, {
      tab,
      domain: "housing",
      status: "implemented",
      q: "Announcement",
      cls: "AnnouncementQueryService",
      scenario: "bad-id-0",
      step: "1",
      stage: "implemented",
    });
    assert.ok(codeHtml.length > 200);
  }
  assert.match(
    renderCodeStudioView(data, {
      tab: "explorer",
      status: "stub",
      q: "없는클래스xyz",
    }),
    /조건에 맞는 클래스가 없습니다/,
  );
  assert.match(
    renderCodeStudioView({}, { tab: "explorer" }),
    /왼쪽 목록에서 클래스를 선택하세요/,
  );
  assert.match(
    renderCodeStudioView({}, {}),
    /등록된 코드 추적 데이터가 없습니다/,
  );

  assert.match(renderCatalogView(data), /catalog-cat-select/);
  assert.match(renderCatalogView({}), /일치하는 문서가 없습니다/);
  assert.match(
    renderCatalogView(data, { imp: "필수", cat: "API 계약", q: "OpenAPI" }),
    /catalog-cat-select/,
  );
  assert.match(
    renderCatalogView(data, { imp: "필수", cat: "전체", q: "없는문서xyz" }),
    /일치하는 문서가 없습니다/,
  );

  assert.match(
    renderDocDetailView(data, null, null, st),
    /문서를 찾을 수 없습니다/,
  );
  const secDoc = (data.documents as { id: string }[]).find(
    (d) => d.id === "security",
  );
  const secChunk = JSON.parse(
    fs.readFileSync("public/my-cheongyak/data/docs/security.json", "utf8"),
  );
  assert.match(
    renderDocDetailView(data, secDoc, null, st, "beginner"),
    /불러오는 중/,
  );
  assert.match(
    renderDocDetailView(data, secDoc, secChunk, st, "beginner", "sec-1"),
    /readable-document/,
  );
  assert.doesNotMatch(
    renderDocDetailView(
      data,
      secDoc,
      secChunk,
      { sidebarCollapsed: false },
      "original",
    ),
    /readable-document/,
  );
  assert.match(
    renderDocDetailView(
      {},
      {
        id: "no-toc-doc",
        title: "무목차",
        category: "참고",
        importance: "참고",
        path: "a.md",
        summary: "요약",
        toc: [],
      },
      { easyHtml: "<p>본문</p>" },
      {},
      "original",
    ),
    /no-toc/,
  );

  const erdDoc = (data.documents as { id: string }[]).find(
    (d) => d.id === "erd-schema",
  );
  const erdChunk = JSON.parse(
    fs.readFileSync("public/my-cheongyak/data/docs/erd-schema.json", "utf8"),
  );
  assert.match(
    renderDocDetailView(data, erdDoc, erdChunk, st, "beginner"),
    /notice_complex_id/,
  );
  assert.match(
    renderDocDetailView(
      data,
      erdDoc,
      { easyHtml: "<p>다이어그램없음</p>" },
      st,
      "beginner",
    ),
    /notice_complex_id/,
  );

  const oapiDoc = (data.documents as { id: string }[]).find(
    (d) => d.id === "openapi-first",
  );
  const oapiChunk = JSON.parse(
    fs.readFileSync("public/my-cheongyak/data/docs/openapi-first.json", "utf8"),
  );
  assert.match(
    renderDocDetailView(data, oapiDoc, oapiChunk, st, "beginner", null),
    /api-op/,
  );
  assert.match(
    renderDocDetailView(data, oapiDoc, null, st, "beginner", null),
    /원본 문서 탭에서 전체 YAML 보기/,
  );

  const fullApiDoc = (data.documents as { id: string }[]).find(
    (d) => d.id === "openapi-full",
  );
  const fullApiChunk = JSON.parse(
    fs.readFileSync("public/my-cheongyak/data/docs/openapi-full.json", "utf8"),
  );
  assert.match(
    renderDocDetailView(data, fullApiDoc, fullApiChunk, st, "beginner", null),
    /api-op/,
  );

  assert.match(renderErdDataExample(), /notice_complex_id/);
  assert.match(renderCheongyakView(data), /doc-toc-list/);
  assert.match(renderCheongyakView({}), /page-wrap/);
  assert.match(renderGlossaryView(data), /glossary-search-input/);
  assert.match(renderGlossaryView({}), /일치하는 용어가 없습니다/);
  assert.match(renderGlossaryView(data, "쿠키"), /glossary-search-input/);
  assert.match(
    renderGlossaryView(data, "없는용어xyz"),
    /일치하는 용어가 없습니다/,
  );
  assert.match(renderLayoutFooter(data, false), new RegExp(shortSha));
  assert.match(renderLayoutFooter({}, true), /storage-warn/);
  assert.equal(renderSearchModalHtml("", [], false), "");
  assert.match(renderSearchModalHtml("", [], true), /empty-state/);
  assert.match(
    renderSearchModalHtml("공고", searchPortal(data, "공고", 5), true),
    /search-modal/,
  );

  // Interactive visual widgets
  assert.match(renderVisualsLabView("all"), /erd-explorer/);
  assert.match(renderVisualsLabView("api-sim"), /api-sim/);
  assert.match(renderVisualsLabView("unknown"), /erd-explorer/);
  assert.match(renderErdWidgetHtml({}, "missing"), /empty-state/);
  assert.match(
    renderErdWidgetHtml(data, "announcement"),
    /speculative_overheated/,
  );
  assert.match(
    renderErdWidgetHtml(data, "guest_draft"),
    /guest_draft_expires_at_idx/,
  );
  for (const opId of [
    "getAnnouncement",
    "listAnnouncements",
    "createGuestDraft",
  ]) {
    assert.match(
      renderApiSimWidgetHtml({
        opId,
        mode: "contract",
        input: { hasValidBody: false },
      }),
      /HTTP/,
    );
  }
  assert.match(renderApiSimWidgetHtml(), /HTTP 200/);
  assert.match(
    renderEligibilitySimWidgetHtml("seoulAtBoundary", S03_PRESETS[0].params),
    /LOCAL/,
  );
  assert.match(
    renderEligibilitySimWidgetHtml("unknown", {
      ...S03_PRESETS[0].params,
      sourceStatus: "CANCELED_CONFIRMED",
    }),
    /평가 중단|안전하게 보류/,
  );
  assert.match(renderSeqPlayerWidgetHtml("s06", 5), /MISSING_UNCONFIRMED/);
  assert.match(
    renderSeqPlayerWidgetHtml("eligibilityFlow", 4),
    /EligibilityEvaluator/,
  );
  assert.match(renderArchWidgetHtml("first"), /is-dimmed/);
  assert.match(renderArchWidgetHtml("full"), /ArchUnit/);
  assert.match(renderDocGraphWidgetHtml(), /openapi-first/);
});

test("vendored DOMPurify matches the pinned npm package and loads before app.js", () => {
  const vendored = fs.readFileSync("public/my-cheongyak/vendor/purify.es.js");
  const pinned = fs.readFileSync("node_modules/dompurify/dist/purify.es.mjs");
  assert.ok(
    vendored.equals(pinned),
    "public/my-cheongyak/vendor/purify.es.js differs from node_modules; run `npm run portal:vendor`",
  );
  const pkg = JSON.parse(fs.readFileSync("package.json", "utf8")) as {
    dependencies: Record<string, string>;
  };
  assert.match(
    pkg.dependencies.dompurify,
    /^\d+\.\d+\.\d+$/,
    "dompurify must be pinned exactly",
  );

  const html = fs.readFileSync("public/my-cheongyak/index.html", "utf8");
  const mapStart = html.indexOf('<script type="importmap">');
  const appStart = html.indexOf('<script type="module" src="./app.js">');
  assert.ok(
    mapStart >= 0 && mapStart < appStart,
    "import map must precede the app module",
  );
  const mapJson = html
    .slice(mapStart)
    .match(/<script type="importmap">([\s\S]*?)<\/script>/)?.[1];
  assert.deepEqual(JSON.parse(mapJson ?? "{}"), {
    imports: { dompurify: "./vendor/purify.es.js" },
  });
});
