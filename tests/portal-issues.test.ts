import assert from "node:assert/strict";
import test from "node:test";
import {
  buildIssueSnapshot,
  createLoginRedactor,
  fetchGithubRaw,
  parseIssueBody,
  parseIssueRefs,
} from "../scripts/portal/github-issues.mjs";

const BODY_61 = `### 무엇을 만들고 왜 필요한가요?
사용자가 지역별 공고 목록을 페이지로 볼 수 있게 합니다. \`[공고 1]\` TODO 범위입니다.

- 기본 리뷰어: \`reviewer-login\`
- 먼저 끝나야 하는 이슈: #60 (없으면 공용 Fixture)

### 해야 할 일
- [x] \`AnnouncementRepository\`에 목록 쿼리 선언
- [ ] \`AnnouncementQueryService\`에서 페이징 구현

### 완료 기준
- 같은 날짜·null 날짜를 확인합니다.
- \`./gradlew clean check assemble\`이 통과합니다.

### 참고 자료 (선택)
- \`docs/TEAM_PREPARATION.md\`

### 브랜치와 PR 제목 예시
- 브랜치: \`feature/공고/61-공고목록\`
- PR 제목: \`feat: 공고 목록 조회 API 구현\`
`;

test("parseIssueBody extracts the structured issue form sections", () => {
  const parsed = parseIssueBody(BODY_61);
  assert.match(parsed.summary, /^사용자가 지역별 공고 목록/);
  assert.equal(parsed.reviewer, "reviewer-login");
  assert.deepEqual(parsed.blockedBy, [60]);
  assert.deepEqual(
    parsed.tasks.map((t: { done: boolean }) => t.done),
    [true, false],
  );
  assert.equal(parsed.criteria.length, 2);
  assert.deepEqual(parsed.references, ["`docs/TEAM_PREPARATION.md`"]);
  assert.equal(parsed.branch, "feature/공고/61-공고목록");
  assert.equal(parsed.prTitle, "feat: 공고 목록 조회 API 구현");
});

test("parseIssueBody never throws on empty or free-form bodies", () => {
  for (const body of [null, undefined, "", "자유 형식 본문입니다."]) {
    const parsed = parseIssueBody(body);
    assert.deepEqual(parsed.tasks, []);
    assert.deepEqual(parsed.blockedBy, []);
    assert.equal(parsed.branch, "");
  }
});

test("parseIssueBody reads 'none' dependency text without inventing numbers", () => {
  const parsed = parseIssueBody(
    "### 무엇을 만들고 왜 필요한가요?\n설명\n\n- 먼저 끝나야 하는 이슈: 없음(공용 Fixture로 시작)\n",
  );
  assert.deepEqual(parsed.blockedBy, []);
  assert.match(parsed.blockedByText, /^없음/);
});

test("createLoginRedactor replaces whole logins only, with or without @", () => {
  const redact = createLoginRedactor(
    new Map([
      ["alice", "공고 조회 담당"],
      ["alice-bot", "봇"],
    ]),
  );
  assert.equal(
    redact("@alice 가 alice-bot 과 Alice, malice 를 본다"),
    "공고 조회 담당 가 봇 과 공고 조회 담당, malice 를 본다",
  );
});

const TRACKS = [
  {
    id: "announcement-api",
    ownerRole: "공고 조회 담당",
    parentIssue: { number: 57 },
    subIssues: [{ number: 61 }, { number: 62 }],
  },
  {
    id: "guest-draft",
    ownerRole: "임시 입력 담당",
    parentIssue: { number: 59 },
    subIssues: [{ number: 66 }],
  },
];

