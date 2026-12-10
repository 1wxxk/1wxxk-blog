import { buildDocHref, buildFeatureHref } from "./router.js";
import { esc } from "./ui-helpers.js";

/**
 * 담당 트랙의 구현 단계(implementationOrder)에 붙은 문서 링크를 읽는 순서대로 모읍니다.
 * 같은 문서 위치가 여러 단계에 나오면 처음 한 번만 남깁니다.
 */
export function readingOrderOf(track) {
  const seen = new Set();
  const items = [];
  for (const step of track?.implementationOrder || []) {
    for (const link of step.links || []) {
      const key = `${link.docId}#${link.anchor || ""}`;
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({
        label: link.label,
        badge: link.badge,
        href: buildDocHref(link.docId, "beginner", link.anchor || undefined),
      });
    }
  }
  return items;
}

/** 담당 트랙이 읽도록 안내하는 문서 id 목록(문서 카탈로그의 "내 담당 문서" 필터용). */
export function docIdsOf(track) {
  const ids = new Set();
  for (const step of track?.implementationOrder || []) {
    for (const link of step.links || []) ids.add(link.docId);
  }
  return [...ids];
}

export function renderReadingOrder(track) {
  const items = readingOrderOf(track);
  if (!items.length) return '<p class="muted">이 담당에 연결된 문서가 없습니다.</p>';
  const rows = items
    .map(
      (it) =>
        `<li><a class="reading-link" href="${esc(it.href)}"><span class="reading-badge">${esc(it.badge)}</span><span>${esc(it.label)}</span></a></li>`,
    )
    .join("");
  return `<ol class="reading-order">${rows}</ol>`;
}

/** 이 문서를 읽도록 안내하는 담당 트랙을 찾습니다(문서 → 담당·이슈 역방향 연결). */
export function relatedTracksOf(portalData, docId) {
  return (portalData.features || []).filter(
    (t) =>
      t.ownerRole &&
      (t.implementationOrder || []).some((step) => (step.links || []).some((l) => l.docId === docId)),
  );
}

export function renderDocRelated(portalData, docId) {
  const tracks = relatedTracksOf(portalData, docId);
  if (!tracks.length) return "";
  const chips = tracks
    .map((t) => {
      const issues = (t.subIssues || []).map((s) => "#" + esc(s.number)).join(" ");
      const issueHtml = issues ? " <code>" + issues + "</code>" : "";
      return '<a class="doc-related-chip" href="' + buildFeatureHref(t.id) + '">' + esc(t.roleLabel) + issueHtml + "</a>";
    })
    .join("");
  return `<p class="doc-related"><span class="doc-related-label">이 문서를 읽는 담당</span>${chips}</p>`;
}
