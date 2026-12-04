(function () {
"use strict";
// --- icons.js ---
// 인라인 Lucide 스타일 SVG 아이콘 (오프라인 단일 HTML용, 외부 의존성 없음)
const ICONS = {
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  monitor: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`,
  menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  book: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>`,
  fileText: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
  copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  panel: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>`,
  alert: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
  play: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  pause: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>`,
  rotate: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
  download: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
  upload: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
};


// --- storage.js ---
// file:// 및 브라우저 보안 정책 대응 로컬 저장소 + 메모리 폴백 + JSON 내보내기/가져오기
const STORAGE_KEY = "mycheongyak_portal_state_v1";

const DEFAULT_STATE = {
  theme: "system", // "light" | "dark" | "system"
  readDocs: {},
  checklists: {},
  quizAnswers: {},
  lastLocation: "#/",
  sidebarCollapsed: false,
};

let memoryFallback = null;
let persistentAvailable = true;

function readRaw() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      readDocs: parsed.readDocs || {},
      checklists: parsed.checklists || {},
      quizAnswers: parsed.quizAnswers || {},
    };
  } catch {
    persistentAvailable = false;
    if (!memoryFallback) memoryFallback = { ...DEFAULT_STATE };
    return memoryFallback;
  }
}

function writeRaw(next) {
  memoryFallback = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    persistentAvailable = true;
  } catch {
    persistentAvailable = false;
  }
}

function getState() {
  return readRaw();
}

function isPersistent() {
  return persistentAvailable;
}

function updateState(mutator) {
  const cur = readRaw();
  const next = mutator(cur) || cur;
  writeRaw(next);
  return next;
}

function exportStateJson() {
  const data = {
    schema: "mycheongyak-portal-progress-v1",
    exportedAt: new Date().toISOString(),
    state: readRaw(),
  };
  return JSON.stringify(data, null, 2);
}

function importStateJson(text) {
  const parsed = JSON.parse(text);
  const st = parsed && parsed.state ? parsed.state : parsed;
  if (!st || typeof st !== "object") throw new Error("올바른 학습 기록 JSON 형식이 아닙니다.");
  const merged = {
    ...DEFAULT_STATE,
    theme: ["light", "dark", "system"].includes(st.theme) ? st.theme : "system",
    readDocs: st.readDocs && typeof st.readDocs === "object" ? st.readDocs : {},
    checklists: st.checklists && typeof st.checklists === "object" ? st.checklists : {},
    quizAnswers: st.quizAnswers && typeof st.quizAnswers === "object" ? st.quizAnswers : {},
    lastLocation: typeof st.lastLocation === "string" ? st.lastLocation : "#/",
    sidebarCollapsed: Boolean(st.sidebarCollapsed),
  };
  writeRaw(merged);
  return merged;
}


// --- router.js ---
// 해시 기반 라우터 (http:// 와 file:// 양쪽 완벽 호환)
function parseRoute(rawHash) {
  const cleaned = (rawHash || "#/").replace(/^#/, "");
  const [pathAndQuery, anchorPart] = cleaned.split("#");
  const [pathOnly, queryStr] = (pathAndQuery || "/").split("?");
  const params = new URLSearchParams(queryStr || "");
  const path = pathOnly.startsWith("/") ? pathOnly : "/" + pathOnly;
  const parts = path.split("/").filter(Boolean);

  return {
    raw: rawHash || "#/",
    path,
    parts,
    query: Object.fromEntries(params.entries()),
    anchor: anchorPart ? decodeURIComponent(anchorPart) : null,
  };
}

function buildDocHref(docId, tab = "beginner", anchor = null) {
  const q = tab === "original" ? "?tab=original" : "";
  const a = anchor ? `#${encodeURIComponent(anchor)}` : "";
  return `#/docs/${encodeURIComponent(docId)}${q}${a}`;
}

function navigate(hash) {
  if (window.location.hash === hash) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = hash;
  }
}


// --- visuals-render.js ---


function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function statusBadgeHtml(status) {
  const map = {
    MET: `<span class="badge ok">충족 (MET)</span>`,
    NOT_MET: `<span class="badge danger">미충족 (NOT_MET)</span>`,
    NOT_ANSWERED: `<span class="badge warn">미입력 (NOT_ANSWERED)</span>`,
    UNKNOWN: `<span class="badge">미확인 (UNKNOWN)</span>`,
  };
  return map[status] || `<span class="badge">${esc(status)}</span>`;
}

// ============================================================
// 1. 시스템 아키텍처 (05_시스템아키텍처_기술스택.md 기반)
// ============================================================
const ARCH_NODES = [
  { id: "client", label: "클라이언트", sub: "웹·지도 / Swagger / Postman", x: 16, y: 132, w: 136, h: 64, first: true, pkg: "외부 진입점", docId: "openapi-first", anchor: null, featureId: "announcement-api", resp: "HTTP 요청 전송. 기본 프로젝트는 백엔드 API와 Swagger·Postman E2E 시연을 우선하며, 쿠키 기반 변경 요청에는 Origin 헤더를 포함합니다." },
  { id: "api", label: "Security / REST", sub: "global · auth", x: 184, y: 132, w: 122, h: 64, first: true, pkg: "mycheongyak.global / auth", docId: "security", anchor: "2-첫-통합-임시-입력", featureId: "common-setup", resp: "입력 검증, Origin 출처 검사(403), Cache-Control: no-store, 요청량 제한(429), 공통 오류 응답 및 후속 회원 JWT 인증을 담당합니다." },
  { id: "housing", label: "공고·주택형", sub: "housing", x: 342, y: 40, w: 120, h: 52, first: true, pkg: "mycheongyak.housing", docId: "erd-schema", anchor: "2-테이블과-제약", featureId: "announcement-api", resp: "공고·단지·주택형·공급·일정 저장 및 목록/상세 조회, 자격 도메인에 같은 리비전의 EligibilitySource 스냅샷을 제공합니다." },
  { id: "member", label: "회원·임시입력", sub: "member / preference", x: 342, y: 108, w: 120, h: 52, first: true, pkg: "mycheongyak.member.guest", docId: "security", anchor: "2-첫-통합-임시-입력", featureId: "guest-draft", resp: "첫 통합에서 비회원 임시 입력(GUEST_DRAFT) 쿠키 소유·7일 만료 검증과 저장·수정·삭제를 맡습니다. 후속으로 회원 프로필·선호·이관을 확장합니다." },
  { id: "eligibility", label: "자격 분석", sub: "eligibility", x: 342, y: 176, w: 120, h: 52, first: true, pkg: "mycheongyak.eligibility", docId: "eligibility-rules", anchor: "첫-통합의-해석-범위", featureId: "eligibility", resp: "member.guest와 housing 조회 계약만 호출해 법령 공통·공고별 규칙 집합으로 조건을 순수 계산합니다(타 도메인 Repository 직접 호출 금지)." },
  { id: "followup", label: "후속 도메인", sub: "matching·finance·geo·notify", x: 342, y: 244, w: 120, h: 54, first: false, pkg: "matching / finance / neighborhood / interest / notification", docId: "service-plan", anchor: null, featureId: "followup-mvp", resp: "첫 통합 이후 순위·가점, 필요 자금(LTV), PostGIS 도보 10분 생활환경, 즐겨찾기·알림·대시보드를 점진 연결합니다." },
  { id: "collector", label: "수집 Scheduler", sub: "integration", x: 500, y: 40, w: 118, h: 52, first: true, pkg: "mycheongyak.integration", docId: "erd-schema", anchor: "4-조회수집-경계", featureId: "announcement-sync", resp: "청약홈 API 응답을 외부 통신으로 받아 검증·정규화한 뒤 AnnouncementImportService.apply로 공고 단위 트랜잭션 저장을 위임합니다." },
  { id: "db", label: "PostgreSQL", sub: "+ PostGIS (후속)", x: 500, y: 140, w: 118, h: 64, first: true, pkg: "Flyway · JPA · Testcontainers", docId: "erd-schema", anchor: "1-첫-통합-관계", featureId: "common-setup", resp: "첫 통합 7개 테이블과 UQ·복합 FK 제약을 보관합니다. 로컬 Docker Compose 또는 공용 Supabase를 사용하며 지도 단계에 PostGIS를 적용합니다." },
  { id: "ext-public", label: "공공 데이터", sub: "청약홈 · 마이홈 · 시설", x: 648, y: 38, w: 118, h: 58, first: true, pkg: "외부 원천 API / 파일", docId: "poc-summary-key", anchor: "2-실제-검증-결과", featureId: "announcement-sync", resp: "첫 통합은 청약홈 서울·경기 APT 분양·주택형 API를 수집합니다. 마이홈·학교·지하철·상권 파일은 후속 검증 대상입니다." },
  { id: "ext-map", label: "지도·경로 API", sub: "카카오 · 네이버 후보", x: 648, y: 240, w: 118, h: 58, first: false, pkg: "후속 외부 어댑터", docId: "poc-feasibility", anchor: "도보-필터와-상세-조회", featureId: "followup-mvp", resp: "후속 생활환경 단계에서 주소→좌표 변환 및 후보 축소 후 실제 도보 경로 확인에 사용합니다. 청약 프로필은 외부 제공자에 전송하지 않습니다." },
];

function renderArchDiagram(container) {
  let selected = ARCH_NODES[4]; // eligibility
  let firstOnly = false;

  function paint() {
    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="마이청약 시스템 아키텍처 다이어그램">
        <div class="viz-head">
          <div>
            <h2>시스템 아키텍처 · 도메인별 계층형 모놀리스</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>05_시스템아키텍처_기술스택.md</code> · <code>docs/TEAM_PREPARATION.md</code> (설계 예정 구조) · 노드를 클릭해 책임과 문서를 확인하세요.
            </p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="chip" data-arch-mode="all" aria-pressed="${!firstOnly}">전체 MVP 구조</button>
            <button type="button" class="chip" data-arch-mode="first" aria-pressed="${firstOnly}">첫 통합(C안)만 강조</button>
          </div>
        </div>
        <div class="viz-canvas">
          <svg class="viz-svg" viewBox="0 0 782 320" role="group" aria-labelledby="arch-t arch-d">
            <title id="arch-t">마이청약 시스템 아키텍처</title>
            <desc id="arch-d">클라이언트 요청이 Spring Security REST API를 거쳐 공고·임시입력·자격분석 및 후속 도메인으로 전달되고, 수집 스케줄러가 청약홈 공공데이터를 정제해 PostgreSQL에 저장합니다.</desc>
            <defs>
              <marker id="arr-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
              </marker>
            </defs>
            <!-- Single Spring Boot Server Boundary -->
            <rect x="170" y="10" width="460" height="300" rx="8" fill="none" stroke="var(--line)" stroke-dasharray="5 4" stroke-width="1.3"/>
            <text x="184" y="27" font-size="10.5" font-family="var(--font-mono)" fill="var(--muted)">Spring Boot 4.1.3 · 단일 서버 (Java 21)</text>

            <g stroke="var(--line)" stroke-width="1.5" fill="none" style="color:var(--muted)">
              <line x1="152" y1="164" x2="184" y2="164" marker-end="url(#arr-a)"/>
              <path d="M 306 148 L 342 66" marker-end="url(#arr-a)"/>
              <line x1="306" y1="158" x2="342" y2="134" marker-end="url(#arr-a)"/>
              <line x1="306" y1="172" x2="342" y2="202" marker-end="url(#arr-a)"/>
              <path d="M 306 184 L 342 268" stroke-dasharray="4 3" marker-end="url(#arr-a)"/>
              <!-- Domain query contracts -->
              <path d="M 462 66 L 500 152" marker-end="url(#arr-a)"/>
              <path d="M 462 134 L 500 166" marker-end="url(#arr-a)"/>
              <path d="M 462 270 L 500 190" stroke-dasharray="4 3" marker-end="url(#arr-a)"/>
              <!-- Collector -> Housing -> External -->
              <line x1="648" y1="66" x2="618" y2="66" marker-end="url(#arr-a)"/>
              <line x1="500" y1="66" x2="462" y2="66" marker-end="url(#arr-a)"/>
              <!-- Followup <-> Map -->
              <line x1="462" y1="270" x2="648" y2="270" stroke-dasharray="4 3" marker-end="url(#arr-a)"/>
            </g>

            ${ARCH_NODES.map((n) => {
              const active = selected.id === n.id;
              const dimmed = firstOnly && !n.first;
              return `
                <g class="viz-node" data-arch-node="${n.id}" tabindex="0" role="button"
                  style="opacity:${dimmed ? 0.32 : 1}">
                  <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="6"
                    fill="${active ? "var(--accent-soft)" : "var(--surface)"}"
                    stroke="${active ? "var(--accent)" : n.first ? "var(--line)" : "var(--line)"}"
                    stroke-dasharray="${n.first ? "none" : "4 3"}"
                    stroke-width="${active ? "2.2" : "1.4"}"/>
                  <text x="${n.x + n.w / 2}" y="${n.y + 23}" text-anchor="middle" font-size="12" font-weight="650" fill="${active ? "var(--accent)" : "var(--ink)"}">${esc(n.label)}</text>
                  <text x="${n.x + n.w / 2}" y="${n.y + 40}" text-anchor="middle" font-size="9.8" fill="var(--muted)">${esc(n.sub)}</text>
                </g>`;
            }).join("")}
          </svg>
        </div>
        <div class="viz-detail" aria-live="polite">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong>${esc(selected.label)}</strong>
            <span class="badge ${selected.first ? "ok" : ""}">${selected.first ? "첫 통합 범위" : "후속 MVP 확장"}</span>
            <code class="muted" style="font-size:12px;">${esc(selected.pkg)}</code>
          </div>
          <p>${esc(selected.resp)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <a class="btn sm primary" href="${buildDocHref(selected.docId, "beginner")}">관련 설계문서 열기</a>
            <a class="btn sm" href="#/features/${esc(selected.featureId)}">담당 기능 가이드 ${ICONS.arrowRight}</a>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-arch-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        firstOnly = btn.dataset.archMode === "first";
        paint();
      });
    });
    container.querySelectorAll("[data-arch-node]").forEach((el) => {
      const pick = () => {
        const found = ARCH_NODES.find((x) => x.id === el.dataset.archNode);
        if (found) {
          selected = found;
          paint();
        }
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
    });
  }
  paint();
}

// ============================================================
// 2. ERD 도메인별 탐색기 (02_ERD_스키마정의서.md 기반)
// ============================================================
const ERD_TABLES = [
  {
    id: "ANNOUNCEMENT", domain: "notice", x: 20, y: 28, w: 170, h: 72,
    card: "1 (기준 공고)",
    keys: "PK: id (BIGINT IDENTITY) · UQ(source, house_manage_no, notice_no)",
    cols: "title, region(SEOUL/GYEONGGI), source_status, revision, notice_fingerprint, updated_at, last_seen_at, missing_fields(JSONB), housing_classification(PRIVATE/NATIONAL/UNKNOWN)",
    relations: ["NOTICE_COMPLEX (1:N 포함)", "ANNOUNCEMENT_SUPPLY (1:N 공급)", "ANNOUNCEMENT_SCHEDULE (1:N 일정)"],
    sample: `{ "id": "1024", "source": "CHEONGYAKHOME", "house_manage_no": "2026000001", "notice_no": "2026000001", "region": "SEOUL", "housing_classification": "PRIVATE", "source_status": "ACTIVE", "revision": 1 }`,
  },
  {
    id: "NOTICE_COMPLEX", domain: "notice", x: 230, y: 28, w: 165, h: 72,
    card: "N (공고 소속 단지)",
    keys: "PK: id · FK: announcement_id · UQ(announcement_id, complex_key) · UQ(announcement_id, id)",
    cols: "complex_key, name(nullable), address(nullable) · 좌표는 후속 생활환경 단계 추가",
    relations: ["ANNOUNCEMENT (N:1)", "HOUSING_MODEL (1:N 포함)"],
    sample: `{ "id": "301", "announcement_id": "1024", "complex_key": "2026000001", "name": "(가상) 경희궁 에피트", "address": "서울특별시 종로구 ..." }`,
  },
  {
    id: "HOUSING_MODEL", domain: "notice", x: 435, y: 28, w: 175, h: 72,
    card: "N (단지 소속 주택형)",
    keys: "PK: id · 복합 FK(announcement_id, notice_complex_id) · UQ(notice_complex_id, model_no)",
    cols: "model_no, name, exclusive_area_m2(NUMERIC > 0), top_price_won(BIGINT >= 0), special_household_total(원천 총계)",
    relations: ["NOTICE_COMPLEX (N:1 복합 FK)", "HOUSING_MODEL_SUPPLY (1:N 수량)"],
    sample: `{ "id": "501", "announcement_id": "1024", "notice_complex_id": "301", "model_no": "059A", "exclusive_area_m2": 59.96, "top_price_won": 625000000 }`,
  },
  {
    id: "ANNOUNCEMENT_SUPPLY", domain: "supply", x: 20, y: 146, w: 185, h: 72,
    card: "N (공고 소속 공급 유형)",
    keys: "PK: id · FK: announcement_id · UQ(announcement_id, type) · UQ(announcement_id, id)",
    cols: "type (GENERAL, FIRST_TIME_BUYER, NEWLYWED, MULTI_CHILD 등 8종 SupplyType)",
    relations: ["ANNOUNCEMENT (N:1)", "HOUSING_MODEL_SUPPLY (1:N 수량)", "ANNOUNCEMENT_SCHEDULE (1:N 세부 일정)"],
    sample: `{ "id": "2050", "announcement_id": "1024", "type": "GENERAL" }`,
  },
  {
    id: "HOUSING_MODEL_SUPPLY", domain: "supply", x: 245, y: 146, w: 195, h: 72,
    card: "N:M 교차 (주택형×공급 수량)",
    keys: "PK(housing_model_id, supply_id) · 복합 FK(announcement_id, housing_model_id) & (announcement_id, supply_id)",
    cols: "status(CONFIRMED / SOURCE_EMPTY / UNVERIFIED_MAPPING), household_count(CONFIRMED일 때 >= 0 필수, 나머지 null)",
    relations: ["HOUSING_MODEL (N:1 복합 FK)", "ANNOUNCEMENT_SUPPLY (N:1 복합 FK)"],
    sample: `{ "announcement_id": "1024", "housing_model_id": "501", "supply_id": "2050", "status": "CONFIRMED", "household_count": 24 }`,
  },
  {
    id: "ANNOUNCEMENT_SCHEDULE", domain: "supply", x: 478, y: 146, w: 195, h: 72,
    card: "N (공고/공급 일정 슬롯)",
    keys: "PK: id · UQ(announcement_id, event_key) · 복합 FK(announcement_id, supply_id)",
    cols: "event_key, type(RECEIPT/PRIORITY_1_RECEIPT/WINNER 등), area(LOCAL/PROVINCE/OTHER_AREA/null), starts_on, ends_on(>= starts_on)",
    relations: ["ANNOUNCEMENT (N:1)", "ANNOUNCEMENT_SUPPLY (0..1:N, 공고 전체 일정은 supply_id null)"],
    sample: `{ "id": "8801", "announcement_id": "1024", "supply_id": "2050", "event_key": "GENERAL:GNRL_RNK1_CRSPAREA", "type": "PRIORITY_1_RECEIPT", "area": "LOCAL", "starts_on": "2026-11-23" }`,
  },
  {
    id: "GUEST_DRAFT", domain: "guest", x: 632, y: 28, w: 138, h: 72,
    card: "독립 (7일 만료)",
    keys: "PK: id · UQ(token_hash) · 인덱스(expires_at)",
    cols: "token_hash(쿠키 불투명 토큰 해시), answers(JSONB: birthDate/residence/subscriptionAccount), created_at, expires_at(최초+7일 고정)",
    relations: ["첫 통합에서는 타 테이블 FK 없음 (요청 시 자격 분석에 사본 전달)"],
    sample: `{ "id": 91, "token_hash": "sha256_opaque_...", "answers": { "birthDate": "1999-04-20", "residence": { "current": { "sidoCode": "41" } } }, "expires_at": "2026-12-11T15:00:00Z" }`,
  },
];

