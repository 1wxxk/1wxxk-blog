import { buildDocHref, parseRoute } from "./router.js";
import { renderDocSkeleton } from "./skeleton.js";
import { enhanceCodeBlocks, renderSectionOutline } from "./doc-enhance.js";
import { navIcon } from "./nav-icons.js";
import { docIdsOf, renderDocRelated } from "./reading-order.js";
import { matchesAllTokens } from "./search-glossary.js";
import { highlight } from "./search-ui.js";
import {
  esc,
  ICONS,
  importanceBadgeClass,
  renderBadge,
  renderFold,
  renderPlainTable,
} from "./ui-helpers.js";

const IMPORTANCE_ORDER = ["전체", "필수", "업무별", "심화", "참고"];

const API_FIRST_STEPS = {
  "op-listAnnouncements": [
    ["요청", "지역(SEOUL/GYEONGGI)·페이지·크기 조건을 전달합니다."],
    ["입력 확인", "허용 쿼리 키, 지역 열거값, page>=0, size(1~50)를 검증합니다."],
    ["저장소 조회", "공식 취소 공고를 제외하고 notice_date DESC NULLS LAST, id DESC로 조회합니다."],
    ["응답", "200으로 목록과 totalElements를 반환합니다 (현재 스켈레톤은 #61 구현 전 501)."],
  ],
  "op-getAnnouncement": [
    ["요청", "경로의 announcementId로 특정 공고 상세를 요청합니다."],
    ["입력 확인", "ApiInput.id로 양수 64비트 정수 형식을 검사합니다 (위반 시 400)."],
    ["저장소 조회", "REPEATABLE_READ 스냅샷으로 단지·주택형·공급·수량·일정을 함께 읽습니다."],
    ["응답", "200 상세 JSON을 반환하거나 미존재 시 404를 반환합니다 (현재 완전 구현!)."],
  ],
  "op-createGuestDraft": [
    ["요청", "Origin 헤더와 청약 답변 JSON(<=16KB)을 POST로 전송합니다."],
    ["입력·출처 확인", "PersonalRequestFilter가 Origin을, Validator가 284개 법정동·날짜를 검증합니다."],
    ["임시 저장", "난수 토큰 발급 후 SHA-256 해시와 168시간 만료 시각을 저장합니다."],
    ["응답", "201과 HttpOnly 쿠키를 발급하며 이미 유효 초안이 있으면 409입니다 (#66)."],
  ],
  "op-getGuestDraft": [
    ["요청", "같은 브라우저의 mycheongyak_draft 쿠키로 답변 복원을 요청합니다."],
    ["쿠키 확인", "토큰 해시 일치와 만료 시각(now < expiresAt)을 확인합니다."],
    ["조회", "생략된 키와 명시적 null 키를 구분 보존해 답변을 읽습니다."],
    ["응답", "유효하면 200 + no-store, 누락·만료·불일치는 모두 동일하게 404입니다 (#66)."],
  ],
  "op-replaceGuestDraft": [
    ["요청", "Origin 헤더, 쿠키, 교체할 전체 답변 JSON을 PUT으로 전송합니다."],
    ["검사", "Origin(403), JSON·법정동(400), 쿠키 유효성(404) 순서로 검사합니다."],
    ["갱신", "최초 생성된 만료 시각(expiresAt)은 연장하지 않고 답변만 교체합니다."],
    ["응답", "쿠키 재발급 없이 200과 갱신된 답변을 반환합니다 (#67)."],
  ],
  "op-deleteGuestDraft": [
    ["요청", "Origin 헤더와 함께 임시 답변 삭제를 요청합니다."],
    ["출처 확인", "허용된 Origin이 아니면 403으로 차단합니다."],
    ["삭제", "해당 토큰 해시 행만 삭제하고 즉시 만료(Max-Age=0) 쿠키를 내려보냅니다."],
    ["응답", "쿠키가 없거나 이미 만료된 상태여도 멱등하게 204를 반환합니다 (#67)."],
  ],
  "op-analyzeGuestEligibility": [
    ["요청", "공고 ID·공급 ID(선택 주택형 ID)와 비회원 쿠키, Origin 헤더를 전송합니다."],
    ["임시 답변 확인", "반드시 쿠키 소유·만료를 먼저 확인합니다 (없으면 공고 미조회 404)."],
    ["공고·규칙 확인", "동일 revision 공고 스냅샷 소속(404)과 법령·공고 지문 규칙을 대조합니다."],
    ["응답", "검증된 조건별 결과와 종합 NEEDS_REVIEW를 반환합니다 (#69~#71)."],
  ],
};

