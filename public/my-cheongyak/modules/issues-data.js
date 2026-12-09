/**
 * GitHub 이슈·PR 스냅샷(`data/issues.json`) 로더와 순수 선택자.
 *
 * 스냅샷은 동기화 워크플로가 만든 정적 파일이라 CSP(connect-src 'self')를
 * 넓히지 않고 읽습니다. 로드에 실패해도 포털의 나머지 기능은 그대로 동작해야
 * 하므로 모든 선택자는 `ctx`가 null이어도 안전하게 빈 결과를 돌려줍니다.
 */

const MILESTONE_FALLBACK = "일정 미지정";

/** @typedef {{ number: number, state: string, [key: string]: any }} Issue */

export function indexSnapshot(snapshot) {
  if (!snapshot || !Array.isArray(snapshot.issues)) return null;
  const byNumber = new Map(snapshot.issues.map((issue) => [issue.number, issue]));
  const pulls = new Map((snapshot.pulls || []).map((pull) => [pull.number, pull]));
  const milestones = new Map((snapshot.milestones || []).map((m) => [m.number, m]));
  return { snapshot, byNumber, pulls, milestones };
}

export function createIssueLoader(fetchImpl = globalThis.fetch?.bind(globalThis)) {
  let cached;
  return {
    async load() {
      if (cached !== undefined) return cached;
      try {
        const res = await fetchImpl("./data/issues.json");
        if (!res.ok) throw new Error(String(res.status));
        cached = indexSnapshot(await res.json());
      } catch {
        cached = null;
      }
      return cached;
    },
  };
}

export function getIssue(ctx, number) {
  return ctx?.byNumber.get(Number(number)) || null;
}

export function pullsOf(ctx, issue) {
  if (!ctx || !issue) return [];
  return (issue.prs || []).map((n) => ctx.pulls.get(n)).filter(Boolean);
}

export function issueTasks(issue) {
  const tasks = issue?.tasks || [];
  return { done: tasks.filter((t) => t.done).length, total: tasks.length };
}

export function blockersOf(ctx, issue) {
  if (!ctx || !issue) return [];
  return (issue.blockedBy || [])
    .map((n) => ctx.byNumber.get(n))
    .filter((blocker) => blocker && blocker.state === "open");
}

/**
 * 이슈의 현재 상태를 한 단어와 색 톤으로 요약합니다.
 * 우선순위: 완료 > PR 상태 > 작업 진행도 > 선행 대기 > 시작 전.
 */
function statusOfPull(pr) {
  const failed = pr.checks?.failed || 0;
  if (pr.isDraft) {
    return { key: "pr-draft", label: "PR 작성 중", tone: "info", detail: `PR #${pr.number}가 초안 상태입니다.` };
  }
  if (pr.review === "changes_requested") {
    const ciNote = failed ? ` CI ${failed}건 실패.` : "";
    return { key: "pr-changes", label: "수정 요청", tone: "warn", detail: `PR #${pr.number}에 리뷰어의 수정 요청이 있습니다.${ciNote}` };
  }
  if (failed > 0) {
    return { key: "pr-ci-failed", label: "CI 실패", tone: "warn", detail: `PR #${pr.number}의 검사 ${failed}건이 실패했습니다.` };
  }
  if (pr.review === "approved") {
    return { key: "pr-approved", label: "승인됨", tone: "ok", detail: `PR #${pr.number}가 승인되어 병합을 기다립니다.` };
  }
  return { key: "pr-review", label: "리뷰 대기", tone: "info", detail: `PR #${pr.number}가 리뷰를 기다립니다.` };
}

/**
 * 이슈의 현재 상태를 한 단어와 색 톤으로 요약합니다.
 * 우선순위: 완료 > PR 상태 > 작업 진행도 > 선행 대기 > 시작 전.
 */
