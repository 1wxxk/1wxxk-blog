import { buildDocHref } from "./router.js";
import {
  S03_PRESETS,
  S06_TRANSITION_STEPS,
  simulateS03Eligibility,
  simulateSkeletonApi,
} from "./simulators.js";
import {
  esc,
  renderBadge,
  renderPlainTable,
  renderSimulationBanner,
} from "./ui-helpers.js";

const VISUAL_TOOLS = [
  { id: "all", label: "전체 보기" },
  { id: "erd-explorer", label: "Flyway V1·V2 8테이블 ERD" },
  { id: "api-sim", label: "스켈레톤 vs 목표 API 시뮬레이터" },
  { id: "eligibility-sim", label: "S03 자격 경계값 시뮬레이터" },
  { id: "seq-player", label: "S06 상태 전이 · 시퀀스 재생기" },
  { id: "arch-diagram", label: "패키지 · ArchUnit 계층도" },
  { id: "doc-graph", label: "문서 연결 지도" },
];

export function renderVisualsLabView(activeTool = "all") {
  const resolved = VISUAL_TOOLS.some((t) => t.id === activeTool) ? activeTool : "all";
  const chips = VISUAL_TOOLS.map(
    (t) =>
      `<button type="button" class="chip" data-viz-tab="${esc(t.id)}" aria-pressed="${t.id === resolved}">${esc(t.label)}</button>`,
  ).join("");

  const targets =
    resolved === "all"
      ? VISUAL_TOOLS.filter((t) => t.id !== "all").map((t) => t.id)
      : [resolved];

  const blocks = targets
    .map((id) => `<section class="detail-block"><div data-mount-visual="${esc(id)}"></div></section>`)
    .join("");

  return [
    '<div class="page-wrap">',
    '<header class="page-header">',
    renderBadge("실제 Flyway SQL · OpenAPI · S03/S06 Fixture 기반 인터랙티브 실험실", "accent"),
    "<h1>인터랙티브 시각화 & 규격 시뮬레이터</h1>",
    "<p>백엔드 코드와 마이그레이션, 공용 테스트 표본(munrae.sql, s03.json, s06.json)을 직접 조작하며 불변식과 예외 분기를 검증합니다.</p>",
    "</header>",
    renderSimulationBanner(),
    `<div class="chip-row" role="group" aria-label="시각화 도구 필터">${chips}</div>`,
    blocks,
    "</div>",
  ].join("");
}

export function renderErdWidgetHtml(portalData, selectedTableName = "announcement") {
  const db = portalData.backendFacts?.database || { tables: [], indexes: [], entityMappings: [] };
  const tables = db.tables || [];
  const selected = tables.find((t) => t.name === selectedTableName) || tables[0];
  if (!selected) return '<p class="empty-state">추출된 Flyway 테이블 정보가 없습니다.</p>';

  const mapping = (db.entityMappings || []).find((m) => m.tableName === selected.name);
  const tableIndexes = (db.indexes || []).filter((ix) => ix.table === selected.name);

  const tableButtons = tables
    .map((t) => {
      const pressed = t.name === selected.name;
      return `<button type="button" class="erd-table-btn" data-erd-table="${esc(t.name)}" aria-pressed="${pressed}"><code>${esc(t.name)}</code><small>${t.columns.length}열</small></button>`;
    })
    .join("");

  const colRows = (selected.columns || []).map((col) => {
    const flags = [];
    if (col.primaryKey) flags.push("PK");
    if (col.notNull) flags.push("NOT NULL");
    if (col.unique) flags.push("UNIQUE");
    if (col.references) flags.push(col.references);
    const unmapped = mapping?.unmappedColumns?.includes(col.name);
    const nameCell = unmapped
      ? `<code>${esc(col.name)}</code> ${renderBadge("Entity 미매핑 (#63 검토)", "warn")}`
      : `<code>${esc(col.name)}</code>`;
    return [
      nameCell,
      `<code>${esc(col.type)}</code>`,
      esc(flags.join(" · ") || "NULL 허용"),
      col.check ? `<code>${esc(col.check)}</code>` : "-",
    ];
  });

  const constraintList = (selected.constraints || [])
    .map((c) => `<li><code>${esc(c)}</code></li>`)
    .join("");
  const indexList = tableIndexes
    .map((ix) => `<li><code>${esc(ix.name)} ON (${esc(ix.columns)})</code></li>`)
    .join("");

  return [
    '<div class="panel-box viz-box" data-viz-widget="erd-explorer">',
    '<div class="viz-head"><div><h3>Flyway V1·V2 스키마 & JPA 엔티티 대조 탐색기 (8개 테이블)</h3><p class="muted">실제 마이그레이션 SQL에서 추출한 컬럼·복합 FK·V2 취소 근거 CHECK 제약과 JPA 매핑 현황입니다.</p></div></div>',
    `<div class="erd-table-strip" role="group" aria-label="DB 테이블 선택">${tableButtons}</div>`,
    '<div class="erd-selected-meta">',
    renderBadge(`정의: ${selected.definedIn}`, "accent"),
    renderBadge(`JPA Entity: ${mapping?.entityName || "없음"}`, mapping?.entityName ? "ok" : "warn"),
    mapping?.unmappedColumns?.length
      ? renderBadge(`미매핑 컬럼 ${mapping.unmappedColumns.length}개: ${mapping.unmappedColumns.join(", ")}`, "warn")
      : renderBadge("모든 컬럼 JPA 매핑 일치", "ok"),
    "</div>",
    renderPlainTable(["컬럼명", "SQL 타입", "제약 / 참조", "컬럼 CHECK"], colRows),
    constraintList ? `<h4>테이블·V2 추가 제약조건</h4><ul class="code-list">${constraintList}</ul>` : "",
    indexList ? `<h4>명시적 인덱스</h4><ul class="code-list">${indexList}</ul>` : "",
    "</div>",
  ].join("");
}