const STATUS_SIMPLE = {
  200: "정상 처리",
  201: "새로 생성됨",
  202: "요청 접수됨",
  204: "처리 완료 (본문 없음)",
  400: "입력값·형식 오류",
  401: "인증 필요",
  403: "출처 또는 권한 거부",
  404: "대상 없음 (또는 은닉)",
  409: "상태 충돌 (이미 존재)",
  429: "요청 한도 초과",
  500: "서버 내부 오류",
  501: "미구현 스켈레톤",
};

export function renderCatalogItemsHtml(documents, filters = {}) {
  const imp = filters.imp || "전체";
  const cat = filters.cat || "전체";
  const q = String(filters.q || "").trim();
  const mineIds = filters.mine && Array.isArray(filters.docIds) ? new Set(filters.docIds) : null;
  const total = (documents || []).length;

  const list = (documents || []).filter((doc) => {
    if (imp !== "전체" && doc.importance !== imp) return false;
    if (cat !== "전체" && doc.category !== cat) return false;
    if (mineIds && !mineIds.has(doc.id)) return false;
    return matchesAllTokens(`${doc.title} ${doc.path} ${doc.summary} ${doc.searchText}`, q);
  });

  const active = imp !== "전체" || cat !== "전체" || q || mineIds;
  const reset = active
    ? ' · <button type="button" class="text-link" data-catalog-reset>필터 초기화</button>'
    : "";
  const count = `<p class="result-count" aria-live="polite">총 ${total}건 중 ${list.length}건${reset}</p>`;

  if (!list.length) {
    return count + '<p class="empty-state">선택한 필터 조건과 일치하는 문서가 없습니다.</p>';
  }

  const cards = list
    .map(
      (doc) =>
        `<a class="catalog-card" href="${buildDocHref(doc.id)}"><div class="track-card-top">${renderBadge(doc.importance, importanceBadgeClass(doc.importance))}${renderBadge(doc.category)}<code>${esc(doc.path)}</code></div><h3>${highlight(doc.title, q)}</h3><p>${highlight(doc.summary, q)}</p></a>`,
    )
    .join("");
  return `${count}<div class="catalog-grid">${cards}</div>`;
}

/** "내 담당 문서" 필터가 켜져 있을 때 현재 담당의 문서 id 목록을 필터에 실어 줍니다. */
export function withMineScope(portalData, state, filters) {
  const track = (portalData.features || []).find((t) => t.id === state?.myTrack && t.ownerRole);
  return { ...filters, docIds: track ? docIdsOf(track) : null };
}