function renderErdExplorer(container) {
  let domainFilter = "notice";
  let selectedId = "ANNOUNCEMENT";

  const filters = [
    { id: "notice", label: "공고·단지·주택형 (3)" },
    { id: "supply", label: "공급·수량·일정 (4)" },
    { id: "guest", label: "비회원 임시 입력 (1)" },
    { id: "all", label: "첫 통합 전체 (7)" },
  ];

  function visibleIds(f) {
    if (f === "notice") return new Set(["ANNOUNCEMENT", "NOTICE_COMPLEX", "HOUSING_MODEL"]);
    if (f === "supply") return new Set(["ANNOUNCEMENT", "ANNOUNCEMENT_SUPPLY", "HOUSING_MODEL_SUPPLY", "ANNOUNCEMENT_SCHEDULE"]);
    if (f === "guest") return new Set(["GUEST_DRAFT"]);
    return new Set(ERD_TABLES.map((t) => t.id));
  }

  function paint() {
    const vis = visibleIds(domainFilter);
    if (!vis.has(selectedId)) selectedId = Array.from(vis)[0];
    const sel = ERD_TABLES.find((t) => t.id === selectedId) || ERD_TABLES[0];

    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="ERD 도메인별 탐색기">
        <div class="viz-head">
          <div>
            <h2>ERD 도메인별 탐색기 (첫 통합 7개 테이블)</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>02_ERD_스키마정의서.md</code> · 영역별로 좁혀 보고 테이블을 클릭하면 PK·UQ·복합 FK 제약과 가상 레코드 예시를 확인할 수 있습니다.
            </p>
          </div>
          <span class="badge">후속 7도메인 초안은 02 ERD 5절 참조</span>
        </div>

        <div class="viz-controls">
          ${filters
            .map(
              (f) =>
                `<button type="button" class="chip" data-erd-filter="${f.id}" aria-pressed="${domainFilter === f.id}">${esc(f.label)}</button>`,
            )
            .join("")}
        </div>

        <div class="viz-canvas">
          <svg class="viz-svg" viewBox="0 0 784 242" role="group" aria-labelledby="erd-t erd-d">
            <title id="erd-t">마이청약 첫 통합 ERD</title>
            <desc id="erd-d">ANNOUNCEMENT가 NOTICE_COMPLEX, ANNOUNCEMENT_SUPPLY, ANNOUNCEMENT_SCHEDULE을 포함하고, HOUSING_MODEL과 ANNOUNCEMENT_SUPPLY가 HOUSING_MODEL_SUPPLY로 연결되며 GUEST_DRAFT가 독립 존재합니다.</desc>
            <g stroke="var(--line)" stroke-width="1.6" fill="none">
              <line x1="190" y1="64" x2="230" y2="64" opacity="${vis.has("NOTICE_COMPLEX") ? 1 : 0.2}"/>
              <line x1="395" y1="64" x2="435" y2="64" opacity="${vis.has("HOUSING_MODEL") ? 1 : 0.2}"/>
              <line x1="105" y1="100" x2="105" y2="146" opacity="${vis.has("ANNOUNCEMENT_SUPPLY") ? 1 : 0.2}"/>
              <line x1="205" y1="182" x2="245" y2="182" opacity="${vis.has("HOUSING_MODEL_SUPPLY") ? 1 : 0.2}"/>
              <path d="M 522 100 L 365 146" opacity="${vis.has("HOUSING_MODEL") && vis.has("HOUSING_MODEL_SUPPLY") ? 1 : 0.2}"/>
              <path d="M 190 92 L 560 146" stroke-dasharray="4 3" opacity="${vis.has("ANNOUNCEMENT_SCHEDULE") ? 0.9 : 0.15}"/>
              <line x1="440" y1="194" x2="478" y2="194" stroke-dasharray="4 3" opacity="${vis.has("ANNOUNCEMENT_SCHEDULE") ? 0.9 : 0.15}"/>
            </g>
            ${ERD_TABLES.map((t) => {
              const show = vis.has(t.id);
              const active = t.id === selectedId;
              return `
                <g class="viz-node" data-erd-table="${t.id}" tabindex="0" role="button"
                  style="opacity:${show ? 1 : 0.25}">
                  <rect x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" rx="6"
                    fill="${active ? "var(--accent-soft)" : "var(--surface)"}"
                    stroke="${active ? "var(--accent)" : "var(--line)"}"
                    stroke-width="${active ? "2.2" : "1.4"}"/>
                  <text x="${t.x + t.w / 2}" y="${t.y + 27}" text-anchor="middle" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="${active ? "var(--accent)" : "var(--ink)"}">${esc(t.id)}</text>
                  <text x="${t.x + t.w / 2}" y="${t.y + 49}" text-anchor="middle" font-size="10.2" fill="var(--muted)">${esc(t.card)}</text>
                </g>`;
            }).join("")}
          </svg>
        </div>

        <div class="viz-detail" aria-live="polite">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong class="mono">${esc(sel.id)}</strong>
            <span class="badge ok">복합 FK·UQ 무결성</span>
          </div>
          <p><strong>키·제약:</strong> <code style="font-size:12.5px;">${esc(sel.keys)}</code></p>
          <p style="margin-top:6px;"><strong>주요 컬럼:</strong> ${esc(sel.cols)}</p>
          <p style="margin-top:6px;"><strong>연관 관계:</strong> ${esc(sel.relations.join(" · "))}</p>
          <div style="margin-top:10px;padding:10px 12px;background:var(--surface);border:1px solid var(--line);border-radius:4px;">
            <div style="font-size:11.5px;color:var(--muted);margin-bottom:4px;">가상 예시 레코드 (실제 운영 데이터 아님)</div>
            <code style="font-size:12px;word-break:break-all;">${esc(sel.sample)}</code>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-erd-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        domainFilter = btn.dataset.erdFilter;
        paint();
      });
    });
    container.querySelectorAll("[data-erd-table]").forEach((el) => {
      const pick = () => {
        selectedId = el.dataset.erdTable;
        if (!visibleIds(domainFilter).has(selectedId)) domainFilter = "all";
        paint();
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
    });
  }
  paint();
}

// ============================================================
// 3. 시퀀스 단계별 재생기 (03 보안 · 05 아키텍처 · 02 ERD 기반)
// ============================================================
const SEQ_SCENARIOS = {
  guest: {
    title: "비회원 임시 입력 수명주기 (Origin·7일 만료·삭제)",
    source: "03_보안요구사항.md 2절 · openapi-first-integration.yaml",
    actors: ["브라우저", "Security / Origin", "GuestDraftService", "PostgreSQL"],
    steps: [
      { from: 0, to: 1, kind: "ok", label: "POST /api/v1/guest/draft + Origin", detail: "최초 답변 JSON 전송. 변경 요청이므로 Origin 헤더가 서버 허용 출처와 정확히 같은지 먼저 검사합니다." },
      { from: 1, to: 0, kind: "err", label: "[오류 분기] Origin 불일치 → 403", detail: "Origin 헤더 누락·불일치·'null' 문자열이면 서비스에 진입하지 않고 즉시 403 REQUEST_ORIGIN_REJECTED + no-store를 반환합니다." },
      { from: 1, to: 2, kind: "ok", label: "허용 필드·키 생략/null 검증", detail: "미등록 키나 경기 시·군 시작일 > 경기 전체 시작일 같은 모순 입력은 400 INVALID_REQUEST로 거절합니다." },
      { from: 2, to: 3, kind: "ok", label: "INSERT GUEST_DRAFT (token_hash, expires_at=+7일)", detail: "불투명 쿠키 토큰 원문이 아닌 해시만 DB에 저장합니다. 유효 쿠키가 이미 있으면 409 GUEST_DRAFT_EXISTS를 반환합니다." },
      { from: 2, to: 0, kind: "ok", label: "201 Created + Set-Cookie + no-store", detail: "HttpOnly·Secure·SameSite=Lax·Path=/api/v1 쿠키를 최초 1회 발행합니다. 이후 PUT 수정 시 expiresAt은 연장하지 않습니다." },
      { from: 0, to: 2, kind: "err", label: "[만료 경계] 서버 시각 >= expires_at → 404", detail: "만료 시각 정각부터 조회·수정·분석 모두 404 GUEST_DRAFT_NOT_FOUND로 차단합니다. 단 DELETE는 쿠키가 없거나 만료여도 204와 쿠키 만료 헤더를 반환합니다." },
    ],
  },
  eligibility: {
    title: "첫 통합 자격 분석 실행 흐름 (쿠키 우선 검사 · 지문 확인)",
    source: "05_시스템아키텍처_기술스택.md 3절 · 06_청약규칙.md",
    actors: ["브라우저", "EligibilityController", "member.guest", "housing", "RuleEngine"],
    steps: [
      { from: 0, to: 1, kind: "ok", label: "POST /announcements/{id}/supplies/{sid}/eligibility", detail: "Origin 헤더와 mycheongyak_draft 쿠키, 선택 housingModelId 쿼리를 담아 분석을 요청합니다." },
      { from: 1, to: 2, kind: "ok", label: "requireActiveAnswers(cookieToken)", detail: "공고 존재 확인보다 임시 쿠키 소유·만료 검사를 먼저 실행합니다. 무효·만료 시 404 GUEST_DRAFT_NOT_FOUND로 즉시 종료합니다." },
      { from: 1, to: 3, kind: "ok", label: "requireEligibilitySource(aid, sid, mid)", detail: "같은 공고 리비전 스냅샷에서 공급 소속·민영 여부·기준일·출처 상태·지문·주택형 수량을 한 번에 조회합니다. 다른 공고 공급/주택형은 404 RESOURCE_NOT_FOUND." },
      { from: 1, to: 4, kind: "err", label: "[보류 분기] 취소·출처 미확인·비민영 확인", detail: "CANCELED_CONFIRMED(NOTICE_CANCELED) → MISSING_UNCONFIRMED(빈 checks, MISSING_NOTICE_EVIDENCE) → 비민영(UNSUPPORTED_SUPPLY) 순으로 먼저 보류합니다." },
      { from: 1, to: 4, kind: "ok", label: "법령 키 + 공고 지문 검증 후 조건별 분리 판정", detail: "트랜잭션 밖에서 성년·신청 지역·해당지역 우선·선택 주택형 통장을 분리 평가합니다. 지문이 바뀌면 공고별 규칙(noticeRuleSetKey)을 null로 보류합니다." },
      { from: 1, to: 0, kind: "ok", label: "200 OK (status: NEEDS_REVIEW, no-store)", detail: "조건별 MET/NOT_MET/NOT_ANSWERED/UNKNOWN 근거, priorityGroup, 적용 규칙 키, 후보 접수 일정 ID를 반환하며 DB에 결과를 저장하지 않습니다." },
    ],
  },
  sync: {
    title: "외부 공고 수집 및 출처 상태 전이",
    source: "02_ERD_스키마정의서.md 4절 · 05_시스템아키텍처_기술스택.md 3절",
    actors: ["청약홈 API", "integration Scheduler", "AnnouncementImportService", "PostgreSQL"],
    steps: [
      { from: 1, to: 0, kind: "ok", label: "서울·경기 APT 목록·상세·주택형 조회", detail: "외부 HTTP 통신은 DB 트랜잭션 밖에서 수행하며 같은 원천 수집 실행이 겹치지 않게 제어합니다." },
      { from: 0, to: 1, kind: "err", label: "[장애 분기] 타임아웃·부분 응답 발생", detail: "부분 실패·장애 시 기존 DB 데이터를 절대 삭제하거나 MISSING_UNCONFIRMED로 바꾸지 않고 마지막 정상 공개본을 보존합니다(NFR-02)." },
      { from: 1, to: 2, kind: "ok", label: "정규화·검증 후 AnnouncementBatch 전달", detail: "HOUSE_DTL_SECD→housing_classification, 수량 7종, 일정 6종 슬롯을 검증하고 미확인 항목은 missing_fields에 기록합니다." },
      { from: 2, to: 3, kind: "ok", label: "공고 단위 트랜잭션 Upsert (UQ 기준)", detail: "동일 내용 재수집은 last_seen_at만 갱신하고, 의미 있는 변경 시 revision·updated_at·notice_fingerprint를 갱신합니다." },
      { from: 2, to: 3, kind: "ok", label: "전체 범위 정상 조회 후 누락/재등장 전이", detail: "같은 범위 전체 페이지 정상 조회에서 빠진 기존 건만 MISSING_UNCONFIRMED로 전이하고, 정상 재수신 시 ACTIVE 복귀(공식 취소 확정 건은 자동 복귀 금지)." },
    ],
  },
};

