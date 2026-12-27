import { buildCodeHref } from "./router.js";
import {
  esc,
  formatInlineCode,
  githubBlobUrl,
  ICONS,
  renderBadge,
  renderPlainTable,
} from "./ui-helpers.js";

const CODE_TABS = [
  { id: "trace", label: "대표 API 실행 흐름 추적" },
  { id: "explorer", label: "패키지 · 클래스 · 의존성 탐색기" },
  { id: "common", label: "공통 설정 · 보안 · 예외 · 테스트" },
  { id: "scope", label: "구현 현황 vs 전체 MVP API" },
];

const ARCH_RULE_DESCRIPTIONS = {
  applicationHasNoWebDependency:
    "application 계층은 web 컨트롤러, jakarta.servlet, Spring Web에 의존할 수 없습니다 (순수 유스케이스 유지).",
  webDoesNotReachIntoPersistence:
    "web 컨트롤러는 persistence(Entity/Repository)를 직접 호출할 수 없고 반드시 application Service를 거칩니다.",
  otherDomainsDoNotReachIntoInternalLayers:
    "다른 도메인의 web·domain·persistence 내부 계층 침범을 금지하고 오직 공개된 application 계약만 호출합니다.",
  memberModulesExposeOnlyApplication:
    "member 하위 모듈(account·guest·profile·interest·notification 등)끼리도 application 공개 경계로만 연결됩니다.",
  integrationModulesExposeOnlyApplication:
    "외부 연동 모듈(cheongyakhome·lh·kakao·mail·sync)끼리도 application과 허용된 공유 계약으로만 연결됩니다.",
  persistenceDoesNotDependOnHigherLayers:
    "persistence 계층은 상위 application·web 계층을 역참조할 수 없습니다.",
  topLevelDependenciesFollowArchitecture:
    "최상위 패키지(common·housing·member·eligibility·location·personalization·integration)는 아키텍처에 허용된 방향으로만 호출합니다.",
  persistenceTypesStayInPersistence:
    "@Entity와 Spring Data Repository 타입은 반드시 persistence 패키지 안에만 위치합니다.",
  onlySecurityReadsTheSecurityContext:
    "SecurityContextHolder 직접 조회를 common.security 패키지로 제한해 인증 정보 접근을 통제합니다.",
  controllersReadRawQueryThroughApiInput:
    "컨트롤러가 ServletRequest.getParameter 등을 직접 읽지 않고 공통 ApiInput 검증을 거치도록 강제합니다.",
  controllerUsesSpringSecurityPrincipal:
    "회원 ID는 요청 본문·쿼리·헤더(memberId)가 아니라 @AuthenticationPrincipal(AuthenticatedMember)에서만 받습니다.",
  topLevelPackagesDoNotFormCycles:
    "최상위 도메인 패키지 간 순환 의존을 금지합니다.",
  memberAndIntegrationModulesDoNotFormCycles:
    "member 및 integration 하위 모듈 간 순환 의존을 금지합니다.",
};