export function renderCatalogView(portalData, filters = {}, state = {}) {
  const docs = portalData.documents || [];
  const imp = filters.imp || "전체";
  const cat = filters.cat || "전체";
  const q = filters.q || "";
  const categories = ["전체", ...new Set(docs.map((d) => d.category))];

  const impChips = IMPORTANCE_ORDER.map((level) => {
    const count = level === "전체" ? docs.length : docs.filter((d) => d.importance === level).length;
    return `<button type="button" class="chip" data-filter-imp="${esc(level)}" aria-pressed="${imp === level}">${esc(level)} (${count})</button>`;
  }).join("");

  const myTrack = (portalData.features || []).find((t) => t.id === state?.myTrack && t.ownerRole);
  const mineChip = myTrack
    ? `<button type="button" class="chip" data-filter-mine aria-pressed="${Boolean(filters.mine)}">${navIcon("user", 13)}내 담당 문서 (${docIdsOf(myTrack).length})</button>`
    : "";

  const catOptions = categories
    .map((c) => `<option value="${esc(c)}"${c === cat ? " selected" : ""}>${esc(c === "전체" ? "모든 분류" : c)}</option>`)
    .join("");

  return [
    '<div class="page-wrap">',
    '<header class="page-header">',
    "<h1>설계 · 학습 · 운영 문서 카탈로그</h1>",
    `<p>총 ${docs.length}건. 모든 문서는 용어 설명과 코드 접기가 제공되는 '쉽게 읽기'와 커밋 해시가 검증된 '원본 문서' 두 모드로 열람할 수 있습니다.</p>`,
    "</header>",
    '<div class="catalog-controls">',
    `<div class="chip-row" role="group" aria-label="문서 필터">${mineChip}${impChips}</div>`,
    '<div class="catalog-inputs">',
    `<label for="catalog-cat-select" class="sr-only">문서 종류 선택</label><select id="catalog-cat-select">${catOptions}</select>`,
    `<label for="catalog-search-input" class="sr-only">문서 제목·본문 검색</label><input type="search" id="catalog-search-input" autocomplete="off" placeholder="문서 제목·경로·키워드 필터…" value="${esc(q)}">`,
    "</div>",
    "</div>",
    `<div id="catalog-results">${renderCatalogItemsHtml(docs, withMineScope(portalData, state, filters))}</div>`,
    "</div>",
  ].join("");
}

function renderDocSidebar(documents, currentId) {
  const groups = ["필수", "업무별", "심화", "참고"];
  const sections = groups
    .map((imp) => {
      const items = documents.filter((d) => d.importance === imp);
      if (!items.length) return "";
      const links = items
        .map((d) => {
          const cur = d.id === currentId;
          return `<a class="sidebar-link${cur ? " active" : ""}" href="${buildDocHref(d.id)}"${cur ? ' aria-current="page"' : ""}>${esc(d.title)}</a>`;
        })
        .join("");
      return `<div class="sidebar-group"><p class="sidebar-group-title">${esc(imp)} (${items.length})</p>${links}</div>`;
    })
    .join("");
  return `<aside class="doc-sidebar" aria-label="문서 목록">${sections}</aside>`;
}

export function renderErdDataExample() {
  return [
    '<section class="erd-data-example panel-box" aria-label="문래 표본 레코드 연결 예시">',
    "<h3>실제 문래 Fixture(1024) 레코드 연결 예시</h3>",
    "<p>복합 외래 키가 다른 공고의 단지·공급·주택형이 섞이는 것을 DB 수준에서 어떻게 막는지 보여줍니다.</p>",
    renderPlainTable(
      ["테이블", "주요 PK / 복합 FK 컬럼 값", "불변식 의미"],
      [
        ["<code>announcement</code>", "<code>id = 1024</code>, <code>revision = 1</code>, <code>source_status = 'ACTIVE'</code>", "해링턴 플레이스 문래 기준 공고"],
        ["<code>notice_complex</code>", "<code>id = 1101</code>, <code>announcement_id = 1024</code>", "<code>UNIQUE (announcement_id, id)</code> 복합 참조 타깃"],
        ["<code>housing_model</code>", "<code>id = 3101</code>, <code>announcement_id = 1024</code>, <code>notice_complex_id = 1101</code>", "단지 미확정 주택형은 <code>notice_complex_id = NULL</code> 허용"],
        ["<code>housing_model_supply</code>", "<code>announcement_id = 1024</code>, <code>housing_model_id = 3101</code>, <code>supply_id = 2050</code>", "두 복합 FK 모두 같은 <code>announcement_id = 1024</code>를 강제"],
      ],
    ),
    "</section>",
  ].join("");
}

function easyHeading(doc, tocItem) {
  if (doc.apiLearning) {
    const op = doc.apiLearning.ops?.[tocItem.id];
    if (op) return op.summary || tocItem.text;
    if (tocItem.id === "openapi-schemas") return "주고받는 데이터 스키마와 필드 규칙";
    if (tocItem.id === "raw-openapi-yaml") return "전체 OpenAPI YAML 원본 계약";
  }
  return tocItem.text;
}