export function deriveIssueStatus(ctx, issue) {
  if (!issue) return { key: "unknown", label: "상태 미확인", tone: "muted", detail: "" };
  if (issue.state === "closed") {
    return { key: "done", label: "완료", tone: "ok", detail: "이슈가 닫혔습니다." };
  }
  const pr = pullsOf(ctx, issue).find((p) => p.state === "open");
  if (pr) return statusOfPull(pr);
  const tasks = issueTasks(issue);
  if (tasks.total > 0 && tasks.done === tasks.total) {
    return { key: "tasks-done", label: "PR 대기", tone: "info", detail: "해야 할 일을 모두 체크했습니다. PR을 올려 주세요." };
  }
  if (tasks.done > 0) {
    return { key: "in-progress", label: "진행 중", tone: "info", detail: `해야 할 일 ${tasks.done}/${tasks.total} 완료.` };
  }
  if (blockersOf(ctx, issue).length > 0) {
    return { key: "blocked", label: "선행 대기", tone: "warn", detail: "먼저 끝나야 하는 이슈가 남아 있습니다." };
  }
  return { key: "todo", label: "시작 전", tone: "muted", detail: "아직 체크된 작업이 없습니다." };
}

export const REVIEW_LABELS = { approved: "승인", changes_requested: "수정 요청", review_required: "리뷰 필요" };

/** PR 검사 요약 문구. 검사가 없으면 빈 문자열. */
export function checksText(pull) {
  const c = pull.checks;
  if (!c?.total) return "";
  const failed = c.failed ? ` · ${c.failed} 실패` : "";
  const pending = c.pending ? ` · ${c.pending} 진행` : "";
  return `${c.passed}/${c.total} 통과${failed}${pending}`;
}

/** 지금 가장 먼저 할 일 한 줄. */
export function nextAction(ctx, issue) {
  if (!issue) return "이슈 상태를 불러오지 못했습니다. GitHub 이슈에서 직접 확인해 주세요.";
  if (issue.state === "closed") return "완료된 이슈입니다. 후속 이슈에 영향이 있는지만 확인하세요.";
  const status = deriveIssueStatus(ctx, issue);
  const pr = pullsOf(ctx, issue).find((p) => p.state === "open");
  if (status.key === "pr-changes" && pr) return `PR #${pr.number}의 리뷰 코멘트를 반영하고 실패한 검사를 다시 통과시키세요.`;
  if (status.key === "pr-ci-failed" && pr) return `PR #${pr.number}에서 실패한 검사의 로그를 확인하세요.`;
  if (status.key === "pr-draft" && pr) return `PR #${pr.number}를 준비 완료로 전환하기 전에 완료 기준을 확인하세요.`;
  if (pr) return `PR #${pr.number}의 리뷰·검사 결과를 확인하세요.`;
  const blockers = blockersOf(ctx, issue);
  const firstTask = (issue.tasks || []).find((t) => !t.done);
  if (status.key === "tasks-done") return "완료 기준을 확인하고 PR을 올리세요. 본문에 Closes #번호를 적습니다.";
  if (blockers.length && !issueTasks(issue).done) {
    return `먼저 #${blockers[0].number}의 계약을 확인하세요. 필요하면 담당자와 합의 후 병렬로 시작할 수 있습니다.`;
  }
  if (firstTask) return `다음 작업: ${firstTask.text}`;
  return "브랜치를 만들고 TODO 위치부터 확인하세요.";
}

export function trackIssueNumbers(track, ctx) {
  const curated = (track.subIssues || []).map((s) => s.number);
  const parent = track.parentIssue?.number;
  const live = parent && ctx?.byNumber.get(parent)?.children ? ctx.byNumber.get(parent).children : [];
  const extra = live.filter((n) => !curated.includes(n) && n !== parent && ctx.byNumber.get(n)?.state === "open");
  return { curated, extra, parent };
}

export function trackSummary(ctx, track) {
  const { curated } = trackIssueNumbers(track, ctx);
  const issues = curated.map((n) => getIssue(ctx, n)).filter(Boolean);
  const open = issues.filter((i) => i.state === "open").length;
  const taskTotals = issues.reduce(
    (acc, issue) => {
      const t = issueTasks(issue);
      return { done: acc.done + t.done, total: acc.total + t.total };
    },
    { done: 0, total: 0 },
  );
  const openPulls = issues.flatMap((i) => pullsOf(ctx, i)).filter((p) => p.state === "open");
  return {
    total: curated.length,
    known: issues.length,
    open,
    closed: issues.length - open,
    tasks: taskTotals,
    openPulls: [...new Map(openPulls.map((p) => [p.number, p])).values()],
  };
}

/** 이슈 번호에 해당하는 코드 TODO(프로덕션). */
export function todosOfIssue(track, number) {
  return (track?.todos || []).filter((t) => t.resolvedIssueNumber === number);
}

