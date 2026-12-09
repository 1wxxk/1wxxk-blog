import { formatDday, getIssue, trackSummary } from "./issues-data.js";
import { buildCodeHref, buildDocHref, buildFeatureHref, buildIssueHref } from "./router.js";
import { validateBranchName } from "./state.js";
import {
  esc,
  githubIssueUrl,
  ICONS,
  renderBadge,
  renderFold,
  renderPlainTable,
} from "./ui-helpers.js";
import { renderMyWorkPanel, renderRolePicker, renderSnapshotNotice } from "./views-issues.js";

const NAV_ITEMS = [
  { key: "home", label: "홈", href: "#/", match: (parts) => parts.length === 0 },
  { key: "issues", label: "내 업무", href: "#/issues", match: (parts) => parts[0] === "issues" },
  { key: "features", label: "개발 가이드", href: "#/features", match: (parts) => parts[0] === "features" },
  { key: "code", label: "코드 · 흐름", href: "#/code", match: (parts) => parts[0] === "code" },
  { key: "decisions", label: "설계 근거", href: "#/decisions", match: (parts) => parts[0] === "decisions" },
  { key: "start", label: "환경 · 협업", href: "#/start", match: (parts) => parts[0] === "start" },
  { key: "visuals", label: "시각화 · 시뮬", href: "#/visuals", match: (parts) => parts[0] === "visuals" },
  { key: "docs", label: "문서", href: "#/docs", match: (parts) => parts[0] === "docs" },
  { key: "cheongyak", label: "청약 입문", href: "#/cheongyak", match: (parts) => parts[0] === "cheongyak" },
  { key: "glossary", label: "용어", href: "#/glossary", match: (parts) => parts[0] === "glossary" },
];

export function renderLayoutHeader(route, portalData, uiState = {}) {
  const isFileProtocol =
    typeof globalThis.location !== "undefined" && globalThis.location.protocol === "file:";
  const blogHref = isFileProtocol ? "https://1wxxk.com/" : "/";
  const navClass = uiState.mobileMenuOpen ? "main-nav is-open" : "main-nav";
  const navLinks = NAV_ITEMS.map((item) => {
    const active = item.match(route.parts || []);
    const aria = active ? ' aria-current="page"' : "";
    const cls = active ? "nav-link active" : "nav-link";
    return `<a class="${cls}" href="${item.href}"${aria}>${esc(item.label)}</a>`;
  }).join("");
  const shortSha = portalData.sourceHeadShort || "develop";

  return [
    '<header class="site-header">',
    '<div class="header-inner">',
    '<div class="brand-group">',
    `<a class="blog-home-link" href="${blogHref}" aria-label="1wxxk 블로그 홈">1wxxk</a>`,
    '<span class="brand-sep" aria-hidden="true">/</span>',
    '<a class="brand" href="#/">',
    '<img class="brand-mark" src="/images/projects/my-cheongyak.png" alt="" width="22" height="22">',
    '<span class="brand-title">마이청약 개발·학습 포털</span>',
    "</a>",
    `<span class="sync-pill" title="백엔드 origin/develop 기준 커밋">develop@${esc(shortSha)}</span>`,
    "</div>",
    `<nav id="main-nav" class="${navClass}" aria-label="포털 주요 메뉴">${navLinks}</nav>`,
    '<div class="header-actions">',
    `<button type="button" class="search-trigger" id="open-search-btn" aria-label="통합 검색 열기">${ICONS.search}<span class="search-label">검색</span><kbd class="kbd">/</kbd></button>`,
    `<button type="button" class="icon-btn theme-toggle" id="theme-toggle-btn" aria-label="밝은 모드와 어두운 모드 전환">${ICONS.sun}${ICONS.moon}</button>`,
    `<button type="button" class="icon-btn menu-toggle" id="menu-toggle-btn" aria-label="메뉴 열기" aria-expanded="${Boolean(uiState.mobileMenuOpen)}">${uiState.mobileMenuOpen ? ICONS.close : ICONS.menu}</button>`,
    "</div>",
    "</div>",
    "</header>",
  ].join("");
}