function renderApiFlowHtml(docId, tocId) {
  const steps = docId === "openapi-first" ? API_FIRST_STEPS[tocId] : null;
  if (!steps) return "";
  const buttons = steps
    .map(
      (st, idx) =>
        `<button type="button" class="api-flow-step" data-step="${idx}" data-desc="${esc(st[1])}" aria-pressed="${idx === 0}"><span>${idx + 1}</span>${esc(st[0])}</button>`,
    )
    .join("");
  return `<section class="api-flow" aria-label="요청 처리 흐름" data-api-flow="${esc(tocId)}"><h4>요청 처리 흐름</h4><div class="api-flow-steps">${buttons}</div><p class="api-flow-detail" aria-live="polite">${esc(steps[0][1])}</p><div class="api-flow-actions"><button type="button" class="btn sm" data-prev disabled>이전</button><button type="button" class="btn sm" data-next>다음</button></div></section>`;
}

function renderPlainApiOp(op) {
  const places = { query: "쿼리 파라미터", path: "경로 변수", header: "요청 헤더", cookie: "브라우저 쿠키" };
  const formatBodies = (items) =>
    items
      .map((x) => {
        const descSuffix = x.description ? ` — ${esc(x.description)}` : "";
        return `<code>${esc(x.schema)}</code>${descSuffix} <span class="muted">(${esc(x.media)})</span>`;
      })
      .join("<br>");

  const paramPart = op.parameters.length
    ? renderPlainTable(
        ["항목", "위치", "필수 여부", "형식과 조건"],
        op.parameters.map((p) => [
          `<code>${esc(p.name)}</code>`,
          esc(places[p.where] || p.where),
          p.required ? "필수" : "선택",
          esc(p.schema) + (p.description ? ` — ${esc(p.description)}` : ""),
        ]),
      )
    : "<p>별도로 지정할 요청 파라미터가 없습니다.</p>";

  const reqExamples = op.request
    .filter((x) => x.example)
    .map((x) => renderFold("요청 데이터 예시", `<pre>${esc(x.example)}</pre>`))
    .join("");

  const resTable = renderPlainTable(
    ["상태 코드", "처리 결과", "응답 데이터와 헤더"],
    op.responses.map((r) => {
      const hdrs = r.headers
        .map((h) => {
          const schemaSuffix = h.schema ? ` · ${esc(h.schema)}` : "";
          return `<code>${esc(h.name)}</code>${schemaSuffix}`;
        })
        .join("<br>");
      const bodyStr = formatBodies(r.body) || "본문 없음";
      return [
        esc(r.code),
        esc(r.description || STATUS_SIMPLE[r.code] || ""),
        hdrs ? `${bodyStr}<br>${hdrs}` : bodyStr,
      ];
    }),
  );

  const resExamples = op.responses
    .flatMap((r) =>
      r.body
        .filter((x) => x.example)
        .map((x) => renderFold(`${esc(r.code)} 응답 데이터 예시`, `<pre>${esc(x.example)}</pre>`)),
    )
    .join("");

  const statusTag =
    op.scaffoldingStatus === "stub-501"
      ? renderBadge("현재 스켈레톤: 앞단 가드 + 501 TODO", "warn")
      : renderBadge("구현 완료 또는 목표 계약", "ok");

  return [
    '<div class="api-study">',
    `<p><code>${esc(op.method)} ${esc(op.path)}</code> ${statusTag}</p>`,
    op.requirements?.length ? `<p class="muted">관련 요구사항: ${esc(op.requirements.join(", "))}</p>` : "",
    op.description ? `<p>${esc(op.description)}</p>` : "",
    "<h4>요청</h4>",
    paramPart,
    op.request.length
      ? `<p><strong>요청 본문 (${op.bodyRequired ? "필수" : "선택"}):</strong> ${formatBodies(op.request)}</p>`
      : "<p>별도 요청 본문이 없습니다.</p>",
    reqExamples,
    "<h4>응답</h4>",
    resTable,
    resExamples,
    "</div>",
  ].join("");
}