export function testTodosOfIssue(track, number) {
  const exact = (track?.testTodos || []).filter((t) => t.resolvedIssueNumber === number);
  return exact;
}

/**
 * 권장 구현 순서 중 이 이슈에 해당하는 단계. 단계 제목에 "이슈 #번호"가 있으면
 * 그 이슈에만, 없으면(공통 단계) 모든 이슈에 보여 줍니다.
 */
export function stepsOfIssue(track, number) {
  const steps = track?.implementationOrder || [];
  return steps.filter((step) => {
    const mentioned = [...String(step.step).matchAll(/이슈 #(\d+)/g)].map((m) => Number(m[1]));
    return mentioned.length === 0 || mentioned.includes(number);
  });
}

export function decisionsOfIssue(decisions, track, number) {
  return (decisions || []).filter(
    (d) => (d.issues || []).includes(number) || (track && (d.trackIds || []).includes(track.id)),
  );
}

export function findTrackOfIssue(portalData, number) {
  const n = Number(number);
  return (
    (portalData.features || []).find(
      (f) => f.subIssues.some((s) => s.number === n) || f.parentIssue?.number === n,
    ) || null
  );
}

export function milestoneLabel(ctx, issue, today = new Date()) {
  const milestone = ctx?.milestones.get(issue?.milestone);
  if (!milestone) return { title: MILESTONE_FALLBACK, dueOn: null, dday: null };
  if (!milestone.dueOn) return { title: milestone.title, dueOn: null, dday: null };
  const due = new Date(`${milestone.dueOn}T00:00:00+09:00`);
  const days = Math.ceil((due.getTime() - today.getTime()) / 86400000);
  return { title: milestone.title, dueOn: milestone.dueOn, dday: days };
}

export function formatDday(days) {
  if (days === null || days === undefined) return "";
  if (days > 0) return `D-${days}`;
  if (days === 0) return "D-Day";
  return `D+${Math.abs(days)}`;
}

/**
 * 의존성 그래프 레이아웃. 열은 선행 깊이(위상 수준), 행은 레인(트랙) 순서입니다.
 * 한 칸(레인×열)에 여러 이슈가 겹치면 세로 슬롯으로 쌓습니다. 순환이 있어도
 * 무한 루프에 빠지지 않도록 방문 경로를 추적하고 깊이를 상한으로 자릅니다.
 *
 * @param {object} ctx indexSnapshot 결과
 * @param {{ id: string, label: string, numbers: number[] }[]} lanes
 */
export function layoutDependencyGraph(ctx, lanes) {
  const nodes = [];
  const seen = new Set();
  lanes.forEach((lane, row) => {
    for (const number of lane.numbers) {
      const issue = getIssue(ctx, number);
      if (!issue || seen.has(number)) continue;
      seen.add(number);
      nodes.push({ issue, row, laneId: lane.id });
    }
  });
  const depthOf = new Map();
  const visit = (number, trail = new Set()) => {
    if (depthOf.has(number)) return depthOf.get(number);
    if (trail.has(number)) return 0;
    trail.add(number);
    const deps = (ctx.byNumber.get(number)?.blockedBy || []).filter((n) => seen.has(n));
    const depth = deps.length ? 1 + Math.max(...deps.map((n) => visit(n, trail))) : 0;
    trail.delete(number);
    depthOf.set(number, Math.min(depth, 4));
    return depthOf.get(number);
  };
  for (const node of nodes) node.col = visit(node.issue.number);
  const slots = new Map();
  const rowSlots = lanes.map(() => 1);
  for (const node of nodes) {
    const key = `${node.row}:${node.col}`;
    node.slot = slots.get(key) || 0;
    slots.set(key, node.slot + 1);
    rowSlots[node.row] = Math.max(rowSlots[node.row], node.slot + 1);
  }
  const edges = [];
  for (const node of nodes) {
    const deps = (node.issue.blockedBy || []).filter((n) => seen.has(n));
    // 선행이 너무 많은 이슈(통합 검증 등)는 선을 그리면 화면이 막히므로 개수만 표시합니다.
    node.manyBlockers = deps.length > 4 ? deps.length : 0;
    if (!node.manyBlockers) for (const dep of deps) edges.push({ from: dep, to: node.issue.number });
  }
  return {
    nodes,
    edges,
    rowSlots,
    cols: Math.max(0, ...nodes.map((n) => n.col)) + 1,
  };
}