function renderSeqPlayer(container) {
  let scenarioKey = "guest";
  let stepIdx = 0;
  let playing = false;
  let timer = null;

  function stopPlay() {
    playing = false;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function paint() {
    const sc = SEQ_SCENARIOS[scenarioKey];
    const step = sc.steps[stepIdx];
    const colW = 760 / sc.actors.length;

    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="핵심 시퀀스 단계별 재생기">
        <div class="viz-head">
          <div>
            <h2>시퀀스 단계별 재생기 · ${esc(sc.title)}</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">출처: <code>${esc(sc.source)}</code> (설계 기준 흐름 · 오류 분기 포함)</p>
          </div>
          <span class="badge ${step.kind === "err" ? "danger" : "ok"}">${step.kind === "err" ? "오류·보류 분기" : "정상 흐름"} · ${stepIdx + 1}/${sc.steps.length}</span>
        </div>

        <div class="viz-controls">
          <button type="button" class="chip" data-seq-sc="guest" aria-pressed="${scenarioKey === "guest"}">임시 입력·보안</button>
          <button type="button" class="chip" data-seq-sc="eligibility" aria-pressed="${scenarioKey === "eligibility"}">첫 통합 자격 분석</button>
          <button type="button" class="chip" data-seq-sc="sync" aria-pressed="${scenarioKey === "sync"}">공고 수집·상태 전이</button>
          <span style="flex:1;"></span>
          <button type="button" class="btn sm" data-seq-prev ${stepIdx === 0 ? "disabled" : ""}>이전</button>
          <button type="button" class="btn sm primary" data-seq-play>${playing ? `${ICONS.pause} 정지` : `${ICONS.play} 재생`}</button>
          <button type="button" class="btn sm" data-seq-next ${stepIdx === sc.steps.length - 1 ? "disabled" : ""}>다음</button>
          <button type="button" class="btn sm ghost" data-seq-reset aria-label="처음으로">${ICONS.rotate}</button>
        </div>

        <div class="viz-canvas">
          <svg class="viz-svg" viewBox="0 0 760 ${80 + sc.steps.length * 38}" role="img" aria-labelledby="seq-t seq-d">
            <title id="seq-t">${esc(sc.title)}</title>
            <desc id="seq-d">${esc(step.label)}: ${esc(step.detail)}</desc>
            <defs>
              <marker id="arr-s-ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>
              </marker>
              <marker id="arr-s-err" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--red)"/>
              </marker>
              <marker id="arr-s-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)"/>
              </marker>
            </defs>
            ${sc.actors
              .map((a, idx) => {
                const cx = colW * idx + colW / 2;
                return `
                  <rect x="${cx - 64}" y="12" width="128" height="32" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-width="1.4"/>
                  <text x="${cx}" y="32" text-anchor="middle" font-size="11.5" font-weight="650" fill="var(--ink)">${esc(a)}</text>
                  <line x1="${cx}" y1="44" x2="${cx}" y2="${66 + sc.steps.length * 38}" stroke="var(--line)" stroke-dasharray="4 4"/>
                `;
              })
              .join("")}

            ${sc.steps
              .map((s, i) => {
                const y = 78 + i * 38;
                const x1 = colW * s.from + colW / 2;
                const x2 = colW * s.to + colW / 2;
                const isCur = i === stepIdx;
                const isPast = i < stepIdx;
                const color = isCur
                  ? s.kind === "err"
                    ? "var(--red)"
                    : "var(--accent)"
                  : isPast
                    ? "var(--muted)"
                    : "var(--line)";
                const marker = isCur
                  ? s.kind === "err"
                    ? "url(#arr-s-err)"
                    : "url(#arr-s-ok)"
                  : "url(#arr-s-dim)";
                const mid = (x1 + x2) / 2;
                return `
                  <g data-seq-jump="${i}" style="cursor:pointer;opacity:${isCur ? 1 : isPast ? 0.65 : 0.35}">
                    <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${color}" stroke-width="${isCur ? 2.4 : 1.5}"
                      stroke-dasharray="${s.kind === "err" ? "5 3" : "none"}" marker-end="${marker}"/>
                    <rect x="${mid - 145}" y="${y - 21}" width="290" height="17" rx="3" fill="var(--bg)"/>
                    <text x="${mid}" y="${y - 9}" text-anchor="middle" font-size="10.8" font-weight="${isCur ? "700" : "500"}" fill="${isCur ? color : "var(--ink)"}">${i + 1}. ${esc(s.label)}</text>
                  </g>`;
              })
              .join("")}
          </svg>
        </div>

        <div class="viz-detail" aria-live="polite" style="border-left-color:${step.kind === "err" ? "var(--red)" : "var(--accent)"}">
          <strong>단계 ${stepIdx + 1}: ${esc(step.label)}</strong>
          <p style="margin-top:5px;">${esc(step.detail)}</p>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-seq-sc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopPlay();
        scenarioKey = btn.dataset.seqSc;
        stepIdx = 0;
        paint();
      });
    });
    container.querySelector("[data-seq-prev]")?.addEventListener("click", () => {
      stopPlay();
      stepIdx = Math.max(0, stepIdx - 1);
      paint();
    });
    container.querySelector("[data-seq-next]")?.addEventListener("click", () => {
      stopPlay();
      stepIdx = Math.min(sc.steps.length - 1, stepIdx + 1);
      paint();
    });
    container.querySelector("[data-seq-reset]")?.addEventListener("click", () => {
      stopPlay();
      stepIdx = 0;
      paint();
    });
    container.querySelector("[data-seq-play]")?.addEventListener("click", () => {
      if (playing) {
        stopPlay();
        paint();
        return;
      }
      playing = true;
      if (stepIdx >= sc.steps.length - 1) stepIdx = 0;
      paint();
      const delay = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 2200 : 1400;
      timer = setInterval(() => {
        if (!document.body.contains(container)) {
          stopPlay();
          return;
        }
        if (stepIdx < SEQ_SCENARIOS[scenarioKey].steps.length - 1) {
          stepIdx++;
          paint();
        } else {
          stopPlay();
          paint();
        }
      }, delay);
    });
    container.querySelectorAll("[data-seq-jump]").forEach((g) => {
      g.addEventListener("click", () => {
        stopPlay();
        stepIdx = Number(g.dataset.seqJump);
        paint();
      });
    });
  }

  paint();
}

// ============================================================
// 4. 청약 자격 규칙 흐름도 + 경희궁 에피트 가상 경계 시뮬레이터
// ============================================================
function evaluateEligibilitySample(input) {
  const refDate = "2026-11-13";
  if (input.sourceStatus === "CANCELED_CONFIRMED") {
    return {
      status: "NEEDS_REVIEW", reason: "NOTICE_CANCELED", priorityGroup: "UNKNOWN", rankGroup: "UNKNOWN",
      score: null, lawRuleSetKey: null, noticeRuleSetKey: null, checks: [],
      note: "공식 취소 확정 공고는 조건 평가를 수행하지 않고 NOTICE_CANCELED로 즉시 보류합니다.",
    };
  }
  if (input.sourceStatus === "MISSING_UNCONFIRMED") {
    return {
      status: "NEEDS_REVIEW", reason: "MISSING_NOTICE_EVIDENCE", priorityGroup: "UNKNOWN", rankGroup: "UNKNOWN",
      score: null, lawRuleSetKey: null, noticeRuleSetKey: null, checks: [],
      note: "출처가 미확인(MISSING_UNCONFIRMED)인 공고는 조건을 평가하지 않고 빈 checks와 MISSING_NOTICE_EVIDENCE를 반환합니다.",
    };
  }
  if (input.housingClass !== "PRIVATE") {
    return {
      status: "NEEDS_REVIEW", reason: "UNSUPPORTED_SUPPLY", priorityGroup: "UNKNOWN", rankGroup: "UNKNOWN",
      score: null, lawRuleSetKey: null, noticeRuleSetKey: null, checks: [],
      note: "민영 일반공급 규칙은 housing_classification=PRIVATE에만 적용합니다. NATIONAL·UNKNOWN은 UNSUPPORTED_SUPPLY로 보류합니다.",
    };
  }

  const fingerprintMatch = input.fingerprint === "MATCH";
  const lawRuleSetKey = "LAW:HSR:MOLIT-1592:PRIVATE_GENERAL";
  const noticeRuleSetKey = fingerprintMatch
    ? "NOTICE:CHEONGYAKHOME:2026000001:2026000001:GENERAL@v1"
    : null;
  const checks = [];

  if (input.birthState === "OMITTED") {
    checks.push({ conditionCode: "MINIMUM_ADULT_AGE", label: "성인 연령 (기준일 2026-11-13)", scope: "APPLICATION", status: "NOT_ANSWERED", unknownCause: null, reason: "생년월일 키가 생략(미입력)되어 판정할 수 없습니다." });
  } else if (input.birthState === "NULL") {
    checks.push({ conditionCode: "MINIMUM_ADULT_AGE", label: "성인 연령 (기준일 2026-11-13)", scope: "APPLICATION", status: "UNKNOWN", unknownCause: "USER_UNSURE", reason: "사용자가 생년월일을 모름(null)으로 선택해 미확인 처리합니다." });
  } else if (input.birthState === "ADULT_BOUNDARY") {
    checks.push({ conditionCode: "MINIMUM_ADULT_AGE", label: "성인 연령 (2007-11-13 출생)", scope: "APPLICATION", status: "MET", unknownCause: null, reason: "2026-11-13 기준 만 19세 경계일(2007-11-13)에 해당해 성년 조건을 충족합니다." });
  } else {
    checks.push({ conditionCode: "MINIMUM_ADULT_AGE", label: "성인 연령 (2007-11-14 출생)", scope: "APPLICATION", status: "UNKNOWN", unknownCause: "RULE_NOT_VERIFIED", reason: "만 19세 미만이나 세대주 미성년자 예외가 첫 통합에서 미검증이므로 미충족이 아닌 UNKNOWN으로 보류합니다." });
  }

  if (input.residenceRegion === "NON_METRO") {
    checks.push({ conditionCode: "APPLICATION_REGION", label: "신청 대상 지역 (서울·경기·인천)", scope: "APPLICATION", status: "NOT_MET", unknownCause: null, reason: "수도권 외 거주자는 예시 공고(경희궁 에피트) 일반공급 신청 대상 지역 요건을 충족하지 않습니다." });
  } else if (input.residenceRegion === "OMITTED") {
    checks.push({ conditionCode: "APPLICATION_REGION", label: "신청 대상 지역 (서울·경기·인천)", scope: "APPLICATION", status: "NOT_ANSWERED", unknownCause: null, reason: "현재 거주 지역이 입력되지 않았습니다." });
  } else {
    checks.push({ conditionCode: "APPLICATION_REGION", label: "신청 대상 지역 (서울·경기·인천)", scope: "APPLICATION", status: "MET", unknownCause: null, reason: "수도권(서울·경기·인천) 거주자로 신청 대상 지역 조건을 충족합니다." });
  }

  let priorityGroup = "UNKNOWN";
  if (!fingerprintMatch) {
    checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "서울 2년 계속 거주 (공고별 규칙)", scope: "REGIONAL_PRIORITY", status: "UNKNOWN", unknownCause: "RULE_NOT_VERIFIED", reason: "공고 내용 지문(notice_fingerprint)이 변경되어 재검토 전까지 공고별 규칙 적용을 보류합니다." });
  } else if (input.residenceRegion === "GG_INCHEON") {
    priorityGroup = "METROPOLITAN_OTHER";
    checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (서울 2년 계속 거주)", scope: "REGIONAL_PRIORITY", status: "NOT_MET", unknownCause: null, reason: "경기·인천 거주자는 해당지역 우선은 아니지만 수도권 기타지역(METROPOLITAN_OTHER)으로 신청 대상에 포함됩니다." });
  } else if (input.residenceRegion === "SEOUL") {
    if (input.overseas === "YES" || input.overseas === "NULL") {
      checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (서울 2년 계속 거주)", scope: "REGIONAL_PRIORITY", status: "UNKNOWN", unknownCause: input.overseas === "NULL" ? "USER_UNSURE" : "RULE_NOT_VERIFIED", reason: "해외 체류 기준 초과(YES) 또는 미확인(null) 시 예외 검증 전까지 계속 거주 판정을 보류합니다." });
    } else if (input.seoulSince === "BEFORE_2024_11_13") {
      priorityGroup = "LOCAL";
      checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (2024-11-13부터 계속 거주)", scope: "REGIONAL_PRIORITY", status: "MET", unknownCause: null, reason: "공고일(2026-11-13) 기준 2년 경계일(2024-11-13) 포함 이전부터 서울 계속 거주하여 해당지역(LOCAL)입니다." });
    } else if (input.seoulSince === "AFTER_2024_11_14") {
      priorityGroup = "METROPOLITAN_OTHER";
      checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (2024-11-14부터 계속 거주)", scope: "REGIONAL_PRIORITY", status: "NOT_MET", unknownCause: null, reason: "2년 미만 거주이므로 해당지역 우선은 미충족이나, 신청 자격과 별개로 수도권 기타지역(METROPOLITAN_OTHER)에 해당합니다." });
    } else {
      checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (서울 2년 계속 거주)", scope: "REGIONAL_PRIORITY", status: "UNKNOWN", unknownCause: "USER_UNSURE", reason: "서울 계속 거주 시작일이 미확인(null)이므로 지역 그룹은 UNKNOWN입니다." });
    }
  }

  const hasNotAnswered = checks.some((c) => c.status === "NOT_ANSWERED");
  const reason = !fingerprintMatch ? "RULE_NOT_VERIFIED" : hasNotAnswered ? "MORE_INPUT_REQUIRED" : "PARTIAL_RULES";
  return {
    status: "NEEDS_REVIEW", reason, priorityGroup, rankGroup: "UNKNOWN", score: null,
    lawRuleSetKey, noticeRuleSetKey, referenceDate: refDate, checks,
    note: "첫 통합은 일부 조건(성년·거주·선택 주택형 통장)만 검증하며 무주택·당첨 이력 등은 미검증이므로 종합 status는 항상 NEEDS_REVIEW입니다.",
  };
}