const API_SIM_OPS = [
  { id: "getAnnouncement", label: "GET /api/v1/announcements/{id} (상세 · 구현 완료)" },
  { id: "listAnnouncements", label: "GET /api/v1/announcements (목록 · #61 TODO)" },
  { id: "createGuestDraft", label: "POST /api/v1/guest/draft (초안 생성 · #66 TODO)" },
  { id: "getGuestDraft", label: "GET /api/v1/guest/draft (초안 조회 · #66 TODO)" },
  { id: "replaceGuestDraft", label: "PUT /api/v1/guest/draft (초안 교체 · #67 TODO)" },
  { id: "deleteGuestDraft", label: "DELETE /api/v1/guest/draft (초안 삭제 · #67 TODO)" },
  { id: "analyzeGuestEligibility", label: "POST .../supplies/{supplyId}/eligibility (자격 분석 · #69~#71)" },
];

function renderApiSimInputs(opId, input) {
  if (opId === "getAnnouncement") {
    return (
      '<div class="field-group"><label for="asim-ann-id">announcementId (경로 변수)</label>' +
      '<select id="asim-ann-id">' +
      [
        ["1024", "1024 (문래 정상 공고 → 200)"],
        ["1025", "1025 (공식 취소 변형 공고 → 200 + 취소 URL)"],
        ["9999", "9999 (없는 공고 → 404 RESOURCE_NOT_FOUND)"],
        ["0", "0 (양수 범위 위반 → 400 INVALID_REQUEST)"],
        ["abc", "abc (정규식 위반 → 400 INVALID_REQUEST)"],
      ]
        .map(([v, l]) => `<option value="${v}"${String(input.announcementId ?? "1024") === v ? " selected" : ""}>${esc(l)}</option>`)
        .join("") +
      "</select></div>"
    );
  }
  if (opId === "listAnnouncements") {
    return [
      '<div class="field-group"><label for="asim-region">region 쿼리</label><select id="asim-region">' +
        [
          ["SEOUL", "SEOUL (서울)"],
          ["GYEONGGI", "GYEONGGI (경기)"],
          ["", "(생략 — 전체)"],
          ["BUSAN", "BUSAN (미허용 지역 → 400 가드!)"],
        ]
          .map(([v, l]) => `<option value="${v}"${String(input.region ?? "SEOUL") === v ? " selected" : ""}>${esc(l)}</option>`)
          .join("") +
        "</select></div>",
      '<div class="field-group"><label for="asim-size">size (1~50)</label><select id="asim-size">' +
        [
          ["20", "20 (기본값)"],
          ["50", "50 (상한 경계)"],
          ["0", "0 (범위 밖 → 400 가드!)"],
          ["51", "51 (상한 초과 → 400 가드!)"],
        ]
          .map(([v, l]) => `<option value="${v}"${String(input.size ?? "20") === v ? " selected" : ""}>${esc(l)}</option>`)
          .join("") +
        "</select></div>",
    ].join("");
  }
  return [
    '<div class="field-group"><label for="asim-origin">Origin 헤더 (PersonalRequestFilter)</label><select id="asim-origin">' +
      [
        ["http://localhost:8080", "http://localhost:8080 (서비스 출처 일치)"],
        ["https://evil.example", "https://evil.example (외부 출처 → 403 즉시 차단!)"],
        ["null", "null (샌드박스 Origin → 403 즉시 차단!)"],
      ]
        .map(([v, l]) => `<option value="${v}"${String(input.origin ?? "http://localhost:8080") === v ? " selected" : ""}>${esc(l)}</option>`)
        .join("") +
      "</select></div>",
    '<div class="field-group"><label for="asim-cookie">mycheongyak_draft 쿠키 상태</label><select id="asim-cookie">' +
      [
        ["none", "쿠키 없음 (첫 방문)"],
        ["active", "유효 쿠키 보유 (168h 이내)"],
        ["expired", "만료/불일치 쿠키 (404 은닉)"],
      ]
        .map(([v, l]) => `<option value="${v}"${String(input.cookieState ?? "none") === v ? " selected" : ""}>${esc(l)}</option>`)
        .join("") +
      "</select></div>",
    '<div class="field-group"><label for="asim-body">요청 JSON / 경로 유효성</label><select id="asim-body">' +
      [
        ["valid", "정상 입력 (법정동·날짜·ID 통과)"],
        ["invalid", "잘못된 JSON/중복 키/미허용 시군구 (→ 400 차단!)"],
      ]
        .map(([v, l]) => `<option value="${v}"${(input.hasValidBody === false ? "invalid" : "valid") === v ? " selected" : ""}>${esc(l)}</option>`)
        .join("") +
      "</select></div>",
  ].join("");
}

