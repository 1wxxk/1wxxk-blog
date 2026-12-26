import { ownerNameOf } from "./team-roster.js";
import {
  blockersOf,
  deriveIssueStatus,
  getIssue,
  issueTasks,
  nextAction,
  pullsOf,
  trackIssueNumbers,
  trackSummary,
} from "./issues-data.js";
import { buildCodeHref, buildDocHref, buildFeatureHref, buildIssueHref } from "./router.js";
import {
  esc,
  formatInlineCode,
  githubBlobUrl,
  githubIssueUrl,
  ICONS,
  renderBadge,
  renderFold,
  renderPlainTable,
} from "./ui-helpers.js";
import { renderSnapshotNotice, renderStatusBadge } from "./views-issues.js";

const FEATURE_TABS = [
  { id: "overview", label: "구현 로드맵 · TODO" },
  { id: "concepts", label: "핵심 개념 · 구조" },
  { id: "verification", label: "테스트 · 트러블슈팅" },
  { id: "prompts", label: "AI 학습 프롬프트" },
];

function ownerSuffix(track) {
  const name = ownerNameOf(track);
  return name ? " · " + name : "";
}

export function renderFeaturesListView(portalData, state, ctx = null) {
  const tracks = portalData.features || [];
  const checklists = state.checklists || {};
  const cards = tracks
    .map((track) => {
      const list = track.checklist;
      let done = 0;
      for (let i = 0; i < list.length; i += 1) {
        if (checklists[`${track.id}:${i}`]) done += 1;
      }
      const isFollowup = track.id === "followup-mvp";
      const badgeVariant = isFollowup ? "warn" : "accent";
      const subIssueLinks = track.subIssues
        .map((s) => {
          const live = getIssue(ctx, s.number);
          const status = live ? ` · ${deriveIssueStatus(ctx, live).label}` : "";
          return `<a class="issue-chip" href="${buildIssueHref(s.number)}"><code>#${esc(s.number)} ${esc(s.tag)}${esc(status)}</code></a>`;
        })
        .join(" ");
      const summary = trackSummary(ctx, track);
      const liveFoot = ctx
        ? `이슈 ${summary.closed}/${summary.total} 완료 · 해야 할 일 ${summary.tasks.done}/${summary.tasks.total}`
        : `완료 체크 ${done}/${list.length}`;

      return [
        `<article class="feature-list-card${isFollowup ? " is-followup" : ""}">`,
        `<div class="track-card-top">${renderBadge(track.stage, badgeVariant)}${renderBadge(track.statusBadge)}</div>`,
        `<h2><a href="${buildFeatureHref(track.id)}">${esc(track.title)}</a></h2>`,
        `<p>${formatInlineCode(track.purpose)}</p>`,
        `<div class="issue-chip-row">${subIssueLinks}</div>`,
        `<div class="track-card-foot"><span>담당: ${esc(track.roleLabel)}${esc(ownerSuffix(track))} · 리뷰: ${esc(track.reviewerRole)}</span><span>${esc(liveFoot)}</span></div>`,
        "</article>",
      ].join("");
    })
    .join("");

  const depRows = [
    ["공고 조회 (#57)", "#61 목록 API · #62 자격용 조회 계약 (완료) + 지도 핀(#193)·자금(#188) 확장", "첫 통합 완료 · 후속 지도/자금 스켈레톤 확장 중", "자격 분석·추천·시설 조회의 기준 데이터 제공"],
    ["공고 수집 (#58)", "#63~#65 청약홈 수집 (완료) + LH 일반·사전청약·수동 수집(#189) 구현", "청약홈·LH 수집 구현 완료 · 정기 스케줄·좌표·잔여세대 보강 중", "실제 수집 공고를 목록·상세·추천 DB에 적재"],
    ["비회원 임시 입력 (#59)", "#66~#68 임시 답변 CRUD·429 (완료) + 회원 인증·프로필·이관·관심·알림 확장", "첫 통합 4 API 및 회원 인증·프로필·관심·알림 API 구현 완료", "비회원·회원 답변을 자격·추천·알림에 제공"],
    ["자격 사전점검 (#60)", "#69~#71 민영 일반공급 (완료) + 자격 요약·가점(#191)·회원 연동(#192) 구현", "문래 표본 규칙 적용 · 수집 공고 공통 규칙(#331·#332) 확장 중", "공고별 조건·근거 판정 및 맞춤 추천 연계"],
  ];

  return [
    '<div class="page-wrap">',
    '<header class="page-header">',
    "<h1>담당 기능별 개발 가이드</h1>",
    "<p>각 트랙은 최신 백엔드 저장소에서 자동 추출한 담당 파일·메서드·TODO와 GitHub 이슈에 직접 연결되어 있습니다.</p>",
    "</header>",
    '<section class="home-block">',
    "<h2>트랙 간 병렬 개발 순서 및 의존 관계</h2>",
    renderPlainTable(
      ["상위 트랙", "하위 이슈 순서", "착수 선행 조건", "연결 지점"],
      depRows.map((r) => r.map(esc)),
    ),
    "</section>",
    renderSnapshotNotice(portalData, ctx),
    `<section class="feature-stack">${cards}</section>`,
    "</div>",
  ].join("");
}

