import { blockersOf, deriveIssueStatus, formatDday, getIssue, trackSummary } from "./issues-data.js";
import { navIcon } from "./nav-icons.js";
import { SEARCH_ALL, renderSearchBody } from "./search-ui.js";
import { renderMyWorkEmpty } from "./role-picker.js";
import { ownerNameOf } from "./team-roster.js";
import { renderReadingOrder } from "./reading-order.js";
import { buildDocHref, buildFeatureHref, buildIssueHref } from "./router.js";
import { validateBranchName } from "./state.js";
import {
  esc,
  stripInlineMarks,
  githubIssueUrl,
  ICONS,
  renderBadge,
  renderFold,
  renderPlainTable,
} from "./ui-helpers.js";
import { renderMyWorkPanel, renderSnapshotNotice } from "./views-issues.js";

const LIVE_SERVICE_URL = "https://mycheongyak.1wxxk.com";

const NAV_GROUPS = [
  {
    label: "작업",
    items: [
      { key: "home", icon: "home", label: "홈", href: "#/", match: (parts) => parts.length === 0 },
      { key: "issues", icon: "tasks", label: "내 업무", href: "#/issues", match: (parts) => parts[0] === "issues" },
      { key: "features", icon: "compass", label: "개발 가이드", href: "#/features", match: (parts) => parts[0] === "features" },
      { key: "start", icon: "wrench", label: "환경 · 협업", href: "#/start", match: (parts) => parts[0] === "start" },
    ],
  },
  {
    label: "이해",
    items: [
      { key: "code", icon: "flow", label: "코드 · 흐름", href: "#/code", match: (parts) => parts[0] === "code" },
      { key: "decisions", icon: "scale", label: "설계 근거", href: "#/decisions", match: (parts) => parts[0] === "decisions" },
      { key: "visuals", icon: "shapes", label: "시각화 · 시뮬", href: "#/visuals", match: (parts) => parts[0] === "visuals" },
    ],
  },
  {
    label: "참고",
    items: [
      { key: "docs", icon: "library", label: "문서", href: "#/docs", match: (parts) => parts[0] === "docs" },
      { key: "glossary", icon: "languages", label: "용어", href: "#/glossary", match: (parts) => parts[0] === "glossary" },
      { key: "cheongyak", icon: "building", label: "청약 입문", href: "#/cheongyak", match: (parts) => parts[0] === "cheongyak" },
    ],
  },
];

export function renderLayoutHeader(route, portalData, uiState = {}) {
  const isFileProtocol =
    typeof globalThis.location !== "undefined" && globalThis.location.protocol === "file:";
  const blogHref = isFileProtocol ? "https://1wxxk.com/" : "/";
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
    '<div class="header-actions">',
    `<button type="button" class="search-trigger" id="open-search-btn" aria-label="통합 검색 열기">${ICONS.search}<span class="search-label">검색</span><kbd class="kbd">/</kbd></button>`,
    `<button type="button" class="icon-btn theme-toggle" id="theme-toggle-btn" aria-label="밝은 모드와 어두운 모드 전환">${ICONS.sun}${ICONS.moon}</button>`,
    `<button type="button" class="icon-btn menu-toggle" id="menu-toggle-btn" aria-label="메뉴 열기" aria-controls="main-nav" aria-expanded="${Boolean(uiState.mobileMenuOpen)}">${uiState.mobileMenuOpen ? ICONS.close : ICONS.menu}</button>`,
    "</div>",
    "</div>",
    "</header>",
  ].join("");
}

