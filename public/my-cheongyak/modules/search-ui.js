import { esc, renderBadge } from "./ui-helpers.js";

const SUGGESTIONS = ["#61", "/api/v1", "OpenAPI", "트랜잭션", "SampleDataLoader", "ERD"];
export const SEARCH_ALL = "전체";
/** 종류 칩의 고정 순서. 목록에 없는 종류는 뒤에 붙습니다. */
const KIND_ORDER = ["이슈", "TODO", "클래스", "API 계약", "개발 가이드", "설계 근거", "문서", "용어"];

/** "TODO · 이슈", "이슈 · 완료"처럼 세부 표기가 붙은 종류를 필터용 묶음 이름으로 줄입니다. */
function hitGroup(kind) {
  return String(kind).split(" · ")[0];
}

/** 검색어와 일치한 글자(공백으로 나눈 각 단어)를 <mark>로 감쌉니다. 원문은 항상 이스케이프됩니다. */
export function highlight(text, query) {
  const source = String(text ?? "");
  const tokens = [...new Set(String(query || "").toLowerCase().split(/\s+/).filter(Boolean))];
  if (!tokens.length) return esc(source);
  const lower = source.toLowerCase();
  const marks = [];
  for (const token of tokens) {
    let from = 0;
    for (;;) {
      const at = lower.indexOf(token, from);
      if (at < 0) break;
      marks.push([at, at + token.length]);
      from = at + token.length;
    }
  }
  marks.sort((a, b) => a[0] - b[0]);
  let out = "";
  let cursor = 0;
  for (const [start, end] of marks) {
    if (start < cursor) continue;
    out += esc(source.slice(cursor, start)) + "<mark>" + esc(source.slice(start, end)) + "</mark>";
    cursor = end;
  }
  return out + esc(source.slice(cursor));
}

function renderHit(hit, query) {
  return (
    '<a class="search-hit" href="' + hit.href + '" data-search-pick>' +
    '<div class="search-hit-top">' + renderBadge(hit.kind) +
    '<span class="search-hit-title">' + highlight(hit.title, query) + "</span></div>" +
    '<div class="search-hit-sub">' + highlight(hit.sub, query) + "</div></a>"
  );
}

function renderStart() {
  const chips = SUGGESTIONS.map(
    (s) => '<button type="button" class="chip" data-search-suggest="' + esc(s) + '">' + esc(s) + "</button>",
  ).join("");
  return (
    '<div class="empty-state search-start"><p>클래스·TODO·이슈·API·설계문서·용어를 한 번에 찾습니다.</p>' +
    '<div class="chip-row" aria-label="검색 예시">' + chips + "</div>" +
    '<p class="search-keys"><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd> 이동 · <kbd class="kbd">Enter</kbd> 열기 · <kbd class="kbd">Esc</kbd> 닫기</p></div>'
  );
}

/**
 * 모달 결과 영역 전체(종류 필터 + 건수 + 목록)를 만듭니다.
 * hits는 종류 필터 전의 전체 결과이고, activeKind로 좁힌 뒤 최대 limit개만 보여 줍니다.
 */
export function renderSearchBody(query, hits, activeKind = SEARCH_ALL, limit = 20) {
  const q = String(query || "").trim();
  if (!q) return renderStart();
  if (!hits.length) {
    return (
      '<p class="empty-state">‘' + esc(q) + "’와 일치하는 이슈·클래스·TODO·API·문서·설계 근거·용어가 없습니다. " +
      "더 짧은 단어나 영문 식별자로 다시 찾아 보세요.</p>"
    );
  }
  const counts = new Map();
  for (const h of hits) counts.set(hitGroup(h.kind), (counts.get(hitGroup(h.kind)) || 0) + 1);
  const kind = counts.has(activeKind) ? activeKind : SEARCH_ALL;
  const filtered = kind === SEARCH_ALL ? hits : hits.filter((h) => hitGroup(h.kind) === kind);
  const shown = filtered.slice(0, limit);
  const ordered = [...counts].sort((a, b) => {
    const ia = KIND_ORDER.indexOf(a[0]);
    const ib = KIND_ORDER.indexOf(b[0]);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  const chips = [[SEARCH_ALL, hits.length], ...ordered]
    .map(
      ([name, count]) =>
        '<button type="button" class="chip" data-search-kind="' + esc(name) + '" aria-pressed="' + (name === kind) + '">' +
        esc(name) + " " + count + "</button>",
    )
    .join("");
  const note =
    '<p class="search-count">' + filtered.length + "건" + (filtered.length > shown.length ? " 중 " + shown.length + "건 표시" : "") + "</p>";
  return (
    '<div class="chip-row search-kinds" role="group" aria-label="결과 종류 필터">' + chips + "</div>" +
    note + '<div class="search-list">' + shown.map((h) => renderHit(h, q)).join("") + "</div>"
  );
}