function renderEligibilitySim(container) {
  const state = {
    sourceStatus: "ACTIVE",
    housingClass: "PRIVATE",
    fingerprint: "MATCH",
    birthState: "ADULT_BOUNDARY",
    residenceRegion: "SEOUL",
    seoulSince: "BEFORE_2024_11_13",
    overseas: "NO",
  };

  function paint() {
    const res = evaluateEligibilitySample(state);
    const activePath =
      state.sourceStatus !== "ACTIVE"
        ? "halt-source"
        : state.housingClass !== "PRIVATE"
          ? "halt-supply"
          : state.fingerprint !== "MATCH"
            ? "law-only"
            : "full-first";

    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="청약 자격 규칙 흐름도와 가상 시뮬레이터">
        <div class="viz-head">
          <div>
            <h2>자격 분석 규칙 흐름도 · 경계 사례 시뮬레이터</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>06_청약규칙.md</code> (경희궁 에피트 기준일 2026-11-13 사례) · <code>openapi-first-integration.yaml</code>
            </p>
          </div>
          <span class="badge warn">교육용 가상 시뮬레이션 · 실제 자격 판정 아님</span>
        </div>

        <div class="viz-canvas" aria-label="규칙 판정 분기 다이어그램">
          <svg class="viz-svg" viewBox="0 0 760 215" role="img" aria-labelledby="elig-svg-title elig-svg-desc">
            <title id="elig-svg-title">첫 통합 자격 분석 판정 흐름도</title>
            <desc id="elig-svg-desc">출처 상태, 민영 일반공급 여부, 공고 내용 지문 일치 여부를 순서대로 확인한 뒤 신청 자격과 지역 우선공급을 분리 판정하고 종합 NEEDS_REVIEW를 반환합니다.</desc>
            <defs>
              <marker id="arr-e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
              </marker>
            </defs>
            <g stroke="var(--line)" stroke-width="1.5" fill="none" style="color:var(--muted)">
              <line x1="125" y1="68" x2="165" y2="68" marker-end="url(#arr-e)"/>
              <line x1="295" y1="68" x2="335" y2="68" marker-end="url(#arr-e)"/>
              <line x1="465" y1="68" x2="505" y2="68" marker-end="url(#arr-e)"/>
              <line x1="230" y1="98" x2="230" y2="142" marker-end="url(#arr-e)"/>
              <line x1="400" y1="98" x2="400" y2="142" marker-end="url(#arr-e)"/>
              <line x1="570" y1="98" x2="570" y2="142" marker-end="url(#arr-e)"/>
            </g>
            <rect x="12" y="38" width="113" height="60" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
            <text x="68" y="63" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink)">분석 요청</text>
            <text x="68" y="81" text-anchor="middle" font-size="10.5" fill="var(--muted)">쿠키·공고·공급</text>

            <rect x="165" y="38" width="130" height="60" rx="6" fill="${activePath === "halt-source" ? "var(--red-soft)" : "var(--surface)"}" stroke="${activePath === "halt-source" ? "var(--red)" : "var(--accent)"}" stroke-width="1.8"/>
            <text x="230" y="62" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink)">1. 출처 상태</text>
            <text x="230" y="80" text-anchor="middle" font-size="10.5" fill="var(--muted)">ACTIVE인가?</text>
            <rect x="155" y="144" width="150" height="54" rx="6" fill="${activePath === "halt-source" ? "var(--red-soft)" : "var(--soft)"}" stroke="${activePath === "halt-source" ? "var(--red)" : "var(--line)"}" stroke-width="${activePath === "halt-source" ? "2" : "1.2"}"/>
            <text x="230" y="166" text-anchor="middle" font-size="11" font-weight="650" fill="var(--ink)">즉시 보류 (빈 checks)</text>
            <text x="230" y="183" text-anchor="middle" font-size="10" fill="var(--muted)">CANCELED / MISSING</text>

            <rect x="335" y="38" width="130" height="60" rx="6" fill="${activePath === "halt-supply" ? "var(--warn-soft)" : "var(--surface)"}" stroke="${activePath === "halt-supply" ? "var(--warn)" : activePath === "halt-source" ? "var(--line)" : "var(--accent)"}" stroke-width="1.8"/>
            <text x="400" y="62" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink)">2. 민영 일반?</text>
            <text x="400" y="80" text-anchor="middle" font-size="10.5" fill="var(--muted)">PRIVATE + GENERAL</text>
            <rect x="330" y="144" width="140" height="54" rx="6" fill="${activePath === "halt-supply" ? "var(--warn-soft)" : "var(--soft)"}" stroke="${activePath === "halt-supply" ? "var(--warn)" : "var(--line)"}" stroke-width="${activePath === "halt-supply" ? "2" : "1.2"}"/>
            <text x="400" y="166" text-anchor="middle" font-size="11" font-weight="650" fill="var(--ink)">미지원 보류</text>
            <text x="400" y="183" text-anchor="middle" font-size="10" fill="var(--muted)">UNSUPPORTED_SUPPLY</text>

            <rect x="505" y="38" width="130" height="60" rx="6" fill="${activePath === "law-only" ? "var(--warn-soft)" : activePath === "full-first" ? "var(--accent-soft)" : "var(--surface)"}" stroke="${activePath === "full-first" ? "var(--accent)" : activePath === "law-only" ? "var(--warn)" : "var(--line)"}" stroke-width="1.8"/>
            <text x="570" y="62" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink)">3. 공고 지문</text>
            <text x="570" y="80" text-anchor="middle" font-size="10.5" fill="var(--muted)">검증 지문 일치?</text>
            <rect x="495" y="144" width="150" height="54" rx="6" fill="${activePath === "law-only" ? "var(--warn-soft)" : "var(--soft)"}" stroke="${activePath === "law-only" ? "var(--warn)" : "var(--line)"}" stroke-width="${activePath === "law-only" ? "2" : "1.2"}"/>
            <text x="570" y="166" text-anchor="middle" font-size="11" font-weight="650" fill="var(--ink)">법령 공통만 평가</text>
            <text x="570" y="183" text-anchor="middle" font-size="10" fill="var(--muted)">noticeRuleSetKey: null</text>

            <rect x="655" y="38" width="95" height="160" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
            <text x="702" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">종합 결과</text>
            <text x="702" y="98" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--ink)">NEEDS_REVIEW</text>
            <text x="702" y="124" text-anchor="middle" font-size="10" fill="var(--muted)">신청 자격</text>
            <text x="702" y="140" text-anchor="middle" font-size="10" fill="var(--muted)">+ 지역 그룹</text>
            <text x="702" y="156" text-anchor="middle" font-size="10" fill="var(--muted)">+ 공식 근거</text>
            <line x1="635" y1="68" x2="655" y2="68" stroke="var(--accent)" stroke-width="1.5"/>
          </svg>
        </div>

        <div class="sim-grid" style="margin-top:16px;">
          <div class="sim-field">
            <label for="sim-source">공고 출처 상태 (source_status)</label>
            <select id="sim-source">
              <option value="ACTIVE" ${state.sourceStatus === "ACTIVE" ? "selected" : ""}>ACTIVE (정상 수집)</option>
              <option value="MISSING_UNCONFIRMED" ${state.sourceStatus === "MISSING_UNCONFIRMED" ? "selected" : ""}>MISSING_UNCONFIRMED (원천 누락)</option>
              <option value="CANCELED_CONFIRMED" ${state.sourceStatus === "CANCELED_CONFIRMED" ? "selected" : ""}>CANCELED_CONFIRMED (공식 취소)</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-class">주택 분류 (housing_classification)</label>
            <select id="sim-class">
              <option value="PRIVATE" ${state.housingClass === "PRIVATE" ? "selected" : ""}>PRIVATE (민영 · 코드 01)</option>
              <option value="NATIONAL" ${state.housingClass === "NATIONAL" ? "selected" : ""}>NATIONAL (국민 · 코드 03)</option>
              <option value="UNKNOWN" ${state.housingClass === "UNKNOWN" ? "selected" : ""}>UNKNOWN (미인식·누락)</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-fp">공고 내용 지문 (notice_fingerprint)</label>
            <select id="sim-fp">
              <option value="MATCH" ${state.fingerprint === "MATCH" ? "selected" : ""}>검증된 지문과 일치</option>
              <option value="CHANGED" ${state.fingerprint === "CHANGED" ? "selected" : ""}>정정공고 등으로 지문 변경됨</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-birth">생년월일 (공고일 2026-11-13 경계)</label>
            <select id="sim-birth">
              <option value="ADULT_BOUNDARY" ${state.birthState === "ADULT_BOUNDARY" ? "selected" : ""}>2007-11-13 출생 (만 19세 경계일)</option>
              <option value="MINOR_BOUNDARY" ${state.birthState === "MINOR_BOUNDARY" ? "selected" : ""}>2007-11-14 출생 (만 19세 미만)</option>
              <option value="OMITTED" ${state.birthState === "OMITTED" ? "selected" : ""}>키 생략 (미입력)</option>
              <option value="NULL" ${state.birthState === "NULL" ? "selected" : ""}>JSON null (잘 모르겠어요)</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-region">현재 거주 지역</label>
            <select id="sim-region">
              <option value="SEOUL" ${state.residenceRegion === "SEOUL" ? "selected" : ""}>서울특별시</option>
              <option value="GG_INCHEON" ${state.residenceRegion === "GG_INCHEON" ? "selected" : ""}>경기도 · 인천광역시</option>
              <option value="NON_METRO" ${state.residenceRegion === "NON_METRO" ? "selected" : ""}>수도권 외 지역</option>
              <option value="OMITTED" ${state.residenceRegion === "OMITTED" ? "selected" : ""}>미입력</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-since">서울 계속 거주 시작일</label>
            <select id="sim-since" ${state.residenceRegion !== "SEOUL" ? "disabled" : ""}>
              <option value="BEFORE_2024_11_13" ${state.seoulSince === "BEFORE_2024_11_13" ? "selected" : ""}>2024-11-13부터 (2년 경계일 포함)</option>
              <option value="AFTER_2024_11_14" ${state.seoulSince === "AFTER_2024_11_14" ? "selected" : ""}>2024-11-14부터 (2년 1일 부족)</option>
              <option value="NULL" ${state.seoulSince === "NULL" ? "selected" : ""}>시작일 null (미확인)</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-overseas">해외 체류 기준 초과 여부 (overseasStayExceeded)</label>
            <select id="sim-overseas" ${state.residenceRegion !== "SEOUL" ? "disabled" : ""}>
              <option value="NO" ${state.overseas === "NO" ? "selected" : ""}>NO (계속 국내 거주 확인)</option>
              <option value="YES" ${state.overseas === "YES" ? "selected" : ""}>YES (초과 — 예외 미검증 보류)</option>
              <option value="NULL" ${state.overseas === "NULL" ? "selected" : ""}>null (잘 모르겠어요)</option>
            </select>
          </div>
        </div>

        <div class="sim-result" aria-live="polite">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;">
            <span class="badge warn">종합 status: ${esc(res.status)}</span>
            <span class="badge role">reason: ${esc(res.reason)}</span>
            <span class="badge">priorityGroup: ${esc(res.priorityGroup)}</span>
            <span class="badge">rankGroup: ${esc(res.rankGroup)}</span>
            <span class="badge">score: null</span>
          </div>
          <p style="font-size:13px;color:var(--muted);margin-bottom:12px;">${esc(res.note)}</p>
          <div style="font-size:12px;font-family:var(--font-mono);color:var(--muted);margin-bottom:12px;">
            lawRuleSetKey: <strong>${esc(res.lawRuleSetKey ?? "null")}</strong> ·
            noticeRuleSetKey: <strong>${esc(res.noticeRuleSetKey ?? "null")}</strong>
          </div>
          ${
            res.checks.length === 0
              ? `<p class="muted" style="font-size:13px;">checks: [] (조건 평가 보류)</p>`
              : `<div>${res.checks
                  .map(
                    (c) => `
                  <div class="check-row">
                    <div>
                      <div style="font-weight:650;">${esc(c.label)} <span class="mono muted" style="font-size:11.5px;">(${esc(c.conditionCode)} · ${esc(c.scope)})</span></div>
                      <div class="muted" style="font-size:13px;margin-top:3px;">${esc(c.reason)}${c.unknownCause ? ` <span class="mono">[unknownCause: ${esc(c.unknownCause)}]</span>` : ""}</div>
                    </div>
                    <div>${statusBadgeHtml(c.status)}</div>
                  </div>`,
                  )
                  .join("")}</div>`
          }
        </div>
      </div>
    `;

    const bind = (id, key) => {
      const el = container.querySelector(id);
      if (el) el.addEventListener("change", () => { state[key] = el.value; paint(); });
    };
    bind("#sim-source", "sourceStatus");
    bind("#sim-class", "housingClass");
    bind("#sim-fp", "fingerprint");
    bind("#sim-birth", "birthState");
    bind("#sim-region", "residenceRegion");
    bind("#sim-since", "seoulSince");
    bind("#sim-overseas", "overseas");
  }
  paint();
}

// ============================================================
// 5. 문서 관계 추적도 (산출물/README.md flowchart 기반)
// ============================================================
const DOC_GRAPH_NODES = [
  { id: "service-plan", label: "01 서비스 기획서", sub: "왜·무엇을", x: 18, y: 24, w: 145, h: 58, role: "서비스 목적·대상·전체 사용자 흐름·유형별 범위 기준", section: null },
  { id: "mvp-spec", label: "04 MVP 기능 정의서", sub: "FR · AC · NFR", x: 205, y: 24, w: 155, h: 58, role: "FR-01~14, 첫 통합 AC-01~06, NFR-01~04 기준", section: "2-필수-기능-및-완료-기준-p0-목표" },
  { id: "eligibility-rules", label: "06 청약 규칙", sub: "판정 기준·경계", x: 410, y: 12, w: 145, h: 52, role: "신청 자격·지역 우선공급 분리, 규칙 집합 키·지문", section: "규칙-집합과-버전" },
  { id: "openapi-first", label: "첫 통합 OpenAPI", sub: "7개 API 계약", x: 410, y: 84, w: 145, h: 52, role: "요청·응답·오류 코드 원본 계약 (v0.4.0)", section: "op-analyzeGuestEligibility" },
  { id: "erd-schema", label: "02 ERD·스키마", sub: "저장 구조·제약", x: 205, y: 158, w: 155, h: 54, role: "7개 첫 통합 테이블, UQ·복합 FK, 수집 상태 전이", section: "2-테이블과-제약" },
  { id: "security", label: "03 보안 요구사항", sub: "쿠키·Origin·권한", x: 410, y: 158, w: 145, h: 54, role: "GUEST_DRAFT 쿠키·7일 만료·Origin 403·오류 정책", section: "2-첫-통합-임시-입력" },
  { id: "architecture", label: "05 아키텍처", sub: "패키지·흐름", x: 600, y: 84, w: 145, h: 58, role: "도메인별 계층형 모놀리스, 패키지 경계, 기술 스택", section: null },
  { id: "team-prep", label: "3단계 개발 준비", sub: "작업 분리·테스트", x: 600, y: 158, w: 145, h: 54, role: "C안 작업 분리, 도메인 조회 계약, 5인 일정", section: null },
];

function renderDocGraph(container) {
  let selected = DOC_GRAPH_NODES[1];
  function paint() {
    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="설계문서 관계 추적도">
        <div class="viz-head">
          <div>
            <h2>설계문서 관계 추적도</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>산출물/README.md</code> · 노드를 클릭하면 문서 역할과 이동 링크가 표시됩니다.
            </p>
          </div>
          <span class="badge ok">클릭 가능한 인터랙티브 도식</span>
        </div>
        <div class="viz-canvas">
          <svg class="viz-svg" viewBox="0 0 764 230" role="group" aria-labelledby="dg-title dg-desc">
            <title id="dg-title">마이청약 설계문서 간 참조 관계</title>
            <desc id="dg-desc">01 서비스 기획서에서 04 MVP 기능 정의서로, 이어서 06 청약 규칙과 첫 통합 OpenAPI로 연결되며, OpenAPI에서 02 ERD와 03 보안으로, 최종적으로 05 아키텍처와 3단계 개발 준비로 이어집니다.</desc>
            <defs>
              <marker id="arr-dg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
              </marker>
            </defs>
            <g stroke="var(--line)" stroke-width="1.6" fill="none" style="color:var(--muted)">
              <line x1="163" y1="53" x2="205" y2="53" marker-end="url(#arr-dg)"/>
              <path d="M 360 44 L 410 38" marker-end="url(#arr-dg)"/>
              <path d="M 360 66 L 410 108" marker-end="url(#arr-dg)"/>
              <path d="M 410 120 L 340 158" marker-end="url(#arr-dg)"/>
              <line x1="482" y1="136" x2="482" y2="158" marker-end="url(#arr-dg)"/>
              <path d="M 555 38 L 600 102" marker-end="url(#arr-dg)"/>
              <line x1="555" y1="110" x2="600" y2="110" marker-end="url(#arr-dg)"/>
              <path d="M 555 182 L 600 126" marker-end="url(#arr-dg)"/>
              <line x1="672" y1="142" x2="672" y2="158" marker-end="url(#arr-dg)"/>
            </g>
            ${DOC_GRAPH_NODES.map((n) => {
              const active = selected.id === n.id;
              return `
                <g class="viz-node" data-doc-node="${n.id}" tabindex="0" role="button">
                  <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="6"
                    fill="${active ? "var(--accent-soft)" : "var(--surface)"}"
                    stroke="${active ? "var(--accent)" : "var(--line)"}"
                    stroke-width="${active ? "2.2" : "1.4"}"/>
                  <text x="${n.x + n.w / 2}" y="${n.y + 24}" text-anchor="middle" font-size="12" font-weight="650" fill="${active ? "var(--accent)" : "var(--ink)"}">${esc(n.label)}</text>
                  <text x="${n.x + n.w / 2}" y="${n.y + 42}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${esc(n.sub)}</text>
                </g>`;
            }).join("")}
          </svg>
        </div>
        <div class="viz-detail" aria-live="polite">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div>
              <strong>${esc(selected.label)}</strong>
              <span class="muted" style="margin-left:8px;">${esc(selected.role)}</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="btn sm primary" href="${buildDocHref(selected.id, "beginner")}">초보자 모드 열기</a>
              ${selected.section ? `<a class="btn sm" href="${buildDocHref(selected.id, "original", selected.section)}">원본 핵심 섹션 ${ICONS.arrowRight}</a>` : ""}
            </div>
          </div>
        </div>
      </div>
    `;
    container.querySelectorAll("[data-doc-node]").forEach((el) => {
      const pick = () => {
        const found = DOC_GRAPH_NODES.find((x) => x.id === el.dataset.docNode);
        if (found) { selected = found; paint(); }
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
  }
  paint();
}

// ============================================================
// 6. API 요청/응답 로컬 시뮬레이터 (openapi-first-integration.yaml 7개 작업)
// ============================================================
const API_OPS = [
  {
    id: "listAnnouncements", method: "GET", path: "/api/v1/announcements?region=SEOUL&page=0&size=20",
    reqs: "FR-04·13, AC-01·06",
    scenarios: [
      {
        label: "200 OK (정상 목록)", status: "200 OK", ok: true,
        reqHeaders: "Accept: application/json",
        reqBody: null,
        resHeaders: "Content-Type: application/json",
        resBody: `{ "items": [ { "id": "1024", "title": "(가상) 경희궁 에피트", "region": "SEOUL", "noticeDate": "2026-11-13", "officialUrl": "https://example.org/notices/1024", "supplyTypes": ["GENERAL", "FIRST_TIME_BUYER"], "sourceStatus": "ACTIVE" } ], "page": 0, "size": 20, "totalElements": 1 }`,
        explain: "확인된 취소(CANCELED_CONFIRMED) 공고는 목록에서 제외되며 noticeDate DESC NULLS LAST, id DESC 순으로 정렬됩니다.",
      },
      {
        label: "400 INVALID_REQUEST (미등록 파라미터)", status: "400 Bad Request", ok: false,
        reqHeaders: "GET /api/v1/announcements?budgetMax=900000000",
        reqBody: null,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "INVALID_REQUEST", "message": "허용되지 않은 조회 파라미터가 포함되어 있습니다." }`,
        explain: "x-unknown-query-parameters: reject 정책에 따라 region, page, size 외 쿼리 키는 400으로 거절합니다.",
      },
    ],
  },
  {
    id: "getAnnouncement", method: "GET", path: "/api/v1/announcements/1024",
    reqs: "FR-04·13, AC-01·06 (대표 예제)",
    scenarios: [
      {
        label: "200 OK (공고 상세 + 수량·일정)", status: "200 OK", ok: true,
        reqHeaders: "Accept: application/json",
        reqBody: null,
        resHeaders: "Content-Type: application/json",
        resBody: `{ "id": "1024", "title": "(가상) 경희궁 에피트", "region": "SEOUL", "sourceStatus": "ACTIVE", "supplyTypes": ["GENERAL"], "updatedAt": "2026-12-04T09:00:00Z", "supplies": [{ "id": "2050", "type": "GENERAL" }], "complexes": [{ "id": "301", "housingModels": [{ "id": "501", "name": "059A", "exclusiveAreaM2": 59.96, "topPriceWon": 625000000, "supplyQuantities": [{ "supplyId": "2050", "householdCount": 24, "status": "CONFIRMED" }] }] }], "schedules": [{ "id": "8801", "supplyId": "2050", "type": "PRIORITY_1_RECEIPT", "startsOn": "2026-11-23", "area": "LOCAL" }], "missingFields": [] }`,
        explain: "목록의 supplyTypes와 상세 supplies가 일치하며, 주택형별 수량의 CONFIRMED(0 이상)와 SOURCE_EMPTY·UNVERIFIED_MAPPING(null)을 구분합니다.",
      },
      {
        label: "404 RESOURCE_NOT_FOUND", status: "404 Not Found", ok: false,
        reqHeaders: "GET /api/v1/announcements/999999",
        reqBody: null,
        resHeaders: "Content-Type: application/json",
        resBody: `{ "code": "RESOURCE_NOT_FOUND", "message": "공고를 찾을 수 없습니다." }`,
        explain: "유효한 ResourceId 형식이나 DB에 존재하지 않는 ID일 때 404를 반환합니다(BIGINT 범위 초과는 400).",
      },
    ],
  },
  {
    id: "createGuestDraft", method: "POST", path: "/api/v1/guest/draft",
    reqs: "FR-02, AC-02·05",
    scenarios: [
      {
        label: "201 Created (최초 저장 + 쿠키 발행)", status: "201 Created", ok: true,
        reqHeaders: "Origin: https://app.example.org\nContent-Type: application/json",
        reqBody: `{ "birthDate": "1999-04-20", "residence": { "current": { "sidoCode": "41", "sigunguCode": "41111" }, "continuousSince": [{ "level": "SIDO", "regionCode": "41", "since": "2018-03-02" }, { "level": "HOUSING_AREA", "regionCode": "41110", "since": null }], "overseasStayExceeded": "NO" } }`,
        resHeaders: "Set-Cookie: mycheongyak_draft=<opaque>; HttpOnly; Secure; SameSite=Lax; Path=/api/v1\nCache-Control: no-store",
        resBody: `{ "answers": { "birthDate": "1999-04-20", "residence": { "...": "키 생략과 null 보존" } }, "expiresAt": "2026-12-11T15:00:00Z" }`,
        explain: "최초 저장 시각 + 7일로 expiresAt을 고정하고 쿠키를 발행합니다. DB에는 토큰 해시만 저장합니다.",
      },
      {
        label: "403 REQUEST_ORIGIN_REJECTED", status: "403 Forbidden", ok: false,
        reqHeaders: "Origin: https://evil.example.net",
        reqBody: `{ "birthDate": "1999-04-20" }`,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "REQUEST_ORIGIN_REJECTED", "message": "허용되지 않은 요청 출처입니다." }`,
        explain: "Origin 헤더가 서버 허용 출처와 다르거나 누락·'null'이면 CSRF 방어를 위해 403을 반환합니다.",
      },
      {
        label: "409 GUEST_DRAFT_EXISTS", status: "409 Conflict", ok: false,
        reqHeaders: "Origin: https://app.example.org\nCookie: mycheongyak_draft=<valid>",
        reqBody: `{ "birthDate": "1999-04-20" }`,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "GUEST_DRAFT_EXISTS", "message": "이 브라우저에 유효한 초안이 있습니다." }`,
        explain: "이미 유효한 쿠키가 있을 때 POST를 다시 보내면 409를 반환하며 수정은 PUT을 사용합니다.",
      },
    ],
  },
  {
    id: "getGuestDraft", method: "GET", path: "/api/v1/guest/draft",
    reqs: "FR-02, AC-05",
    scenarios: [
      {
        label: "200 OK (같은 브라우저 복원)", status: "200 OK", ok: true,
        reqHeaders: "Cookie: mycheongyak_draft=<valid>",
        reqBody: null,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "answers": { "birthDate": "1999-04-20" }, "expiresAt": "2026-12-11T15:00:00Z" }`,
        explain: "유효 쿠키로 저장된 답변을 복원합니다. 조회해도 expiresAt은 연장되지 않습니다.",
      },
      {
        label: "404 GUEST_DRAFT_NOT_FOUND (만료·타 브라우저)", status: "404 Not Found", ok: false,
        reqHeaders: "Cookie: (없음 또는 만료)",
        reqBody: null,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "GUEST_DRAFT_NOT_FOUND", "message": "임시 입력을 찾을 수 없습니다." }`,
        explain: "서버 시각이 expiresAt 이상이거나 다른 브라우저에서 호출하면 404로 차단합니다.",
      },
    ],
  },
  {
    id: "replaceGuestDraft", method: "PUT", path: "/api/v1/guest/draft",
    reqs: "FR-02, AC-02·03·05",
    scenarios: [
      {
        label: "200 OK (전체 교체 · 만료 유지)", status: "200 OK", ok: true,
        reqHeaders: "Origin: https://app.example.org\nCookie: mycheongyak_draft=<valid>",
        reqBody: `{ "birthDate": "2007-11-13", "subscriptionAccount": { "type": "HOUSING_SUBSCRIPTION_SAVINGS", "qualifyingJoinedOn": "2024-01-01", "recognizedAmountWon": 3000000 } }`,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "answers": { "birthDate": "2007-11-13", "subscriptionAccount": { "...": "갱신됨" } }, "expiresAt": "2026-12-11T15:00:00Z" }`,
        explain: "전체 입력을 교체하지만 최초 expiresAt은 그대로 유지하며 Set-Cookie를 재발행하지 않습니다.",
      },
    ],
  },
  {
    id: "deleteGuestDraft", method: "DELETE", path: "/api/v1/guest/draft",
    reqs: "FR-02, AC-05",
    scenarios: [
      {
        label: "204 No Content (만료·누락이어도 204)", status: "204 No Content", ok: true,
        reqHeaders: "Origin: https://app.example.org",
        reqBody: null,
        resHeaders: "Set-Cookie: mycheongyak_draft=; Max-Age=0; Path=/api/v1\nCache-Control: no-store",
        resBody: "(본문 없음)",
        explain: "유효 쿠키의 서버 행을 즉시 파기하고 쿠키를 만료시킵니다. 쿠키가 없거나 이미 만료여도 멱등하게 204를 반환합니다.",
      },
    ],
  },
  {
    id: "analyzeGuestEligibility", method: "POST", path: "/api/v1/announcements/1024/supplies/2050/eligibility?housingModelId=501",
    reqs: "FR-02·05·13, AC-02~05",
    scenarios: [
      {
        label: "200 OK (조건별 결과 + NEEDS_REVIEW)", status: "200 OK", ok: true,
        reqHeaders: "Origin: https://app.example.org\nCookie: mycheongyak_draft=<valid>",
        reqBody: "(본문 없음 — 저장된 비회원 답변으로 계산)",
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "announcementId": "1024", "supplyId": "2050", "housingModelId": "501", "receiptRouteScheduleIds": ["8801"], "referenceDate": "2026-11-13", "status": "NEEDS_REVIEW", "reason": "PARTIAL_RULES", "announcementRevision": 1, "lawRuleSetKey": "LAW:HSR:MOLIT-1592:PRIVATE_GENERAL", "noticeRuleSetKey": null, "rankGroup": "UNKNOWN", "priorityGroup": "METROPOLITAN_OTHER", "score": null, "checks": [{ "conditionCode": "MINIMUM_ADULT_AGE", "scope": "APPLICATION", "status": "MET", "unknownCause": null }] }`,
        explain: "저장된 최신 답변과 공고 리비전으로 순수 계산하며 종합 status는 항상 NEEDS_REVIEW입니다.",
      },
      {
        label: "404 GUEST_DRAFT_NOT_FOUND (쿠키 먼저 검사)", status: "404 Not Found", ok: false,
        reqHeaders: "Origin: https://app.example.org\nCookie: (만료됨)",
        reqBody: null,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "GUEST_DRAFT_NOT_FOUND", "message": "임시 입력을 찾을 수 없습니다." }`,
        explain: "공고·공급 존재 확인보다 임시 쿠키 유효성 검사를 먼저 실행하므로 만료 시 GUEST_DRAFT_NOT_FOUND가 우선합니다.",
      },
      {
        label: "429 RATE_LIMITED (요청량 초과)", status: "429 Too Many Requests", ok: false,
        reqHeaders: "Origin: https://app.example.org\nCookie: mycheongyak_draft=<valid>",
        reqBody: null,
        resHeaders: "Retry-After: 30\nCache-Control: no-store",
        resBody: `{ "code": "RATE_LIMITED", "message": "요청이 너무 많습니다. 잠시 후 다시 시도하세요." }`,
        explain: "저장·복원·분석의 과도한 호출을 제한하며 Retry-After 헤더로 재시도 대기 초를 알립니다.",
      },
    ],
  },
];

