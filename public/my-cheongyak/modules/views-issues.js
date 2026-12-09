import {
  blockersOf,
  checksText,
  decisionsOfIssue,
  deriveIssueStatus,
  findTrackOfIssue,
  formatDday,
  getIssue,
  issueTasks,
  layoutDependencyGraph,
  milestoneLabel,
  nextAction,
  pullsOf,
  REVIEW_LABELS,
  stepsOfIssue,
  testTodosOfIssue,
  todosOfIssue,
  trackIssueNumbers,
  trackSummary,
} from "./issues-data.js";
import { buildCodeHref, buildDecisionHref, buildDocHref, buildFeatureHref, buildIssueHref } from "./router.js";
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

const TONE_VARIANT = { ok: "ok", warn: "warn", info: "accent", muted: "" };

export function renderStatusBadge(status) {
  return renderBadge(status.label, TONE_VARIANT[status.tone] ?? "");
}

function repoPullUrl(portalData, number) {
  return `${portalData.sourceRepo}/pull/${encodeURIComponent(String(number))}`;
}

function formatSyncedAt(value) {
  if (!value) return "시각 미상";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "시각 미상";
  const fmt = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return fmt.format(date);
}

export function renderSnapshotNotice(portalData, ctx) {
  if (!ctx) {
    return [
      '<div class="callout warn" role="status"><div class="callout-title">',
      `${ICONS.alert} GitHub 상태 스냅샷을 불러오지 못했습니다</div>`,
      `<p>이슈 상태·PR·체크 표시는 비어 있고, 해설·TODO 위치는 정상입니다. 최신 상태는 <a href="${esc(portalData.sourceRepo)}/issues" target="_blank" rel="noreferrer">GitHub 이슈</a>에서 확인하세요.</p></div>`,
    ].join("");
  }
  const at = formatSyncedAt(ctx.snapshot.fetchedAt);
  return `<p class="snapshot-note muted">이슈·PR 상태는 ${esc(at)}(KST)에 동기화한 스냅샷입니다. 실시간이 아니므로 작업 직전에는 <a href="${esc(portalData.sourceRepo)}/issues" target="_blank" rel="noreferrer">GitHub</a>도 확인하세요.</p>`;
}

export function renderRolePicker(portalData, state) {
  const tracks = (portalData.features || []).filter((t) => t.ownerRole);
  const mine = state.myTrack;
  const chips = tracks
    .map((t) => {
      const pressed = t.id === mine;
      const nums = (t.subIssues || []).map((s) => `#${s.number}`).join(" ");
      return `<button type="button" class="role-chip" data-set-my-track="${esc(t.id)}" aria-pressed="${pressed}"><strong>${esc(t.ownerRole)}</strong><span>${esc(nums)}</span></button>`;
    })
    .join("");
  const clear = mine
    ? '<button type="button" class="btn sm ghost" data-set-my-track="">선택 해제</button>'
    : "";
  return [
    '<div class="role-picker" role="group" aria-label="내 담당 선택">',
    '<p class="role-picker-label"><strong>내 담당을 고르세요.</strong> 이 브라우저에만 기억되며, 홈과 업무 지도 맨 위에 내 이슈가 나옵니다.</p>',
    `<div class="role-chip-row">${chips}${clear}</div>`,
    "</div>",
  ].join("");
}

function joinNumbers(issues, sep) {
  return issues.map((b) => "#" + b.number).join(sep);
}

function renderIssueRow(portalData, ctx, issue, track) {
  const status = deriveIssueStatus(ctx, issue);
  const tasks = issueTasks(issue);
  const pull = pullsOf(ctx, issue).find((p) => p.state === "open");
  const blockers = blockersOf(ctx, issue);
  const taskText = tasks.total ? `해야 할 일 ${tasks.done}/${tasks.total}` : "체크 항목 없음";
  const blockText = blockers.length ? `선행 대기 ${joinNumbers(blockers, " ")}` : "선행 이슈 없음";
  const pullHtml = pull
    ? `<a href="${esc(repoPullUrl(portalData, pull.number))}" target="_blank" rel="noreferrer">PR #${esc(pull.number)} ${ICONS.external}</a>`
    : '<span class="muted">PR 없음</span>';
  const trackTodos = track ? todosOfIssue(track, issue.number).length : 0;
  return [
    '<li class="my-issue-row">',
    `<div class="my-issue-head"><a class="my-issue-title" href="${buildIssueHref(issue.number)}"><code>#${esc(issue.number)}</code> ${esc(issue.title)}</a>${renderStatusBadge(status)}</div>`,
    `<p class="my-issue-next"><strong>다음:</strong> ${formatInlineCode(nextAction(ctx, issue))}</p>`,
    `<p class="my-issue-meta"><span>${esc(taskText)}</span><span>${esc(blockText)}</span><span>코드 TODO ${esc(trackTodos)}건</span>${pullHtml}</p>`,
    "</li>",
  ].join("");
}