function renderTraceTab(portalData, query) {
  const walkthroughs = portalData.walkthroughs || [];
  const activeWt = walkthroughs.find((w) => w.id === query.wt) || walkthroughs[0];
  if (!activeWt) return '<p class="empty-state">등록된 코드 추적 데이터가 없습니다.</p>';

  const scenarios = activeWt.scenarios;
  const activeScenario = scenarios.find((s) => s.id === query.scenario) || scenarios[0];
  const stepIndex = Math.max(
    0,
    Math.min(activeWt.steps.length - 1, Number.parseInt(query.step || "0", 10) || 0),
  );
  const currentStep = activeWt.steps[stepIndex];
  const repo = portalData.sourceRepo;
  const sha = portalData.sourceHeadCommit;

  const wtSwitcher = walkthroughs
    .map((w) => {
      const cur = w.id === activeWt.id ? ' aria-current="true"' : "";
      return `<a class="chip"${cur} href="${buildCodeHref("trace", { wt: w.id })}">${esc(w.title)}</a>`;
    })
    .join("");

  const scenarioOptions = scenarios
    .map(
      (s) =>
        `<option value="${esc(s.id)}"${s.id === activeScenario.id ? " selected" : ""}>${esc(s.label)}</option>`,
    )
    .join("");

  const activeStepSet = new Set(activeScenario.activeSteps);
  const stepButtons = activeWt.steps
    .map((st, idx) => {
      const skipped = !activeStepSet.has(idx);
      const selected = idx === stepIndex;
      const cls = `trace-step-btn${selected ? " is-selected" : ""}${skipped ? " is-skipped" : ""}`;
      const href = buildCodeHref("trace", {
        wt: activeWt.id,
        scenario: activeScenario.id,
        step: idx,
      });
      return `<a class="${cls}" href="${href}" aria-current="${selected ? "step" : "false"}"><span class="step-num">${st.order}</span><div><strong>${esc(st.layer)}</strong><small>${esc(st.title)}</small></div></a>`;
    })
    .join("");

  const prevHref =
    stepIndex > 0
      ? buildCodeHref("trace", { wt: activeWt.id, scenario: activeScenario.id, step: stepIndex - 1 })
      : null;
  const nextHref =
    stepIndex < activeWt.steps.length - 1
      ? buildCodeHref("trace", { wt: activeWt.id, scenario: activeScenario.id, step: stepIndex + 1 })
      : null;
  const sourceUrl = githubBlobUrl(repo, sha, currentStep.file);

  const expectedStatus = activeScenario.expectedStatus;
  const statusBadge = renderBadge(`HTTP ${expectedStatus}`, expectedStatus >= 400 ? "warn" : "accent");
  const stepBadge = renderBadge(`${currentStep.order}단계 · ${currentStep.layer}`, "accent");

  return [
    '<section class="detail-block">',
    `<div class="chip-row" role="group" aria-label="추적할 요청 흐름 선택">${wtSwitcher}</div>`,
    '<div class="panel-box trace-header-box">',
    `<div class="hero-status-row">${renderBadge(activeWt.badge, "ok")}<code>${esc(activeScenario.request)}</code>${statusBadge}</div>`,
    `<p>${esc(activeWt.summary)}</p>`,
    '<div class="field-group"><label for="trace-scenario-select">입력 시나리오에 따른 분기 비교</label>',
    `<select id="trace-scenario-select" data-wt-id="${esc(activeWt.id)}">${scenarioOptions}</select></div>`,
    `<p class="trace-outcome"><strong>시나리오 결과:</strong> ${formatInlineCode(activeScenario.outcomeSummary)}</p>`,
    "</div>",
    '<div class="trace-grid">',
    `<nav class="trace-steps-col" aria-label="실행 단계">${stepButtons}</nav>`,
    '<article class="panel-box trace-detail-col">',
    `<div class="hero-status-row">${stepBadge}<a class="text-link" href="${esc(sourceUrl)}" target="_blank" rel="noreferrer"><code>${esc(currentStep.file)}</code> 원본 열기 ${ICONS.external}</a></div>`,
    `<h2>${esc(currentStep.title)}</h2>`,
    `<p><strong>심볼:</strong> <code>${esc(currentStep.symbol)}</code></p>`,
    `<p><strong>설계 이유:</strong> ${formatInlineCode(currentStep.why)}</p>`,
    `<p>${formatInlineCode(currentStep.detail)}</p>`,
    `<div class="code-block"><pre tabindex="0"><code class="language-java">${esc(currentStep.codeExcerpt)}</code></pre></div>`,
    '<div class="trace-nav-actions">',
    prevHref ? `<a class="btn sm" href="${prevHref}">← 이전 단계</a>` : '<button type="button" class="btn sm" disabled>← 이전 단계</button>',
    nextHref ? `<a class="btn sm primary" href="${nextHref}">다음 단계 →</a>` : '<button type="button" class="btn sm" disabled>마지막 단계</button>',
    "</div>",
    "</article>",
    "</div>",
    "</section>",
  ].join("");
}

