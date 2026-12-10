// 로딩 중 화면: 실제 레이아웃과 비슷한 스켈레톤 카드. 접근성을 위해 상태 문구를 함께 둔다.

function bar(width, height = 14) {
  return `<span class="sk-bar" style="width:${width};height:${height}px"></span>`;
}

function card(lines) {
  return `<div class="sk-card">${bar("38%", 16)}${lines.map((w) => bar(w)).join("")}</div>`;
}

/** 문서 본문 청크를 불러오는 동안 보여 주는 스켈레톤. */
export function renderDocSkeleton() {
  return [
    '<div class="sk-wrap" role="status" aria-live="polite" aria-busy="true">',
    '<span class="sr-only">문서 본문을 불러오는 중…</span>',
    '<div class="sk-card sk-outline">',
    bar("46%", 16),
    bar("92%"),
    bar("84%"),
    bar("88%"),
    "</div>",
    '<div class="sk-lines">',
    bar("96%"),
    bar("90%"),
    bar("94%"),
    bar("62%"),
    "</div>",
    '<div class="sk-card sk-table">',
    bar("100%", 30),
    bar("100%", 22),
    bar("100%", 22),
    bar("100%", 22),
    "</div>",
    '<div class="sk-lines">',
    bar("92%"),
    bar("78%"),
    "</div>",
    "</div>",
  ].join("");
}

/** 카드 n장짜리 스켈레톤 목록(데이터 목록 로딩 등). */
export function renderCardSkeletons(count = 3) {
  const cards = Array.from({ length: count }, () => card(["90%", "72%"])).join("");
  return `<div class="sk-wrap sk-grid" role="status" aria-live="polite" aria-busy="true"><span class="sr-only">불러오는 중…</span>${cards}</div>`;
}