/** 홈·업무 지도 상단의 "내 업무" 패널. */
export function renderMyWorkPanel(portalData, ctx, state) {
  const track = (portalData.features || []).find((t) => t.id === state.myTrack);
  if (!track) return "";
  const rows = (track.subIssues || [])
    .map((sub) => {
      const issue = getIssue(ctx, sub.number);
      if (issue) return renderIssueRow(portalData, ctx, issue, track);
      return `<li class="my-issue-row"><div class="my-issue-head"><a class="my-issue-title" href="${buildIssueHref(sub.number)}"><code>#${esc(sub.number)}</code> ${esc(sub.title)}</a></div><p class="my-issue-next muted">GitHub 상태를 불러오지 못했습니다. 작업대에서 해설과 TODO 위치는 볼 수 있습니다.</p></li>`;
    })
    .join("");
  const summary = trackSummary(ctx, track);
  const head = ctx
    ? `이슈 ${summary.total}건 중 ${summary.closed}건 완료 · 열린 PR ${summary.openPulls.length}건`
    : `이슈 ${summary.total}건`;
  return [
    '<section class="my-work-panel" aria-labelledby="my-work-title">',
    `<div class="my-work-head"><div><p class="eyebrow">내 업무</p><h2 id="my-work-title">${esc(track.ownerRole)} · ${esc(track.title)}</h2><p class="muted">${esc(head)}</p></div>`,
    `<a class="btn sm" href="${buildFeatureHref(track.id)}">트랙 전체 가이드 ${ICONS.arrowRight}</a></div>`,
    `<ol class="my-issue-list">${rows}</ol>`,
    "</section>",
  ].join("");
}

const NODE_W = 168;
const NODE_H = 52;
const GAP_X = 64;
const GAP_Y = 16;
const PAD = 12;

