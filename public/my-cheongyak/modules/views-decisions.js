import { buildDecisionHref, buildDocHref, buildFeatureHref, buildIssueHref } from "./router.js";
import {
  esc,
  formatInlineCode,
  githubBlobUrl,
  ICONS,
  renderBadge,
  renderPlainTable,
} from "./ui-helpers.js";

const BASIS_LABEL = {
  doc: { text: "팀 문서·코드 근거", variant: "ok" },
  general: { text: "일반론 · 팀 문서 미명시", variant: "warn" },
};

function basisBadge(basis) {
  const info = BASIS_LABEL[basis] || BASIS_LABEL.general;
  return renderBadge(info.text, info.variant);
}

function renderEvidenceLinks(decision) {
  return (decision.evidence || [])
    .map(
      (ev) =>
        `<a class="id-chip" href="${buildDocHref(ev.docId, "beginner", ev.anchor)}"><code>문서</code><span>${esc(ev.label)}</span></a>`,
    )
    .join("");
}

export function renderDecisionsListView(portalData, filter = {}) {
  const decisions = portalData.decisions || [];
  const areas = [...new Set(decisions.map((d) => d.area))];
  const active = areas.includes(filter.area) ? filter.area : "";
  const shown = active ? decisions.filter((d) => d.area === active) : decisions;
  const chips = [
    `<a class="filter-chip" href="${buildDecisionHref()}" aria-current="${active ? "false" : "true"}">전체 ${decisions.length}</a>`,
    ...areas.map(
      (area) =>
        `<a class="filter-chip" href="#/decisions?area=${encodeURIComponent(area)}" aria-current="${active === area}">${esc(area)}</a>`,
    ),
  ].join("");
  const cards = shown
    .map((d) => {
      const trackLinks = (d.trackIds || [])
        .map((id) => (portalData.features || []).find((f) => f.id === id))
        .filter(Boolean)
        .map((t) => `<a href="${buildFeatureHref(t.id)}">${esc(t.ownerRole || t.title)}</a>`)
        .join(" · ");
      return [
        '<article class="decision-card">',
        `<div class="track-card-top">${renderBadge(d.area, "accent")}${d.needsReview ? renderBadge("코드 변경됨 · 재검토 필요", "warn") : ""}</div>`,
        `<h2><a href="${buildDecisionHref(d.id)}">${esc(d.title)}</a></h2>`,
        `<p>${esc(d.summary)}</p>`,
        `<div class="track-card-foot"><span>대안 ${esc((d.alternatives || []).length)}개</span><span>${trackLinks || ""}</span></div>`,
        "</article>",
      ].join("");
    })
    .join("");
  return [
    '<div class="page-wrap">',
    '<header class="page-header">',
    `<div class="hero-status-row">${renderBadge("백엔드 문서·코드 근거 기반", "accent")}</div>`,
    "<h1>설계 근거 기록</h1>",
    "<p>왜 이렇게 만들었는지, 어떤 대안이 있었고 무엇을 얻고 잃는지, 언제 다시 판단해야 하는지를 정리합니다. 팀 문서에 있는 근거와 일반론은 배지로 구분합니다.</p>",
    "</header>",
    '<div class="callout" role="note"><div class="callout-title">읽는 법</div><p><strong>팀 문서·코드 근거</strong>는 백엔드 저장소의 문서·코드 주석에서 가져온 내용입니다. <strong>일반론 · 팀 문서 미명시</strong>는 이해를 돕기 위한 일반적인 대안이며 팀이 합의한 사항이 아닙니다. 설계를 바꾸려면 원문 문서와 팀 리뷰가 기준입니다.</p></div>',
    `<div class="filter-row" role="group" aria-label="영역별 보기">${chips}</div>`,
    `<section class="feature-stack">${cards || '<p class="empty-state">조건에 맞는 기록이 없습니다.</p>'}</section>`,
    "</div>",
  ].join("");
}

export function renderDecisionDetailView(portalData, decisionId) {
  const d = (portalData.decisions || []).find((x) => x.id === decisionId);
  if (!d) {
    return '<div class="page-wrap"><p class="empty-state">요청한 설계 근거를 찾을 수 없습니다. <a href="#/decisions">목록으로 돌아가기</a></p></div>';
  }
  const reasons = d.reasons.map((r) => `<li>${formatInlineCode(r.text)} ${basisBadge(r.basis)}</li>`).join("");
  const altRows = d.alternatives.map((a) => [
    `<strong>${esc(a.name)}</strong><div>${basisBadge(a.basis)}</div>`,
    esc(a.pros),
    esc(a.cons),
  ]);
  const trade = d.tradeoffs
    .map(
      (t) =>
        `<div class="tradeoff"><div class="gain"><strong>얻는 것</strong><p>${formatInlineCode(t.gain)}</p></div><div class="cost"><strong>감수하는 것</strong><p>${formatInlineCode(t.cost)}</p></div></div>`,
    )
    .join("");
  const revisit = d.revisit.map((r) => `<li>${formatInlineCode(r.text)} ${basisBadge(r.basis)}</li>`).join("");
  const code = (d.code || [])
    .map(
      (p) =>
        `<li><a href="${esc(githubBlobUrl(portalData.sourceRepo, portalData.sourceHeadCommit, p))}" target="_blank" rel="noreferrer"><code>${esc(p.split("/").pop())}</code> ${ICONS.external}</a> <span class="muted path-hint">${esc(p)}</span></li>`,
    )
    .join("");
  const issues = (d.issues || [])
    .map((n) => `<a href="${buildIssueHref(n)}"><code>#${esc(n)}</code></a>`)
    .join(" ");
  return [
    '<div class="page-wrap">',
    `<nav class="breadcrumb" aria-label="현재 위치"><a href="#/">홈</a><span>/</span><a href="#/decisions">설계 근거</a><span>/</span><span>${esc(d.title)}</span></nav>`,
    '<header class="page-header">',
    `<div class="hero-status-row">${renderBadge(d.area, "accent")}${d.needsReview ? renderBadge("연결된 코드가 바뀌었습니다 · 재검토 필요", "warn") : ""}</div>`,
    `<h1>${esc(d.title)}</h1>`,
    `<p>${esc(d.summary)}</p>`,
    "</header>",
    '<section class="detail-block panel-box"><h2>문제</h2>',
    `<p>${formatInlineCode(d.problem)}</p>`,
    "<h2>결정</h2>",
    `<p>${formatInlineCode(d.decision)}</p></section>`,
    `<section class="detail-block"><h2>선택한 이유</h2><ul>${reasons}</ul></section>`,
    `<section class="detail-block"><h2>대안과 비교</h2>${renderPlainTable(["대안", "장점", "단점·채택하지 않은 이유"], altRows)}</section>`,
    `<section class="detail-block"><h2>트레이드오프</h2>${trade}</section>`,
    `<section class="detail-block panel-box"><h2>다시 판단해야 하는 조건</h2><ul>${revisit}</ul></section>`,
    '<section class="detail-block"><h2>근거와 구현 위치</h2>',
    `<div class="chip-links">${renderEvidenceLinks(d)}</div>`,
    code ? `<h3>구현된 코드</h3><ul class="plain-list">${code}</ul>` : "",
    issues ? `<p><strong>관련 이슈:</strong> ${issues}</p>` : "",
    "</section>",
    "</div>",
  ].join("");
}