function renderTodoTable(portalData, track) {
  const todos = track.todos || [];
  if (!todos.length) {
    return '<p class="muted">이 트랙에는 미구현 프로덕션 TODO가 없거나 후속 설계 단계입니다.</p>';
  }
  const repo = portalData.sourceRepo;
  const sha = portalData.sourceHeadCommit;
  const rows = todos.map((td) => {
    const fileShort = td.file.split("/").pop();
    const codeUrl = githubBlobUrl(repo, sha, td.file, td.line);
    const issueHtml = td.resolvedIssueNumber
      ? `<a href="${esc(githubIssueUrl(repo, td.resolvedIssueNumber))}" target="_blank" rel="noreferrer">#${esc(td.resolvedIssueNumber)}</a>`
      : "-";
    const stepDetail = (td.steps || []).length
      ? `<div class="todo-substeps">${td.steps.map((s) => esc(s)).join("<br>")}</div>`
      : "";
    return [
      `<code>${esc(td.tag || "TODO")}</code> · ${issueHtml}`,
      `<a href="${esc(codeUrl)}" target="_blank" rel="noreferrer"><code>${esc(fileShort)}:${esc(td.line)}</code> ${ICONS.external}</a>`,
      `<strong>${esc(td.summary)}</strong>${stepDetail}`,
    ];
  });
  return renderPlainTable(["태그 · 이슈", "소스 위치", "해야 할 구현 요약 (원본 코드 자동 추출)"], rows);
}