function truncate(text, max) {
  const s = String(text || "");
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function renderDependencyGraph(ctx, lanes) {
  const graph = layoutDependencyGraph(ctx, lanes);
  if (!graph.nodes.length) return "";
  const rowTop = [];
  let y = PAD + 18;
  graph.rowSlots.forEach((slots, row) => {
    rowTop[row] = y;
    y += slots * (NODE_H + GAP_Y) + 14;
  });
  const width = PAD * 2 + graph.cols * NODE_W + (graph.cols - 1) * GAP_X;
  const height = y + PAD;
  const pos = new Map();
  for (const node of graph.nodes) {
    pos.set(node.issue.number, {
      x: PAD + node.col * (NODE_W + GAP_X),
      y: rowTop[node.row] + node.slot * (NODE_H + GAP_Y),
    });
  }
  const laneLabels = lanes
    .map((lane, row) =>
      graph.nodes.some((n) => n.row === row)
        ? `<text class="g-lane" x="${PAD}" y="${rowTop[row] - 6}">${esc(lane.label)}</text>`
        : "",
    )
    .join("");
  const edgeSvg = graph.edges
    .map((edge) => {
      const a = pos.get(edge.from);
      const b = pos.get(edge.to);
      if (!a || !b) return "";
      const open = ctx.byNumber.get(edge.from)?.state === "open";
      const x1 = a.x + NODE_W;
      const y1 = a.y + NODE_H / 2;
      const x2 = b.x;
      const y2 = b.y + NODE_H / 2;
      const mid = (x1 + x2) / 2;
      return `<path class="g-edge${open ? " is-open" : ""}" d="M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2 - 2} ${y2}" marker-end="url(#g-arrow)"><title>#${esc(edge.from)} → #${esc(edge.to)} ${open ? "(선행 미완료)" : "(선행 완료)"}</title></path>`;
    })
    .join("");
  const nodeSvg = graph.nodes
    .map((node) => {
      const p = pos.get(node.issue.number);
      const status = deriveIssueStatus(ctx, node.issue);
      const label = `#${node.issue.number} ${node.issue.title}, 상태 ${status.label}`;
      const many = node.manyBlockers ? ` · 선행 ${node.manyBlockers}건` : "";
      return [
        `<a class="g-node tone-${status.tone}" href="${buildIssueHref(node.issue.number)}">`,
        `<title>${esc(label)}${esc(many)}</title>`,
        `<rect x="${p.x}" y="${p.y}" width="${NODE_W}" height="${NODE_H}" rx="6"/>`,
        `<text class="g-num" x="${p.x + 10}" y="${p.y + 20}">#${esc(node.issue.number)} · ${esc(status.label)}${esc(many)}</text>`,
        `<text class="g-title" x="${p.x + 10}" y="${p.y + 39}">${esc(truncate(node.issue.title, 15))}</text>`,
        "</a>",
      ].join("");
    })
    .join("");
  return [
    '<div class="graph-scroll" role="region" aria-label="이슈 의존성 그래프 (가로 스크롤)" tabindex="0">',
    `<svg class="dep-graph" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="group" aria-label="이슈 선행 관계">`,
    '<defs><marker id="g-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" class="g-arrow"/></marker></defs>',
    laneLabels,
    edgeSvg,
    nodeSvg,
    "</svg></div>",
  ].join("");
}

function renderGraphLegend() {
  const items = [
    ["ok", "완료·승인"],
    ["info", "진행·리뷰 중"],
    ["warn", "수정 요청·CI 실패·선행 대기"],
    ["muted", "시작 전"],
  ];
  return `<ul class="graph-legend" aria-label="상태 색상 안내">${items
    .map(([tone, label]) => `<li><span class="legend-dot tone-${tone}" aria-hidden="true"></span>${esc(label)}</li>`)
    .join("")}<li><span class="legend-line" aria-hidden="true"></span>선 = 선행 이슈 → 이후 이슈</li></ul>`;
}

function renderMilestones(ctx) {
  const cards = [...ctx.milestones.values()]
    .map((m) => {
      const issues = ctx.snapshot.issues.filter((i) => i.milestone === m.number);
      const open = issues.filter((i) => i.state === "open").length;
      const due = m.dueOn ? new Date(`${m.dueOn}T00:00:00+09:00`) : null;
      const days = due ? Math.ceil((due.getTime() - Date.now()) / 86400000) : null;
      return `<li class="milestone-card"><strong>${esc(m.title)}</strong><span>${esc(m.dueOn || "")} ${days !== null ? esc(formatDday(days)) : ""}</span><span>열린 이슈 ${esc(open)} / 전체 ${esc(issues.length)}</span></li>`;
    })
    .join("");
  return `<ul class="milestone-grid">${cards}</ul>`;
}

function renderPullTable(portalData, ctx) {
  const open = ctx.snapshot.pulls.filter((p) => p.state === "open");
  if (!open.length) return '<p class="muted">열린 PR이 없습니다.</p>';
  const rows = open.map((pull) => {
    const review = REVIEW_LABELS[pull.review] || "리뷰 전";
    const checks = checksText(pull) || "검사 없음";
    const closes = pull.closes.length
      ? pull.closes.map((n) => `<a href="${buildIssueHref(n)}">#${esc(n)}</a>`).join(" ")
      : "-";
    return [
      `<a href="${esc(repoPullUrl(portalData, pull.number))}" target="_blank" rel="noreferrer">#${esc(pull.number)} ${ICONS.external}</a>`,
      esc(pull.title),
      closes,
      esc(review),
      esc(checks),
    ];
  });
  return renderPlainTable(["PR", "제목", "연결 이슈", "리뷰", "검사"], rows);
}

function renderConsistency(portalData, ctx) {
  const items = ctx.snapshot.consistency || [];
  const meta = [
    `백엔드 기준 커밋 <code>${esc(portalData.sourceHeadShort || "")}</code>`,
    `이슈 스냅샷 ${esc(formatSyncedAt(ctx.snapshot.fetchedAt))}(KST)`,
    `열린 이슈 ${esc(ctx.snapshot.counts?.open ?? 0)}건 · 열린 PR ${esc(ctx.snapshot.counts?.openPulls ?? 0)}건`,
  ];
  const list = items.length
    ? `<ul class="consistency-list">${items
        .map(
          (c) =>
            `<li class="${esc(c.level)}">${renderBadge(c.level === "warn" ? "확인 필요" : "참고", c.level === "warn" ? "warn" : "")}<span>${esc(c.message)}</span></li>`,
        )
        .join("")}</ul>`
    : '<p class="muted">해설과 GitHub가 어긋나는 지점이 없습니다.</p>';
  return [
    `<p class="muted">${meta.join(" · ")}</p>`,
    list,
    '<p class="muted">포털의 이슈·PR 정보는 GitHub가 기준이고 해설은 코드 변경 시 재검토 대상으로 표시됩니다. 여기에 나온 항목은 해설을 고치기 전까지 GitHub 정보를 우선하세요.</p>',
  ].join("");
}

export function renderIssuesOverviewView(portalData, ctx, state) {
  const tracks = (portalData.features || []).filter((t) => t.ownerRole);
  const myPanel = ctx || state.myTrack ? renderMyWorkPanel(portalData, ctx, state) : "";
  const body = [];
  if (ctx) {
    const lanes = tracks.map((t) => {
      const { curated, extra } = trackIssueNumbers(t, ctx);
      return { id: t.id, label: t.ownerRole, numbers: [...curated, ...extra] };
    });
    const rowsForTable = lanes.flatMap((lane) =>
      lane.numbers.map((n) => {
        const issue = getIssue(ctx, n);
        if (!issue) return null;
        const status = deriveIssueStatus(ctx, issue);
        const pr = pullsOf(ctx, issue).find((p) => p.state === "open");
        const blockers = blockersOf(ctx, issue);
        return [
          esc(lane.label),
          `<a href="${buildIssueHref(issue.number)}"><strong>#${esc(issue.number)}</strong> ${esc(issue.title)}</a>`,
          renderStatusBadge(status),
          pr ? `<a href="${esc(repoPullUrl(portalData, pr.number))}" target="_blank" rel="noreferrer">#${esc(pr.number)} ${ICONS.external}</a>` : "-",
          blockers.length ? esc(joinNumbers(blockers, ", ")) : "-",
        ];
      }),
    ).filter(Boolean);
    body.push(
      '<section class="home-block"><h2>업무 지도 — 누가 무엇을 기다리는가</h2>',
      '<p class="muted">상자를 누르면 그 이슈의 작업대로 이동합니다. 선은 GitHub 이슈의 "먼저 끝나야 하는 이슈"에서 읽은 선행 관계입니다.</p>',
      renderGraphLegend(),
      renderDependencyGraph(ctx, lanes),
      "</section>",
      '<section class="home-block"><h2>마일스톤</h2>',
      renderMilestones(ctx),
      "</section>",
      '<section class="home-block"><h2>이슈 목록 (표)</h2>',
      renderPlainTable(["담당", "이슈", "상태", "열린 PR", "선행 대기"], rowsForTable),
      "</section>",
      '<section class="home-block"><h2>열린 Pull Request</h2>',
      renderPullTable(portalData, ctx),
      "</section>",
      '<section class="home-block"><h2>정보 동기화 점검</h2>',
      renderConsistency(portalData, ctx),
      "</section>",
    );
  }
  return [
    '<div class="page-wrap">',
    '<header class="page-header">',
    `<div class="hero-status-row">${renderBadge("GitHub 이슈·PR 스냅샷 기준", "accent")}</div>`,
    "<h1>업무 지도와 진행 상황</h1>",
    "<p>내 이슈가 무엇이고, 지금 어디까지 왔고, 누구를 기다리는지 한 화면에서 확인합니다. 이슈의 해야 할 일·완료 기준은 GitHub 이슈 본문에서 그대로 가져옵니다.</p>",
    "</header>",
    renderSnapshotNotice(portalData, ctx),
    renderRolePicker(portalData, state),
    myPanel,
    body.join(""),
    "</div>",
  ].join("");
}

function renderCopyLine(text) {
  return `<div class="code-line-copy"><code>${esc(text)}</code><button type="button" class="btn sm" data-copy-text="${esc(text)}">${ICONS.copy} 복사</button></div>`;
}

function renderTodoRows(portalData, todos) {
  if (!todos.length) return '<p class="muted">이 이슈에 직접 연결된 코드 TODO가 없습니다. 이미 구현됐거나 문서·설정 작업입니다.</p>';
  const rows = todos.map((td) => {
    const url = githubBlobUrl(portalData.sourceRepo, portalData.sourceHeadCommit, td.file, td.line);
    const steps = (td.steps || []).length
      ? `<div class="todo-substeps">${td.steps.map((s) => esc(s)).join("<br>")}</div>`
      : "";
    return [
      `<code>${esc(td.tag || "TODO")}</code>`,
      `<a href="${esc(url)}" target="_blank" rel="noreferrer"><code>${esc(td.file.split("/").pop())}:${esc(td.line)}</code> ${ICONS.external}</a><div class="muted path-hint">${esc(td.file.replace(/^src\/(main|test|integrationTest)\/java\/kr\/co\/mycheongyak\//, ""))}</div>`,
      `<strong>${esc(td.summary)}</strong>${steps}`,
    ];
  });
  return renderPlainTable(["태그", "소스 위치", "해야 할 구현 요약"], rows);
}

function renderTaskList(issue) {
  const tasks = issue.tasks || [];
  if (!tasks.length) return '<p class="muted">이슈 본문에 체크리스트가 없습니다.</p>';
  return `<ul class="task-list">${tasks
    .map(
      (t) =>
        `<li class="${t.done ? "is-done" : ""}"><span class="task-mark" aria-hidden="true">${t.done ? ICONS.check : ""}</span><span class="sr-only">${t.done ? "완료: " : "미완료: "}</span><span>${formatInlineCode(t.text)}</span></li>`,
    )
    .join("")}</ul>`;
}

function renderStepList(steps) {
  if (!steps.length) return "";
  return `<ol class="order-step-list">${steps
    .map((step) => {
      const chips = (step.links || [])
        .map(
          (lk) =>
            `<a class="id-chip" href="${buildDocHref(lk.docId, "beginner", lk.anchor)}"><code>${esc(lk.badge)}</code><span>${esc(lk.label)}</span></a>`,
        )
        .join("");
      const chipBlock = chips ? `<div class="chip-links">${chips}</div>` : "";
      return `<li class="order-step"><h3>${esc(step.step)}</h3><p>${formatInlineCode(step.detail)}</p>${chipBlock}</li>`;
    })
    .join("")}</ol>`;
}

function renderDecisionCards(decisions) {
  if (!decisions.length) return '<p class="muted">이 이슈와 직접 연결된 설계 근거 기록이 아직 없습니다.</p>';
  return `<ul class="decision-mini-list">${decisions
    .map(
      (d) =>
        `<li><a href="${buildDecisionHref(d.id)}"><strong>${esc(d.title)}</strong></a><span class="muted">${esc(d.summary)}</span></li>`,
    )
    .join("")}</ul>`;
}

function renderBlockers(ctx, issue) {
  const blockers = blockersOf(ctx, issue);
  const done = (issue.blockedBy || [])
    .map((n) => ctx?.byNumber.get(n))
    .filter((b) => b && b.state === "closed");
  if (!issue.blockedBy?.length) {
    const note = issue.blockedByText && issue.blockedByText !== "없음" ? ` <span class="muted">(${esc(issue.blockedByText)})</span>` : "";
    return `<p>선행 이슈가 없습니다.${note}</p>`;
  }
  const rows = [
    ...blockers.map((b) => `<li><a href="${buildIssueHref(b.number)}"><code>#${esc(b.number)}</code> ${esc(b.title)}</a> ${renderBadge("미완료", "warn")}</li>`),
    ...done.map((b) => `<li><a href="${buildIssueHref(b.number)}"><code>#${esc(b.number)}</code> ${esc(b.title)}</a> ${renderBadge("완료", "ok")}</li>`),
  ];
  return `<ul class="blocker-list">${rows.join("")}</ul><p class="muted">GitHub 본문: ${esc(issue.blockedByText)}. 선행 이슈가 끝나기 전에도 계약만 합의하면 병렬로 시작할 수 있습니다.</p>`;
}

function renderDependents(ctx, issue) {
  const dependents = (ctx?.snapshot.issues || []).filter(
    (i) => i.state === "open" && (i.blockedBy || []).includes(issue.number),
  );
  if (!dependents.length) return "";
  return `<p><strong>이 이슈를 기다리는 작업:</strong> ${dependents
    .slice(0, 8)
    .map((d) => `<a href="${buildIssueHref(d.number)}"><code>#${esc(d.number)}</code></a>`)
    .join(" ")}${dependents.length > 8 ? " …" : ""}</p>`;
}

function renderPullBlock(portalData, ctx, issue) {
  const pulls = pullsOf(ctx, issue);
  if (!pulls.length) return '<p class="muted">연결된 PR이 없습니다. PR 본문 "연결된 이슈" 줄에 <code>Closes #' + esc(issue.number) + "</code>를 적으면 여기에 나타납니다.</p>";
  return `<ul class="pr-list">${pulls
    .map((pull) => {
      const state = { open: "열림", merged: "병합됨", closed: "닫힘" }[pull.state] || pull.state;
      const review = REVIEW_LABELS[pull.review] || "";
      const checks = checksText(pull);
      const meta = [state, review, checks && "검사 " + checks].filter(Boolean).join(" · ");
      return `<li><a href="${esc(repoPullUrl(portalData, pull.number))}" target="_blank" rel="noreferrer">PR #${esc(pull.number)} ${ICONS.external}</a> ${esc(pull.title)} <span class="muted">· ${esc(meta)}</span></li>`;
    })
    .join("")}</ul>`;
}

function listHtml(items, emptyHtml = "") {
  if (!items?.length) return emptyHtml;
  return "<ul>" + items.map((item) => "<li>" + formatInlineCode(item) + "</li>").join("") + "</ul>";
}

function renderTodoLinks(portalData, todos) {
  if (!todos.length) return "이미 구현됐거나 문서·설정 작업입니다. 아래 참고 자료를 확인하세요.";
  const links = todos.slice(0, 3).map((td) => {
    const url = githubBlobUrl(portalData.sourceRepo, portalData.sourceHeadCommit, td.file, td.line);
    return `<a href="${esc(url)}" target="_blank" rel="noreferrer"><code>${esc(td.file.split("/").pop())}:${esc(td.line)}</code></a>`;
  });
  const more = todos.length > 3 ? ` 외 ${todos.length - 3}곳` : "";
  return links.join(" · ") + more;
}

function renderBlockedSummary(ctx, issue) {
  if (!(issue?.blockedBy || []).length) return "없음";
  const open = blockersOf(ctx, issue);
  if (!open.length) return "선행 이슈는 모두 끝났습니다.";
  const links = open.map((b) => `<a href="${buildIssueHref(b.number)}">#${esc(b.number)}</a>`).join(", ");
  return "먼저 끝나야 하는 이슈 " + links;
}