function renderApiSim(container) {
  let opIdx = 6; // analyzeGuestEligibility default
  let scIdx = 0;

  function paint() {
    const op = API_OPS[opIdx];
    const sc = op.scenarios[scIdx] || op.scenarios[0];

    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="첫 통합 7개 API 요청 및 응답 로컬 시뮬레이터">
        <div class="viz-head">
          <div>
            <h2>첫 통합 7개 API 요청·응답 로컬 시뮬레이터</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>openapi-first-integration.yaml (v0.4.0)</code> · 실제 서버에 네트워크 요청을 보내지 않는 로컬 계약 체험기입니다.
            </p>
          </div>
          <span class="badge warn">로컬 시뮬레이션 · 실제 서버 요청 없음</span>
        </div>

        <div class="viz-controls">
          ${API_OPS.map(
            (o, i) =>
              `<button type="button" class="chip" data-api-op="${i}" aria-pressed="${i === opIdx}"><span class="mono">${o.method}</span> ${esc(o.id)}</button>`,
          ).join("")}
        </div>

        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;background:var(--bg);border:1px solid var(--line);border-radius:4px;margin-bottom:12px;">
          <span class="http-method ${op.method}">${op.method}</span>
          <code style="font-weight:650;word-break:break-all;">${esc(op.path)}</code>
          <span class="badge role">${esc(op.reqs)}</span>
        </div>

        <div class="viz-controls">
          ${op.scenarios
            .map(
              (s, i) =>
                `<button type="button" class="btn sm ${i === scIdx ? "primary" : ""}" data-api-sc="${i}">${esc(s.label)}</button>`,
            )
            .join("")}
        </div>

        <div class="sim-grid">
          <div style="padding:12px;background:var(--bg);border:1px solid var(--line);border-radius:4px;">
            <div class="mono muted" style="font-size:11px;margin-bottom:6px;">REQUEST (가상 샘플)</div>
            <pre style="margin:0;white-space:pre-wrap;font-size:12px;font-family:var(--font-mono);color:var(--ink);">${esc(sc.reqHeaders)}${sc.reqBody ? `\n\n${esc(sc.reqBody)}` : ""}</pre>
          </div>
          <div style="padding:12px;background:var(--bg);border:1px solid ${sc.ok ? "var(--accent)" : "var(--red)"};border-radius:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="mono muted" style="font-size:11px;">RESPONSE</span>
              <span class="badge ${sc.ok ? "ok" : "danger"}">${esc(sc.status)}</span>
            </div>
            <pre style="margin:0;white-space:pre-wrap;font-size:12px;font-family:var(--font-mono);color:var(--ink);">${esc(sc.resHeaders)}\n\n${esc(sc.resBody)}</pre>
          </div>
        </div>

        <div class="viz-detail" aria-live="polite" style="border-left-color:${sc.ok ? "var(--accent)" : "var(--red)"}">
          <strong>계약 핵심 포인트:</strong> ${esc(sc.explain)}
          <div style="margin-top:8px;">
            <a class="text-link" href="${buildDocHref("openapi-first", "original", `op-${op.id}`)}">OpenAPI 원본 명세 보기 ${ICONS.arrowRight}</a>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-api-op]").forEach((btn) => {
      btn.addEventListener("click", () => {
        opIdx = Number(btn.dataset.apiOp);
        scIdx = 0;
        paint();
      });
    });
    container.querySelectorAll("[data-api-sc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scIdx = Number(btn.dataset.apiSc);
        paint();
      });
    });
  }
  paint();
}

function mountVisual(container, visualId) {
  if (!container) return;
  if (visualId === "arch-diagram") renderArchDiagram(container);
  else if (visualId === "erd-explorer") renderErdExplorer(container);
  else if (visualId === "seq-player") renderSeqPlayer(container);
  else if (visualId === "eligibility-sim") renderEligibilitySim(container);
  else if (visualId === "doc-graph") renderDocGraph(container);
  else if (visualId === "api-sim") renderApiSim(container);
}


// --- app.js ---




const DATA = window.__PORTAL_DATA__;

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getDocById(id) {
  return DATA.documents.find((d) => d.id === id);
}

function getFeatureById(id) {
  return DATA.features.find((f) => f.id === id);
}

function importanceBadgeClass(imp) {
  if (imp === "필수") return "essential";
  if (imp === "업무별") return "role";
  if (imp === "심화") return "deep";
  return "";
}

// ============================================================
// Theme Management (light / dark / system)
// ============================================================
let themeTransitioning = false;
function toggleTheme(event) {
  if (themeTransitioning) return;
  const root = document.documentElement;
  const next = root.classList.contains("dark") ? "light" : "dark";
  const change = () => {
    window.__tabTheme.set(next);
    updateState((s) => ({ ...s, theme: next }));
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { change(); return; }
  const rect = event.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty("--theme-transition-x", x + "px");
  root.style.setProperty("--theme-transition-y", y + "px");
  root.style.setProperty("--theme-transition-radius", radius + "px");
  root.dataset.themeTransition = next;
  themeTransitioning = true;
  const transition = document.startViewTransition(change);
  transition.finished.finally(() => {
    themeTransitioning = false;
    delete root.dataset.themeTransition;
    root.style.removeProperty("--theme-transition-x");
    root.style.removeProperty("--theme-transition-y");
    root.style.removeProperty("--theme-transition-radius");
  }).catch(() => {});
}

// ============================================================
// Glossary Inline Highlighter & Popover
// ============================================================
let activePopover = null;
let activePopoverAnchor = null;
let popoverFrame = 0;

function closePopover() {
  if (popoverFrame) cancelAnimationFrame(popoverFrame);
  popoverFrame = 0;
  if (activePopover) activePopover.remove();
  activePopover = null;
  activePopoverAnchor = null;
}

function positionGlossaryPopover() {
  const pop = activePopover;
  const anchor = activePopoverAnchor;
  if (!pop || !anchor) return;
  if (!anchor.isConnected) { closePopover(); return; }
  const rect = anchor.getBoundingClientRect();
  const gap = 8;
  const margin = 16;
  const topLimit = Math.max(margin, document.querySelector(".site-header")?.getBoundingClientRect().bottom || 0);
  const bottomLimit = window.innerHeight - margin;
  if (rect.bottom <= topLimit || rect.top >= bottomLimit || rect.right <= 0 || rect.left >= window.innerWidth) {
    pop.style.visibility = "hidden";
    return;
  }
  pop.style.visibility = "visible";
  const below = Math.max(0, bottomLimit - rect.bottom - gap);
  const above = Math.max(0, rect.top - gap - topLimit);
  // Measure the natural height even if a previous placement constrained it.
  const naturalHeight = pop.scrollHeight + pop.offsetHeight - pop.clientHeight;
  const placeBelow = naturalHeight <= below || below >= above;
  pop.style.maxHeight = Math.max(0, placeBelow ? below : above) + "px";
  const popRect = pop.getBoundingClientRect();
  const top = placeBelow ? rect.bottom + gap : rect.top - gap - popRect.height;
  const left = Math.min(Math.max(margin, rect.left), Math.max(margin, window.innerWidth - popRect.width - margin));
  pop.style.top = top + "px";
  pop.style.left = left + "px";
}

function schedulePopoverPosition() {
  if (!activePopover || popoverFrame) return;
  popoverFrame = requestAnimationFrame(() => {
    popoverFrame = 0;
    positionGlossaryPopover();
  });
}

window.addEventListener("scroll", schedulePopoverPosition, { capture: true, passive: true });
window.addEventListener("resize", schedulePopoverPosition);
window.visualViewport?.addEventListener("resize", schedulePopoverPosition);
window.visualViewport?.addEventListener("scroll", schedulePopoverPosition);

function openGlossaryPopover(termId, anchorEl) {
  closePopover();
  const item = DATA.glossary.find((g) => g.id === termId);
  if (!item) return;

  const pop = document.createElement("div");
  pop.className = "glossary-popover";
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", `${item.term} 용어 설명`);
  pop.innerHTML = `
    <div class="glossary-popover-head">
      <div>
        <div class="glossary-popover-title">${esc(item.term)}</div>
        ${item.en ? `<div class="glossary-popover-en">${esc(item.en)}</div>` : ""}
      </div>
      <button type="button" class="icon-btn" data-close-pop aria-label="용어 설명 닫기">${ICONS.x}</button>
    </div>
    <p>${esc(item.simple)}</p>
    ${item.example ? `<div class="glossary-popover-example"><strong>마이청약 예시:</strong> ${esc(item.example)}</div>` : ""}
    ${
      item.sourceDocId
        ? `<div style="margin-top:8px;font-size:12px;"><a class="text-link" href="${buildDocHref(item.sourceDocId, "original", item.sourceAnchor || null)}">원본 출처 보기 ${ICONS.arrowRight}</a></div>`
        : ""
    }
  `;
  document.body.appendChild(pop);
  activePopover = pop;

  activePopoverAnchor = anchorEl;
  positionGlossaryPopover();

  pop.querySelector("[data-close-pop]").addEventListener("click", () => {
    closePopover();
    anchorEl.focus();
  });
}

function linkGlossaryTerms(text) {
  let html = esc(text);
  // Match {{termId|표시텍스트}} markers safely
  html = html.replace(/\{\{([a-z0-9-]+)\|([^}]+)\}\}/gi, (_, id, label) => {
    return `<button type="button" class="term-btn" data-term="${esc(id)}">${label}</button>`;
  });
  return html;
}

// ============================================================
// Code Copy (with offline/insecure-context fallback)
// ============================================================
function handleCodeCopy(btn) {
  const block = btn.closest(".code-block");
  if (!block) return;
  const codeEl = block.querySelector("pre code");
  if (!codeEl) return;
  const text = codeEl.textContent || "";

  const setStatus = (msg) => {
    const old = btn.innerHTML;
    btn.textContent = msg;
    setTimeout(() => {
      btn.innerHTML = old;
    }, 1800);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => setStatus("복사됨"))
      .catch(() => fallbackCopy(text, setStatus));
  } else {
    fallbackCopy(text, setStatus);
  }
}

function fallbackCopy(text, setStatus) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (ok) {
      setStatus("복사됨");
      return;
    }
  } catch {
    // ignore
  }
  window.prompt("브라우저 복사 권한이 제한되어 있습니다. 아래 코드를 직접 복사하세요(Ctrl+C):", text);
  setStatus("수동 복사 안내");
}

// ============================================================
// Global Search Modal
// ============================================================
let searchOpen = false;
let searchQuery = "";

function buildSearchHits(q) {
  const term = q.trim().toLowerCase();
  if (!term) {
    return DATA.documents
      .filter((d) => d.importance === "필수")
      .map((d) => ({
        kind: "필수 문서",
        title: d.title,
        sub: `${d.path} · ${d.summary}`,
        href: buildDocHref(d.id, "beginner"),
      }));
  }

  const hits = [];
  for (const d of DATA.documents) {
    const hay = [d.title, d.path, d.summary, d.category, d.importance, ...(d.sections || []), d.searchText || ""]
      .join(" ")
      .toLowerCase();
    if (hay.includes(term)) {
      const matchedSection = (d.toc || []).find((t) => t.text.toLowerCase().includes(term));
      hits.push({
        kind: `문서 · ${d.importance}`,
        title: d.title,
        sub: matchedSection
          ? `섹션 일치: ${matchedSection.text} (${d.path})`
          : `${d.path} · ${d.summary}`,
        href: matchedSection
          ? buildDocHref(d.id, d.originalRestricted ? "beginner" : "original", matchedSection.id)
          : buildDocHref(d.id, "beginner"),
      });
    }
  }
  for (const f of DATA.features) {
    const hay = [f.title, f.summary, ...(f.requirements || [])].join(" ").toLowerCase();
    if (hay.includes(term)) {
      hits.push({
        kind: "담당 기능",
        title: f.title,
        sub: `${(f.requirements || []).join(", ")} · ${f.summary}`,
        href: `#/features/${f.id}`,
      });
    }
  }
  for (const g of DATA.glossary) {
    const hay = [g.term, g.en || "", g.simple, g.example || ""].join(" ").toLowerCase();
    if (hay.includes(term)) {
      hits.push({
        kind: "용어",
        title: g.en ? `${g.term} (${g.en})` : g.term,
        sub: g.simple,
        href: `#/glossary#${g.id}`,
      });
    }
  }
  return hits.slice(0, 20);
}

