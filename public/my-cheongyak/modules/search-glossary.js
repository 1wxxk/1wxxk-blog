const READABLE_KOREAN_SUFFIX =
  /^(?:은|는|이|가|을|를|의|에|로|와|과|도|만|부터|까지|에서|에게|보다|처럼|마다|으로|이나|나|뿐|란|에는|에도|에서는|에서도|에선|에게는|로는|으로는|만으로|로만|과는|와는|이므로|이며|이면|이라면|이라고|이라도|인지|인지는|한다|하다|하며|하고|하여|하면|하는|하지|합니다|했습니다|했다|할|해야|해서|해도|해|됨|된|되는|되면|되어|되고|됩니다|되지|됐다|될|되도록|되기|했는지|하는지|하므로|이라서|에만|에서만|부터는|까지는|만을|만이|만은|만의|만큼|의 경우)$/u;

export function isReadableBoundary(text, index, term) {
  const end = index + term.length;
  const before = text[index - 1] || "";
  const after = text[end] || "";
  if (/^[A-Za-z0-9_]/.test(term) && /[A-Za-z0-9_]/.test(before)) return false;
  if (/[A-Za-z0-9_]$/.test(term) && /[A-Za-z0-9_]/.test(after)) return false;
  if (/^[가-힣]/.test(term) && /[가-힣]/.test(before)) return false;
  if (/[가-힣]$/.test(term) && /[가-힣]/.test(after)) {
    const suffix = text.slice(end).match(/^[가-힣]+/u)?.[0] || "";
    if (!READABLE_KOREAN_SUFFIX.test(suffix)) return false;
  }
  return true;
}

export function compileGlossaryIndex(glossary = []) {
  const entries = new Map();
  for (const g of glossary) {
    const aliases = g.aliases?.length ? g.aliases : [g.term];
    for (const alias of aliases) {
      entries.set(alias, {
        g,
        context: Boolean(g.contextAliases?.includes(alias)),
      });
    }
  }
  const quote = (val) => val.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const words = [...entries.keys()].sort((a, b) => b.length - a.length);
  if (!words.length) return { entries, pattern: null };
  return {
    entries,
    pattern: new RegExp(words.map(quote).join("|"), "gu"),
  };
}

/**
 * @param {string} text
 * @param {{ entries: Map<string, any>, pattern: RegExp | null }} compiledIndex
 * @param {{ isCode?: boolean, isSchemaCell?: boolean, isStatusCell?: boolean }} [contextFlags]
 * @param {((text: string, index: number, term: string, isStatusCell?: boolean) => boolean) | null} [httpStatusChecker]
 */
export function findGlossaryMatches(
  text,
  compiledIndex,
  contextFlags = {},
  httpStatusChecker,
) {
  if (!text || !text.trim() || !compiledIndex?.pattern) return [];
  const { entries, pattern } = compiledIndex;
  const { isCode = false, isSchemaCell = false, isStatusCell = false } = contextFlags;
  const checkHttp =
    httpStatusChecker ||
    globalThis.myCheongyakHttpStatus?.isReadableHttpStatus ||
    (() => false);

  const candidates = [];
  pattern.lastIndex = 0;
  for (const match of text.matchAll(pattern)) {
    const term = match[0];
    const idx = match.index ?? 0;
    const entry = entries.get(term);
    if (!entry || !isReadableBoundary(text, idx, term)) continue;
    if (/^\d+$/.test(term)) {
      if (!checkHttp(text, idx, term, isStatusCell)) continue;
    } else if (entry.context && !isCode && !isSchemaCell) {
      continue;
    }
    candidates.push({
      i: idx,
      end: idx + term.length,
      term,
      g: entry.g,
    });
  }
  return candidates;
}