function renderSelectedClassPanel(portalData, selected, allClasses) {
  if (!selected) return '<p class="empty-state">왼쪽 목록에서 클래스를 선택하세요.</p>';
  const repo = portalData.sourceRepo;
  const sha = portalData.sourceHeadCommit;
  const callers = allClasses
    .filter((c) => c.dependencies.includes(selected.name))
    .map((c) => c.name);

  const methodRows = selected.methods.map((m) => {
    const badge =
      m.status === "stub-501"
        ? renderBadge("501 TODO", "warn")
        : m.status === "contract"
          ? renderBadge("인터페이스 계약", "info")
          : renderBadge("구현 완료", "ok");
    return [
      `<code>${esc(m.name)}(${esc(m.params)})</code>`,
      `<code>${esc(m.returnType)}</code>`,
      badge,
      `<a href="${esc(githubBlobUrl(repo, sha, selected.path, m.line))}" target="_blank" rel="noreferrer">L${esc(m.line)}</a>`,
    ];
  });

  const depsHtml = selected.dependencies.length
    ? selected.dependencies
        .map(
          (dep) =>
            `<a class="id-chip" href="${buildCodeHref("explorer", { cls: dep })}"><code>${esc(dep)}</code></a>`,
        )
        .join("")
    : '<span class="muted">주입 의존성 없음</span>';

  const callersHtml = callers.length
    ? callers
        .map(
          (caller) =>
            `<a class="id-chip" href="${buildCodeHref("explorer", { cls: caller })}"><code>${esc(caller)}</code></a>`,
        )
        .join("")
    : '<span class="muted">직접 주입 호출자 없음 (진입점 또는 DTO/설정)</span>';

  const annotationsHtml = selected.annotations.length
    ? `<p><strong>어노테이션:</strong> ${selected.annotations.map((a) => "<code>" + esc(a) + "</code>").join(" ")}</p>`
    : "";

  return [
    '<article class="panel-box">',
    `<div class="hero-status-row">${renderBadge(selected.domain, "accent")}${renderBadge(selected.layer)}${renderBadge(selected.kind)}${selected.status === "implemented" ? renderBadge("구현 완료", "ok") : renderBadge("TODO 포함", "warn")}</div>`,
    `<h2>${esc(selected.name)}</h2>`,
    `<p class="muted"><code>${esc(selected.packageName)}</code> · ${esc(selected.lineCount)}줄 · <a href="${esc(githubBlobUrl(repo, sha, selected.path))}" target="_blank" rel="noreferrer">GitHub 소스 보기 ${ICONS.external}</a></p>`,
    annotationsHtml,
    `<div class="dep-grid"><div><strong>이 클래스가 호출·주입받는 대상:</strong><div class="chip-links">${depsHtml}</div></div><div><strong>이 클래스를 주입받는 상위 클래스:</strong><div class="chip-links">${callersHtml}</div></div></div>`,
    "<h3>메서드 시그니처 및 구현 상태</h3>",
    methodRows.length
      ? renderPlainTable(["메서드", "반환 타입", "상태", "줄"], methodRows)
      : '<p class="muted">선언된 일반 메서드가 없는 데이터 record/상수 타입입니다.</p>',
    "</article>",
  ].join("");
}