export function renderLayoutFooter(portalData, storageWarning = false) {
  const repoUrl = portalData.sourceRepo || "https://github.com/kt-techup-back1/my-cheongyak";
  const sha = portalData.sourceHeadShort || "develop";
  const fullSha = portalData.sourceHeadCommit || "develop";
  const genDate = portalData.generatedAt || "";
  const warnHtml = storageWarning
    ? '<p class="storage-warn">브라우저 저장소가 제한되어 현재 탭 메모리에만 체크리스트를 임시 보관합니다. 필요하면 JSON 내보내기를 이용해 주세요.</p>'
    : "";

  return [
    '<footer class="site-footer">',
    '<div class="footer-inner">',
    '<div class="footer-meta">',
    `<p>원본 백엔드: <a href="${esc(repoUrl)}" target="_blank" rel="noreferrer">kt-techup-back1/my-cheongyak</a> · 기준 커밋 <a href="${esc(repoUrl)}/commit/${esc(fullSha)}" target="_blank" rel="noreferrer"><code>${esc(sha)}</code></a> (${esc(genDate)})</p>`,
    "<p class=\"muted\">기계 추출 사실(클래스·TODO·Flyway·OpenAPI)과 학습 해설을 분리 관리하며, 미구현 기능은 실제 상태(501/후속 초안) 그대로 표기합니다.</p>",
    warnHtml,
    "</div>",
    '<div class="footer-actions">',
    '<button type="button" class="btn sm ghost" id="export-progress-btn">진도 내보내기</button>',
    '<label class="btn sm ghost" for="import-progress-input">진도 가져오기</label>',
    '<input type="file" id="import-progress-input" accept="application/json" class="sr-only">',
    '<button type="button" class="btn sm ghost" id="reset-progress-btn">초기화</button>',
    "</div>",
    "</div>",
    "</footer>",
  ].join("");
}

export function renderSearchModalHtml(query, hits, isOpen) {
  if (!isOpen) return "";
  const hitRows =
    hits.length === 0
      ? '<p class="empty-state">검색어를 입력하면 클래스·TODO(#61~#71)·API·설계문서·용어를 바로 찾습니다.</p>'
      : hits
          .map(
            (h) =>
              `<a class="search-hit" href="${h.href}" data-search-pick><div class="search-hit-top">${renderBadge(h.kind)}<span class="search-hit-title">${esc(h.title)}</span></div><div class="search-hit-sub">${esc(h.sub)}</div></a>`,
          )
          .join("");

  return [
    '<div class="modal-backdrop" id="search-modal" role="dialog" aria-modal="true" aria-label="포털 통합 검색">',
    '<div class="modal-box">',
    '<div class="modal-search-bar">',
    ICONS.search,
    `<label for="global-search-input" class="sr-only">클래스, 이슈, API, 문서, 용어 검색</label>`,
    `<input type="search" id="global-search-input" name="portal-search" autocomplete="off" spellcheck="false" placeholder="클래스명, #61, /api/v1, 테이블, 문서, 용어 검색…" value="${esc(query)}">`,
    '<button type="button" class="btn sm ghost" id="close-search-btn" aria-label="검색 닫기">Esc</button>',
    "</div>",
    `<div class="modal-results" aria-live="polite">${hitRows}</div>`,
    "</div>",
    "</div>",
  ].join("");
}

function countTrackChecklistDone(track, checklists) {
  const items = track.checklist || [];
  let done = 0;
  for (let i = 0; i < items.length; i += 1) {
    if (checklists[`${track.id}:${i}`]) done += 1;
  }
  return { done, total: items.length };
}