function renderReadableOpenApi(doc, docChunk) {
  const api = doc.apiLearning;
  const desc = api.info.description ? `<p>${esc(api.info.description)}</p>` : "";
  const serverCodes = api.servers.map((s) => `<code>${esc(s)}</code>`).join(", ");
  const servers = serverCodes ? `<p><strong>기본 요청 경로:</strong> ${serverCodes}</p>` : "";

  const sections = doc.toc
    .map((t) => {
      const op = api.ops[t.id];
      if (op) {
        return `<section class="api-op" id="${esc(t.id)}"><h3>${esc(op.summary || t.text)}</h3>${renderApiFlowHtml(doc.id, t.id)}${renderPlainApiOp(op)}</section>`;
      }
      if (t.id === "openapi-schemas") {
        const folds = api.schemas
          .map((s) => {
            const propTable = renderPlainTable(
              ["항목", "필수 여부", "형식과 설명"],
              s.properties.map((p) => [
                `<code>${esc(p.field)}</code>`,
                p.required ? "필수" : "선택",
                esc(p.type) + (p.description ? ` — ${esc(p.description)}` : ""),
              ]),
            );
            return renderFold(
              `<code>${esc(s.name)}</code>`,
              `<p>${esc(s.description)}</p><p><strong>형식:</strong> ${esc(s.schema)}</p>${propTable}`,
            );
          })
          .join("");
        return `<h2 id="${esc(t.id)}">${esc(easyHeading(doc, t))}</h2>${folds}`;
      }
      if (t.id === "raw-openapi-yaml") {
        const rawMatch = (docChunk?.originalHtml || "").match(
          /<h2 id="raw-openapi-yaml">[^<]*<\/h2>([\s\S]*)$/,
        );
        const rawBlock = rawMatch?.[1]
          ? renderFold("전체 YAML 원문 펼치기", rawMatch[1], "easy-reference")
          : `<p><a href="${buildDocHref(doc.id, "original", t.id)}">원본 문서 탭에서 전체 YAML 보기</a></p>`;
        return `<h2 id="${esc(t.id)}">${esc(easyHeading(doc, t))}</h2>${rawBlock}`;
      }
      return `<h2 id="${esc(t.id)}">${esc(t.text)}</h2>`;
    })
    .join("");

  return `<div class="prose plain-prose readable-document">${desc}${servers}${sections}</div>`;
}

function transformReadableMarkdownHtml(docId, rawHtml) {
  let html = String(rawHtml || "").replace(/<h1>[\s\S]*?<\/h1>/i, "");
  html = enhanceCodeBlocks(html);
  const fixedMap = {
    architecture: "system",
    "erd-schema": "supply",
    "eligibility-rules": "eligibility",
  };
  if (fixedMap[docId]) {
    html = `<div data-fixed-diagram="${fixedMap[docId]}"></div>${html}`;
  }
  if (docId === "erd-schema") {
    const firstFigEnd = html.indexOf("</figure>");
    if (firstFigEnd >= 0) {
      const cut = firstFigEnd + "</figure>".length;
      html = html.slice(0, cut) + renderErdDataExample() + html.slice(cut);
    } else {
      html = renderErdDataExample() + html;
    }
  }
  const outline = renderSectionOutline(html, (id) => buildDocHref(docId, "beginner", id));
  return `<div class="prose plain-prose readable-document">${outline}${html}</div>`;
}

/**
 * @param {any} portalData
 * @param {any} doc
 * @param {any} docChunk
 * @param {any} state
 * @param {string} [tab]
 * @param {string | null} [anchor]
 */