/** 공백으로 나눈 모든 단어가 들어 있으면 true. 빈 검색어는 항상 true. */
export function matchesAllTokens(haystack, query) {
  const tokens = String(query || "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const lower = String(haystack).toLowerCase();
  return tokens.every((t) => lower.includes(t));
}

function scoreMatch(haystack, needle) {
  const lower = String(haystack).toLowerCase();
  if (!lower.includes(needle)) {
    // 여러 단어를 입력하면 순서·붙어 있음과 무관하게 모든 단어가 들어 있을 때 낮은 점수로 일치시킨다.
    const tokens = needle.split(/\s+/).filter(Boolean);
    return tokens.length > 1 && tokens.every((t) => lower.includes(t)) ? 20 : 0;
  }
  if (lower === needle) return 100;
  if (lower.startsWith(needle)) return 75;
  return 40;
}

function collectClassAndTodoHits(portalData, needle, hits) {
  const java = portalData.backendFacts?.java;
  if (!java) return;
  for (const cls of java.productionClasses) {
    const methodNames = cls.methods.map((m) => m.name).join(" ");
    const sc =
      scoreMatch(cls.name, needle) * 2 +
      scoreMatch(`${cls.packageName} ${methodNames}`, needle);
    if (sc > 0) {
      hits.push({
        score: sc + 20,
        kind: "클래스",
        title: `${cls.name} (${cls.domain})`,
        sub: `${cls.packageName} · 메서드 ${cls.methods.length}개`,
        href: `#/code?tab=explorer&domain=${encodeURIComponent(cls.domain)}&cls=${encodeURIComponent(cls.name)}`,
      });
    }
  }
  for (const td of java.productionTodos) {
    const issueLabel = td.resolvedIssueNumber ? `#${td.resolvedIssueNumber}` : "";
    const combined = `${issueLabel} ${td.tag} ${td.summary} ${td.file}`;
    const sc = scoreMatch(combined, needle);
    if (sc > 0) {
      hits.push({
        score: sc + 25,
        kind: "TODO · 이슈",
        title: `${issueLabel} [${td.tag || "TODO"}] ${td.summary}`.trim(),
        sub: `${td.file}:${td.line}`,
        href: `#/features/${encodeURIComponent(td.trackId)}`,
      });
    }
  }
}

function collectApiAndTrackHits(portalData, needle, hits) {
  for (const track of portalData.features || []) {
    const issueNums = track.subIssues.map((s) => `#${s.number} ${s.title}`).join(" ");
    const sc =
      scoreMatch(track.title, needle) * 2 +
      scoreMatch(`${track.purpose} ${issueNums}`, needle);
    if (sc > 0) {
      hits.push({
        score: sc + 30,
        kind: "개발 가이드",
        title: track.title,
        sub: `${track.stage} · ${track.statusBadge}`,
        href: `#/features/${encodeURIComponent(track.id)}`,
      });
    }
  }
  for (const api of portalData.backendFacts?.apis?.operations || []) {
    const sc = scoreMatch(`${api.method} ${api.path} ${api.operationId} ${api.summary}`, needle);
    if (sc > 0) {
      hits.push({
        score: sc + 15,
        kind: "API 계약",
        title: `${api.method} ${api.path}`,
        sub: `${api.operationId} · ${api.summary}`,
        href:
          api.stage === "first-integration"
            ? `#/docs/openapi-first#op-${encodeURIComponent(api.operationId)}`
            : `#/code?tab=scope`,
      });
    }
  }
}

function collectDecisionHits(portalData, needle, hits) {
  for (const d of portalData.decisions || []) {
    const sc =
      scoreMatch(d.title, needle) * 2 +
      scoreMatch(`${d.area} ${d.problem || ""} ${d.summary || ""}`, needle);
    if (sc > 0) {
      hits.push({
        score: sc + 20,
        kind: "설계 근거",
        title: d.title,
        sub: d.area,
        href: `#/decisions/${encodeURIComponent(d.id)}`,
      });
    }
  }
}

function collectIssueHits(issuesCtx, needle, hits) {
  for (const issue of issuesCtx?.snapshot?.issues || []) {
    const sc =
      scoreMatch(`#${issue.number} ${issue.title}`, needle) * 2 +
      scoreMatch((issue.labels || []).join(" "), needle);
    if (sc > 0) {
      hits.push({
        score: sc + 35,
        kind: issue.state === "closed" ? "이슈 · 완료" : "이슈",
        title: `#${issue.number} ${issue.title}`,
        sub: (issue.labels || []).join(" · "),
        href: `#/issues/${issue.number}`,
      });
    }
  }
}

export function searchPortal(portalData, rawQuery, limit = 400, issuesCtx = null) {
  const needle = String(rawQuery || "").trim().toLowerCase();
  if (!needle) return [];
  const hits = [];

  collectApiAndTrackHits(portalData, needle, hits);
  collectClassAndTodoHits(portalData, needle, hits);
  collectDecisionHits(portalData, needle, hits);
  collectIssueHits(issuesCtx, needle, hits);

  for (const doc of portalData.documents || []) {
    const tocText = doc.toc.map((t) => t.text).join(" ");
    const sc =
      scoreMatch(doc.title, needle) * 2 +
      scoreMatch(`${doc.path} ${doc.summary} ${tocText} ${doc.searchText}`, needle);
    if (sc > 0) {
      hits.push({
        score: sc + 10,
        kind: "문서",
        title: doc.title,
        sub: `${doc.importance} · ${doc.path}`,
        href: `#/docs/${encodeURIComponent(doc.id)}`,
      });
    }
  }

  for (const g of portalData.glossary || []) {
    const sc =
      scoreMatch(g.term, needle) * 2 +
      scoreMatch(`${(g.aliases || []).join(" ")} ${g.simple}`, needle);
    if (sc > 0) {
      hits.push({
        score: sc,
        kind: "용어",
        title: g.term,
        sub: g.simple,
        href: `#/glossary#${encodeURIComponent(g.id)}`,
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