function renderSideMyTrack(portalData, state, ctx) {
  const tracks = (portalData.features || []).filter((t) => t.ownerRole);
  const track = tracks.find((t) => t.id === state.myTrack);
  if (!track) {
    const chips = tracks
      .map(
        (t) =>
          `<button type="button" class="side-role" data-set-my-track="${esc(t.id)}"><strong>${esc(t.ownerRole)}</strong><span class="side-role-name">${esc(ownerNameOf(t))}</span></button>`,
      )
      .join("");
    return `<section class="side-my" aria-label="내 담당 선택"><p class="side-my-title">${navIcon("user", 14)}내 담당 선택</p><div class="side-role-list">${chips}</div></section>`;
  }
  const owner = ownerNameOf(track);
  const issues = (track.subIssues || [])
    .map((sub) => {
      const issue = ctx ? getIssue(ctx, sub.number) : null;
      const status = issue ? deriveIssueStatus(ctx, issue) : null;
      const tone = status ? status.tone : "muted";
      const label = status ? status.label : "상태 미확인";
      return `<li><a class="side-issue tone-${esc(tone)}" href="${buildIssueHref(sub.number)}"><span class="side-issue-dot" aria-hidden="true"></span><code>#${esc(sub.number)}</code><span class="side-issue-label">${esc(label)}</span></a></li>`;
    })
    .join("");
  return [
    '<section class="side-my" aria-label="내 담당">',
    '<div class="side-my-head"><p class="side-my-title">' + navIcon("user", 14) + '내 담당</p><button type="button" class="side-change" data-set-my-track="">변경</button></div>',
    `<p class="side-my-role">${esc(track.ownerRole)}</p>`,
    owner ? `<p class="side-my-owner">${esc(owner)}</p>` : "",
    `<ul class="side-issue-list">${issues}</ul>`,
    "</section>",
  ].join("");
}

export function renderSideNav(route, portalData, state = {}, ctx = null, uiState = {}) {
  const parts = route.parts || [];
  const groups = NAV_GROUPS.map((group) => {
    const links = group.items
      .map((item) => {
        const active = item.match(parts);
        const aria = active ? ' aria-current="page"' : "";
        return `<a class="side-link${active ? " active" : ""}" href="${item.href}"${aria}>${navIcon(item.icon)}<span>${esc(item.label)}</span></a>`;
      })
      .join("");
    return `<div class="side-group"><p class="side-group-label">${esc(group.label)}</p>${links}</div>`;
  }).join("");
  const cls = uiState.mobileMenuOpen ? "side-nav is-open" : "side-nav";
  return `<nav id="main-nav" class="${cls}" aria-label="포털 주요 메뉴">${renderSideMyTrack(portalData, state, ctx)}${groups}</nav>`;
}

