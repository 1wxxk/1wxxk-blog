import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
import {
  blockersOf,
  createIssueLoader,
  decisionsOfIssue,
  deriveIssueStatus,
  findTrackOfIssue,
  formatDday,
  getIssue,
  indexSnapshot,
  issueTasks,
  layoutDependencyGraph,
  milestoneLabel,
  nextAction,
  pullsOf,
  stepsOfIssue,
  testTodosOfIssue,
  todosOfIssue,
  trackIssueNumbers,
  trackSummary,
} from "../public/my-cheongyak/modules/issues-data.js";
import {
  renderDecisionDetailView,
  renderDecisionsListView,
} from "../public/my-cheongyak/modules/views-decisions.js";
import {
  renderIssueDetailView,
  renderIssuesOverviewView,
  renderMyWorkPanel,
  renderRolePicker,
  renderSnapshotNotice,
  renderStatusBadge,
} from "../public/my-cheongyak/modules/views-issues.js";
import {
  renderFeatureDetailView,
  renderFeaturesListView,
} from "../public/my-cheongyak/modules/views-features.js";
import { renderHomeView } from "../public/my-cheongyak/modules/views-home-start.js";
import { searchPortal } from "../public/my-cheongyak/modules/search-glossary.js";
import {
  buildDecisionHref,
  buildIssueHref,
} from "../public/my-cheongyak/modules/router.js";
import { createPortalStore } from "../public/my-cheongyak/modules/state.js";

/* eslint-disable @typescript-eslint/no-explicit-any */
function loadPortal(): any {
  const sandbox: { window: Record<string, any> } = { window: {} };
  vm.runInNewContext(
    fs.readFileSync("public/my-cheongyak/data.js", "utf8"),
    sandbox,
  );
  return sandbox.window.__PORTAL_DATA__;
}
const portal = loadPortal();
const rawSnapshot = JSON.parse(
  fs.readFileSync("public/my-cheongyak/data/issues.json", "utf8"),
);
const ctx: any = indexSnapshot(rawSnapshot);
const memoryStorage = () => {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
};
const baseState = (myTrack: string | null = null) => ({
  ...createPortalStore(memoryStorage()).getState(),
  myTrack,
});
const roleTracks = portal.features.filter((t: any) => t.ownerRole);

function issue(overrides: Record<string, unknown> = {}): any {
  return {
    number: 900,
    title: "테스트 이슈",
    state: "open",
    labels: [],
    milestone: 1,
    blockedBy: [],
    prs: [],
    tasks: [],
    ...overrides,
  };
}
function pull(overrides: Record<string, unknown> = {}): any {
  return {
    number: 950,
    title: "PR",
    state: "open",
    isDraft: false,
    review: "review_required",
    checks: { total: 2, passed: 2, failed: 0, pending: 0 },
    closes: [900],
    ...overrides,
  };
}
function makeCtx(issues: any[], pulls: any[] = [], milestones: any[] = []) {
  return indexSnapshot({ issues, pulls, milestones, consistency: [] }) as any;
}

test("이슈 스냅샷 로더는 성공·실패를 한 번만 조회하고 실패 시 null로 되돌린다", async () => {
  let calls = 0;
  const ok = createIssueLoader((async () => {
    calls += 1;
    return { ok: true, json: async () => rawSnapshot };
  }) as any);
  assert.ok((await ok.load()).byNumber.size > 0);
  await ok.load();
  assert.equal(calls, 1);
  const notOk = createIssueLoader((async () => ({ ok: false })) as any);
  assert.equal(await notOk.load(), null);
  const broken = createIssueLoader((async () => {
    throw new Error("offline");
  }) as any);
  assert.equal(await broken.load(), null);
  assert.equal(indexSnapshot({}), null);
  assert.equal(getIssue(null, 1), null);
});