function renderExplorerTab(portalData, query) {
  const java = portalData.backendFacts?.java || {};
  const classes = java.productionClasses || [];
  const domainFilter = query.domain || "all";
  const statusFilter = query.status || "all";
  const q = String(query.q || "").trim().toLowerCase();

  const preferredOrder = [
    "common",
    "housing",
    "integration",
    "member.guest",
    "member",
    "eligibility",
    "location",
    "personalization",
  ];
  const presentDomains = new Set(classes.map((c) => c.domain).filter(Boolean));
  const extraDomains = [...presentDomains]
    .filter((d) => !preferredOrder.includes(d))
    .sort((a, b) => a.localeCompare(b));
  const domains = [
    "all",
    ...preferredOrder.filter((d) => presentDomains.has(d) || ["common", "housing", "integration", "member.guest", "eligibility"].includes(d)),
    ...extraDomains,
  ];
  const filtered = classes.filter((c) => {
    if (domainFilter !== "all" && c.domain !== domainFilter) return false;
    if (statusFilter === "implemented" && c.status !== "implemented") return false;
    if (statusFilter === "stub" && c.status === "implemented") return false;
    if (q && !`${c.name} ${c.packageName}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const selected =
    classes.find((c) => c.name === query.cls) || filtered[0] || classes[0] || null;

  const domainChips = domains
    .map((d) => {
      const label = d === "all" ? `전체 (${classes.length})` : d;
      const cur = d === domainFilter ? ' aria-current="true"' : "";
      return `<a class="chip"${cur} href="${buildCodeHref("explorer", { domain: d, status: statusFilter })}">${esc(label)}</a>`;
    })
    .join("");

  const classLinks = filtered
    .map((c) => {
      const isCur = c.name === selected?.name;
      const dot = c.status === "implemented" ? "●" : "◐";
      return `<a class="explorer-item${isCur ? " active" : ""}" href="${buildCodeHref("explorer", { domain: domainFilter, status: statusFilter, cls: c.name })}"><span>${dot} <strong>${esc(c.name)}</strong></span><small>${esc(c.layer)}</small></a>`;
    })
    .join("");

  const archRows = (java.archRules || []).map((r) => [
    `<code>${esc(r.id)}</code>`,
    esc(ARCH_RULE_DESCRIPTIONS[r.id] || "ArchitectureTest 계층 보호 규칙"),
  ]);

  return [
    '<section class="detail-block">',
    `<div class="chip-row" role="group" aria-label="도메인 패키지 필터">${domainChips}</div>`,
    '<div class="explorer-toolbar">',
    `<a class="chip"${statusFilter === "all" ? ' aria-current="true"' : ""} href="${buildCodeHref("explorer", { domain: domainFilter, status: "all" })}">전체 상태</a>`,
    `<a class="chip"${statusFilter === "implemented" ? ' aria-current="true"' : ""} href="${buildCodeHref("explorer", { domain: domainFilter, status: "implemented" })}">● 구현 완료</a>`,
    `<a class="chip"${statusFilter === "stub" ? ' aria-current="true"' : ""} href="${buildCodeHref("explorer", { domain: domainFilter, status: "stub" })}">◐ 501 TODO 포함</a>`,
    "</div>",
    '<div class="explorer-grid">',
    `<nav class="explorer-list" aria-label="클래스 목록">${classLinks || '<p class="muted">조건에 맞는 클래스가 없습니다.</p>'}</nav>`,
    renderSelectedClassPanel(portalData, selected, classes),
    "</div>",
    "</section>",
    '<section class="detail-block">',
    `<h2>ArchUnit 자동 강제 계층 규칙 (ArchitectureTest.java · ${archRows.length}개)</h2>`,
    renderPlainTable(["검증 규칙 메서드", "강제하는 아키텍처 경계"], archRows),
    "</section>",
  ].join("");
}

function renderCommonTab(portalData) {
  const pillars = portalData.commonPillars || [];
  const testClasses = portalData.backendFacts?.java?.testClasses || [];
  const cards = pillars
    .map((p) => {
      const classCodes = p.classes.map((c) => `<code>${esc(c)}</code>`).join(" ");
      return `<article class="concept-card"><h2>${esc(p.title)}</h2><p class="chip-links">${classCodes}</p><dl class="why-how-grid"><dt>필요성</dt><dd>${formatInlineCode(p.why)}</dd><dt>기존 방식의 문제</dt><dd>${formatInlineCode(p.problem)}</dd><dt>해결 방법</dt><dd>${formatInlineCode(p.solution)}</dd><dt>실제 동작 원리</dt><dd>${formatInlineCode(p.howItWorks)}</dd></dl></article>`;
    })
    .join("");

  const testRows = testClasses.map((tc) => [
    `<code>${esc(tc.name)}</code>`,
    esc(tc.suite === "integrationTest" ? "통합 (Testcontainers)" : "단위 / 아키텍처"),
    esc(String(tc.activeCount)),
    tc.disabledCount > 0 ? renderBadge(`@Disabled ${tc.disabledCount}개`, "warn") : renderBadge("전부 활성", "ok"),
  ]);

  return [
    `<section class="detail-block"><div class="concept-stack">${cards}</div></section>`,
    '<section class="detail-block">',
    `<h2>백엔드 테스트 스위트 현황 (${testClasses.length}개 테스트 클래스 자동 추출)</h2>`,
    renderPlainTable(["테스트 클래스", "스위트", "활성 @Test", "가이드 템플릿 상태"], testRows),
    "</section>",
  ].join("");
}

function renderScopeTab(portalData, query) {
  const scopeRows = (portalData.mvpScopeComparison || []).map((r) => [
    `<strong>${esc(r.domain)}</strong>`,
    esc(r.skeletonNow),
    esc(r.midtermTarget),
    esc(r.finalMvpTarget),
  ]);

  const ops = portalData.backendFacts?.apis?.operations || [];
  const apiCounts = portalData.backendFacts?.apis?.counts || {};
  const stageFilter = query.stage || "all";
  const visibleOps = ops.filter((o) => stageFilter === "all" || o.status === stageFilter);

  const apiRows = visibleOps.map((op) => {
    const statusBadge =
      op.status === "implemented"
        ? renderBadge("구현 완료 (동작)", "ok")
        : op.status === "skeleton-guarded"
          ? renderBadge("앞단 가드 + 501 TODO", "warn")
          : renderBadge("후속 MVP 초안 (미구현)", "");
    return [
      `<code>${esc(op.method)} ${esc(op.path)}</code>`,
      `<code>${esc(op.operationId)}</code>`,
      esc(op.summary),
      statusBadge,
    ];
  });

  return [
    '<section class="detail-block">',
    `<div class="callout info"><div class="callout-title">구현 상태 정직성 원칙</div><p>설계 문서(전체 OpenAPI ${apiCounts.totalMvp ?? ops.length}개)에 존재한다고 해서 현재 서버에서 동작하는 기능이 아닙니다. 아래 표는 실제 백엔드 코드와 <code>x-scaffolding-contract</code>에서 기계적으로 대조한 현재 사실입니다.</p></div>`,
    "<h2>도메인별 현재 구현 상태 vs 중간 발표(12/16) vs 최종 MVP(01/07)</h2>",
    renderPlainTable(
      ["도메인", `현재 구현 상태 (${portalData.sourceHeadShort || "latest"})`, "12/16 중간 발표 범위 (첫 통합 7 API)", `01/07 최종 발표 목표 (전체 ${apiCounts.totalMvp ?? ops.length} API + 선택 6개)`],
      scopeRows,
    ),
    "</section>",
    '<section class="detail-block">',
    `<h2>전체 ${apiCounts.totalMvp ?? ops.length}개 OpenAPI 엔드포인트 구현 상태 전수 대조</h2>`,
    '<div class="chip-row" role="group" aria-label="API 구현 단계 필터">',
    `<a class="chip"${stageFilter === "all" ? ' aria-current="true"' : ""} href="${buildCodeHref("scope", { stage: "all" })}">전체 (${ops.length})</a>`,
    `<a class="chip"${stageFilter === "implemented" ? ' aria-current="true"' : ""} href="${buildCodeHref("scope", { stage: "implemented" })}">구현 완료 (${apiCounts.implemented ?? 0})</a>`,
    `<a class="chip"${stageFilter === "skeleton-guarded" ? ' aria-current="true"' : ""} href="${buildCodeHref("scope", { stage: "skeleton-guarded" })}">501 스켈레톤 (${apiCounts.skeletonGuarded ?? 0})</a>`,
    `<a class="chip"${stageFilter === "planned-mvp" ? ' aria-current="true"' : ""} href="${buildCodeHref("scope", { stage: "planned-mvp" })}">후속 MVP 미구현 초안 (${apiCounts.plannedMvp ?? 0})</a>`,
    "</div>",
    renderPlainTable(["엔드포인트", "operationId", "역할", "현재 코드 상태"], apiRows),
    "</section>",
  ].join("");
}

export function renderCodeStudioView(portalData, query = {}) {
  const activeTab = CODE_TABS.some((t) => t.id === query.tab) ? query.tab : "trace";
  const tabHtml = CODE_TABS.map(
    (t) =>
      `<a class="tab-btn" role="tab" id="ctab-${t.id}" aria-selected="${t.id === activeTab}" href="${buildCodeHref(t.id)}">${esc(t.label)}</a>`,
  ).join("");

  let bodyHtml = "";
  if (activeTab === "explorer") bodyHtml = renderExplorerTab(portalData, query);
  else if (activeTab === "common") bodyHtml = renderCommonTab(portalData);
  else if (activeTab === "scope") bodyHtml = renderScopeTab(portalData, query);
  else bodyHtml = renderTraceTab(portalData, query);

  return [
    '<div class="page-wrap">',
    '<header class="page-header">',
    renderBadge(`실제 백엔드 소스 연결 · develop@${portalData.sourceHeadShort || "latest"}`, "accent"),
    "<h1>실제 스켈레톤 코드 · 요청 흐름 학습 스튜디오</h1>",
    `<p>구현된 대표 API의 7단계 실행 경로를 코드와 함께 재생하고, ${portalData.backendFacts?.java?.counts?.productionClassCount || 55}개 프로덕션 클래스·의존성·ArchUnit 규칙과 ${portalData.backendFacts?.apis?.counts?.totalMvp ?? "전체"}개 API의 실제 구현 상태를 탐색합니다.</p>`,
    "</header>",
    `<div class="mode-tabs"><div class="tablist" role="tablist" aria-label="코드 학습 보기 전환">${tabHtml}</div></div>`,
    `<div role="tabpanel" aria-labelledby="ctab-${activeTab}">${bodyHtml}</div>`,
    "</div>",
  ].join("");
}