function raw(number: number, extra = {}) {
  return {
    number,
    title: `이슈 ${number}`,
    state: "open",
    labels: [{ name: "기능 개발" }, { name: "우선순위: 높음" }],
    assignees: [],
    milestone: { number: 1 },
    body: "",
    updated_at: "2026-12-09T01:00:00Z",
    ...extra,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function snapshot(overrides = {}): any {
  return buildIssueSnapshot({
    repo: "org/repo",
    rawIssues: [
      raw(57, { assignees: [{ login: "alice" }], body: "" }),
      raw(61, {
        assignees: [{ login: "alice" }],
        body: BODY_61.replace("reviewer-login", "bob"),
      }),
      raw(62, { assignees: [{ login: "alice" }] }),
      raw(66, {
        assignees: [{ login: "bob" }],
        body: "### 무엇을 만들고 왜 필요한가요?\n김한욱 작성",
      }),
      raw(70, {
        state: "closed",
        assignees: [{ login: "carol" }],
        body: "무시",
      }),
      raw(500, { pull_request: {} }),
    ],
    rawPulls: [
      {
        number: 106,
        title: "feat: 임시 답변",
        state: "OPEN",
        isDraft: false,
        headRefName: "feature/회원/66-임시답변",
        closingIssuesReferences: [{ number: 66 }],
        reviewDecision: "CHANGES_REQUESTED",
        updatedAt: "2026-12-09T02:00:00Z",
        statusCheckRollup: [
          { name: "a", status: "COMPLETED", conclusion: "SUCCESS" },
          { name: "b", status: "COMPLETED", conclusion: "FAILURE" },
          { name: "c", status: "IN_PROGRESS", conclusion: "" },
        ],
        author: { login: "bob" },
      },
    ],
    subIssues: { 57: [61, 62, 63] },
    rawMilestones: [
      {
        number: 1,
        title: "중간 평가",
        due_on: "2026-12-16T00:00:00Z",
        state: "open",
        description: "단계 목표",
      },
    ],
    tracks: TRACKS,
    todos: [],
    ...overrides,
  });
}

test("buildIssueSnapshot maps assignees to roles and drops PR entries from issues", () => {
  const snap = snapshot();
  const numbers = snap.issues.map((i: { number: number }) => i.number);
  assert.deepEqual(numbers, [57, 61, 62, 66, 70]);
  const issue61 = snap.issues.find((i: { number: number }) => i.number === 61);
  assert.deepEqual(issue61.owners, ["공고 조회 담당"]);
  assert.equal(issue61.trackId, "announcement-api");
  assert.equal(issue61.parent, 57);
  assert.deepEqual(issue61.blockedBy, [60]);
  assert.equal(issue61.priority, "high");
  assert.deepEqual(issue61.prs, []);
});

test("buildIssueSnapshot never leaks GitHub logins or real names in public mode", () => {
  const serialized = JSON.stringify(snapshot());
  for (const login of ["alice", "bob", "carol"]) {
    assert.equal(serialized.includes(login), false, `${login} leaked`);
  }
  assert.equal(serialized.includes("김한욱"), false);
  assert.match(serialized, /공통 기반 담당 작성/);
  assert.match(serialized, /"reviewer":"임시 입력 담당"/);
});

test("buildIssueSnapshot keeps untracked closed issues light", () => {
  const snap = snapshot();
  const closed = snap.issues.find((i: { number: number }) => i.number === 70);
  assert.equal(closed.state, "closed");
  assert.equal("tasks" in closed, false);
  assert.equal("summary" in closed, false);
});

test("buildIssueSnapshot links pull requests to the issues they close with check and review state", () => {
  const snap = snapshot();
  const pull = snap.pulls[0];
  assert.equal(pull.review, "changes_requested");
  assert.deepEqual(pull.checks, { total: 3, passed: 1, failed: 1, pending: 1 });
  assert.deepEqual(pull.closes, [66]);
  const issue66 = snap.issues.find((i: { number: number }) => i.number === 66);
  assert.deepEqual(issue66.prs, [106]);
  assert.equal(JSON.stringify(snap).includes("author"), false);

  const nullRollup = snapshot({
    rawPulls: [
      {
        number: 107,
        title: "chore: no checks",
        state: "MERGED",
        mergedAt: "2026-12-20T00:00:00Z",
        headRefName: "chore/공통/107-test",
        closingIssuesReferences: [],
        statusCheckRollup: null,
        author: { login: "alice" },
      },
    ],
  });
  assert.deepEqual(nullRollup.pulls[0].checks, {
    total: 0,
    passed: 0,
    failed: 0,
    pending: 0,
  });
});

test("buildIssueSnapshot reports drift between curated tracks and GitHub", () => {
  const snap = snapshot({
    todos: [{ resolvedIssueNumber: 62, trackId: "announcement-api" }],
    rawIssues: [
      raw(57, { assignees: [{ login: "alice" }] }),
      raw(61, { state: "closed", assignees: [{ login: "alice" }] }),
      raw(62, { assignees: [{ login: "alice" }] }),
      raw(63, { assignees: [{ login: "alice" }] }),
      raw(66, { assignees: [{ login: "bob" }] }),
    ],
    subIssues: { 57: [61, 62, 63] },
    tracks: [
      {
        ...TRACKS[0],
        subIssues: [{ number: 61 }, { number: 62 }, { number: 99 }],
      },
      TRACKS[1],
    ],
    rawPulls: [
      {
        number: 7,
        title: "orphan",
        state: "OPEN",
        headRefName: "x",
        closingIssuesReferences: [],
        statusCheckRollup: [],
      },
    ],
  });
  const codes = snap.consistency.map((c: { code: string }) => c.code);
  assert.ok(codes.includes("missing-issue"), "track 66 is missing from GitHub");
  assert.ok(codes.includes("untracked-child"));
  const grouped = snap.consistency.find(
    (c: { code: string }) => c.code === "untracked-child",
  );
  assert.equal(grouped.issue, 57);
  assert.match(grouped.message, /#63/);
  assert.ok(
    codes.includes("unlinked-child"),
    "#66 is not under its parent on GitHub",
  );
  assert.ok(codes.includes("pr-without-issue"));
});

test("buildIssueSnapshot notes open issues whose TODO markers are all gone", () => {
  const snap = snapshot({
    todos: [{ resolvedIssueNumber: 62, trackId: "announcement-api" }],
    rawIssues: [raw(57), raw(61), raw(62)],
    subIssues: {},
  });
  const hit = snap.consistency.find(
    (c: { code: string }) => c.code === "open-without-todo",
  );
  assert.equal(hit.issue, 61);
  assert.equal(hit.level, "info");
});

test("buildIssueSnapshot flags closed issues that still have TODO markers", () => {
  const snap = snapshot({
    todos: [
      { resolvedIssueNumber: 70, trackId: "announcement-api" },
      { resolvedIssueNumber: 61, trackId: "announcement-api" },
    ],
    rawIssues: [raw(57), raw(61, { state: "closed" }), raw(62)],
    subIssues: {},
  });
  const hit = snap.consistency.find(
    (c: { code: string }) => c.code === "closed-with-todo",
  );
  assert.equal(hit.issue, 61);
});

test("digest ignores update timestamps but changes with visible content", () => {
  const base = snapshot();
  const touched = snapshot({
    rawIssues: [
      raw(57, {
        assignees: [{ login: "alice" }],
        updated_at: "2027-01-01T00:00:00Z",
      }),
      raw(61, {
        assignees: [{ login: "alice" }],
        body: BODY_61.replace("reviewer-login", "bob"),
        updated_at: "2027-01-01T00:00:00Z",
      }),
      raw(62, { assignees: [{ login: "alice" }] }),
      raw(66, {
        assignees: [{ login: "bob" }],
        body: "### 무엇을 만들고 왜 필요한가요?\n김한욱 작성",
      }),
      raw(70, { state: "closed", assignees: [{ login: "carol" }] }),
    ],
  });
  assert.equal(base.digest, touched.digest);
  const changed = snapshot({
    rawIssues: [
      raw(57, { assignees: [{ login: "alice" }] }),
      raw(61, {
        state: "closed",
        assignees: [{ login: "alice" }],
        body: BODY_61,
      }),
      raw(62, { assignees: [{ login: "alice" }] }),
      raw(66, {
        assignees: [{ login: "bob" }],
        body: "### 무엇을 만들고 왜 필요한가요?\n김한욱 작성",
      }),
    ],
  });
  assert.notEqual(base.digest, changed.digest);
});

test("fetchGithubRaw composes gh calls and walks sub-issues of parents only", () => {
  const calls: string[][] = [];
  const result = fetchGithubRaw("org/repo", (args: string[]) => {
    calls.push(args);
    const joined = args.join(" ");
    if (joined.includes("/sub_issues"))
      return JSON.stringify([[{ number: 61 }, { number: 62 }]]);
    if (joined.includes("/milestones"))
      return JSON.stringify([[{ number: 1 }]]);
    if (joined.includes("/issues?")) {
      return JSON.stringify([
        [
          { number: 57, sub_issues_summary: { total: 2 } },
          { number: 61, sub_issues_summary: { total: 0 } },
          { number: 9, pull_request: {}, sub_issues_summary: { total: 5 } },
        ],
      ]);
    }
    if (joined.includes("--state open")) {
      return JSON.stringify([
        {
          number: 106,
          statusCheckRollup: [{ status: "COMPLETED", conclusion: "SUCCESS" }],
        },
      ]);
    }
    return JSON.stringify([{ number: 106 }]);
  });
  assert.deepEqual(result.subIssues, { 57: [61, 62] });
  assert.equal(result.rawIssues.length, 3);
  assert.equal(result.rawPulls.length, 1);
  assert.equal(result.rawPulls[0].statusCheckRollup.length, 1);
  assert.equal(
    calls.filter((c) => c.join(" ").includes("/sub_issues")).length,
    1,
  );
});

test("fetchGithubRaw rejects an issue list with no issues so the old snapshot is kept", () => {
  assert.throws(
    () =>
      fetchGithubRaw("org/repo", (args: string[]) =>
        args.join(" ").includes("/issues?")
          ? JSON.stringify([[{ number: 9, pull_request: {} }]])
          : JSON.stringify([[]]),
      ),
    /issues: read/,
  );
});

test("parseIssueRefs expands ranges, de-duplicates and ignores oversized spans", () => {
  assert.deepEqual(parseIssueRefs("#61~#63, #62, #70"), [61, 62, 63, 70]);
  assert.deepEqual(parseIssueRefs("없음"), []);
  assert.deepEqual(parseIssueRefs("#1~#900"), [1]);
});

test("parseIssueBody only treats labelled bullets as branch and PR title examples", () => {
  const parsed = parseIssueBody(
    "### 브랜치와 PR 제목 예시\n- 브랜치와 PR 제목은 이슈 번호를 포함해 규칙을 따릅니다.\n- 브랜치: `chore/공통/1-a`\n",
  );
  assert.equal(parsed.branch, "chore/공통/1-a");
  assert.equal(parsed.prTitle, "");
});