function renderOverviewTab(portalData, track, state, ctx) {
  const repo = portalData.sourceRepo;
  const quickHtml = track.quickStart.map((q) => `<li>${formatInlineCode(q)}</li>`).join("");
  const orderHtml = track.implementationOrder
    .map((item) => {
      const chips = item.links
        .map(
          (lk) =>
            `<a class="id-chip" href="${buildDocHref(lk.docId, "beginner", lk.anchor)}"><code>${esc(lk.badge)}</code><span>${esc(lk.label)}</span></a>`,
        )
        .join("");
      const chipRow = chips ? `<div class="chip-links">${chips}</div>` : "";
      return `<li class="order-step"><h3>${esc(item.step)}</h3><p>${formatInlineCode(item.detail)}</p>${chipRow}</li>`;
    })
    .join("");

  const checks = track.checklist
    .map((text, idx) => {
      const key = `${track.id}:${idx}`;
      const checked = Boolean(state.checklists?.[key]);
      return `<label class="check-row"><input type="checkbox" data-check-key="${esc(key)}"${checked ? " checked" : ""}><span>${esc(text)}</span></label>`;
    })
    .join("");

  const { extra } = trackIssueNumbers(track, ctx);
  const issueRow = (number, tag, fallbackTitle, prerequisite) => {
    const live = getIssue(ctx, number);
    const status = live ? renderStatusBadge(deriveIssueStatus(ctx, live)) : "-";
    const tasks = live ? issueTasks(live) : null;
    const blockers = live ? blockersOf(ctx, live) : [];
    const pr = live ? pullsOf(ctx, live).find((p) => p.state === "open") : null;
    const prLink = pr
      ? `<div><a href="${esc(portalData.sourceRepo)}/pull/${esc(pr.number)}" target="_blank" rel="noreferrer">PR #${esc(pr.number)} ${ICONS.external}</a></div>`
      : "";
    const prereq = prerequisite ? `<div class="muted">${formatInlineCode(prerequisite)}</div>` : "";
    return [
      `<a href="${buildIssueHref(number)}"><strong>#${esc(number)}</strong> 작업대 ${ICONS.arrowRight}</a>`,
      tag ? `<code>${esc(tag)}</code>` : "-",
      esc(live?.title || fallbackTitle) + prereq,
      status + prLink,
      tasks && tasks.total ? `${esc(tasks.done)}/${esc(tasks.total)}` : "-",
      blockers.length ? esc(blockers.map((b) => `#${b.number}`).join(", ")) : "-",
    ];
  };
  const subIssueRows = [
    ...track.subIssues.map((s) => issueRow(s.number, s.tag, s.title, s.prerequisite)),
    ...extra.map((n) => issueRow(n, "", getIssue(ctx, n)?.title || `이슈 #${n}`, "해설 없음 · GitHub 정보 기준")),
  ];
  const firstOpen = track.subIssues.map((s) => getIssue(ctx, s.number)).find((i) => i && i.state === "open");
  const nextHtml = firstOpen
    ? `<p class="next-action"><strong>지금 할 일 (#${esc(firstOpen.number)}):</strong> ${formatInlineCode(nextAction(ctx, firstOpen))} <a href="${buildIssueHref(firstOpen.number)}">작업대 열기 ${ICONS.arrowRight}</a></p>`
    : "";

  return [
    '<section class="detail-block">',
    "<h2>이슈별 작업대 · 진행 상태</h2>",
    renderSnapshotNotice(portalData, ctx),
    nextHtml,
    renderPlainTable(["이슈", "TODO 태그", "작업 제목 · 선행 조건", "상태", "해야 할 일", "선행 대기"], subIssueRows),
    "</section>",
    '<div class="panel-box">',
    "<h2>오늘 바로 시작하는 3단계</h2>",
    `<ol class="numbered-steps">${quickHtml}</ol>`,
    "</div>",
    '<section class="detail-block">',
    "<h2>권장 구현 순서 (정답 코드 미제공 · 설계 계약 기준)</h2>",
    `<ol class="order-step-list">${orderHtml}</ol>`,
    "</section>",
    '<section class="detail-block">',
    `<h2>담당 코드 TODO 위치 (${track.todos.length}건 · 백엔드 자동 추출)</h2>`,
    renderTodoTable(portalData, track),
    `<p class="muted">관련 클래스 전체 의존 관계는 <a href="${buildCodeHref("explorer")}">패키지·클래스 탐색기</a>에서 바로 확인할 수 있습니다.</p>`,
    "</section>",
    '<section class="detail-block panel-box">',
    "<h2>개인 학습·구현 메모 체크리스트 (이 브라우저에만 저장)</h2>",
    '<p class="muted">공식 진행 상태는 위 표의 GitHub 체크리스트가 기준입니다. 이 목록은 개인 확인용이며 다른 팀원에게 공유되지 않습니다.</p>',
    `<div class="checklist-box">${checks}</div>`,
    "</section>",
  ].join("");
}

function renderConceptsTab(track) {
  const prereqHtml = track.prerequisites.map((p) => `<li>${formatInlineCode(p)}</li>`).join("");
  const conceptCards = track.concepts
    .map(
      (c) =>
        `<article class="concept-card"><h3>${esc(c.title)}</h3><dl class="why-how-grid"><dt>왜 필요한가</dt><dd>${formatInlineCode(c.why)}</dd><dt>기존 방식의 문제</dt><dd>${formatInlineCode(c.problem)}</dd><dt>해결 방법</dt><dd>${formatInlineCode(c.solution)}</dd><dt>실제 동작 원리</dt><dd>${formatInlineCode(c.howItWorks)}</dd><dt>마이청약 적용</dt><dd>${formatInlineCode(c.appliedInProject)}</dd></dl></article>`,
    )
    .join("");
  const visualHtml = track.visualId
    ? `<section class="detail-block"><h2>연결된 인터랙티브 시각화</h2><div data-mount-visual="${esc(track.visualId)}"></div></section>`
    : "";

  return [
    '<section class="detail-block panel-box">',
    "<h2>구현 전 필요한 사전 지식</h2>",
    `<ul>${prereqHtml}</ul>`,
    "</section>",
    `<section class="detail-block"><h2>핵심 백엔드 개념 해설</h2><div class="concept-stack">${conceptCards}</div></section>`,
    visualHtml,
  ].join("");
}