export function renderApiSimWidgetHtml(state = {}) {
  const opId = state.opId || "getAnnouncement";
  const mode = state.mode === "contract" ? "contract" : "skeleton";
  const input = state.input || { announcementId: "1024", region: "SEOUL", size: "20", origin: "http://localhost:8080", cookieState: "none", hasValidBody: true };
  const result = simulateSkeletonApi({ opId, mode, input });

  const opOptions = API_SIM_OPS.map(
    (op) => `<option value="${op.id}"${op.id === opId ? " selected" : ""}>${esc(op.label)}</option>`,
  ).join("");

  const headerLines = Object.entries(result.headers || {})
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  const bodyText = result.body === null ? "(응답 본문 없음 — 204 No Content)" : JSON.stringify(result.body, null, 2);

  const statusBadge = renderBadge(`HTTP ${result.status}`, result.status >= 400 ? "warn" : "ok");
  const modeBadge = renderBadge(
    result.isActualSkeletonBehavior ? "현재 코드 실제 동작" : "목표 계약 시뮬레이션",
    result.isActualSkeletonBehavior ? "accent" : "info",
  );

  return [
    '<div class="panel-box viz-box" data-viz-widget="api-sim">',
    renderSimulationBanner(),
    '<div class="viz-head"><div><h3>첫 통합 7개 API 입력 가드 & 응답 시뮬레이터</h3><p class="muted">현재 스켈레톤에서 앞단 400/403 가드가 501보다 먼저 동작하는 원리와, 구현 완료 후 목표 계약 응답을 비교합니다.</p></div></div>',
    '<div class="chip-row" role="group" aria-label="비교 기준 모드">',
    `<button type="button" class="chip" data-asim-mode="skeleton" aria-pressed="${mode === "skeleton"}">현재 스켈레톤 서버 기준</button>`,
    `<button type="button" class="chip" data-asim-mode="contract" aria-pressed="${mode === "contract"}">구현 완료 후 목표 OpenAPI 계약</button>`,
    "</div>",
    '<div class="form-grid">',
    `<div class="field-group"><label for="asim-op">대상 API 선택</label><select id="asim-op">${opOptions}</select></div>`,
    renderApiSimInputs(opId, input),
    "</div>",
    '<div class="sim-output-box" aria-live="polite">',
    `<div class="hero-status-row">${statusBadge}${modeBadge}</div>`,
    `<p>${esc(result.note)}</p>`,
    `<pre tabindex="0"><code>${esc(headerLines)}\n\n${esc(bodyText)}</code></pre>`,
    "</div>",
    "</div>",
  ].join("");
}

/**
 * @param {string} [activePresetId]
 * @param {Record<string, any> | null} [customParams]
 */