function renderHomeTrackCard(track, state, ctx) {
  const progress = countTrackChecklistDone(track, state.checklists || {});
  const summary = trackSummary(ctx, track);
  const issueTags = (track.subIssues || [])
    .map((s) => {
      const live = getIssue(ctx, s.number);
      const mark = live?.state === "closed" ? " ✓" : "";
      return `<code>#${esc(s.number)}${mark}</code>`;
    })
    .join(" ");
  const todoCount = (track.todos || []).length;
  const todoText = todoCount > 0 ? `코드 TODO ${todoCount}건` : "기반 구축 완료";
  const prNote = summary.openPulls.length ? ` · PR ${summary.openPulls.length}` : "";
  const liveText = ctx
    ? `이슈 ${summary.closed}/${summary.total} 완료 · 해야 할 일 ${summary.tasks.done}/${summary.tasks.total}${prNote}`
    : todoText;
  const footRight = ctx ? todoText : `체크 ${progress.done}/${progress.total}`;
  const mine = state.myTrack === track.id;

  return [
    `<a class="track-card${mine ? " is-mine" : ""}" href="${buildFeatureHref(track.id)}">`,
    `<div class="track-card-top">${renderBadge(track.roleLabel, "accent")}${mine ? renderBadge("내 담당", "ok") : ""}<span>${issueTags}</span></div>`,
    `<h3>${esc(track.title)}</h3>`,
    `<p>${esc(track.purpose).slice(0, 115)}…</p>`,
    `<div class="track-card-foot"><span>${esc(liveText)}</span><span>${esc(footRight)}</span></div>`,
    "</a>",
  ].join("");
}

function renderHomeMilestones(ctx) {
  const items = [...ctx.milestones.values()]
    .map((m) => {
      const issues = ctx.snapshot.issues.filter((i) => i.milestone === m.number);
      const open = issues.filter((i) => i.state === "open").length;
      const due = m.dueOn ? new Date(`${m.dueOn}T00:00:00+09:00`) : null;
      const days = due ? Math.ceil((due.getTime() - Date.now()) / 86400000) : null;
      const label = m.dueOn ? `${m.dueOn.slice(5).replace("-", "/")} · ${formatDday(days)}` : "일정 미정";
      return `<li><strong>${esc(m.title)} · ${esc(label)}</strong><span>열린 이슈 ${esc(open)}건 / 전체 ${esc(issues.length)}건</span></li>`;
    })
    .join("");
  return `<ul class="milestone-list">${items}</ul><p class="muted">GitHub 마일스톤 기준입니다.</p>`;
}

function renderFallbackSchedule() {
  return [
    '<ul class="milestone-list">',
    "<li><strong>12/09 ~ 12/11</strong><span>4개 기능 트랙(#61~#71) 병렬 구현 및 단위·통합 테스트 연결</span></li>",
    "<li><strong>12/14 (월)</strong><span>신규 기능 중단 · 첫 통합 7개 API 전체 흐름 통합 및 버그 수정</span></li>",
    "<li><strong>12/15 18:00 · 12/16</strong><span>중간 발표 자료 제출(develop → main) 및 12/16 중간 발표</span></li>",
    "<li><strong>12/17 ~ 12/24</strong><span>JWT 회원 인증·비회원 초안 이관·관심 공고 핵심 통합 완료</span></li>",
    "<li><strong>2027/01/04 ~ 01/07</strong><span>최종 시연본 확정, 회귀·성능 검증 및 01/07 최종 발표</span></li>",
    "</ul>",
  ].join("");
}