function renderSearchModal() {
  if (!searchOpen) return "";
  const hits = buildSearchHits(searchQuery);
  return `
    <div class="modal-backdrop" id="search-modal" role="dialog" aria-modal="true" aria-label="설계문서 통합 검색">
      <div class="modal-card">
        <div class="modal-search-row">
          ${ICONS.search}
          <input id="global-search-input" type="search" value="${esc(searchQuery)}"
            placeholder="문서 제목, FR/AC, API operationId, 테이블명, 오류 코드 검색..."
            aria-label="검색어 입력" />
          <button type="button" class="icon-btn" id="close-search-btn" aria-label="검색 닫기">${ICONS.x}</button>
        </div>
        <div class="modal-results">
          ${
            hits.length === 0
              ? `<p class="muted" style="padding:20px;text-align:center;font-size:13.5px;">일치하는 문서·기능·용어가 없습니다.</p>`
              : hits
                  .map(
                    (h) => `
                  <a class="search-hit" href="${h.href}" data-search-pick>
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span class="badge">${esc(h.kind)}</span>
                      <span class="search-hit-title">${esc(h.title)}</span>
                    </div>
                    <div class="search-hit-sub">${esc(h.sub)}</div>
                  </a>`,
                  )
                  .join("")
          }
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// Header & Footer
// ============================================================
let mobileMenuOpen = false;

function renderHeader(route) {
  const nav = [
    { href: "#/start", label: "처음부터", match: "/start" },
    { href: "#/docs", label: "설계문서", match: "/docs" },
    { href: "#/features", label: "담당 기능", match: "/features" },
    { href: "#/visuals", label: "시각화", match: "/visuals" },
    { href: "#/glossary", label: "용어", match: "/glossary" },
  ];

  return `
    <header class="site-header">
      <div class="header-inner">
        <a class="blog-home-link" href="${location.protocol === "file:" ? "https://1wxxk.com/" : "/"}" aria-label="1wxxk 블로그 홈" title="1wxxk 블로그 홈"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M5 12h14"/></svg><span>1wxxk</span></a>
        <a class="brand" href="#/">
          <span class="brand-mark" aria-hidden="true">MC</span>
          <span>마이청약 설계 포털</span>
          <span class="brand-sub" aria-hidden="true">${DATA.buildMode === "public" ? "공개본" : "팀용"} · ${esc(DATA.sourceHeadShort)}</span>
        </a>
        <nav class="main-nav ${mobileMenuOpen ? "is-open" : ""}" id="main-nav" aria-label="주 메뉴">
          ${nav
            .map(
              (n) =>
                `<a href="${n.href}" ${route.path.startsWith(n.match) ? 'aria-current="page"' : ""}>${n.label}</a>`,
            )
            .join("")}
        </nav>
        <div class="header-actions">
          <button type="button" class="search-trigger" id="open-search-btn" aria-label="검색">
            ${ICONS.search}
            <span class="search-label">검색</span>
            <span class="kbd" aria-hidden="true">/</span>
          </button>
          <button type="button" class="icon-btn theme-toggle" id="theme-toggle-btn" aria-label="밝은 모드와 어두운 모드 전환" title="밝은 모드와 어두운 모드 전환">
            ${ICONS.sun.replace("<svg", '<svg class="sun"').replace('width="16" height="16"', 'width="18" height="18"')}
            ${ICONS.moon.replace("<svg", '<svg class="moon"').replace('width="16" height="16"', 'width="18" height="18"')}
          </button>
          <button type="button" class="icon-btn menu-toggle" id="menu-toggle-btn"
            aria-controls="main-nav" aria-expanded="${mobileMenuOpen ? "true" : "false"}"
            aria-label="${mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}">
            ${mobileMenuOpen ? ICONS.x : ICONS.menu}
          </button>
        </div>
      </div>
    </header>
  `;
}

function renderFooter() {
  const persist = isPersistent();
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <strong>마이청약 시각적 설계문서 포털</strong> · 원본 <code>${esc(DATA.sourceRef)}@${esc(DATA.sourceHeadShort)}</code> (${esc(DATA.generatedAt)}) · ${DATA.buildMode === "public" ? "공개용 빌드(개인정보·내부 링크 제외)" : "팀원용 오프라인 호환 빌드"}
          <div style="margin-top:4px;">
            이 포털은 정적 교육·참조 도구이며 실제 청약 자격을 판정하지 않습니다. 폰트: Pretendard &amp; JetBrains Mono (SIL OFL 1.1) · 코드 테마: One Dark Vivid (ISC).
          </div>
          ${
            !persist
              ? `<div style="margin-top:4px;color:var(--warn);">현재 브라우저가 로컬 저장소를 제한해 세션 내 임시 저장으로 동작 중입니다. 아래 내보내기로 학습 기록을 백업할 수 있습니다.</div>`
              : ""
          }
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn sm" id="export-progress-btn">${ICONS.download} 학습 기록 내보내기</button>
          <label class="btn sm" style="cursor:pointer;">
            ${ICONS.upload} 가져오기
            <input type="file" id="import-progress-input" accept="application/json" class="sr-only" />
          </label>
        </div>
      </div>
    </footer>
  `;
}