function renderQuickSummary(portalData, ctx, view) {
  const { issue, track, todos, status } = view;
  const why = track ? formatInlineCode(track.purpose.split(/(?<=[.다])\s/)[0] || track.purpose) : "-";
  const rows = [
    ["무엇을", issue?.summary ? formatInlineCode(issue.summary) : "GitHub 이슈 본문을 불러오지 못했습니다."],
    ["어디서", renderTodoLinks(portalData, todos)],
    ["왜", why],
    ["지금 상태", `${esc(status.detail)} ${formatInlineCode(nextAction(ctx, issue))}`],
    ["막힌 곳", renderBlockedSummary(ctx, issue)],
  ];
  const list = rows.map(([k, v]) => `<div class="quick-row"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("");
  return [
    '<section class="detail-block panel-box quick-panel" aria-labelledby="quick-title">',
    '<h2 id="quick-title">30초 요약</h2>',
    `<dl class="quick-list">${list}</dl>`,
    "</section>",
  ].join("");
}

function renderIssueHero(portalData, ctx, state, view) {
  const { issue, track, status, n, title } = view;
  const owner = issue?.owners?.length ? issue.owners.join(" · ") : track?.ownerRole || "담당 미지정";
  const reviewer = issue?.reviewer || track?.reviewerRole || "";
  const ms = milestoneLabel(ctx, issue);
  const isMine = Boolean(state.myTrack && track?.id === state.myTrack);
  const urgent = ms.dday !== null && ms.dday <= 3 ? "warn" : "";
  const dueText = ms.dueOn ? `${ms.title} ${ms.dueOn.slice(5).replace("-", "/")} ${formatDday(ms.dday)}` : "";
  const badges = [
    renderStatusBadge(status),
    renderBadge(`담당: ${owner}`),
    reviewer ? renderBadge(`리뷰: ${reviewer}`) : "",
    dueText ? renderBadge(dueText, urgent) : "",
    issue?.priority === "high" ? renderBadge("우선순위 높음") : "",
  ].join("");
  const ghUrl = esc(githubIssueUrl(portalData.sourceRepo, n));
  const ctas = [`<a class="btn sm" href="${ghUrl}" target="_blank" rel="noreferrer">GitHub 이슈 열기 ${ICONS.external}</a>`];
  if (track) ctas.push(`<a class="btn sm" href="${buildFeatureHref(track.id)}">트랙 가이드: ${esc(track.title)}</a>`);
  if (track && !isMine) {
    ctas.push(`<button type="button" class="btn sm ghost" data-set-my-track="${esc(track.id)}">내 담당으로 설정</button>`);
  }
  if (isMine) ctas.push(renderBadge("내 담당", "ok"));
  return [
    '<header class="page-header">',
    `<div class="hero-status-row">${badges}</div>`,
    `<h1><span class="issue-num">#${esc(n)}</span> ${esc(title)}</h1>`,
    `<div class="hero-cta-row">${ctas.join("")}</div>`,
    "</header>",
  ].join("");
}