export function renderHomeView(portalData, state, ctx = null) {
  const facts = portalData.backendFacts || {};
  const apiCounts = facts.apis?.counts || {};
  const javaCounts = facts.java?.counts || {};
  const dbTables = facts.database?.tables?.length || 8;
  const docCount = (portalData.documents || []).length;
  const repoUrl = portalData.sourceRepo || "https://github.com/kt-techup-back1/my-cheongyak";
  const activeTracks = (portalData.features || []).filter((f) => f.id !== "followup-mvp");
  const cardsHtml = activeTracks.map((t) => renderHomeTrackCard(t, state, ctx)).join("");
  const myPanel = state.myTrack ? renderMyWorkPanel(portalData, ctx, state) : "";
  const resumeHref =
    state.lastLocation && state.lastLocation !== "#/" ? state.lastLocation : "#/features";

  return [
    '<div class="page-wrap">',
    '<section class="hero-section">',
    '<div class="hero-status-row">',
    renderBadge(`백엔드 동기화: develop @ ${portalData.sourceHeadShort || "latest"}`, "ok"),
    renderBadge("12/09 병렬 개발 → 12/16 중간 발표 → 2027/01/07 최종 발표"),
    "</div>",
    "<h1>마이청약 백엔드 개발·학습 통합 포털</h1>",
    '<p class="hero-lead">내 담당 이슈를 고르면 무엇을, 어디서, 어떤 순서로 만들지 한 화면에서 확인합니다. 이슈 상태는 GitHub, 코드 위치는 백엔드 소스에서 자동으로 가져옵니다.</p>',
    '<div class="hero-cta-row">',
    `<a class="btn primary" href="#/issues">내 업무·업무 지도 ${ICONS.arrowRight}</a>`,
    `<a class="btn" href="#/features">담당 기능 개발 가이드</a>`,
    `<a class="btn" href="${buildCodeHref("trace")}">대표 API 실제 코드 흐름</a>`,
    '<a class="btn" href="#/start">로컬 5분 실행 · 브랜치 검증</a>',
    `<a class="btn ghost" href="${esc(resumeHref)}">마지막 위치 이어보기</a>`,
    "</div>",
    '<div class="metric-strip" aria-label="최신 백엔드 스켈레톤 지표">',
    `<div class="metric-cell"><strong>${esc(apiCounts.implemented ?? 1)} / ${esc(apiCounts.firstIntegrationTotal ?? 7)}</strong><span>첫 통합 구현 완료 API (전체 MVP ${esc(apiCounts.totalMvp ?? 42)}개)</span></div>`,
    `<div class="metric-cell"><strong>${esc(javaCounts.productionTodoCount ?? 26)}개</strong><span>프로덕션 코드 TODO (테스트 가이드 ${esc(javaCounts.testTodoCount ?? 30)}개)</span></div>`,
    ctx
      ? `<div class="metric-cell"><strong>이슈 ${esc(ctx.snapshot.counts.open)} · PR ${esc(ctx.snapshot.counts.openPulls)}</strong><span>열린 GitHub 이슈와 Pull Request</span></div>`
      : `<div class="metric-cell"><strong>${esc(dbTables)}개 테이블</strong><span>Flyway V1·V2 + JPA 엔티티 매핑 완료</span></div>`,
    `<div class="metric-cell"><strong>${esc(docCount)}건 문서</strong><span>설계·학습·환경·CI 문서 최신 반영</span></div>`,
    "</div>",
    "</section>",

    '<section class="home-block home-my-work">',
    renderRolePicker(portalData, state),
    myPanel,
    renderSnapshotNotice(portalData, ctx),
    "</section>",

    '<section class="home-block">',
    '<div class="section-head"><h2>1. 담당 기능 트랙 (12/09 병렬 개발)</h2><a class="text-link" href="#/features">전체 트랙·후속 MVP 보기 →</a></div>',
    `<div class="track-grid">${cardsHtml}</div>`,
    "</section>",

    '<section class="home-block two-col-grid">',
    '<div class="panel-box">',
    "<h2>2. 처음이거나 개념이 막힐 때</h2>",
    '<ul class="clean-link-list">',
    '<li><a href="#/cheongyak"><strong>청약 도메인 입문서</strong></a> — 주택 유형·공급 방식·예치금·거주 기간 개념을 인터랙티브 도식으로 익힙니다.</li>',
    `<li><a href="${buildCodeHref("trace")}"><strong>구현된 대표 API 7단계 코드 추적</strong></a> — <code>GET /api/v1/announcements/1024</code>가 필터부터 DB·응답까지 움직이는 실제 코드를 따라갑니다.</li>`,
    `<li><a href="${buildDocHref("learning-guide")}"><strong>백엔드 학습 가이드</strong></a> — 폴더 구조, 의존성 주입(DI), 트랜잭션과 테스트 작성 순서를 쉽게 설명합니다.</li>`,
    `<li><a href="${buildDocHref("ci-cd")}"><strong>CI/CD 운영 기준</strong></a> — 10개 필수 PR 검사, JaCoCo LINE 70%+, Redocly OpenAPI 검증과 KT 선택 과업을 확인합니다.</li>`,
    "</ul>",
    "</div>",
    '<div class="panel-box">',
    "<h2>3. 일정 및 GitHub 협업 바로가기</h2>",
    ctx ? renderHomeMilestones(ctx) : renderFallbackSchedule(),
    '<div class="inline-links">',
    `<a class="btn sm" href="${esc(repoUrl)}/issues" target="_blank" rel="noreferrer">GitHub 이슈 ${ICONS.external}</a>`,
    `<a class="btn sm" href="${esc(repoUrl)}/pulls" target="_blank" rel="noreferrer">Pull Requests ${ICONS.external}</a>`,
    `<a class="btn sm" href="${esc(repoUrl)}/actions" target="_blank" rel="noreferrer">Actions CI ${ICONS.external}</a>`,
    "</div>",
    "</div>",
    "</section>",
    "</div>",
  ].join("");
}