// ============================================================
// Views
// ============================================================
function renderHome() {
  const st = getState();
  const essentialDocs = DATA.documents.filter((d) => d.importance === "필수");
  const readEssential = essentialDocs.filter((d) => st.readDocs[d.id]).length;
  const pct = essentialDocs.length ? Math.round((readEssential / essentialDocs.length) * 100) : 0;

  return `
    <div class="wrap page-body" style="padding-top:0;">
      <section class="home-hero">
        <div class="eyebrow">KT cloud TECH UP 1팀 · 백엔드 설계문서 포털</div>
        <h1>마이청약 설계문서를<br/>그림과 업무 순서로 이해하기</h1>
        <p class="lead">
          무엇을 만드는지, 어떤 문서가 기준인지, 내 담당 기능을 시작하려면 어느 섹션을 읽어야 하는지 한곳에 정리했습니다.
          모든 설명은 실제 <code>origin/develop</code> 설계문서와 연결되어 있습니다.
        </p>
        <div class="home-meta-strip">
          <span class="progress-pill">
            <span>필수 문서 읽기 <strong>${readEssential}/${essentialDocs.length}</strong></span>
            <span class="progress-bar-mini" aria-hidden="true"><span style="width:${pct}%"></span></span>
          </span>
          <span>정본 문서 ${DATA.documents.length}건 · 첫 통합 API 7개</span>
          ${
            st.lastLocation && st.lastLocation !== "#/" && st.lastLocation.startsWith("#/")
              ? `<a class="text-link" href="${esc(st.lastLocation)}">마지막 위치 이어보기 ${ICONS.arrowRight}</a>`
              : ""
          }
        </div>
      </section>

      <section aria-label="핵심 진입 경로" class="entry-grid">
        <a class="entry-card" href="#/start">
          <div class="entry-num"><span>01 · 온보딩</span><span>약 15~20분(추정)</span></div>
          <h2>처음부터 이해하기</h2>
          <p>서비스가 푸는 문제부터 서버 요청 흐름, 설계문서 관계도, 전원 필수 문서 순서까지 차근차근 따라갑니다.</p>
          <span class="entry-cta">시작 가이드 열기 ${ICONS.arrowRight}</span>
        </a>

        <a class="entry-card" href="#/docs">
          <div class="entry-num"><span>02 · 통합 뷰어</span><span>${DATA.documents.length}건 수록</span></div>
          <h2>설계문서 찾아보기</h2>
          <p>필수·업무별·심화·참고로 정리된 모든 설계문서를 초보자 모드와 원본 문서 모드로 번갈아 읽고 검색합니다.</p>
          <span class="entry-cta">문서 목록 보기 ${ICONS.arrowRight}</span>
        </a>

        <a class="entry-card" href="#/features">
          <div class="entry-num"><span>03 · 실무 착수</span><span>${DATA.features.length}개 영역</span></div>
          <h2>내 담당 기능 개발하기</h2>
          <p>공고 수집·목록 API·비회원 임시 입력·자격 분석 중 맡은 기능을 고르면 필요한 원본 섹션과 테스트 체크리스트를 연결합니다.</p>
          <span class="entry-cta">담당 기능 선택 ${ICONS.arrowRight}</span>
        </a>
      </section>

      <section class="home-section">
        <div class="section-head">
          <h2>현재 구현 상태 안내</h2>
          <a class="text-link" href="${buildDocHref("deliverables-readme", "beginner")}">산출물 전체 현황 ${ICONS.arrowRight}</a>
        </div>
        <div class="callout">
          <div class="callout-title">${ICONS.alert} 설계 문서 기준 포털 · 서비스 코드 미생성 상태</div>
          <p>
            현재 원본 저장소(<code>origin/develop@${esc(DATA.sourceHeadShort)}</code>)에는 상세 설계문서·OpenAPI 계약·공공데이터 PoC·UI 프로토타입만 존재하며,
            Spring Boot 서비스 코드와 DB 마이그레이션은 3단계 공통 기반 PR에서 생성 예정입니다.
            포털의 코드·SQL·시뮬레이션은 모두 <strong>설계 예정·가상 예시</strong>로 구분해 표기합니다.
          </p>
        </div>
      </section>

      <section class="home-section">
        <div class="section-head">
          <h2>바로 시작할 핵심 문서와 기능</h2>
          <a class="text-link" href="#/visuals">시각화 실험실 보기 ${ICONS.arrowRight}</a>
        </div>
        <div class="quick-list">
          ${DATA.features
            .slice(0, 4)
            .map(
              (f) => `
            <a class="quick-row" href="#/features/${esc(f.id)}">
              <div>
                <div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
                  <span class="badge role">${esc(f.stage)}</span>
                  ${(f.requirements || []).slice(0, 3).map((r) => `<span class="badge">${esc(r)}</span>`).join("")}
                </div>
                <h3>${esc(f.title)}</h3>
                <p>${esc(f.summary)}</p>
              </div>
              <span class="muted">${ICONS.arrowRight}</span>
            </a>`,
            )
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function renderStart() {
  const st = getState();
  const essential = DATA.documents.filter((d) => d.importance === "필수");
  return `
    <div class="wrap-narrow page-body">
      <div class="eyebrow">01 · 처음부터 이해하기</div>
      <h1 style="margin-top:8px;">마이청약 한눈에 이해하기</h1>
      <p class="muted" style="margin-top:10px;">
        청약이나 백엔드 설계문서가 처음이어도 괜찮습니다. 아래 4단계를 순서대로 보면 프로젝트 전체 그림과 필수 문서 읽는 순서가 잡힙니다.
      </p>

      <div class="step-cards">
        <section class="step-card">
          <div class="step-card-head">
            <span class="step-tag">STEP 1 · 무엇을 만드나요?</span>
            <a class="text-link" href="${buildDocHref("service-plan", "beginner")}">01 서비스 기획서 ${ICONS.arrowRight}</a>
          </div>
          <h2 style="font-size:17px;">청약 초보자의 “내가 넣을 수 있나?”를 근거와 함께 설명하는 백엔드</h2>
          <p style="margin-top:8px;font-size:14.5px;">
            여러 사이트에 흩어진 <strong>서울·경기 청약 공고</strong>, <strong>자격 조건과 이유</strong>, <strong>필요 자금</strong>, <strong>도보 10분 생활환경</strong>, <strong>일정</strong>을 한 흐름으로 연결합니다.
            단, 실제 신청·대출 심사는 공식 기관으로 안내하며 우리 서비스는 <strong>설명 가능한 사전 점검</strong>을 맡습니다.
          </p>
          <p class="muted" style="margin-top:8px;font-size:13.5px;">
            <strong>첫 통합 범위(C안, 중간 발표 우선):</strong> 서울·경기 APT 공고 목록·상세 → 비회원 임시 입력 → 민영 일반공급 조건(성년·신청 지역·해당지역 우선·선택 주택형 통장) 및 접수 경로 안내.
          </p>
        </section>

        <section class="step-card">
          <div class="step-card-head">
            <span class="step-tag">STEP 2 · 서버는 어떻게 움직이나요?</span>
            <a class="text-link" href="${buildDocHref("architecture", "beginner")}">05 아키텍처 ${ICONS.arrowRight}</a>
          </div>
          <h2 style="font-size:17px;">하나의 Spring Boot 서버 안에 업무별 도메인을 깔끔하게 분리</h2>
          <p style="margin-top:8px;font-size:14.5px;">
            <strong>도메인별 계층형 모놀리스</strong>(Java 21 · Spring Boot 4.1.3 · PostgreSQL + PostGIS) 구조입니다.
            공고는 스케줄러가 청약홈 API에서 미리 수집해 DB에 저장해 두고, 사용자 요청이 오면 <code>Controller → Service → Repository</code> 순서로 처리합니다.
            다른 도메인의 Repository를 직접 부르지 않고 합의된 Service 조회 계약만 호출합니다.
          </p>
        </section>

        <section class="step-card">
          <div class="step-card-head">
            <span class="step-tag">STEP 3 · 설계문서는 서로 어떻게 연결되나요?</span>
            <a class="text-link" href="#/visuals">전체 시각화 보기 ${ICONS.arrowRight}</a>
          </div>
          <p style="margin-top:4px;font-size:14px;" class="muted">
            같은 주제가 여러 문서에 나오면 기준 문서(원본)가 정해져 있습니다. 아래 노드를 클릭해 역할을 확인하세요.
          </p>
          <div data-mount-visual="doc-graph"></div>
        </section>

        <section class="step-card">
          <div class="step-card-head">
            <span class="step-tag">STEP 4 · 전원 필수 문서 읽기 순서</span>
            <span class="badge">예상 시간은 추정치</span>
          </div>
          <p style="margin-top:4px;font-size:14px;" class="muted">
            처음부터 끝까지 다 외울 필요는 없습니다. 아래 필수 문서를 초보자 모드로 먼저 훑고, 내 담당 기능으로 넘어가세요.
          </p>
          <div class="doc-table-list" style="margin-top:14px;">
            ${essential
              .map(
                (d, idx) => `
              <a class="doc-row" href="${buildDocHref(d.id, "beginner")}">
                <div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    <span class="mono muted" style="font-size:12px;">0${idx + 1}</span>
                    <span class="badge essential">필수</span>
                    <span class="badge">${esc(d.category)}</span>
                    ${st.readDocs[d.id] ? `<span class="badge ok">읽음</span>` : ""}
                  </div>
                  <h3>${esc(d.title)}</h3>
                  <p>${esc(d.summary)}</p>
                </div>
                <div class="muted" style="font-size:12.5px;white-space:nowrap;">약 ${d.estimatedMinutes}분(추정)</div>
              </a>`,
              )
              .join("")}
          </div>
        </section>
      </div>
    </div>
  `;
}

let catalogImp = "전체";
let catalogCat = "전체";
let catalogQuery = "";

function renderCatalog() {
  const st = getState();
  const imps = ["전체", "필수", "업무별", "심화", "참고"];
  const cats = ["전체", ...Array.from(new Set(DATA.documents.map((d) => d.category)))];

  const filtered = DATA.documents.filter((d) => {
    if (catalogImp !== "전체" && d.importance !== catalogImp) return false;
    if (catalogCat !== "전체" && d.category !== catalogCat) return false;
    if (catalogQuery.trim()) {
      const q = catalogQuery.trim().toLowerCase();
      const hay = `${d.title} ${d.path} ${d.summary} ${d.category} ${(d.sections || []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return `
    <div class="wrap page-body">
      <div class="eyebrow">02 · 설계문서 찾아보기</div>
      <h1 style="margin-top:8px;">전체 설계문서 인벤토리 (${DATA.documents.length}건)</h1>
      <p class="muted" style="margin-top:8px;">
        모든 경로는 단일 문서 ID로 연결됩니다. 중요도(필수·업무별·심화·참고)와 종류로 좁히거나 제목·키워드로 검색하세요.
      </p>

      <div class="filter-bar">
        ${imps
          .map(
            (i) =>
              `<button type="button" class="chip" data-filter-imp="${esc(i)}" aria-pressed="${catalogImp === i}">${esc(i)}</button>`,
          )
          .join("")}
        <select id="catalog-cat-select" aria-label="문서 종류 필터" class="btn sm" style="min-height:34px;">
          ${cats.map((c) => `<option value="${esc(c)}" ${catalogCat === c ? "selected" : ""}>종류: ${esc(c)}</option>`).join("")}
        </select>
        <input type="search" id="catalog-search-input" class="input-search" value="${esc(catalogQuery)}"
          placeholder="문서 제목, 경로, 섹션 키워드 검색..." aria-label="문서 목록 검색" />
      </div>

      <div class="doc-table-list">
        ${
          filtered.length === 0
            ? `<p class="muted" style="padding:32px 0;text-align:center;">조건에 맞는 문서가 없습니다.</p>`
            : filtered
                .map(
                  (d) => `
                <a class="doc-row" href="${buildDocHref(d.id, "beginner")}">
                  <div>
                    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                      <span class="badge ${importanceBadgeClass(d.importance)}">${esc(d.importance)}</span>
                      <span class="badge">${esc(d.category)}</span>
                      <span class="badge">${esc(d.status)}</span>
                      ${d.stale ? `<span class="badge danger">원본 변경됨</span>` : ""}
                      ${d.originalRestricted ? `<span class="badge warn">원본 공개 제한</span>` : ""}
                      ${st.readDocs[d.id] ? `<span class="badge ok">읽기 완료</span>` : ""}
                    </div>
                    <h2 style="font-size:16px;margin:5px 0 4px;">${esc(d.title)}</h2>
                    <p>${esc(d.summary)}</p>
                    <div class="mono muted" style="font-size:11.5px;margin-top:6px;">
                      ${esc(d.path)} · 대상: ${esc(d.audience)} · 약 ${d.estimatedMinutes}분(추정)
                    </div>
                  </div>
                  <span class="muted">${ICONS.arrowRight}</span>
                </a>`,
                )
                .join("")
        }
      </div>
    </div>
  `;
}

function renderSidebar(currentDocId) {
  const st = getState();
  const groups = ["필수", "업무별", "심화", "참고"];
  return `
    <aside class="doc-sidebar" aria-label="문서 목록 사이드바">
      ${groups
        .map((g) => {
          const docs = DATA.documents.filter((d) => d.importance === g);
          if (!docs.length) return "";
          return `
            <div class="sidebar-group">
              <div class="sidebar-label">${esc(g)} (${docs.length})</div>
              ${docs
                .map(
                  (d) => `
                <a class="sidebar-link" href="${buildDocHref(d.id, "beginner")}"
                  ${d.id === currentDocId ? 'aria-current="page"' : ""}>
                  <span>${esc(d.shortTitle || d.title)}</span>
                  ${st.readDocs[d.id] ? `<span class="read-dot" title="읽기 완료" aria-label="읽기 완료"></span>` : ""}
                </a>`,
                )
                .join("")}
            </div>`;
        })
        .join("")}
    </aside>
  `;
}

function renderDocDetail(docId, tab, anchor) {
  const doc = getDocById(docId);
  if (!doc) {
    return `<div class="wrap-narrow page-body"><h1>문서를 찾을 수 없습니다</h1><p class="muted" style="margin-top:10px;">문서 ID <code>${esc(docId)}</code>가 인벤토리에 없습니다.</p><p style="margin-top:16px;"><a class="btn" href="#/docs">문서 목록으로 돌아가기</a></p></div>`;
  }

  const st = getState();
  const isRead = Boolean(st.readDocs[doc.id]);
  const isOriginal = tab === "original";
  const hasToc = isOriginal && !doc.originalRestricted && doc.toc && doc.toc.length > 0;
  const g = doc.guide;

  const relatedDocs = (doc.prerequisites || [])
    .map((id) => getDocById(id))
    .filter(Boolean);

  return `
    <div class="doc-shell ${st.sidebarCollapsed ? "sidebar-collapsed" : ""} ${hasToc ? "" : "no-toc"}">
      ${renderSidebar(doc.id)}
      <article class="doc-main">
        <div class="doc-toolbar">
          <nav class="breadcrumb" aria-label="현재 위치">
            <a href="#/">홈</a> <span>/</span>
            <a href="#/docs">설계문서</a> <span>/</span>
            <span>${esc(doc.category)}</span>
          </nav>
          <button type="button" class="btn sm ghost" id="toggle-sidebar-btn">
            ${ICONS.panel} <span>${st.sidebarCollapsed ? "목록 펼치기" : "목록 접기"}</span>
          </button>
        </div>

        <header class="doc-header">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <span class="badge ${importanceBadgeClass(doc.importance)}">${esc(doc.importance)}</span>
            <span class="badge">${esc(doc.category)}</span>
            <span class="badge">${esc(doc.status)}</span>
            ${doc.stale ? `<span class="badge danger">원본 변경됨 — 설명 재검토 필요</span>` : `<span class="badge ok">원본 해시 일치</span>`}
          </div>
          <h1>${esc(doc.title)}</h1>
          <p class="doc-summary">${esc(doc.summary)}</p>
          <div class="doc-meta-grid">
            <span class="doc-meta-item"><strong>읽는 대상</strong>${esc(doc.audience)}</span>
            <span class="doc-meta-item"><strong>읽는 시점</strong>${esc(doc.readingWhen)}</span>
            <span class="doc-meta-item"><strong>예상 시간</strong>약 ${doc.estimatedMinutes}분 (추정)</span>
            <span class="doc-meta-item"><strong>원본 경로</strong><code>${esc(doc.path)}</code></span>
            <span class="doc-meta-item"><strong>기준 버전</strong><code>${esc(doc.provenance.shortCommit)} · sha256:${esc(doc.provenance.sha256.slice(0, 8))}</code></span>
          </div>
          ${
            relatedDocs.length
              ? `<div style="margin-top:12px;font-size:13px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                  <span class="muted">선행·관련 문서:</span>
                  ${relatedDocs.map((r) => `<a class="id-chip" href="${buildDocHref(r.id, "beginner")}">${esc(r.shortTitle || r.title)}</a>`).join("")}
                </div>`
              : ""
          }
        </header>

        ${
          doc.conflicts && doc.conflicts.length
            ? `<div class="callout warn">
                <div class="callout-title">${ICONS.alert} 원본 확인 시 주의 (충돌·미확정 기록)</div>
                ${doc.conflicts.map((c) => `<p>• ${esc(c)}</p>`).join("")}
              </div>`
            : ""
        }

        <div class="mode-tabs">
          <div class="tablist" role="tablist" aria-label="문서 열람 모드">
            <button type="button" class="tab-btn" role="tab" id="tab-beginner"
              aria-selected="${!isOriginal}" data-switch-tab="beginner">
              ${ICONS.book} 초보자 모드
            </button>
            <button type="button" class="tab-btn" role="tab" id="tab-original"
              aria-selected="${isOriginal}" data-switch-tab="original">
              ${ICONS.fileText} 원본 문서 모드
            </button>
          </div>
          <button type="button" class="btn sm ${isRead ? "primary" : ""}" id="toggle-read-btn" aria-pressed="${isRead}">
            ${ICONS.check} <span>${isRead ? "읽기 완료됨" : "읽기 완료 표시"}</span>
          </button>
        </div>

        ${hasToc ? `<details class="doc-mobile-toc"><summary>목차</summary><nav aria-label="원본 목차">${renderDocTocLinks(doc, anchor)}</nav></details>` : ""}
        <div role="tabpanel" aria-labelledby="${isOriginal ? "tab-original" : "tab-beginner"}">
          ${isOriginal ? renderOriginalPanel(doc) : renderBeginnerPanel(doc, g, st)}
        </div>
      </article>

      ${
        hasToc
          ? `<aside class="doc-toc" aria-label="문서 목차">
              <p>ON THIS PAGE</p>
              <nav class="doc-toc-list" aria-label="원본 목차">
                ${renderDocTocLinks(doc, anchor)}
              </nav>
            </aside>`
          : ""
      }
    </div>
  `;
}

function renderDocTocLinks(doc, anchor) {
  return doc.toc.map((t, index) => `<a href="${buildDocHref(doc.id, "original", t.id)}" data-toc-target="${esc(t.id)}" class="${t.level >= 3 ? "subheading" : ""}"${(anchor ? anchor === t.id : index === 0) ? ' aria-current="location"' : ""}>${esc(t.text)}</a>`).join("");
}

let disconnectDocToc = null;
function connectDocToc(route) {
  const list = document.querySelector(".doc-toc-list");
  const article = document.getElementById("original-prose");
  if (!list || !article) return;
  const links = Array.from(document.querySelectorAll("[data-toc-target]"));
  const targets = Array.from(list.querySelectorAll("[data-toc-target]")).flatMap(link => {
    const id = link.dataset.tocTarget;
    const element = document.getElementById(id);
    return element ? [{ id, element, link }] : [];
  });
  let frame = 0, timer = 0, active = null, selected = route.anchor, settledY = null;
  function revealActive() {
    const link = targets.find(t => t.id === active)?.link;
    if (!link || !list.clientHeight) return;
    const bounds = list.getBoundingClientRect(), item = link.getBoundingClientRect();
    if (item.top < bounds.top) list.scrollTop += item.top - bounds.top;
    else if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom;
  }
  function setActive(id) {
    active = id;
    links.forEach(link => {
      if (link.dataset.tocTarget === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    revealActive();
  }
  function update() {
    frame = 0;
    if (selected && settledY !== null && settledY !== window.scrollY) selected = null;
    if (selected) return;
    const root = document.documentElement;
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop);
    const readingLine = (Number.isFinite(padding) ? padding : 100) + 28;
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    let next = targets[0]?.id ?? null;
    if (atEnd) next = targets.at(-1)?.id ?? null;
    else for (const target of targets) {
      if (target.element.getBoundingClientRect().top > readingLine) break;
      next = target.id;
    }
    if (next !== active) setActive(next);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  function settle() { clearTimeout(timer); timer = setTimeout(() => { if (selected) settledY = window.scrollY; }, 180); }
  function onScroll() { if (selected && settledY === null) settle(); schedule(); }
  function clearSelection(event) {
    if (event.target instanceof Element && event.target.closest(".doc-toc, .doc-mobile-toc")) return;
    selected = null; clearTimeout(timer); schedule();
  }
  function onKey(event) {
    if (!["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(event.key)) return;
    if (event.target instanceof Element && event.target.closest("input,textarea,select,button,summary,[contenteditable]")) return;
    clearSelection(event);
  }
  function onClick(event) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.currentTarget;
    const target = targets.find(t => t.id === link.dataset.tocTarget);
    if (!target) return;
    const href = link.getAttribute("href");
    try { if (window.location.hash !== href) history.pushState(null, "", href); } catch (_) { return; }
    event.preventDefault();
    updateState(s => ({ ...s, lastLocation: href }));
    selected = target.id; settledY = null; setActive(selected);
    target.element.scrollIntoView({ behavior: "auto", block: "start" });
    settle();
  }
  links.forEach(link => link.addEventListener("click", onClick));
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("wheel", clearSelection, { passive: true });
  window.addEventListener("touchstart", clearSelection, { passive: true });
  window.addEventListener("keydown", onKey);
  window.addEventListener("resize", schedule);
  const observer = new ResizeObserver(() => { schedule(); revealActive(); });
  observer.observe(article); observer.observe(list);
  if (selected && targets.some(t => t.id === selected)) { setActive(selected); settle(); }
  else { selected = null; schedule(); }
  return () => {
    links.forEach(link => link.removeEventListener("click", onClick));
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("wheel", clearSelection);
    window.removeEventListener("touchstart", clearSelection);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", schedule);
    observer.disconnect(); cancelAnimationFrame(frame); clearTimeout(timer);
  };
}

function renderBeginnerPanel(doc, g, st) {
  if (!g) {
    return `<div class="callout"><p>이 문서의 초보자 가이드는 단계 3에서 확장됩니다. <a class="text-link" href="${buildDocHref(doc.id, "original")}">원본 문서 모드로 바로 보기 ${ICONS.arrowRight}</a></p></div>`;
  }

  return `
    ${
      doc.stale
        ? `<div class="callout danger">
            <div class="callout-title">${ICONS.alert} 원본 문서가 변경되었습니다</div>
            <p>이 초보자 설명은 이전 원본 해시(<code>${esc((g.pinnedSourceSha256 || "").slice(0, 8))}</code>) 기준으로 작성되었습니다. 최신 원본과 차이가 있을 수 있으니 <strong>원본 문서 모드</strong>를 반드시 대조하세요.</p>
          </div>`
        : ""
    }

    ${g.visualId ? `<div data-mount-visual="${esc(g.visualId)}"></div>` : ""}

    <section class="guide-section">
      <h2>1. 왜 필요한가 · 없으면 생기는 문제</h2>
      <p>${linkGlossaryTerms(g.why)}</p>
      <div class="callout warn" style="margin-top:12px;">
        <div class="callout-title">이 문서가 없으면 생기는 문제</div>
        <p>${linkGlossaryTerms(g.withoutIt)}</p>
      </div>
    </section>

    <section class="guide-section">
      <h2>2. 어떻게 읽는가</h2>
      <ul class="guide-list">
        ${(g.howToRead || []).map((line) => `<li>${linkGlossaryTerms(line)}</li>`).join("")}
      </ul>
    </section>

    <section class="guide-section">
      <h2>3. 마이청약 실제 설계 핵심</h2>
      <ul class="guide-list">
        ${(g.actualDesign || []).map((line) => `<li>${linkGlossaryTerms(line)}</li>`).join("")}
      </ul>
      ${
        g.identifiers && g.identifiers.length
          ? `<div style="margin-top:16px;">
              <div class="muted" style="font-size:12.5px;margin-bottom:6px;">실제 식별자 · 클릭하면 원본 해당 섹션으로 이동합니다</div>
              <div class="id-chips">
                ${g.identifiers
                  .map(
                    (it) =>
                      `<a class="id-chip" href="${buildDocHref(it.docId || doc.id, doc.originalRestricted && (!it.docId || it.docId === doc.id) ? "beginner" : "original", it.anchor || null)}"><code>${esc(it.code)}</code><span>${esc(it.label)}</span></a>`,
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    </section>

    <section class="guide-section">
      <h2>4. 실무에서 어떻게 쓰는가</h2>
      <ul class="guide-list">
        ${(g.inPractice || []).map((line) => `<li>${linkGlossaryTerms(line)}</li>`).join("")}
      </ul>
    </section>

    ${
      g.walkthrough
        ? `<section class="guide-section">
            <h2>5. 처음부터 끝까지 따라가는 예시 <span class="badge warn" style="margin-left:6px;">${esc(g.walkthrough.badge || "원본 사례 기반")}</span></h2>
            <p class="muted" style="margin-bottom:10px;">${linkGlossaryTerms(g.walkthrough.intro)}</p>
            <ol class="guide-list">
              ${g.walkthrough.steps.map((s) => `<li>${linkGlossaryTerms(s)}</li>`).join("")}
            </ol>
          </section>`
        : ""
    }

    ${
      g.deepDive
        ? `<details class="fold">
            <summary>심화: 설계 근거 · 대안 · 한계 · 구현 예정 연결 (선택 열람)</summary>
            <div class="fold-body">
              ${(g.deepDive || []).map((d) => `<div><strong>${esc(d.title)}</strong> <span class="badge" style="margin-left:4px;">${esc(d.basis || "원본 근거")}</span><p style="margin-top:4px;">${linkGlossaryTerms(d.body)}</p></div>`).join("")}
            </div>
          </details>`
        : ""
    }

    ${
      g.quizzes && g.quizzes.length
        ? `<section class="learning-box" aria-label="이해도 확인 퀴즈">
            <h3 style="margin-bottom:4px;">이해도 확인 (실무 기준)</h3>
            <p class="muted" style="font-size:13px;margin-bottom:10px;">단순 암기가 아니라 “왜 그렇게 설계했는지와 원본 위치”를 확인합니다.</p>
            ${g.quizzes
              .map((q, qi) => {
                const qKey = `${doc.id}:q${qi}`;
                const picked = st.quizAnswers[qKey];
                return `
                  <div class="quiz-item">
                    <div class="quiz-q">Q${qi + 1}. ${esc(q.question)}</div>
                    <div class="quiz-options">
                      ${q.options
                        .map((opt, oi) => {
                          let cls = "quiz-opt";
                          if (picked !== undefined) {
                            if (oi === q.answerIndex) cls += " selected-correct";
                            else if (oi === picked) cls += " selected-wrong";
                          }
                          return `<button type="button" class="${cls}" data-quiz-key="${esc(qKey)}" data-quiz-idx="${oi}">${esc(opt)}</button>`;
                        })
                        .join("")}
                    </div>
                    ${
                      picked !== undefined
                        ? `<div class="quiz-feedback" aria-live="polite">
                            <strong>${picked === q.answerIndex ? "정답입니다." : "다시 확인해 보세요."}</strong>
                            ${esc(q.explanation)}
                            ${
                              q.sourceAnchor && !doc.originalRestricted
                                ? ` <a class="text-link" href="${buildDocHref(doc.id, "original", q.sourceAnchor)}">원본 근거 섹션 보기 ${ICONS.arrowRight}</a>`
                                : ""
                            }
                          </div>`
                        : ""
                    }
                  </div>`;
              })
              .join("")}
          </section>`
        : ""
    }

    ${
      g.mission
        ? `<section class="learning-box" style="margin-top:18px;" aria-label="문서 탐색 미션">
            <div class="badge role" style="margin-bottom:8px;">실무 탐색 미션</div>
            <h3>${esc(g.mission.prompt)}</h3>
            <details class="fold" style="margin:12px 0 0;">
              <summary>정답 위치와 확인 방법 보기</summary>
              <div class="fold-body">
                <p>${esc(g.mission.answer)}</p>
                ${
                  g.mission.targetDocId
                    ? `<p><a class="btn sm" href="${buildDocHref(g.mission.targetDocId, "original", g.mission.targetAnchor || null)}">원본 해당 위치로 이동 ${ICONS.arrowRight}</a></p>`
                    : ""
                }
              </div>
            </details>
          </section>`
        : ""
    }
  `;
}

function renderOriginalPanel(doc) {
  if (doc.originalRestricted) {
    return `
      <div class="callout warn">
        <div class="callout-title">${ICONS.alert} 공개 범위 제한</div>
        <p>
          이 문서의 원본(<code>${esc(doc.path)}</code>)에는 공개 빌드에서 제외된 항목(${esc(doc.publicPolicyReason)})이 포함되어 있습니다.
          원문을 임의로 수정하지 않기 위해 공개용 웹 빌드에서는 원본 텍스트와 원문 검색 인덱스를 포함하지 않습니다.
        </p>
        <p style="margin-top:8px;">
          • 팀원은 <strong>팀용 오프라인 단일 HTML</strong>에서 전체 원문을 열람할 수 있습니다.<br/>
          • 공개본에서는 <strong>초보자 모드</strong>의 정제된 설명과 시각화를 이용하세요.
        </p>
      </div>
    `;
  }

  return `
    <div class="callout" style="margin-top:0;">
      <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:13px;">
        <span><strong>원본 정본 그대로 렌더링</strong> · <code>${esc(doc.path)}</code></span>
        <span class="mono muted">${esc(doc.provenance.shortCommit)} (${esc(doc.provenance.commitDate)}) · sha256:${esc(doc.provenance.sha256.slice(0, 12))}</span>
      </div>
    </div>
    <div class="prose" id="original-prose">
      ${doc.originalHtml}
    </div>
  `;
}

function renderFeaturesList() {
  const st = getState();
  return `
    <div class="wrap page-body">
      <div class="eyebrow">03 · 내 담당 기능 개발하기</div>
      <h1 style="margin-top:8px;">담당 기능별 설계 추적 가이드</h1>
      <p class="muted" style="margin-top:8px;max-width:680px;">
        실제 <code>산출물/README.md</code>와 <code>docs/TEAM_PREPARATION.md</code>의 작업 분리를 기준으로 정리했습니다.
        개인 담당자·리뷰어는 팀 회의 확정 전이므로 표기하지 않습니다. 기능을 선택하면 요구사항부터 테스트 체크리스트까지 한 번에 따라갈 수 있습니다.
      </p>

      <div class="quick-list" style="margin-top:26px;">
        ${DATA.features
          .map((f) => {
            const total = (f.checklist || []).length;
            const done = (f.checklist || []).filter((_, idx) => st.checklists[`${f.id}:${idx}`]).length;
            return `
              <a class="entry-card" href="#/features/${esc(f.id)}">
                <div class="entry-num">
                  <span>${esc(f.stage)}</span>
                  <span>체크 ${done}/${total}</span>
                </div>
                <h2>${esc(f.title)}</h2>
                <p>${esc(f.summary)}</p>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${(f.requirements || []).map((r) => `<span class="badge">${esc(r)}</span>`).join("")}
                </div>
                <span class="entry-cta">개발 가이드 열기 ${ICONS.arrowRight}</span>
              </a>`;
          })
          .join("")}
      </div>
    </div>
  `;
}

function renderFeatureDetail(featureId) {
  const f = getFeatureById(featureId);
  if (!f) {
    return `<div class="wrap-narrow page-body"><h1>기능을 찾을 수 없습니다</h1><p style="margin-top:12px;"><a class="btn" href="#/features">기능 목록으로 돌아가기</a></p></div>`;
  }
  const st = getState();
  const total = (f.checklist || []).length;
  const done = (f.checklist || []).filter((_, i) => st.checklists[`${f.id}:${i}`]).length;

  return `
    <div class="wrap-narrow page-body">
      <div class="doc-toolbar">
        <nav class="breadcrumb" aria-label="현재 위치">
          <a href="#/">홈</a> <span>/</span>
          <a href="#/features">담당 기능</a> <span>/</span>
          <span>${esc(f.title)}</span>
        </nav>
        <span class="badge ok">준비 체크 ${done}/${total}</span>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <span class="badge role">${esc(f.stage)}</span>
        ${(f.requirements || []).map((r) => `<span class="badge">${esc(r)}</span>`).join("")}
      </div>
      <h1>${esc(f.title)}</h1>
      <p class="doc-summary">${esc(f.summary)}</p>
      <p class="muted" style="font-size:13px;margin-top:8px;">
        <strong>담당 그룹(원본 기준):</strong> ${esc(f.group)} · <strong>개인 담당/리뷰어:</strong> 팀 회의 확정 예정 · <strong>구현 상태:</strong> 설계 완료 / 코드 구현 예정
      </p>

      ${f.visualId ? `<div style="margin-top:22px;" data-mount-visual="${esc(f.visualId)}"></div>` : ""}

      <div class="step-cards">
        ${(f.steps || [])
          .map(
            (step, idx) => `
          <section class="step-card">
            <div class="step-card-head">
              <span class="step-tag">STEP ${idx + 1} · ${esc(step.phase)}</span>
            </div>
            <h2 style="font-size:17px;">${esc(step.title)}</h2>
            <p style="margin-top:6px;font-size:14px;color:var(--muted);">${linkGlossaryTerms(step.desc)}</p>
            <div class="id-chips">
              ${(step.links || [])
                .map((lk) => {
                  const target = getDocById(lk.docId);
                  const mode = target && target.originalRestricted ? "beginner" : lk.mode || "original";
                  return `<a class="id-chip" href="${buildDocHref(lk.docId, mode, mode === "original" ? lk.anchor || null : null)}"><code>${esc(lk.badge || lk.docId)}</code><span>${esc(lk.label)}</span></a>`;
                })
                .join("")}
            </div>
          </section>`,
          )
          .join("")}
      </div>

      <section class="learning-box" aria-label="업무 시작 및 완료 체크리스트">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div>
            <h2 style="font-size:17px;">업무 준비·완료 체크리스트</h2>
            <p class="muted" style="font-size:13px;margin-top:2px;">진행 상태는 이 브라우저에 자동 저장됩니다.</p>
          </div>
          <span class="badge ok">${done} / ${total} 완료</span>
        </div>
        <ul class="checklist">
          ${(f.checklist || [])
            .map((item, idx) => {
              const key = `${f.id}:${idx}`;
              const checked = Boolean(st.checklists[key]);
              return `
                <li>
                  <input type="checkbox" id="chk-${esc(key)}" data-check-key="${esc(key)}" ${checked ? "checked" : ""} />
                  <label for="chk-${esc(key)}" class="${checked ? "checked" : ""}">${esc(item)}</label>
                </li>`;
            })
            .join("")}
        </ul>
      </section>
    </div>
  `;
}

let activeVisualTab = "all";
function renderVisualsPage() {
  const list = [
    { id: "arch-diagram", title: "1. 시스템 아키텍처" },
    { id: "erd-explorer", title: "2. ERD 탐색기" },
    { id: "seq-player", title: "3. 시퀀스 재생기" },
    { id: "eligibility-sim", title: "4. 자격 규칙 시뮬레이터" },
    { id: "doc-graph", title: "5. 문서 관계도" },
    { id: "api-sim", title: "6. API 시뮬레이터" },
  ];
  const shown = activeVisualTab === "all" ? list : list.filter((v) => v.id === activeVisualTab);
  return `
    <div class="wrap page-body">
      <div class="eyebrow">시각화 실험실</div>
      <h1 style="margin-top:8px;">설계문서 기반 인터랙티브 도식 (6종)</h1>
      <p class="muted" style="margin-top:8px;max-width:680px;">
        모든 다이어그램과 시뮬레이터는 <code>origin/develop</code> 설계문서와 정확히 일치하도록 구성했습니다.
        외부 서버 요청 없이 브라우저 로컬에서만 동작합니다.
      </p>
      <div class="filter-bar">
        <button type="button" class="chip" data-viz-tab="all" aria-pressed="${activeVisualTab === "all"}">전체 보기 (6)</button>
        ${list.map((v) => `<button type="button" class="chip" data-viz-tab="${v.id}" aria-pressed="${activeVisualTab === v.id}">${esc(v.title)}</button>`).join("")}
      </div>
      <div>
        ${shown.map((v) => `<div data-mount-visual="${esc(v.id)}"></div>`).join("")}
      </div>
    </div>
  `;
}

let glossaryQuery = "";
function renderGlossaryPage() {
  const q = glossaryQuery.trim().toLowerCase();
  const list = DATA.glossary.filter((g) => {
    if (!q) return true;
    return `${g.term} ${g.en || ""} ${g.simple} ${g.example || ""}`.toLowerCase().includes(q);
  });
  return `
    <div class="wrap-narrow page-body">
      <div class="eyebrow">용어 사전</div>
      <h1 style="margin-top:8px;">청약 · 백엔드 설계 핵심 용어 (${DATA.glossary.length}개)</h1>
      <p class="muted" style="margin-top:8px;">
        문서 본문에서 점선 밑줄이 그어진 용어를 클릭해도 같은 설명을 바로 볼 수 있습니다.
      </p>
      <div class="filter-bar">
        <input type="search" id="glossary-search-input" class="input-search" value="${esc(glossaryQuery)}"
          placeholder="용어 한글·영문 검색 (예: UQ, priorityGroup, Origin, PostGIS)..." aria-label="용어 검색" />
      </div>
      <div class="doc-table-list">
        ${list
          .map(
            (g) => `
          <div class="doc-row" id="${esc(g.id)}" style="grid-template-columns:1fr;">
            <div>
              <div style="display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;">
                <h2 style="margin:0;font-size:17px;">${esc(g.term)}</h2>
                ${g.en ? `<span class="mono muted" style="font-size:12.5px;">${esc(g.en)}</span>` : ""}
              </div>
              <p style="margin-top:6px;color:var(--ink);">${esc(g.simple)}</p>
              ${g.example ? `<p class="muted" style="margin-top:4px;font-size:13px;"><strong>마이청약 예시:</strong> ${esc(g.example)}</p>` : ""}
              ${
                g.sourceDocId
                  ? `<div style="margin-top:6px;"><a class="text-link" href="${buildDocHref(g.sourceDocId, "beginner")}">관련 문서 보기 ${ICONS.arrowRight}</a></div>`
                  : ""
              }
            </div>
          </div>`,
          )
          .join("")}
      </div>
    </div>
  `;
}

// ============================================================
// Render & Event Binding
// ============================================================
function render() {
  disconnectDocToc?.();
  disconnectDocToc = null;
  closePopover();
  const route = parseRoute(window.location.hash);

  // Save last location (excluding home)
  if (route.path !== "/") {
    updateState((s) => ({ ...s, lastLocation: window.location.hash || "#/" }));
  }

  let mainHtml = "";
  if (route.parts.length === 0) {
    mainHtml = renderHome();
  } else if (route.parts[0] === "start") {
    mainHtml = renderStart();
  } else if (route.parts[0] === "docs" && route.parts.length === 1) {
    mainHtml = renderCatalog();
  } else if (route.parts[0] === "docs" && route.parts[1]) {
    const tab = route.query.tab === "original" ? "original" : "beginner";
    mainHtml = renderDocDetail(decodeURIComponent(route.parts[1]), tab, route.anchor);
  } else if (route.parts[0] === "features" && route.parts.length === 1) {
    mainHtml = renderFeaturesList();
  } else if (route.parts[0] === "features" && route.parts[1]) {
    mainHtml = renderFeatureDetail(decodeURIComponent(route.parts[1]));
  } else if (route.parts[0] === "visuals") {
    mainHtml = renderVisualsPage();
  } else if (route.parts[0] === "glossary") {
    mainHtml = renderGlossaryPage();
  } else {
    mainHtml = renderHome();
  }

  const app = document.getElementById("app");
  app.innerHTML = `
    ${renderHeader(route)}
    <main id="main" tabindex="-1">${mainHtml}</main>
    ${renderFooter()}
    ${renderSearchModal()}
  `;

  // Mount interactive visuals
  app.querySelectorAll("[data-mount-visual]").forEach((el) => {
    mountVisual(el, el.dataset.mountVisual);
  });

  bindEvents(route);
  disconnectDocToc = connectDocToc(route);

  // Scroll to deep-link anchor if present
  if (route.anchor) {
    requestAnimationFrame(() => {
      const target = document.getElementById(route.anchor);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        target.classList.add("heading-flash");
        setTimeout(() => target.classList.remove("heading-flash"), 2000);
      }
    });
  } else {
    window.scrollTo(0, 0);
  }
}

function bindEvents(route) {
  // Header controls
  document.getElementById("theme-toggle-btn")?.addEventListener("click", toggleTheme);
  document.getElementById("menu-toggle-btn")?.addEventListener("click", () => {
    mobileMenuOpen = !mobileMenuOpen;
    render();
  });
  document.getElementById("open-search-btn")?.addEventListener("click", () => {
    searchOpen = true;
    render();
    document.getElementById("global-search-input")?.focus();
  });

  // Search modal
  if (searchOpen) {
    const modal = document.getElementById("search-modal");
    const input = document.getElementById("global-search-input");
    document.getElementById("close-search-btn")?.addEventListener("click", () => {
      searchOpen = false;
      render();
    });
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) {
        searchOpen = false;
        render();
      }
    });
    input?.addEventListener("input", () => {
      searchQuery = input.value;
      const results = modal.querySelector(".modal-results");
      const hits = buildSearchHits(searchQuery);
      results.innerHTML =
        hits.length === 0
          ? `<p class="muted" style="padding:20px;text-align:center;font-size:13.5px;">일치하는 문서·기능·용어가 없습니다.</p>`
          : hits
              .map(
                (h) => `
              <a class="search-hit" href="${h.href}" data-search-pick>
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="badge">${esc(h.kind)}</span>
                  <span class="search-hit-title">${esc(h.title)}</span>
                </div>
                <div class="search-hit-sub">${esc(h.sub)}</div>
              </a>`,
              )
              .join("");
      results.querySelectorAll("[data-search-pick]").forEach((a) => {
        a.addEventListener("click", () => {
          searchOpen = false;
        });
      });
    });
    modal?.querySelectorAll("[data-search-pick]").forEach((a) => {
      a.addEventListener("click", () => {
        searchOpen = false;
      });
    });
  }

  // Visuals tab filter
  document.querySelectorAll("[data-viz-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeVisualTab = btn.dataset.vizTab;
      render();
    });
  });

  // Catalog filters
  document.querySelectorAll("[data-filter-imp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      catalogImp = btn.dataset.filterImp;
      render();
    });
  });
  document.getElementById("catalog-cat-select")?.addEventListener("change", (e) => {
    catalogCat = e.target.value;
    render();
  });
  const catSearch = document.getElementById("catalog-search-input");
  if (catSearch) {
    catSearch.addEventListener("input", (e) => {
      catalogQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const next = document.getElementById("catalog-search-input");
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }

  // Glossary search
  const glSearch = document.getElementById("glossary-search-input");
  if (glSearch) {
    glSearch.addEventListener("input", (e) => {
      glossaryQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const next = document.getElementById("glossary-search-input");
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }

  // Doc detail controls
  document.getElementById("toggle-sidebar-btn")?.addEventListener("click", () => {
    updateState((s) => ({ ...s, sidebarCollapsed: !s.sidebarCollapsed }));
    render();
  });
  document.querySelectorAll("[data-switch-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.switchTab;
      const docId = decodeURIComponent(route.parts[1]);
      const y = window.scrollY;
      navigate(buildDocHref(docId, targetTab));
      requestAnimationFrame(() => window.scrollTo(0, Math.min(y, 260)));
    });
  });
  document.getElementById("toggle-read-btn")?.addEventListener("click", () => {
    const docId = decodeURIComponent(route.parts[1]);
    updateState((s) => {
      const next = { ...s.readDocs };
      if (next[docId]) delete next[docId];
      else next[docId] = true;
      return { ...s, readDocs: next };
    });
    render();
  });

  // Quizzes
  document.querySelectorAll("[data-quiz-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.quizKey;
      const idx = Number(btn.dataset.quizIdx);
      updateState((s) => ({ ...s, quizAnswers: { ...s.quizAnswers, [key]: idx } }));
      render();
    });
  });

  // Feature checklists
  document.querySelectorAll("[data-check-key]").forEach((inp) => {
    inp.addEventListener("change", () => {
      const key = inp.dataset.checkKey;
      updateState((s) => {
        const next = { ...s.checklists };
        if (inp.checked) next[key] = true;
        else delete next[key];
        return { ...s, checklists: next };
      });
      render();
    });
  });

  // Glossary popovers
  document.querySelectorAll("[data-term]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openGlossaryPopover(btn.dataset.term, btn);
    });
  });

  // Code copy buttons
  document.querySelectorAll("[data-copy-code]").forEach((btn) => {
    btn.addEventListener("click", () => handleCodeCopy(btn));
  });

  // Export / Import progress JSON
  document.getElementById("export-progress-btn")?.addEventListener("click", () => {
    const blob = new Blob([exportStateJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mycheongyak-portal-progress.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
  document.getElementById("import-progress-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importStateJson(String(reader.result || ""));
        window.__tabTheme.apply();
        render();
      } catch (err) {
        window.alert(`가져오기 실패: ${err.message}`);
      }
    };
    reader.readAsText(file, "utf-8");
  });
}

// ============================================================
// Global Keyboard & Lifecycle Hooks
// ============================================================
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePopover();
    if (searchOpen) {
      searchOpen = false;
      render();
    }
    return;
  }
  const tag = (e.target && e.target.tagName) || "";
  const inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
  if ((e.key === "/" && !inInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
    e.preventDefault();
    searchOpen = true;
    render();
    document.getElementById("global-search-input")?.focus();
  }
});

document.addEventListener("click", (e) => {
  if (activePopover && !activePopover.contains(e.target) && !e.target.closest("[data-term]")) {
    closePopover();
  }
});

window.addEventListener("hashchange", () => {
  mobileMenuOpen = false;
  render();
});

render();

})();