function renderBranchStep(issue, n) {
  if (!issue?.branch) {
    return '<h3>1. 브랜치 만들기</h3><p class="muted">이슈 본문에 브랜치 예시가 없습니다. <a href="#/start">환경·협업</a>의 브랜치 검증기를 사용하세요.</p>';
  }
  const cmd = `git switch develop && git pull && git switch -c ${issue.branch}`;
  return `<h3>1. 브랜치 만들기</h3>${renderCopyLine(cmd)}<p class="muted">PR 제목 예: <code>${esc(issue.prTitle)}</code> · PR 본문 연결 이슈 줄에 <code>Closes #${esc(n)}</code></p>`;
}

function renderStartSection(portalData, view) {
  const { issue, todos, testTodos, steps, tasks, n } = view;
  const taskHeading = `<h3>2. 해야 할 일 <span class="muted">(GitHub 체크리스트 ${esc(tasks.done)}/${esc(tasks.total)})</span></h3>`;
  const stepHtml = steps.length ? `<h3>3. 권장 구현 순서</h3>${renderStepList(steps)}` : "";
  const codeHeading = `<h3>${steps.length ? "4" : "3"}. 코드 위치 (백엔드 TODO ${esc(todos.length)}건)</h3>`;
  const testHtml = testTodos.length ? `<h3>테스트 TODO ${esc(testTodos.length)}건</h3>${renderTodoRows(portalData, testTodos)}` : "";
  return [
    '<section id="work-start" class="detail-block" aria-labelledby="start-title">',
    '<h2 id="start-title">3분 안에 시작하기</h2>',
    renderBranchStep(issue, n),
    taskHeading,
    issue ? renderTaskList(issue) : "",
    stepHtml,
    codeHeading,
    renderTodoRows(portalData, todos),
    testHtml,
    "</section>",
  ].join("");
}