export function renderDocDetailView(portalData, doc, docChunk, state, tab = "beginner", anchor) {
  if (!doc) {
    return '<div class="page-wrap"><p class="empty-state">문서를 찾을 수 없습니다. <a href="#/docs">문서 목록으로 이동</a></p></div>';
  }
  const isOriginal = tab === "original";
  const toc = doc.toc || [];
  const hasToc = toc.length > 0;
  const tocLinks = toc
    .map((t, idx) => {
      const current = anchor ? anchor === t.id : idx === 0;
      const cls = t.level >= 3 ? ' class="subheading"' : "";
      const curAttr = current ? ' aria-current="location"' : "";
      const label = isOriginal || !doc.apiLearning ? t.text : easyHeading(doc, t);
      return `<a data-toc-target="${esc(t.id)}" href="${buildDocHref(doc.id, isOriginal ? "original" : "beginner", t.id)}"${cls}${curAttr}>${esc(label)}</a>`;
    })
    .join("");

  let panelHtml = renderDocSkeleton();
  if (docChunk || doc.apiLearning) {
    if (isOriginal) {
      panelHtml = `<div class="prose" id="original-prose">${docChunk?.originalHtml || ""}</div>`;
    } else if (doc.apiLearning) {
      panelHtml = renderReadableOpenApi(doc, docChunk);
    } else {
      panelHtml = transformReadableMarkdownHtml(doc.id, docChunk?.easyHtml || docChunk?.originalHtml || "");
    }
  }

  const metaOriginal = isOriginal
    ? `<div class="doc-meta-grid"><span class="doc-meta-item"><strong>원본 경로</strong><code>${esc(doc.path)}</code></span><span class="doc-meta-item"><strong>기준 커밋</strong><code>${esc(doc.sourceCommit || portalData.sourceHeadShort || "develop")} · sha256:${esc((doc.sha256 || "").slice(0, 8))}</code></span></div>`
    : "";

  return [
    `<div class="doc-shell${state.sidebarCollapsed ? " sidebar-collapsed" : ""}${hasToc ? "" : " no-toc"}">`,
    renderDocSidebar(portalData.documents || [], doc.id),
    '<article class="doc-main">',
    '<div class="doc-toolbar">',
    `<nav class="breadcrumb" aria-label="현재 위치"><a href="#/">홈</a><span>/</span><a href="#/docs">문서</a><span>/</span><span>${esc(doc.category)}</span></nav>`,
    `<button type="button" class="btn sm ghost" id="toggle-sidebar-btn">${ICONS.panel}<span>${state.sidebarCollapsed ? "목록 펼치기" : "목록 접기"}</span></button>`,
    "</div>",
    '<header class="doc-header">',
    `<div class="hero-status-row">${renderBadge(doc.importance, importanceBadgeClass(doc.importance))}${renderBadge(doc.category)}${renderBadge(isOriginal ? "원본 해시 검증됨" : "쉽게 읽기 모드", "ok")}</div>`,
    `<h1>${esc(doc.title)}</h1>`,
    `<p class="doc-summary">${esc(doc.summary || "")}</p>`,
    metaOriginal,
    renderDocRelated(portalData, doc.id),
    "</header>",
    '<div class="mode-tabs"><div class="tablist" role="tablist" aria-label="문서 열람 모드">',
    `<button type="button" class="tab-btn" role="tab" id="tab-beginner" aria-selected="${!isOriginal}" data-switch-tab="beginner">${ICONS.book} 쉽게 읽기</button>`,
    `<button type="button" class="tab-btn" role="tab" id="tab-original" aria-selected="${isOriginal}" data-switch-tab="original">${ICONS.fileText} 원본 문서</button>`,
    "</div></div>",
    hasToc ? `<details class="doc-mobile-toc"><summary>목차</summary><nav aria-label="문서 목차">${tocLinks}</nav></details>` : "",
    `<div role="tabpanel" aria-labelledby="${isOriginal ? "tab-original" : "tab-beginner"}">${panelHtml}</div>`,
    "</article>",
    hasToc ? `<aside class="doc-toc" aria-label="문서 목차"><p>ON THIS PAGE</p><nav class="doc-toc-list" aria-label="문서 목차">${tocLinks}</nav></aside>` : "",
    "</div>",
  ].join("");
}