function renderVerificationTab(track) {
  const td = track.testingAndDone;
  const scenarios = td.scenarios.map((s) => `<li>${formatInlineCode(s)}</li>`).join("");
  const criteria = td.doneCriteria.map((c) => `<li>${formatInlineCode(c)}</li>`).join("");
  const troubles = track.troubleshooting
    .map((t) =>
      renderFold(
        formatInlineCode(t.symptom),
        `<p><strong>원인:</strong> ${formatInlineCode(t.cause)}</p><p><strong>해결:</strong> ${formatInlineCode(t.fix)}</p>`,
      ),
    )
    .join("");

  return [
    '<section class="detail-block panel-box">',
    "<h2>정상 · 경계 · 예외 테스트 시나리오</h2>",
    `<ul>${scenarios}</ul>`,
    "<h3>PR 제출 완료 기준 (Definition of Done)</h3>",
    `<ul>${criteria}</ul>`,
    "</section>",
    '<section class="detail-block">',
    "<h2>예상되는 실수와 트러블슈팅</h2>",
    `<div class="folds-stack">${troubles}</div>`,
    "</section>",
  ].join("");
}

function renderPromptsTab(track) {
  const cards = track.aiPrompts
    .map(
      (item) =>
        `<div class="panel-box prompt-card"><div class="prompt-head"><h3>${esc(item.label)}</h3><button type="button" class="btn sm" data-copy-text="${esc(item.prompt)}">${ICONS.copy} 프롬프트 복사</button></div><pre tabindex="0"><code>${esc(item.prompt)}</code></pre></div>`,
    )
    .join("");
  return [
    '<section class="detail-block">',
    "<p class=\"muted\">팀원이 스스로 원리를 이해하고 구현할 수 있도록 정답 코드 대필을 금지하고 질문·설계 검증을 유도하는 맞춤형 프롬프트입니다.</p>",
    `<div class="concept-stack">${cards}</div>`,
    "</section>",
  ].join("");
}

export function renderFeatureDetailView(portalData, state, featureId, activeTab = "overview", ctx = null) {
  const track = (portalData.features || []).find((f) => f.id === featureId);
  if (!track) {
    return '<div class="page-wrap"><p class="empty-state">요청한 기능 가이드를 찾을 수 없습니다. <a href="#/features">전체 목록으로 돌아가기</a></p></div>';
  }
  const repo = portalData.sourceRepo;
  const resolvedTab = FEATURE_TABS.some((t) => t.id === activeTab) ? activeTab : "overview";
  const tabButtons = FEATURE_TABS.map(
    (t) =>
      `<a class="tab-btn" role="tab" id="ftab-${t.id}" aria-selected="${t.id === resolvedTab}" href="${buildFeatureHref(track.id, t.id)}">${esc(t.label)}</a>`,
  ).join("");

  let panelBody = "";
  if (resolvedTab === "concepts") panelBody = renderConceptsTab(track);
  else if (resolvedTab === "verification") panelBody = renderVerificationTab(track);
  else if (resolvedTab === "prompts") panelBody = renderPromptsTab(track);
  else panelBody = renderOverviewTab(portalData, track, state, ctx);

  const staleBanner = track.needsReview
    ? `<div class="callout warn"><div class="callout-title">${ICONS.alert} 감시 중인 원본 코드가 변경됨</div><p>변경 파일: <code>${esc((track.changedWatchedFiles || []).join(", "))}</code> — 자동 추출 TODO는 최신이며 해설 문구 재검토가 권장됩니다.</p></div>`
    : "";

  const parentHtml = track.parentIssue
    ? `<a class="btn sm ghost" href="${esc(githubIssueUrl(repo, track.parentIssue.number))}" target="_blank" rel="noreferrer">상위 이슈 #${esc(track.parentIssue.number)} ${ICONS.external}</a>`
    : "";

  const roleBadge = renderBadge(`담당: ${track.roleLabel}${ownerSuffix(track)} · 리뷰: ${track.reviewerRole}`);

  return [
    '<div class="page-wrap">',
    '<nav class="breadcrumb" aria-label="현재 위치"><a href="#/">홈</a><span>/</span><a href="#/features">개발 가이드</a><span>/</span><span>' +
      esc(track.title) +
      "</span></nav>",
    '<header class="page-header">',
    `<div class="hero-status-row">${renderBadge(track.stage, "accent")}${renderBadge(track.statusBadge || "")}${roleBadge}${parentHtml}</div>`,
    `<h1>${esc(track.title)}</h1>`,
    `<p>${formatInlineCode(track.purpose)}</p>`,
    "</header>",
    staleBanner,
    `<div class="mode-tabs"><div class="tablist" role="tablist" aria-label="기능 가이드 섹션">${tabButtons}</div></div>`,
    `<div role="tabpanel" aria-labelledby="ftab-${resolvedTab}">${panelBody}</div>`,
    "</div>",
  ].join("");
}