function renderDoneSection(portalData, ctx, view) {
  const { issue, track } = view;
  const criteria = listHtml(issue?.criteria, '<p class="muted">GitHub 이슈에 완료 기준이 없습니다.</p>');
  const intro = issue ? '<p class="muted">GitHub 이슈 본문의 완료 기준입니다. 이슈가 바뀌면 다음 동기화에서 이 목록도 바뀝니다.</p>' : "";
  const verification = track
    ? `<p class="muted">테스트 시나리오와 트러블슈팅은 <a href="${buildFeatureHref(track.id, "verification")}">트랙의 테스트 탭</a>에 있습니다.</p>`
    : "";
  return [
    '<section id="work-done" class="detail-block panel-box" aria-labelledby="done-title">',
    '<h2 id="done-title">완료 기준과 PR</h2>',
    intro,
    criteria,
    "<h3>연결된 PR</h3>",
    issue ? renderPullBlock(portalData, ctx, issue) : "",
    verification,
    "</section>",
  ].join("");
}

function renderConcepts(track) {
  if (!track?.concepts?.length) return "";
  const folds = track.concepts.map((c) => {
    const rows = [
      ["왜 필요한가", c.why],
      ["기존 방식의 문제", c.problem],
      ["해결 방법", c.solution],
      ["동작 원리", c.howItWorks],
      ["마이청약 적용", c.appliedInProject],
    ]
      .map(([k, v]) => `<dt>${k}</dt><dd>${formatInlineCode(v)}</dd>`)
      .join("");
    return renderFold(esc(c.title), `<dl class="why-how-grid">${rows}</dl>`);
  });
  return `<h3>핵심 개념</h3><div class="folds-stack">${folds.join("")}</div>`;
}