export function renderEligibilitySimWidgetHtml(activePresetId = "seoulAtBoundary", customParams) {
  const preset = S03_PRESETS.find((p) => p.id === activePresetId) || S03_PRESETS[0];
  const params = customParams || preset.params;
  const result = simulateS03Eligibility(params);

  const presetOptions = S03_PRESETS.map(
    (p) => `<option value="${esc(p.id)}"${p.id === preset.id ? " selected" : ""}>${esc(p.label)}</option>`,
  ).join("");

  const checkRows = result.checks.map((c) => [
    `<code>${esc(c.code)}</code>`,
    esc(c.label),
    renderBadge(c.status, c.status === "MET" ? "ok" : "warn"),
    esc(c.detail),
  ]);

  const summaryStatus = renderBadge(`종합 status: ${result.status}`, "accent");
  const summaryReason = renderBadge(`reason: ${result.reason}`, "info");
  const summaryPriority = renderBadge(`priorityGroup: ${result.priorityGroup}`);

  return [
    '<div class="panel-box viz-box" data-viz-widget="eligibility-sim">',
    renderSimulationBanner("해링턴 플레이스 문래(1024 · 일반공급 2050 · 84A 3101 · 기준일 2026-11-13) fixtures/s03.json 기준 규칙 시뮬레이션입니다."),
    "<h3>민영 일반공급 자격 사전점검 & S03 경계값 시뮬레이터 (#69~#71)</h3>",
    '<div class="form-grid">',
    `<div class="field-group"><label for="esim-preset">공식 S03 테스트 프리셋 (7종)</label><select id="esim-preset">${presetOptions}</select></div>`,
    '<div class="field-group"><label for="esim-status">공고 sourceStatus</label><select id="esim-status">' +
      [
        ["ACTIVE", "ACTIVE (정상 공고)"],
        ["MISSING_UNCONFIRMED", "MISSING_UNCONFIRMED (수집 누락 → 평가 보류)"],
        ["CANCELED_CONFIRMED", "CANCELED_CONFIRMED (공식 취소 → 평가 중단)"],
      ]
        .map(([v, l]) => `<option value="${v}"${params.sourceStatus === v ? " selected" : ""}>${esc(l)}</option>`)
        .join("") +
      "</select></div>",
    '<div class="field-group"><label for="esim-sido">현재 거주 시도 코드</label><select id="esim-sido">' +
      [
        ["11", "11 (서울특별시 — 예치금 300만)"],
        ["28", "28 (인천광역시 — 예치금 250만)"],
        ["41", "41 (경기도 — 예치금 200만)"],
        ["26", "26 (부산광역시 — 수도권 외 미충족)"],
      ]
        .map(([v, l]) => `<option value="${v}"${params.sidoCode === v ? " selected" : ""}>${esc(l)}</option>`)
        .join("") +
      "</select></div>",
    '<div class="field-group"><label for="esim-since">서울 계속 거주 시작일</label><select id="esim-since">' +
      [
        ["2024-11-13", "2024-11-13 (2년 경계 당일 → 충족)"],
        ["2024-11-14", "2024-11-14 (하루 부족 → 기타수도권)"],
        ["2023-01-01", "2023-01-01 (충분 기간)"],
        ["", "(미입력 / null)"],
      ]
        .map(([v, l]) => `<option value="${v}"${params.seoulSince === v ? " selected" : ""}>${esc(l)}</option>`)
        .join("") +
      "</select></div>",
    '<div class="field-group"><label for="esim-deposit">청약통장 예치금 (원)</label><select id="esim-deposit">' +
      [
        [3000000, "3,000,000원 (서울 85㎡ 이하 기준 충족)"],
        [2999999, "2,999,999원 (1원 부족 경계 → NOT_MET)"],
        [2500000, "2,500,000원 (인천 기준)"],
      ]
        .map(([v, l]) => `<option value="${v}"${Number(params.depositWon) === v ? " selected" : ""}>${esc(l)}</option>`)
        .join("") +
      "</select></div>",
    '<div class="field-group"><label for="esim-overseas">해외 체류 기준 초과 (생략 vs null 구분)</label><select id="esim-overseas">' +
      [
        ["NO", '"NO" (초과 없음)'],
        ["YES", '"YES" (기준 초과 → 계속 거주 불인정)'],
        ["NULL", "null (모름 → UNKNOWN)"],
        ["OMITTED", "(키 생략 → NOT_ANSWERED)"],
      ]
        .map(([v, l]) => `<option value="${v}"${params.overseasStay === v ? " selected" : ""}>${esc(l)}</option>`)
        .join("") +
      "</select></div>",
    "</div>",
    '<div class="sim-output-box" aria-live="polite">',
    `<div class="hero-status-row">${summaryStatus}${summaryReason}${summaryPriority}</div>`,
    checkRows.length
      ? renderPlainTable(["조건 코드", "판정 항목", "결과", "판정 근거"], checkRows)
      : "<p>공고가 취소되었거나 원천 근거가 확인되지 않아 개별 조건 평가를 실행하지 않고 안전하게 보류합니다.</p>",
    "</div>",
    "</div>",
  ].join("");
}