export function renderBranchValidatorResult(draft) {
  const candidate = `${draft.type || "feature"}/${draft.domain || "공고"}/${draft.issue || "61"}-${draft.slug || "announcement-list"}`;
  const check = validateBranchName(candidate);
  if (!check.valid) {
    return `<div class="callout warn"><div class="callout-title">브랜치 규칙 불일치</div><p><code>${esc(check.normalized)}</code> — ${esc(check.reason)}</p></div>`;
  }
  return [
    '<div class="branch-result-ok">',
    `<p>${renderBadge("branch-name.yml 통과", "ok")} <code>${esc(check.normalized)}</code></p>`,
    `<div class="code-line-copy"><code>${esc(check.gitCommand)}</code><button type="button" class="btn sm" data-copy-text="${esc(check.gitCommand)}">${ICONS.copy} 복사</button></div>`,
    `<p class="muted">PR 본문 <code>## 연결된 이슈 (필수)</code> 줄에 반드시 단독으로 <code>${esc(check.prClosesLine)}</code> 를 적어야 이슈 연결 검사를 통과합니다.</p>`,
    "</div>",
  ].join("");
}

export function renderStartView(portalData, branchDraft = {}) {
  const env = portalData.backendFacts?.environment || {};
  const repoUrl = portalData.sourceRepo || "https://github.com/kt-techup-back1/my-cheongyak";
  const draft = {
    type: branchDraft.type || "feature",
    domain: branchDraft.domain || "공고",
    issue: branchDraft.issue || "61",
    slug: branchDraft.slug || "announcement-list",
  };

  const ciRows = [
    ["1~4. 협업 규칙 4종", "브랜치 정규식 · 이슈 연결(Closes #번호) · PR 제목(feat: …) · PR 본문 필수 항목/체크박스"],
    ["5~8. 보안·워크플로 4종", "Workflow lint(actionlint) · Secret scan(Gitleaks) · Dependency review · Actions audit(zizmor)"],
    ["9. OpenAPI 계약", "Redocly CLI로 첫 통합(7 API) + 전체 MVP(42 API) 두 명세 동시 문법·참조 검증"],
    ["10. 백엔드 품질·커버리지", "Gradle Wrapper 검증 + clean check assemble(단위·ArchUnit·Testcontainers·Checkstyle·JaCoCo LINE 70%+) + SonarCloud"],
  ];

  const pitfalls = [
    renderFold(
      "IntelliJ에서 main() 옆 ▶ 버튼으로 실행했더니 DATABASE_URL 오류가 나요",
      "<p><code>gradlew bootRun</code>과 달리 IntelliJ 기본 실행은 프로필이 비어 있습니다. 우측 상단 실행 구성에서 저장소 공유 구성인 <strong><code>MyCheongyak (local)</code></strong>을 고르세요.</p>",
    ),
    renderFold(
      "내 PC에 이미 PostgreSQL(5432)이 깔려 있는데 포트 충돌이 나나요?",
      `<p>충돌하지 않게 로컬 Docker DB는 호스트 <strong><code>127.0.0.1:${esc(env.localDbPort || "15432")}</code></strong> 포트를 씁니다. <code>docker compose ps</code>에서 <code>healthy</code> 상태인지 확인하세요.</p>`,
    ),
    renderFold(
      "팀 공용 Supabase(shared-dev)에 연결할 때 주의할 점은?",
      "<p>루트 <code>.env</code>가 아니라 <strong><code>.env.shared-dev</code></strong> 파일을 만들고 Session Pooler(<code>:5432</code>) JDBC URL과 <code>역할.PROJECT-REF</code> 계정을 넣습니다. 공용 DB에서는 Flyway를 임의 실행하지 않으며 서버는 내 PC(<code>127.0.0.1</code>)에서만 열립니다.</p>",
    ),
    renderFold(
      "구현 전에 TODO(이름, #이슈번호) 표시만 먼저 PR로 올리면 왜 안 되나요?",
      "<p>PR 필수 규칙상 <code>Closes #이슈번호</code>가 들어가므로 병합 즉시 개발 이슈가 닫혀 버립니다. 이미 <code>develop</code>에 이슈 번호가 연결되어 있으니 구현과 테스트를 같은 작업 브랜치에서 완성해 올리세요.</p>",
    ),
  ].join("");

  return [
    '<div class="page-wrap">',
    '<header class="page-header">',
    renderBadge(`Java ${env.javaVersion || "21"} · Spring Boot ${env.springBootVersion || "4.1.3"} · Gradle ${env.gradleVersion || "9.9.3"} · ${env.postgresImage || "postgres:17.12-alpine"}`, "accent"),
    "<h1>로컬 환경 구축 및 Git · PR · CI 협업 가이드</h1>",
    "<p>새 클론부터 문래 대표 API(200) 호출까지 5분 안에 재현하고, 팀 규칙에 맞는 작업 브랜치와 PR 체크리스트를 바로 생성합니다.</p>",
    "</header>",

    '<section class="home-block">',
    "<h2>1. 5분 로컬 실행 (Windows PowerShell / macOS·WSL 공통)</h2>",
    '<div class="step-cards">',
    '<div class="panel-box"><h3>① Docker DB(15432) + 서버 기동</h3><pre tabindex="0"><code>docker compose up -d --wait db\n.\\gradlew.bat bootRun   # macOS/WSL: ./gradlew bootRun</code></pre><p class="muted">프로필 미지정 시 자동으로 <code>local</code> 프로필·Flyway V1/V2·<code>SampleDataLoader</code>(표본 60건)가 적용됩니다.</p></div>',
    '<div class="panel-box"><h3>② 자동 적재된 표본(1024 · 9001~9059) 호출</h3><pre tabindex="0"><code>curl.exe http://localhost:8080/api/v1/announcements/1024\n# 빈 DB로 확인하려면: --args="--my-cheongyak.sample-data.enabled=false"</code></pre><p class="muted">문래 실공고 표본(<code>1024</code>)과 가상 공고(<code>9001~9059</code>)가 자동 적재되며 <code>http://localhost:8080/dev/verify</code> 및 <code>/swagger-ui.html</code>에서 바로 검증할 수 있습니다.</p></div>',
    `<div class="panel-box"><h3>③ PR 제출 전 로컬 전체 검증</h3><pre tabindex="0"><code>.\\gradlew.bat test              # Docker 없이 단위 + ArchUnit\n.\\gradlew.bat integrationTest   # Testcontainers PostgreSQL 17.12\n.\\gradlew.bat clean check assemble</code></pre><p class="muted">단위·통합 합산 JaCoCo LINE ${esc(env.jacocoLineMinimum || "70%")} 이상과 Checkstyle을 한 번에 확인합니다.</p></div>`,
    "</div>",
    `<p><a class="text-link" href="${buildDocHref("local-setup")}">상세 설정·Supabase 연결·15종 오류 해결표 전체 보기 (LOCAL_SETUP.md) →</a></p>`,
    "</section>",

    '<section class="home-block panel-box">',
    "<h2>2. 작업 브랜치 생성기 & 정규식 검증 (branch-name.yml 동일 규칙)</h2>",
    "<p class=\"muted\">원격에 유효한 브랜치를 처음 push하면 개발 보드의 해당 이슈가 자동으로 '진행 중'으로 전환됩니다.</p>",
    '<div class="form-grid" id="branch-builder-form">',
    '<div class="field-group"><label for="br-type">작업 타입</label><select id="br-type" name="br-type">' +
      ["feature", "fix", "refactor", "test", "docs", "chore"]
        .map((v) => `<option value="${v}"${v === draft.type ? " selected" : ""}>${v}</option>`)
        .join("") +
      "</select></div>",
    '<div class="field-group"><label for="br-domain">담당 도메인</label><select id="br-domain" name="br-domain">' +
      ["공고", "회원", "매칭", "생활환경", "공통"]
        .map((v) => `<option value="${v}"${v === draft.domain ? " selected" : ""}>${v}</option>`)
        .join("") +
      "</select></div>",
    `<div class="field-group"><label for="br-issue">하위 이슈 번호</label><input type="number" id="br-issue" name="br-issue" min="1" autocomplete="off" value="${esc(draft.issue)}" placeholder="61…"></div>`,
    `<div class="field-group"><label for="br-slug">영문/한글 요약 슬러그</label><input type="text" id="br-slug" name="br-slug" autocomplete="off" spellcheck="false" value="${esc(draft.slug)}" placeholder="announcement-list…"></div>`,
    "</div>",
    `<div id="branch-validator-output" aria-live="polite">${renderBranchValidatorResult(draft)}</div>`,
    `<p class="muted">활성 개발 이슈 바로 확인: <a href="${esc(githubIssueUrl(repoUrl, 61))}" target="_blank" rel="noreferrer">#61 목록</a> · <a href="${esc(githubIssueUrl(repoUrl, 63))}" target="_blank" rel="noreferrer">#63 수집</a> · <a href="${esc(githubIssueUrl(repoUrl, 66))}" target="_blank" rel="noreferrer">#66 임시입력</a> · <a href="${esc(githubIssueUrl(repoUrl, 69))}" target="_blank" rel="noreferrer">#69 자격</a></p>`,
    "</section>",

    '<section class="home-block">',
    "<h2>3. PR 병합 필수 검사 10개 및 자주 겪는 함정</h2>",
    renderPlainTable(["검사 그룹", "통과 기준"], ciRows.map((r) => [esc(r[0]), esc(r[1])])),
    `<div class="folds-stack">${pitfalls}</div>`,
    "</section>",

    '<section class="home-block">',
    "<h2>4. 설계·운영 문서 연결 지도</h2>",
    '<div data-mount-visual="doc-graph"></div>',
    "</section>",
    "</div>",
  ].join("");
}