function renderUnderstandSection(ctx, view) {
  const { issue, track, decisions } = view;
  const references = issue?.references?.length ? listHtml(issue.references) : "";
  const visual = track?.visualId ? `<h3>서비스 안에서의 위치</h3><div data-mount-visual="${esc(track.visualId)}"></div>` : "";
  return [
    '<section id="work-understand" class="detail-block" aria-labelledby="understand-title">',
    '<h2 id="understand-title">10분 안에 이해하기</h2>',
    "<h3>선행·후행 관계</h3>",
    issue ? renderBlockers(ctx, issue) + renderDependents(ctx, issue) : "",
    "<h3>왜 이렇게 설계했나</h3>",
    renderDecisionCards(decisions),
    renderConcepts(track),
    visual,
    references ? `<h3>참고 자료 (이슈 본문)</h3>${references}` : "",
    `<p class="muted">전체 코드 흐름은 <a href="${buildCodeHref("trace")}">코드 · 흐름</a>에서 따라가 볼 수 있습니다.</p>`,
    "</section>",
  ].join("");
}

function renderJumpNav(n) {
  const base = buildIssueHref(n);
  return `<nav class="work-jump" aria-label="작업대 구역 이동"><a href="${base}#work-start">3분: 시작하기</a><a href="${base}#work-done">완료 기준</a><a href="${base}#work-understand">10분: 이해하기</a></nav>`;
}