const SEQ_SCENARIOS = {
  s06: {
    title: "청약홈 수집 11단계 상태 전이 (fixtures/s06.json · 이슈 #63~#65)",
    steps: S06_TRANSITION_STEPS.map((s) => ({
      badge: `${s.step}단계 · ${s.key}`,
      state: `sourceStatus=${s.sourceStatus} · revision=${s.revision} · 배치=${s.batch}`,
      detail: s.summary,
    })),
  },
  eligibilityFlow: {
    title: "비회원 임시 답변 → 자격 사전점검 도메인 간 스냅샷 호출 순서 (#62, #66, #69~#71)",
    steps: [
      { badge: "1. PersonalRequestFilter", state: "Cache-Control: no-store · Origin 일치 검사", detail: "허용 출처가 아니면 컨트롤러 진입 전 403 REQUEST_ORIGIN_REJECTED로 차단합니다." },
      { badge: "2. EligibilityController", state: "ApiInput.id & queryKeys 검증", detail: "announcementId, supplyId, 선택 housingModelId 형식을 검사합니다 (위반 시 400)." },
      { badge: "3. GuestDraftService#requireActiveAnswers", state: "쿠키 SHA-256 조회 & 만료 확인", detail: "반드시 공고 조회보다 먼저 실행! 무효/만료면 공고 존재를 노출하지 않고 404 GUEST_DRAFT_NOT_FOUND." },
      { badge: "4. AnnouncementQueryService#requireEligibilitySource", state: "REPEATABLE_READ 스냅샷 소속 검증", detail: "공고·공급·주택형·수량·일정을 한 revision으로 묶어 읽고 타 공고 소속이면 404 RESOURCE_NOT_FOUND." },
      { badge: "5. RuleSetCatalog & EligibilityEvaluator", state: "순수 도메인 조건 평가 (S03)", detail: "DB 의존 없이 성년·지역·계속 거주·예치금을 평가하고 NEEDS_REVIEW 응답을 조립합니다." },
    ],
  },
};

export function renderSeqPlayerWidgetHtml(scenarioKey = "s06", stepIdx = 0) {
  const scen = SEQ_SCENARIOS[scenarioKey] || SEQ_SCENARIOS.s06;
  const clamped = Math.max(0, Math.min(scen.steps.length - 1, stepIdx));
  const cur = scen.steps[clamped];

  const scenarioBtns = Object.entries(SEQ_SCENARIOS)
    .map(
      ([k, val]) =>
        `<button type="button" class="chip" data-seq-scen="${k}" aria-pressed="${k === scenarioKey}">${esc(val.title)}</button>`,
    )
    .join("");

  const stepDots = scen.steps
    .map(
      (s, idx) =>
        `<button type="button" class="seq-dot" data-seq-step="${idx}" aria-pressed="${idx === clamped}">${idx + 1}</button>`,
    )
    .join("");

  return [
    '<div class="panel-box viz-box" data-viz-widget="seq-player">',
    "<h3>도메인 호출 순서 & S06 수집 상태 전이 단계별 재생기</h3>",
    `<div class="chip-row" role="group" aria-label="재생 시나리오 선택">${scenarioBtns}</div>`,
    `<div class="seq-dots" role="group" aria-label="단계 바로가기">${stepDots}</div>`,
    '<div class="sim-output-box" aria-live="polite">',
    `<div class="hero-status-row">${renderBadge(cur.badge, "accent")}<code>${esc(cur.state)}</code></div>`,
    `<p>${esc(cur.detail)}</p>`,
    '<div class="trace-nav-actions">',
    `<button type="button" class="btn sm" data-seq-prev="${clamped - 1}"${clamped <= 0 ? " disabled" : ""}>← 이전</button>`,
    `<button type="button" class="btn sm primary" data-seq-next="${clamped + 1}"${clamped >= scen.steps.length - 1 ? " disabled" : ""}>다음 단계 →</button>`,
    `<button type="button" class="btn sm ghost" data-seq-reset="0">처음으로</button>`,
    "</div>",
    "</div>",
    "</div>",
  ].join("");
}