test("이슈 상태는 완료 > PR 상태 > 진행도 > 선행 대기 순서로 판정한다", () => {
  const blocker = issue({ number: 1 });
  const cases: [string, any, any[], string][] = [
    ["done", issue({ state: "closed" }), [], "done"],
    ["draft", issue({ prs: [950] }), [pull({ isDraft: true })], "pr-draft"],
    [
      "changes",
      issue({ prs: [950] }),
      [pull({ review: "changes_requested", checks: { failed: 1, total: 2 } })],
      "pr-changes",
    ],
    [
      "ci",
      issue({ prs: [950] }),
      [pull({ checks: { failed: 2, total: 3 } })],
      "pr-ci-failed",
    ],
    [
      "approved",
      issue({ prs: [950] }),
      [pull({ review: "approved" })],
      "pr-approved",
    ],
    ["review", issue({ prs: [950] }), [pull()], "pr-review"],
    [
      "tasks-done",
      issue({ tasks: [{ done: true, text: "a" }] }),
      [],
      "tasks-done",
    ],
    [
      "progress",
      issue({
        tasks: [
          { done: true, text: "a" },
          { done: false, text: "b" },
        ],
      }),
      [],
      "in-progress",
    ],
    ["blocked", issue({ blockedBy: [1] }), [], "blocked"],
    ["todo", issue(), [], "todo"],
  ];
  for (const [name, target, pulls, key] of cases) {
    const c = makeCtx([blocker, target], pulls);
    const status = deriveIssueStatus(c, getIssue(c, 900));
    assert.equal(status.key, key, name);
    assert.ok(renderStatusBadge(status).includes(status.label));
    assert.ok(nextAction(c, getIssue(c, 900)).length > 5, name);
  }
  assert.equal(deriveIssueStatus(null, null).key, "unknown");
  assert.match(nextAction(null, null), /불러오지 못했/);
  const withBlocker = makeCtx([blocker, issue({ blockedBy: [1] })]);
  assert.match(nextAction(withBlocker, getIssue(withBlocker, 900)), /#1/);
  const firstTask = makeCtx([
    issue({
      tasks: [
        { done: true, text: "a" },
        { done: false, text: "다음 일" },
      ],
    }),
  ]);
  assert.match(nextAction(firstTask, getIssue(firstTask, 900)), /다음 일/);
  assert.equal(blockersOf(null, null).length, 0);
  assert.equal(pullsOf(null, null).length, 0);
  assert.deepEqual(issueTasks(undefined), { done: 0, total: 0 });
});

test("마일스톤 D-day와 의존성 그래프 레이아웃은 순환·다수 선행에도 안전하다", () => {
  assert.equal(formatDday(3), "D-3");
  assert.equal(formatDday(0), "D-Day");
  assert.equal(formatDday(-2), "D+2");
  assert.equal(formatDday(null), "");
  const c = makeCtx(
    [issue()],
    [],
    [{ number: 1, title: "M", dueOn: "2026-12-16" }],
  );
  const label = milestoneLabel(
    c,
    getIssue(c, 900),
    new Date("2026-12-10T00:00:00+09:00"),
  );
  assert.equal(label.dday, 6);
  assert.equal(milestoneLabel(c, issue({ milestone: 9 })).dueOn, null);
  const noDue = makeCtx([issue()], [], [{ number: 1, title: "M" }]);
  assert.equal(milestoneLabel(noDue, getIssue(noDue, 900)).dday, null);

  const cycle = makeCtx([
    issue({ number: 1, blockedBy: [2] }),
    issue({ number: 2, blockedBy: [1] }),
    issue({ number: 3, blockedBy: [1, 2, 4, 5, 6] }),
    issue({ number: 4 }),
    issue({ number: 5 }),
    issue({ number: 6 }),
  ]);
  const graph = layoutDependencyGraph(cycle, [
    { id: "a", label: "A", numbers: [1, 2, 3, 4, 5, 6, 99] },
  ]);
  assert.equal(graph.nodes.length, 6);
  assert.ok(graph.cols >= 1 && graph.cols <= 5);
  assert.equal(
    graph.nodes.find((n: any) => n.issue.number === 3).manyBlockers,
    5,
  );
  assert.ok(graph.edges.every((e: any) => e.to !== 3));
});

test("트랙·이슈 연결 선택자가 해설 데이터와 일관되다", () => {
  for (const track of roleTracks) {
    const { curated } = trackIssueNumbers(track, ctx);
    assert.deepEqual(
      curated,
      track.subIssues.map((s: any) => s.number),
    );
    const summary = trackSummary(ctx, track);
    assert.equal(summary.total, curated.length);
    for (const sub of track.subIssues) {
      assert.equal(findTrackOfIssue(portal, sub.number).id, track.id);
      assert.ok(Array.isArray(todosOfIssue(track, sub.number)));
      assert.ok(Array.isArray(testTodosOfIssue(track, sub.number)));
      assert.ok(Array.isArray(stepsOfIssue(track, sub.number)));
      assert.ok(
        Array.isArray(decisionsOfIssue(portal.decisions, track, sub.number)),
      );
    }
  }
  assert.equal(findTrackOfIssue(portal, 999999), null);
  assert.deepEqual(trackIssueNumbers({ subIssues: [] }, null).extra, []);
});

test("모든 담당 이슈의 작업대는 30초 요약·시작하기·완료 기준을 렌더링한다", () => {
  for (const track of roleTracks) {
    for (const sub of track.subIssues) {
      const html = renderIssueDetailView(
        portal,
        ctx,
        baseState(track.id),
        sub.number,
      );
      for (const marker of [
        "30초 요약",
        'id="work-start"',
        'id="work-done"',
        'id="work-understand"',
        "무엇을",
        "어디서",
        "지금 상태",
      ]) {
        assert.ok(html.includes(marker), `#${sub.number} ${marker}`);
      }
      assert.ok(html.includes(buildIssueHref(sub.number) + "#work-done"));
      assert.ok(!html.includes("undefined"), `#${sub.number} undefined`);
      assert.ok(!html.includes("[object Object]"));
      assert.ok(!/강영훈|김동윤|박상민|심민승|김한욱/.test(html));
      assert.ok(html.includes("내 담당"));
    }
  }
});

test("작업대는 스냅샷 없음·알 수 없는 이슈·트랙 밖 이슈도 안전하게 보여 준다", () => {
  const sub = roleTracks[0].subIssues[0].number;
  const offline = renderIssueDetailView(portal, null, baseState(), sub);
  assert.ok(offline.includes("30초 요약"));
  const unknown = renderIssueDetailView(portal, ctx, baseState(), 999999);
  assert.ok(unknown.includes("작업대를 만들 정보가 없습니다"));
  const untracked = rawSnapshot.issues.find(
    (i: any) => !findTrackOfIssue(portal, i.number) && i.state === "open",
  );
  assert.ok(untracked);
  const html = renderIssueDetailView(
    portal,
    ctx,
    baseState(),
    untracked.number,
  );
  assert.ok(html.includes("30초 요약"));
  const closed = rawSnapshot.issues.find(
    (i: any) => i.state === "closed" && findTrackOfIssue(portal, i.number),
  );
  if (closed) {
    assert.ok(
      renderIssueDetailView(portal, ctx, baseState(), closed.number).includes(
        "완료",
      ),
    );
  }
});

test("업무 지도·내 업무 패널·역할 선택·스냅샷 안내가 상태에 따라 달라진다", () => {
  const overview = renderIssuesOverviewView(
    portal,
    ctx,
    baseState(roleTracks[0].id),
  );
  for (const marker of [
    "업무 지도",
    "dep-graph",
    "마일스톤",
    "열린 Pull Request",
    "정보 동기화 점검",
    "my-work-panel",
    'aria-pressed="true"',
  ]) {
    assert.ok(overview.includes(marker), marker);
  }
  const offline = renderIssuesOverviewView(portal, null, baseState());
  assert.ok(offline.includes("불러오지 못했습니다"));
  assert.ok(!offline.includes("dep-graph"));
  assert.equal(renderMyWorkPanel(portal, ctx, baseState()), "");
  assert.ok(
    renderMyWorkPanel(portal, null, baseState(roleTracks[0].id)).includes(
      "my-issue-row",
    ),
  );
  const picker = renderRolePicker(portal, baseState());
  assert.equal(
    (picker.match(/data-set-my-track=/g) || []).length,
    roleTracks.length,
  );
  assert.ok(!picker.includes('data-set-my-track=""'));
  assert.ok(
    renderRolePicker(portal, baseState(roleTracks[0].id)).includes(
      'data-set-my-track=""',
    ),
  );
  assert.ok(renderSnapshotNotice(portal, ctx).includes("스냅샷"));
  assert.ok(
    renderSnapshotNotice(portal, { snapshot: {} }).includes("시각 미상"),
  );
  const noPr = { ...rawSnapshot, pulls: [] };
  assert.ok(
    renderIssuesOverviewView(portal, indexSnapshot(noPr), baseState()).includes(
      "열린 PR이 없습니다",
    ),
  );
  const clean = { ...rawSnapshot, consistency: [] };
  assert.ok(
    renderIssuesOverviewView(
      portal,
      indexSnapshot(clean),
      baseState(),
    ).includes("어긋나는 지점이 없습니다"),
  );
});

test("설계 근거 목록·상세는 근거 종류를 구분하고 잘못된 입력에 안전하다", () => {
  const list = renderDecisionsListView(portal);
  assert.equal(
    (list.match(/class="decision-card"/g) || []).length,
    portal.decisions.length,
  );
  const area = portal.decisions[0].area;
  const filtered = renderDecisionsListView(portal, { area });
  assert.ok(filtered.includes('aria-current="true"'));
  assert.ok(
    (filtered.match(/class="decision-card"/g) || []).length <=
      portal.decisions.length,
  );
  assert.ok(
    renderDecisionsListView(portal, { area: "없는 영역" }).includes(
      `class="decision-card"`,
    ),
  );
  assert.ok(
    renderDecisionsListView({ decisions: [], features: [] }).includes(
      "조건에 맞는 기록이 없습니다",
    ),
  );
  for (const d of portal.decisions) {
    const html = renderDecisionDetailView(portal, d.id);
    for (const marker of [
      "대안과 비교",
      "트레이드오프",
      "다시 판단해야 하는 조건",
      "선택한 이유",
    ]) {
      assert.ok(html.includes(marker), `${d.id} ${marker}`);
    }
    assert.ok(!html.includes("undefined"));
  }
  assert.ok(
    renderDecisionDetailView(portal, "nope").includes("찾을 수 없습니다"),
  );
  assert.equal(buildDecisionHref(), "#/decisions");
  assert.equal(buildDecisionHref("x y"), "#/decisions/x%20y");
  const flagged = {
    ...portal,
    decisions: portal.decisions.map((d: any) => ({ ...d, needsReview: true })),
  };
  assert.ok(renderDecisionsListView(flagged).includes("재검토 필요"));
  assert.ok(
    renderDecisionDetailView(flagged, portal.decisions[0].id).includes(
      "재검토 필요",
    ),
  );
});

test("홈·업무 가이드·검색은 이슈 스냅샷이 있을 때와 없을 때 모두 동작한다", () => {
  const mine = roleTracks[1].id;
  const home = renderHomeView(portal, baseState(mine), ctx);
  assert.ok(home.includes("home-my-work"));
  assert.ok(home.includes("is-mine"));
  const homeOffline = renderHomeView(portal, baseState(), null);
  assert.ok(!homeOffline.includes("my-work-panel"));
  assert.ok(
    renderFeaturesListView(portal, baseState(mine), ctx).includes("issue-chip"),
  );
  assert.ok(
    renderFeaturesListView(portal, baseState(), null).includes(
      "track-card-foot",
    ),
  );
  const track = roleTracks[0];
  const detail = renderFeatureDetailView(
    portal,
    baseState(),
    track.id,
    "overview",
    ctx,
  );
  assert.ok(detail.includes("next-action") || detail.includes("작업대"));
  assert.ok(
    renderFeatureDetailView(
      portal,
      baseState(),
      track.id,
      "overview",
      null,
    ).includes(track.title),
  );

  const byIssue = searchPortal(portal, "#61", 20, ctx);
  assert.ok(byIssue.some((h: any) => h.href === "#/issues/61"));
  const byDecision = searchPortal(portal, portal.decisions[0].title, 20, ctx);
  assert.ok(byDecision.some((h: any) => h.kind === "설계 근거"));
  const withoutCtx = searchPortal(portal, "#61", 20);
  assert.ok(!withoutCtx.some((h: any) => h.kind.startsWith("이슈")));
  const closedHit = searchPortal(portal, "#4 ", 50, ctx);
  assert.ok(Array.isArray(closedHit));
});

test("선택 항목이 비거나 극단적인 이슈·PR·근거 데이터에서도 화면이 깨지지 않는다", () => {
  const stripped = JSON.parse(JSON.stringify(rawSnapshot));
  for (const i of stripped.issues) {
    for (const key of [
      "summary",
      "criteria",
      "references",
      "branch",
      "prTitle",
      "reviewer",
      "blockedByText",
      "tasks",
      "milestone",
    ]) {
      delete i[key];
    }
    i.owners = [];
    i.blockedBy = [];
  }
  const bare = indexSnapshot(stripped) as any;
  const noTracks = { ...portal, features: [], decisions: [] };
  const closedMilestoneCtx = JSON.parse(JSON.stringify(rawSnapshot));
  const openIssue = closedMilestoneCtx.issues.find(
    (i: any) => i.state === "open",
  );
  openIssue.blockedBy = closedMilestoneCtx.issues
    .filter((i: any) => i.number !== openIssue.number)
    .slice(0, 6)
    .map((i: any) => i.number);
  openIssue.blockedByText = "임시 설명";
  openIssue.priority = "high";
  openIssue.prs = [701, 702, 703];
  closedMilestoneCtx.pulls = [
    pull({
      number: 701,
      state: "merged",
      closes: [openIssue.number],
      checks: { total: 0, passed: 0, failed: 0, pending: 0 },
      review: "",
    }),
    pull({ number: 702, state: "closed", closes: [], review: "approved" }),
    pull({
      number: 703,
      state: "open",
      closes: [openIssue.number],
      review: "changes_requested",
      checks: { total: 5, passed: 2, failed: 2, pending: 1 },
    }),
  ];
  const busy = indexSnapshot(closedMilestoneCtx) as any;

  for (const c of [bare, busy, null]) {
    for (const i of rawSnapshot.issues) {
      const html = renderIssueDetailView(noTracks, c, baseState(), i.number);
      assert.ok(html.length > 100);
      const full = renderIssueDetailView(portal, c, baseState("x"), i.number);
      assert.ok(!full.includes("[object Object]"));
    }
    const overview = renderIssuesOverviewView(
      portal,
      c,
      baseState(roleTracks[2].id),
    );
    assert.ok(overview.includes("업무 지도"));
    assert.ok(
      renderHomeView(portal, baseState(roleTracks[2].id), c).length > 500,
    );
    assert.ok(
      renderFeaturesListView(portal, baseState(roleTracks[2].id), c).length >
        500,
    );
  }
  assert.ok(
    renderIssueDetailView(portal, busy, baseState(), openIssue.number).includes(
      "PR #703",
    ),
  );
  assert.ok(
    renderIssuesOverviewView(portal, busy, baseState()).includes("수정 요청"),
  );

  const minimal = {
    ...portal,
    decisions: [
      {
        id: "min",
        title: "최소 기록",
        area: "영역",
        summary: "요약",
        problem: "문제",
        decision: "결정",
        reasons: [{ text: "이유", basis: "general" }],
        alternatives: [
          { name: "대안", basis: "doc", pros: "장점", cons: "단점" },
        ],
        tradeoffs: [{ gain: "얻음", cost: "잃음" }],
        revisit: [{ text: "조건", basis: "unknown-basis" }],
      },
    ],
  };
  const detail = renderDecisionDetailView(minimal, "min");
  assert.ok(detail.includes("일반론"));
  assert.ok(!detail.includes("undefined"));
  assert.ok(renderDecisionsListView(minimal).includes("최소 기록"));
  assert.ok(
    decisionsOfIssue(minimal.decisions, null, 1).length === 0 &&
      decisionsOfIssue(undefined, null, 1).length === 0,
  );
  assert.deepEqual(stepsOfIssue(undefined, 1), []);
  assert.deepEqual(todosOfIssue(undefined, 1), []);
  assert.ok(
    searchPortal(minimal, "최소", 5, bare).some(
      (h: any) => h.kind === "설계 근거",
    ),
  );
  assert.ok(
    searchPortal({ ...minimal, decisions: undefined }, "x", 5, null).length >=
      0,
  );
});