export function renderIssueDetailView(portalData, ctx, state, number) {
  const n = Number(number);
  const track = findTrackOfIssue(portalData, n);
  const issue = getIssue(ctx, n);
  const curatedSub = track?.subIssues.find((s) => s.number === n);
  if (!issue && !curatedSub) {
    const gh = esc(githubIssueUrl(portalData.sourceRepo, number));
    return `<div class="page-wrap"><p class="empty-state">이슈 #${esc(number)}의 작업대를 만들 정보가 없습니다. <a href="#/issues">업무 지도로 돌아가기</a> 또는 <a href="${gh}" target="_blank" rel="noreferrer">GitHub에서 열기</a></p></div>`;
  }
  const view = {
    n,
    track,
    issue,
    title: issue?.title || curatedSub?.title || `이슈 #${n}`,
    status: deriveIssueStatus(ctx, issue),
    todos: track ? todosOfIssue(track, n) : [],
    testTodos: track ? testTodosOfIssue(track, n) : [],
    steps: track ? stepsOfIssue(track, n) : [],
    decisions: decisionsOfIssue(portalData.decisions, track, n),
    tasks: issue ? issueTasks(issue) : { done: 0, total: 0 },
  };
  return [
    '<div class="page-wrap issue-workbench">',
    `<nav class="breadcrumb" aria-label="현재 위치"><a href="#/">홈</a><span>/</span><a href="#/issues">업무 지도</a><span>/</span><span>#${esc(n)}</span></nav>`,
    renderIssueHero(portalData, ctx, state, view),
    renderSnapshotNotice(portalData, ctx),
    renderQuickSummary(portalData, ctx, view),
    renderJumpNav(n),
    renderStartSection(portalData, view),
    renderDoneSection(portalData, ctx, view),
    renderUnderstandSection(ctx, view),
    "</div>",
  ].join("");
}