export function renderArchWidgetHtml(scopeMode = "first") {
  const onlyFirst = scopeMode === "first";
  const modules = [
    { pkg: "common.{security,config,web,dev}", role: "ApiSecurity · PersonalRequestFilter · DatabaseSettingsCheck · ApiExceptionHandler", stage: "first", state: "구현 완료" },
    { pkg: "housing.{web,application,persistence}", role: "공고 상세(완료) · 목록(#61) · 자격 조회 계약(#62) · 수집 Upsert(#64~#65)", stage: "first", state: "상세 완료 + TODO" },
    { pkg: "integration.cheongyakhome", role: "CheongyakHomeClient · Mapper · SyncJob → housing.application 호출", stage: "first", state: "#63 TODO" },
    { pkg: "member.guest.{web,application,persistence}", role: "파서·법정동 검증기(완료) · 쿠키 초안 CRUD(#66~#67) · 429(#68)", stage: "first", state: "검증 완료 + TODO" },
    { pkg: "eligibility.{web,application,domain}", role: "EligibilityService → GuestDraftService + AnnouncementQueryService · Evaluator(S03)", stage: "first", state: "#69~#71 TODO" },
    { pkg: "auth · member · finance · neighborhood · matching · notification", role: "JWT/카카오 OAuth · 자금 추정 · PostGIS + 도보 10분 · 추천 · 관심/알림 (35 API)", stage: "full", state: "후속 설계 초안 (미구현)" },
  ];

  const cards = modules
    .map((m) => {
      const dimmed = onlyFirst && m.stage !== "first";
      return `<div class="arch-node-card${dimmed ? " is-dimmed" : ""}"><div class="track-card-top"><code>${esc(m.pkg)}</code>${renderBadge(m.state, m.stage === "first" ? "accent" : "")}</div><p>${esc(m.role)}</p></div>`;
    })
    .join("");

  return [
    '<div class="panel-box viz-box" data-viz-widget="arch-diagram">',
    '<div class="viz-head"><div><h3>Spring Boot 4.1.3 도메인 패키지 & ArchUnit 경계도</h3><p class="muted">타 도메인의 web·domain·persistence 직접 참조는 ArchitectureTest가 빌드 시 자동 차단합니다.</p></div></div>',
    '<div class="chip-row" role="group" aria-label="아키텍처 범위 토글">',
    `<button type="button" class="chip" data-arch-mode="first" aria-pressed="${onlyFirst}">12/16 첫 통합 스켈레톤 강조</button>`,
    `<button type="button" class="chip" data-arch-mode="full" aria-pressed="${!onlyFirst}">01/07 전체 MVP 확장 포함</button>`,
    "</div>",
    `<div class="arch-grid">${cards}</div>`,
    "</div>",
  ].join("");
}

export function renderDocGraphWidgetHtml() {
  const nodes = [
    ["local-setup", "1. 개발 환경 설정", "5분 로컬 실행·트러블슈팅"],
    ["learning-guide", "2. 백엔드 학습 가이드", "코드 구조·요청 흐름 이해"],
    ["openapi-first", "3. 첫 통합 OpenAPI (7개)", "입출력·오류 코드 단일 계약"],
    ["team-prep", "4. 팀 개발 준비", "담당별 시작점·인수 기준"],
    ["erd-schema", "5. ERD · 스키마 정의서", "8테이블·복합 FK·개정 규칙"],
    ["security", "6. 보안 요구사항", "쿠키 해시·Origin·no-store"],
    ["eligibility-rules", "7. 청약 자격 규칙", "민영 일반공급·S03 경계"],
    ["ci-cd", "8. CI/CD 운영 기준", "10개 필수 게이트·선택 과업"],
  ];
  const links = nodes
    .map(
      ([id, title, sub]) =>
        `<a class="doc-map-card" href="${buildDocHref(id)}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a>`,
    )
    .join("");

  return [
    '<div class="panel-box viz-box" data-viz-widget="doc-graph">',
    "<h3>핵심 문서 읽기 경로 (클릭 시 해당 문서로 이동)</h3>",
    `<div class="doc-map-grid">${links}</div>`,
    "</div>",
  ].join("");
}
