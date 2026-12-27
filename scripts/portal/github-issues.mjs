import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sanitizePortalText } from "./sanitize-and-verify.mjs";

/**
 * GitHub 이슈·PR 스냅샷 생성기.
 *
 * 포털의 담당 안내는 GitHub 이슈가 단일 기준(source of truth)이 되도록,
 * 이슈 본문 양식(무엇을/해야 할 일/완료 기준/참고 자료/브랜치 예시)을 구조화해
 * `data/issues.json`으로 내보냅니다. 공개 모드에서는 GitHub 로그인과 실명을
 * 담당 역할명으로 치환하고, 로그인은 산출물에 남기지 않습니다.
 */

export const ISSUES_SCHEMA_VERSION = 1;
const SUMMARY_LIMIT = 600;

const SECTION_ALIASES = [
  ["summary", /^무엇을/],
  ["tasks", /^해야 할 일/],
  ["criteria", /^완료 기준/],
  ["references", /^참고 자료/],
  ["branch", /^브랜치와 PR 제목/],
  ["kind", /^작업 유형/],
];

function splitSections(body) {
  const sections = {};
  let current = null;
  for (const line of String(body || "").split(/\r?\n/)) {
    const heading = line.match(/^###\s+(.+?)\s*$/);
    if (heading) {
      const hit = SECTION_ALIASES.find(([, re]) => re.test(heading[1]));
      current = hit ? hit[0] : null;
      if (current) sections[current] = [];
      continue;
    }
    if (current) sections[current].push(line);
  }
  return sections;
}

function bullets(lines = []) {
  return lines
    .map((line) => line.match(/^\s*[-*]\s+(?!\[[ xX]\])(.+?)\s*$/)?.[1])
    .filter(Boolean);
}

function stripCode(text) {
  return String(text || "")
    .replace(/^`+|`+$/g, "")
    .trim();
}

/** `#61, #63~#65` 같은 표기를 번호 목록으로 펼칩니다(범위는 최대 30개). */
export function parseIssueRefs(text) {
  const out = new Set();
  const re = /#(\d+)(?:\s*[~～-]\s*#?(\d+))?/g;
  for (const m of String(text || "").matchAll(re)) {
    const from = Number(m[1]);
    const to = m[2] ? Number(m[2]) : from;
    if (to >= from && to - from <= 30) {
      for (let n = from; n <= to; n += 1) out.add(n);
    } else {
      out.add(from);
    }
  }
  return [...out].sort((a, b) => a - b);
}

/**
 * 이슈 본문(GitHub Issue Form 출력)을 구조화합니다. 양식을 벗어난 본문은
 * 비어 있는 필드로 반환하며 예외를 던지지 않습니다.
 */
export function parseIssueBody(body) {
  const sections = splitSections(body);
  const summaryLines = sections.summary || [];
  let reviewer = "";
  let blockedByText = "";
  const prose = [];
  for (const line of summaryLines) {
    const reviewerMatch = line.match(/^\s*[-*]\s*기본 리뷰어\s*:\s*(.+?)\s*$/);
    const blockedMatch = line.match(
      /^\s*[-*]\s*먼저 끝나야 하는 이슈\s*:\s*(.+?)\s*$/,
    );
    if (reviewerMatch) reviewer = stripCode(reviewerMatch[1]);
    else if (blockedMatch) blockedByText = blockedMatch[1];
    else if (line.trim()) prose.push(line.trim());
  }
  const blockedBy = parseIssueRefs(blockedByText);
  const tasks = (sections.tasks || [])
    .map((line) => line.match(/^\s*[-*]\s+\[([ xX])\]\s+(.+?)\s*$/))
    .filter(Boolean)
    .map((m) => ({ done: m[1].toLowerCase() === "x", text: m[2] }));
  const branchBullets = bullets(sections.branch);
  const pick = (label) => {
    const re = new RegExp(`^${label}\\s*[:：]\\s*(.+)$`);
    const hit = branchBullets.map((b) => b.match(re)).find(Boolean);
    return hit ? stripCode(hit[1]) : "";
  };
  const summary = prose.join(" ");
  return {
    summary:
      summary.length > SUMMARY_LIMIT
        ? `${summary.slice(0, SUMMARY_LIMIT - 1)}…`
        : summary,
    reviewer,
    blockedBy,
    blockedByText: blockedByText.trim(),
    tasks,
    criteria: bullets(sections.criteria),
    references: bullets(sections.references),
    branch: pick("브랜치"),
    prTitle: pick("PR 제목"),
    kind: (sections.kind || []).join(" ").trim(),
  };
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** 로그인 → 역할명 치환기. 로그인 문자열이 산출물에 남지 않게 합니다. */
export function createLoginRedactor(loginToRole) {
  const entries = [...loginToRole.entries()].sort(
    (a, b) => b[0].length - a[0].length,
  );
  const compiled = entries.map(([login, role]) => [
    new RegExp(
      `@?(?<![A-Za-z0-9-])${escapeRegExp(login)}(?![A-Za-z0-9-])`,
      "gi",
    ),
    role,
  ]);
  return (text) => {
    let out = String(text ?? "");
    for (const [re, role] of compiled) out = out.replace(re, role);
    return out;
  };
}

function ownerRoleOfTrack(track) {
  return track.ownerRole || null;
}

function labelNames(raw) {
  return (raw.labels || []).map((l) => (typeof l === "string" ? l : l.name));
}

function priorityOf(labels) {
  const hit = labels.find((l) => l.startsWith("우선순위"));
  if (!hit) return null;
  if (hit.includes("높음")) return "high";
  if (hit.includes("낮음")) return "low";
  return "normal";
}

function checkSummary(rollup = []) {
  const summary = { total: 0, passed: 0, failed: 0, pending: 0 };
  const items = Array.isArray(rollup) ? rollup : [];
  for (const check of items) {
    summary.total += 1;
    const conclusion = String(check.conclusion || "").toUpperCase();
    const status = String(check.status || "").toUpperCase();
    if (status && status !== "COMPLETED") summary.pending += 1;
    else if (["SUCCESS", "NEUTRAL", "SKIPPED"].includes(conclusion))
      summary.passed += 1;
    else if (conclusion) summary.failed += 1;
    else summary.pending += 1;
  }
  return summary;
}

function dateOnly(value) {
  return value ? String(value).slice(0, 10) : null;
}

function normalizePull(raw, redact) {
  const state = raw.mergedAt ? "merged" : String(raw.state).toLowerCase();
  const review = {
    APPROVED: "approved",
    CHANGES_REQUESTED: "changes_requested",
    REVIEW_REQUIRED: "review_required",
  }[raw.reviewDecision];
  return {
    number: raw.number,
    title: redact(raw.title),
    state,
    isDraft: Boolean(raw.isDraft),
    head: redact(raw.headRefName || ""),
    closes: (raw.closingIssuesReferences || [])
      .map((ref) => ref.number)
      .sort((a, b) => a - b),
    review: review || null,
    checks: checkSummary(raw.statusCheckRollup),
    updatedAt: dateOnly(raw.updatedAt),
  };
}

/**
 * @param {object} input
 * @param {string} input.repo "owner/name"
 * @param {object[]} input.rawIssues REST issues(PR 포함 가능)
 * @param {object[]} input.rawPulls `gh pr list --json` 결과
 * @param {Record<number, number[]>} input.subIssues 상위 이슈 → 하위 이슈 번호
 * @param {object[]} input.rawMilestones REST milestones
 * @param {object[]} input.tracks 수동 해설 트랙(ownerRole·subIssues·parentIssue 포함)
 * @param {object[]} [input.todos] 백엔드에서 추출한 프로덕션 TODO
 * @param {string} [input.mode]
 */
export function buildIssueSnapshot({
  repo,
  rawIssues,
  rawPulls = [],
  subIssues = {},
  rawMilestones = [],
  tracks = [],
  todos = [],
  mode = "public",
}) {
  const issuesOnly = rawIssues.filter((raw) => !raw.pull_request);
  const consistency = [];

  // 담당 역할 매핑: 트랙에 속한 이슈의 담당자 로그인 → 트랙 ownerRole.
  const byNumber = new Map(issuesOnly.map((raw) => [raw.number, raw]));
  const trackOfIssue = new Map();
  for (const track of tracks) {
    const numbers = new Set(track.subIssues.map((s) => s.number));
    if (track.parentIssue) numbers.add(track.parentIssue.number);
    for (const number of numbers) {
      if (!trackOfIssue.has(number)) trackOfIssue.set(number, track);
    }
  }
  const loginToRole = new Map();
  const trackLogins = new Map();
  for (const track of tracks) {
    const role = ownerRoleOfTrack(track);
    if (!role) continue;
    for (const sub of track.subIssues) {
      const raw = byNumber.get(sub.number);
      for (const assignee of raw?.assignees || []) {
        const login = assignee.login;
        const known = loginToRole.get(login);
        if (known && known !== role) {
          consistency.push({
            level: "warn",
            code: "owner-conflict",
            issue: sub.number,
            message: `이슈 #${sub.number}의 담당자가 서로 다른 두 트랙(${known}·${role})에 걸쳐 있습니다.`,
          });
        } else {
          loginToRole.set(login, role);
        }
        if (!trackLogins.has(track.id)) trackLogins.set(track.id, new Set());
        trackLogins.get(track.id).add(login);
      }
    }
  }
  for (const [trackId, logins] of trackLogins) {
    if (logins.size > 1) {
      consistency.push({
        level: "warn",
        code: "track-multiple-owners",
        message: `트랙 ${trackId}의 하위 이슈 담당자가 ${logins.size}명으로 나뉘어 있어 담당 역할 표기를 확인해야 합니다.`,
      });
    }
  }
  // 로그인이 매핑되지 않은 담당자도 산출물에 남지 않도록 일반 라벨로 치환합니다.
  const allLogins = new Set();
  for (const raw of issuesOnly) {
    for (const a of raw.assignees || []) allLogins.add(a.login);
    if (raw.user?.login) allLogins.add(raw.user.login);
  }
  for (const raw of rawPulls) {
    if (raw.author?.login) allLogins.add(raw.author.login);
  }
  const redactMap = new Map(loginToRole);
  for (const login of allLogins) {
    if (!redactMap.has(login)) redactMap.set(login, "담당자");
  }
  const redactLogins = createLoginRedactor(redactMap);
  const redact = (text) =>
    mode === "public"
      ? sanitizePortalText(redactLogins(text), mode)
      : sanitizePortalText(String(text ?? ""), mode);

  const parentOf = new Map();
  for (const [parent, children] of Object.entries(subIssues)) {
    for (const child of children) parentOf.set(child, Number(parent));
  }

  const pulls = rawPulls
    .map((raw) => normalizePull(raw, redact))
    .sort((a, b) => b.number - a.number);
  const pullsByIssue = new Map();
  for (const pull of pulls) {
    for (const issueNumber of pull.closes) {
      if (!pullsByIssue.has(issueNumber)) pullsByIssue.set(issueNumber, []);
      pullsByIssue.get(issueNumber).push(pull.number);
    }
  }

  const todoCountByIssue = new Map();
  for (const todo of todos) {
    const number = todo.resolvedIssueNumber;
    if (number)
      todoCountByIssue.set(number, (todoCountByIssue.get(number) || 0) + 1);
  }

  const issues = issuesOnly
    .map((raw) => {
      const labels = labelNames(raw);
      const track = trackOfIssue.get(raw.number) || null;
      const owners = [
        ...new Set(
          (raw.assignees || [])
            .map((a) => loginToRole.get(a.login))
            .filter(Boolean),
        ),
      ];
      const tracked = Boolean(track);
      const isOpen = raw.state === "open";
      const base = {
        number: raw.number,
        title: redact(raw.title),
        state: isOpen ? "open" : "closed",
        stateReason: raw.state_reason || null,
        labels: labels.map(redact),
        priority: priorityOf(labels),
        milestone: raw.milestone?.number ?? null,
        parent: parentOf.get(raw.number) ?? null,
        children: (subIssues[raw.number] || []).slice(),
        trackId: track?.id ?? null,
        owners,
        hasAssignee: (raw.assignees || []).length > 0,
        prs: (pullsByIssue.get(raw.number) || []).slice().sort((a, b) => b - a),
        updatedAt: dateOnly(raw.updated_at),
        closedAt: dateOnly(raw.closed_at),
      };
      if (!isOpen && !tracked) return base;
      const parsed = parseIssueBody(raw.body);
      return {
        ...base,
        summary: redact(parsed.summary),
        reviewer: redact(parsed.reviewer),
        blockedBy: parsed.blockedBy,
        blockedByText: redact(parsed.blockedByText),
        tasks: parsed.tasks.map((t) => ({
          done: t.done,
          text: redact(t.text),
        })),
        criteria: parsed.criteria.map(redact),
        references: parsed.references.map(redact),
        branch: redact(parsed.branch),
        prTitle: redact(parsed.prTitle),
        kind: redact(parsed.kind),
      };
    })
    .sort((a, b) => a.number - b.number);

  const issueMap = new Map(issues.map((i) => [i.number, i]));

  // 정합성 점검: 수동 해설과 GitHub 실제 상태가 어긋나는 지점을 드러냅니다.
  for (const track of tracks) {
    const curated = new Set(track.subIssues.map((s) => s.number));
    for (const sub of track.subIssues) {
      const live = issueMap.get(sub.number);
      if (!live) {
        consistency.push({
          level: "warn",
          code: "missing-issue",
          issue: sub.number,
          message: `포털 트랙 ${track.id}이 참조한 이슈 #${sub.number}을(를) GitHub에서 찾지 못했습니다.`,
        });
        continue;
      }
      const remaining = todoCountByIssue.get(sub.number) || 0;
      if (live.state === "closed" && remaining > 0) {
        consistency.push({
          level: "warn",
          code: "closed-with-todo",
          issue: sub.number,
          message: `이슈 #${sub.number}은(는) 닫혔지만 코드에 TODO가 ${remaining}건 남아 있습니다.`,
        });
      }
      if (
        live.state === "open" &&
        remaining === 0 &&
        todos.length > 0 &&
        live.trackId
      ) {
        const hasTodoTrack = todos.some((t) => t.trackId === track.id);
        if (hasTodoTrack) {
          consistency.push({
            level: "info",
            code: "open-without-todo",
            issue: sub.number,
            message: `이슈 #${sub.number}은(는) 열려 있지만 연결된 코드 TODO가 없습니다. 구현이 끝났다면 PR 병합 후 이슈를 닫아 주세요.`,
          });
        }
      }
    }
    const parent = track.parentIssue?.number;
    if (parent) {
      const extra = (subIssues[parent] || []).filter(
        (child) =>
          child !== parent &&
          !curated.has(child) &&
          issueMap.get(child)?.state === "open",
      );
      if (extra.length) {
        consistency.push({
          level: "info",
          code: "untracked-child",
          issue: parent,
          message: `상위 이슈 #${parent}의 열린 하위 이슈 ${extra.length}건(${extra.map((n) => `#${n}`).join(", ")})은 트랙 해설 없이 GitHub 정보만 표시합니다.`,
        });
      }
      for (const sub of track.subIssues) {
        const live = issueMap.get(sub.number);
        if (live && sub.number !== parent && live.parent !== parent) {
          consistency.push({
            level: "info",
            code: "unlinked-child",
            issue: sub.number,
            message: `이슈 #${sub.number}은(는) 해설에는 상위 #${parent}의 하위로 적혀 있지만 GitHub에서는 하위 이슈로 연결되어 있지 않습니다.`,
          });
        }
      }
    }
  }
  for (const pull of pulls) {
    if (pull.state === "open" && pull.closes.length === 0) {
      consistency.push({
        level: "info",
        code: "pr-without-issue",
        message: `열린 PR #${pull.number}에 연결된 이슈(Closes)가 없습니다.`,
      });
    }
  }

  const milestones = rawMilestones
    .map((m) => ({
      number: m.number,
      title: redact(m.title),
      dueOn: dateOnly(m.due_on),
      state: m.state,
      description: redact(
        String(m.description || "")
          .replace(/\s+/g, " ")
          .trim(),
      ),
    }))
    .sort((a, b) => String(a.dueOn).localeCompare(String(b.dueOn)));

  const content = { milestones, issues, pulls };
  // 댓글·라벨 변경처럼 화면에 영향이 없는 갱신 시각은 해시에서 제외해
  // 불필요한 동기화 PR을 만들지 않습니다.
  const digest = createHash("sha256")
    .update(
      JSON.stringify(content, (key, value) =>
        key === "updatedAt" || key === "closedAt" ? undefined : value,
      ),
    )
    .digest("hex");
  const open = issues.filter((i) => i.state === "open");
  return {
    schema: ISSUES_SCHEMA_VERSION,
    repo,
    digest,
    counts: {
      issues: issues.length,
      open: open.length,
      closed: issues.length - open.length,
      pulls: pulls.length,
      openPulls: pulls.filter((p) => p.state === "open").length,
    },
    ...content,
    consistency: consistency.sort(
      (a, b) =>
        (a.level === b.level ? 0 : a.level === "warn" ? -1 : 1) ||
        (a.issue || 0) - (b.issue || 0),
    ),
  };
}

function defaultRunGh(args) {
  return execFileSync("gh", args, {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

/**
 * gh CLI로 공개 저장소의 이슈·PR을 읽습니다(읽기 전용, 토큰 불필요하지만
 * 속도 제한을 위해 GH_TOKEN 사용). 실패하면 예외를 던지고 호출자가 기존
 * 스냅샷을 유지합니다.
 */
export function fetchGithubRaw(repo, runGh = defaultRunGh) {
  const json = (args) => JSON.parse(runGh(args));
  const pages = json([
    "api",
    "--paginate",
    "--slurp",
    `repos/${repo}/issues?state=all&per_page=100`,
  ]);
  const rawIssues = pages.flat();
  if (!rawIssues.some((raw) => !raw.pull_request)) {
    // 토큰에 이슈 읽기 권한이 없으면 PR만 섞인 빈 목록이 돌아온다. 빈 스냅샷으로
    // 기존 파일을 덮어쓰지 않도록 실패로 처리해 호출자가 기존 스냅샷을 유지하게 한다.
    throw new Error(
      `${repo} 이슈 목록이 비어 있습니다. 토큰의 issues: read 권한을 확인하세요.`,
    );
  }
  const rawMilestones = json([
    "api",
    "--paginate",
    "--slurp",
    `repos/${repo}/milestones?state=all&per_page=100`,
  ]).flat();
  const allPulls = json([
    "pr",
    "list",
    "--repo",
    repo,
    "--state",
    "all",
    "--limit",
    "200",
    "--json",
    "number,title,state,isDraft,headRefName,closingIssuesReferences,reviewDecision,mergedAt,updatedAt,author",
  ]);
  const openPullChecks = json([
    "pr",
    "list",
    "--repo",
    repo,
    "--state",
    "open",
    "--limit",
    "100",
    "--json",
    "number,statusCheckRollup",
  ]);
  const rollupByNumber = new Map(
    openPullChecks.map((pr) => [pr.number, pr.statusCheckRollup]),
  );
  const rawPulls = allPulls.map((pr) => ({
    ...pr,
    statusCheckRollup: rollupByNumber.get(pr.number) ?? [],
  }));
  const subIssues = {};
  for (const raw of rawIssues) {
    if (raw.pull_request || !raw.sub_issues_summary?.total) continue;
    const children = json([
      "api",
      "--paginate",
      "--slurp",
      `repos/${repo}/issues/${raw.number}/sub_issues?per_page=100`,
    ])
      .flat()
      .map((child) => child.number);
    subIssues[raw.number] = children;
  }
  return { rawIssues, rawMilestones, rawPulls, subIssues };
}

const isCliEntry =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCliEntry && process.argv.includes("--digest")) {
  // 워크플로 사전 점검용: `node scripts/portal/github-issues.mjs --digest`
  const { FEATURE_TRACKS } = await import("./curated/tracks.mjs");
  const repo = "kt-techup-back1/my-cheongyak";
  const raw = fetchGithubRaw(repo);
  const snapshot = buildIssueSnapshot({ repo, ...raw, tracks: FEATURE_TRACKS });
  process.stdout.write(`${snapshot.digest}\n`);
}