export function renderCheongyakView(portalData) {
  const raw = String(portalData.cheongyakGuideHtml || "");
  const navMatch = raw.match(/<nav class="cg-nav"[^>]*>([\s\S]*?)<\/nav>/i);
  if (!navMatch) return `<div class="page-wrap">${raw}</div>`;

  const anchorPairs = [...navMatch[1].matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
  const links = anchorPairs
    .map((m, idx) => {
      const href = m[1];
      const text = m[2].replace(/<[^<>]*>/g, "").trim();
      const targetId = parseRoute(href).anchor || "";
      const cur = idx === 0 ? ' aria-current="location"' : "";
      return `<a href="${esc(href)}" data-toc-target="${esc(targetId)}"${cur}>${esc(text)}</a>`;
    })
    .join("");

  const mobileToc = `<details class="doc-mobile-toc"><summary>목차</summary><nav aria-label="입문서 목차">${links}</nav></details>`;
  const bodyHtml = raw.replace(navMatch[0], mobileToc);
  return `<div class="cg-reading-shell">${bodyHtml}<aside class="doc-toc" aria-label="입문서 목차"><p>ON THIS PAGE</p><nav class="doc-toc-list" aria-label="입문서 목차">${links}</nav></aside></div>`;
}

export function renderGlossaryItemsHtml(glossary, rawQuery = "") {
  const q = String(rawQuery || "").trim();
  const all = glossary || [];
  const lowerQ = q.toLowerCase();
  const filtered = all.filter((g) => {
    const aliases = (g.aliases || []).join(" ");
    return matchesAllTokens(`${g.term} ${g.en || ""} ${aliases} ${g.simple || ""}`, q);
  });
  // 용어명이 검색어로 시작·일치하는 항목을 위로 올린다(원래 순서는 유지).
  const rank = (g) => {
    const term = String(g.term).toLowerCase();
    if (!lowerQ) return 2;
    return term === lowerQ ? 0 : term.startsWith(lowerQ) ? 1 : 2;
  };
  const sorted = filtered.map((g, i) => [g, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([g]) => g);
  const limit = 180;
  const shown = sorted.slice(0, limit);
  if (!shown.length) return '<p class="empty-state">일치하는 용어가 없습니다. 영문 약어나 필드명으로도 찾아 보세요.</p>';
  const note = filtered.length > shown.length ? ` · 앞의 ${shown.length}개 표시 (검색어를 더 입력하면 좁혀집니다)` : "";
  const label = q ? "용어 " + filtered.length + "개 일치" : "용어 " + all.length + "개";
  const count = `<p class="result-count" aria-live="polite">${label}${note}</p>`;
  const cards = shown
    .map((g) => {
      const enHtml = g.en && g.en !== g.term ? `<span class="muted">${highlight(g.en, q)}</span>` : "";
      const docLink = g.sourceDocId
        ? `<a class="text-link" href="${buildDocHref(g.sourceDocId, "beginner", g.sourceAnchor || null)}">관련 문서 보기 →</a>`
        : "";
      return `<article class="glossary-card" id="${esc(g.id)}"><div class="glossary-card-head"><strong>${highlight(g.term, q)}</strong>${enHtml}</div><p>${highlight(g.simple || "", q)}</p>${docLink}</article>`;
    })
    .join("");
  return `${count}<div class="glossary-grid">${cards}</div>`;
}

export function renderGlossaryView(portalData, query = "") {
  const glossary = portalData.glossary || [];
  return [
    '<div class="page-wrap">',
    '<header class="page-header">',
    "<h1>청약 · 백엔드 · API 용어 사전</h1>",
    `<p>총 ${glossary.length.toLocaleString("ko-KR")}개 용어. 문서 '쉽게 읽기' 모드에서 밑줄 표시된 용어를 클릭하면 본문을 떠나지 않고 즉시 팝오버로 뜻을 확인할 수 있습니다.</p>`,
    "</header>",
    '<div class="catalog-controls">',
    `<label for="glossary-search-input" class="sr-only">용어 검색</label><input type="search" id="glossary-search-input" autocomplete="off" placeholder="용어명, 영문 약어, OpenAPI 필드명 검색…" value="${esc(query)}">`,
    "</div>",
    `<div id="glossary-results">${renderGlossaryItemsHtml(glossary, query)}</div>`,
    "</div>",
  ].join("");
}