/** 헤더 + 사이드바 + 본문 + 푸터를 한 번에 조립합니다. */
export function renderPortalFrame({ route, portalData, state, ctx, uiState, mainHtml, storageWarning }) {
  return [
    renderLayoutHeader(route, portalData, uiState),
    '<div class="portal-shell">',
    renderSideNav(route, portalData, state, ctx, uiState),
    '<div class="portal-body">',
    `<main id="main" tabindex="-1">${mainHtml}</main>`,
    renderLayoutFooter(portalData, storageWarning),
    "</div>",
    "</div>",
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
    `<p>배포 서비스: <a href="${LIVE_SERVICE_URL}" target="_blank" rel="noreferrer">mycheongyak.1wxxk.com</a> · 원본 백엔드: <a href="${esc(repoUrl)}" target="_blank" rel="noreferrer">kt-techup-back1/my-cheongyak</a> · 기준 커밋 <a href="${esc(repoUrl)}/commit/${esc(fullSha)}" target="_blank" rel="noreferrer"><code>${esc(sha)}</code></a> (${esc(genDate)})</p>`,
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

export function renderSearchModalHtml(query, hits, isOpen, kind = SEARCH_ALL) {
  if (!isOpen) return "";
  return [
    '<div class="modal-backdrop" id="search-modal" role="dialog" aria-modal="true" aria-label="포털 통합 검색">',
    '<div class="modal-box">',
    '<div class="modal-search-bar">',
    ICONS.search,
    `<label for="global-search-input" class="sr-only">클래스, 이슈, API, 문서, 용어 검색</label>`,
    `<input type="search" id="global-search-input" name="portal-search" autocomplete="off" spellcheck="false" placeholder="클래스명, #61, /api/v1, 테이블, 문서, 용어 검색…" value="${esc(query)}">`,
    '<button type="button" class="btn sm ghost" id="close-search-btn" aria-label="검색 닫기">Esc</button>',
    "</div>",
    `<div class="modal-results" aria-live="polite">${renderSearchBody(query, hits, kind)}</div>`,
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

function renderOwnerChip(track) {
  const name = ownerNameOf(track);
  return name ? '<span class="owner-chip">' + navIcon("user", 12) + esc(name) + "</span>" : "";
}

function issueTagsOf(track) {
  return (track.subIssues || []).map((s) => "#" + s.number).join(" ");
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
    `<div class="track-card-top">${renderBadge(track.roleLabel, "accent")}${renderOwnerChip(track)}${mine ? renderBadge("내 담당", "ok") : ""}<span>${issueTags}</span></div>`,
    `<h3>${esc(track.title)}</h3>`,
    `<p>${esc(stripInlineMarks(track.purpose).slice(0, 115))}…</p>`,
    `<div class="track-card-foot"><span>${esc(liveText)}</span><span>${esc(footRight)}</span></div>`,
    "</a>",
  ].join("");
}

function renderBlockedList(portalData, ctx, track) {
  if (!ctx) return '<p class="muted">GitHub 상태를 불러오지 못해 막힌 일을 계산하지 못했습니다.</p>';
  const nums = track ? (track.subIssues || []).map((s) => s.number) : [...ctx.byNumber.keys()];
  const rows = nums
    .map((n) => getIssue(ctx, n))
    .filter((issue) => issue && issue.state === "open")
    .map((issue) => ({ issue, status: deriveIssueStatus(ctx, issue), blockers: blockersOf(ctx, issue) }))
    .filter(({ status, blockers }) => blockers.length || status.tone === "warn")
    .slice(0, 6)
    .map(({ issue, status, blockers }) => {
      const wait = blockers.length ? "선행 대기 " + blockers.map((b) => "#" + b.number).join(" ") : status.label;
      return `<li><a href="${buildIssueHref(issue.number)}"><code>#${esc(issue.number)}</code> ${esc(issue.title)}</a><span class="blocked-why">${esc(wait)}</span></li>`;
    })
    .join("");
  if (!rows) return '<p class="muted">지금 막힌 이슈가 없습니다.</p>';
  return `<ul class="blocked-list">${rows}</ul>`;
}

function renderNextMilestone(ctx) {
  if (!ctx) return "";
  const today = Date.now();
  const next = [...ctx.milestones.values()]
    .filter((m) => m.dueOn)
    .map((m) => ({ m, days: Math.ceil((new Date(`${m.dueOn}T00:00:00+09:00`).getTime() - today) / 86400000) }))
    .filter(({ days }) => days >= 0)
    .sort((x, y) => x.days - y.days)[0];
  return next ? `<span>${navIcon("flag", 14)}다음 마일스톤 <strong>${esc(next.m.title)}</strong> ${esc(formatDday(next.days))}</span>` : "";
}

export function renderHomeView(portalData, state, ctx = null) {
  const facts = portalData.backendFacts || {};
  const apiCounts = facts.apis?.counts || {};
  const javaCounts = facts.java?.counts || {};
  const repoUrl = portalData.sourceRepo || "https://github.com/kt-techup-back1/my-cheongyak";
  const activeTracks = (portalData.features || []).filter((f) => f.id !== "followup-mvp");
  const cardsHtml = activeTracks.map((t) => renderHomeTrackCard(t, state, ctx)).join("");
  const myTrack = (portalData.features || []).find((t) => t.id === state.myTrack && t.ownerRole);
  const myPanel = myTrack
    ? renderMyWorkPanel(portalData, ctx, state)
    : renderMyWorkEmpty(portalData, "내 담당을 고르면 이슈·막힌 일·읽을 문서가 여기에 나옵니다.");
  const firstTotal = apiCounts.firstIntegrationTotal ?? 7;
  const totalMvp = apiCounts.totalMvp ?? 0;
  const implemented = apiCounts.implemented ?? 0;
  const apiSummary =
    totalMvp > 0 && implemented > firstTotal
      ? `구현 API <strong>${esc(implemented)} / ${esc(totalMvp)}</strong> (첫 통합 ${esc(firstTotal)}/${esc(firstTotal)} 완료)`
      : `구현 API <strong>${esc(implemented)} / ${esc(firstTotal)}</strong> (전체 ${esc(totalMvp)})`;
  const facts1 = [
    `<span>${navIcon("commit", 14)}기준 <code>develop@${esc(portalData.sourceHeadShort || "latest")}</code></span>`,
    `<span>${navIcon("plug", 14)}${apiSummary}</span>`,
    `<span>${navIcon("todo", 14)}코드 TODO <strong>${esc(javaCounts.productionTodoCount ?? 0)}</strong></span>`,
    ctx
      ? `<span>${navIcon("issue", 14)}열린 이슈 <strong>${esc(ctx.snapshot.counts.open)}</strong> · PR <strong>${esc(ctx.snapshot.counts.openPulls)}</strong></span>`
      : "",
    renderNextMilestone(ctx),
  ]
    .filter(Boolean)
    .join("");

  return [
    '<div class="page-wrap home-work">',
    '<header class="home-head">',
    "<h1>내 작업</h1>",
    `<p class="home-facts" aria-label="백엔드 현황 요약">${facts1}</p>`,
    renderSnapshotNotice(portalData, ctx),
    "</header>",
    '<section class="home-block">',
    myPanel,
    "</section>",
    '<section class="home-block' + (myTrack ? " two-col-grid" : "") + '">',
    '<div class="panel-box"><h2>' + navIcon("blocked", 20) + '막힌 일</h2>',
    renderBlockedList(portalData, ctx, myTrack),
    "</div>",
    myTrack
      ? '<div class="panel-box"><h2>' + navIcon("bookOpen", 20) + "내 담당 읽을 순서</h2>" + renderReadingOrder(myTrack) + "</div>"
      : "",
    "</section>",
    '<section class="home-block">',
    '<div class="section-head"><h2>팀 진행 현황</h2><a class="text-link" href="#/features">전체 트랙·후속 MVP 보기 →</a></div>',
    `<div class="track-grid">${cardsHtml}</div>`,
    "</section>",
    '<section class="home-block home-links" aria-label="배포 서비스와 GitHub 바로가기">',
    `<a class="btn sm primary" href="${LIVE_SERVICE_URL}" target="_blank" rel="noreferrer">배포 서비스 ${ICONS.external}</a>`,
    `<a class="btn sm" href="${esc(repoUrl)}/issues" target="_blank" rel="noreferrer">GitHub 이슈 ${ICONS.external}</a>`,
    portalData.sourceProjectUrl ? `<a class="btn sm" href="${esc(portalData.sourceProjectUrl)}" target="_blank" rel="noreferrer">GitHub Projects ${ICONS.external}</a>` : "",
    `<a class="btn sm" href="${esc(repoUrl)}/pulls" target="_blank" rel="noreferrer">Pull Requests ${ICONS.external}</a>`,
    `<a class="btn sm" href="${esc(repoUrl)}/actions" target="_blank" rel="noreferrer">Actions CI ${ICONS.external}</a>`,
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
  const apiCounts = portalData.backendFacts?.apis?.counts || {};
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
    ["9. OpenAPI 계약", `Redocly CLI로 첫 통합(${apiCounts.firstIntegrationTotal ?? 7} API) + 전체 MVP(${apiCounts.totalMvp ?? 40} API) 두 명세 동시 문법·참조 검증`],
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
    '<div class="panel-box"><h3>① Docker DB(15432) + 서버 기동</h3><pre tabindex="0"><code>docker compose up -d --wait db\n.\\gradlew.bat bootRun   # macOS/WSL: ./gradlew bootRun</code></pre><p class="muted">프로필 미지정 시 자동으로 <code>local</code> 프로필·Flyway 마이그레이션·<code>SampleDataLoader</code>(표본 60건)가 적용됩니다.</p></div>',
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
