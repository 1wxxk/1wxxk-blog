import crypto from "node:crypto";
import matter from "gray-matter";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { sanitizePortalText } from "./sanitize-and-verify.mjs";

const markdownParser = unified().use(remarkParse).use(remarkGfm);

function parseYamlText(yamlSource) {
  return matter(`---\n${yamlSource}\n---\n`).data;
}

export const DOCUMENT_REGISTRY = [
  {
    id: "local-setup",
    title: "개발 환경 설정과 실행",
    path: "docs/LOCAL_SETUP.md",
    importance: "필수",
    category: "개발 준비",
    summary:
      "Docker PostgreSQL 15432, bootRun, IntelliJ 실행 구성, 공용 Supabase 연결 및 15종 오류 해결표.",
  },
  {
    id: "learning-guide",
    title: "마이청약 백엔드 학습 가이드",
    path: "docs/LEARNING_GUIDE.md",
    importance: "필수",
    category: "학습 안내",
    summary:
      "비전공자·초보 팀원을 위한 패키지 구조, DI 기동, 요청→DB→응답 흐름, 도메인 규칙과 테스트 작성 안내.",
  },
  {
    id: "openapi-first",
    title: "첫 통합 OpenAPI 계약 (7개 API)",
    path: "산출물/02_설계문서/openapi-first-integration.yaml",
    importance: "필수",
    category: "API 계약",
    kind: "openapi",
    summary:
      "12/16 중간 발표 범위인 첫 통합 7개 API의 요청·응답·오류 코드·스캐폴딩 501 계약 원본.",
  },
  {
    id: "team-prep",
    title: "마이청약 3단계 팀 개발 준비",
    path: "docs/TEAM_PREPARATION.md",
    importance: "필수",
    category: "개발 준비",
    summary:
      "담당 영역별 시작 파일, 도메인 간 조회 계약, 인수 테스트 시나리오와 일정 버퍼 기준.",
  },
  {
    id: "team-guide",
    title: "1조 팀 프로젝트 협업 가이드",
    path: "docs/GUIDE.md",
    importance: "필수",
    category: "협업 규칙",
    summary:
      "브랜치 정규식, 이슈·PR 작성 양식, TODO 표시 규칙, IntelliJ Scope 및 코드 리뷰·병합 절차.",
  },
  {
    id: "ci-cd",
    title: "CI/CD 운영 기준",
    path: "docs/CI_CD.md",
    importance: "필수",
    category: "개발 준비",
    summary:
      "필수 검사 10개, JaCoCo LINE 70%+, Redocly OpenAPI 검증, SonarQube Cloud 및 KT 선택 과업 기준.",
  },
  {
    id: "architecture",
    title: "마이청약 시스템 아키텍처 및 기술 스택",
    path: "산출물/02_설계문서/05_시스템아키텍처_기술스택.md",
    importance: "필수",
    category: "아키텍처",
    summary:
      "Spring Boot 4.1 모듈형 모놀리식 6개 도메인 구역, 수집·분석·추천 실행 흐름 및 기술 선정 근거.",
  },
  {
    id: "mvp-impl-spec",
    title: "MVP 43개 API 구현 명세 및 인수 기준",
    path: "산출물/02_설계문서/07_MVP_구현명세_및_인수기준.md",
    importance: "필수",
    category: "요구사항",
    summary:
      "전체 MVP 43개 API의 구현 범위, 프로필·기능 플래그, 보안 검증 및 완료·인수 기준 명세.",
  },
  {
    id: "deliverables-readme",
    title: "기본 프로젝트 산출물 안내",
    path: "산출물/README.md",
    importance: "필수",
    category: "안내",
    summary: "전체 산출물 구성과 담당 작업별 추천 문서 읽기 순서.",
  },
  {
    id: "mvp-spec",
    title: "마이청약 MVP 기능 정의서",
    path: "산출물/02_설계문서/04_MVP_기능정의서.md",
    importance: "필수",
    category: "요구사항",
    summary:
      "FR-01~14 기능 요구사항, AC-01~06 인수 기준, 첫 통합과 전체 MVP 범위 경계.",
  },
  {
    id: "service-plan",
    title: "마이청약 서비스 기획서",
    path: "산출물/02_설계문서/01_서비스기획서.md",
    importance: "업무별",
    category: "기획",
    summary:
      "타깃 고객 문제 정의, 유사 서비스 비교, 비회원→회원 전환 흐름과 핵심 사용자 가치.",
  },
  {
    id: "erd-schema",
    title: "ERD · 스키마 정의서",
    path: "산출물/02_설계문서/02_ERD_스키마정의서.md",
    importance: "업무별",
    category: "데이터",
    summary:
      "Flyway V1~V9 34개 테이블 불변식, 복합 외래 키, 개정(revision)·상태 전이 및 회원·알림·시설 스키마.",
  },
  {
    id: "security",
    title: "마이청약 보안 요구사항",
    path: "산출물/02_설계문서/03_보안요구사항.md",
    importance: "업무별",
    category: "보안",
    summary:
      "임시 쿠키 해시 저장, Origin 검증, no-store, 404 존재 은닉, 429 제한과 후속 JWT 인증 보안.",
  },
  {
    id: "eligibility-rules",
    title: "청약 자격·순위·가점 규칙",
    path: "산출물/02_설계문서/06_청약규칙.md",
    importance: "업무별",
    category: "정책·규칙",
    summary:
      "민영 일반공급 성년·거주 기간·예치금·재당첨 판정 규칙과 미입력/미확인 보류(NEEDS_REVIEW) 원칙.",
  },
  {
    id: "eligibility-impl-spec",
    title: "청약 판정 구현 명세",
    path: "산출물/02_설계문서/06-1_청약판정_구현명세.md",
    importance: "업무별",
    category: "정책·규칙",
    summary:
      "일반공급·특별공급·가점·자격 요약의 판정 입력, 규칙 선택, 보류 조건과 코드 구현 명세.",
  },
  {
    id: "deployment-guide",
    title: "맥미니 배포와 롤백 가이드",
    path: "docs/DEPLOYMENT.md",
    importance: "업무별",
    category: "개발 준비",
    summary:
      "ARM64 이미지 출처 검증(gh attestation), DB 백업·Flyway·권한 적용, 자동 배포 및 실패 시 롤백 절차.",
  },
  {
    id: "mvp-external-api",
    title: "MVP 외부 API 검증 및 연동 권장안",
    path: "docs/MVP_EXTERNAL_API_RESEARCH.md",
    importance: "업무별",
    category: "외부 데이터 조사",
    summary:
      "청약홈·LH·카카오·도보경로·메일 외부 API의 호출 한도, 이용허락, 저장 제약 및 연동 결정 기록.",
  },
  {
    id: "followup-roadmap",
    title: "후속 개선 로드맵 및 품질 검증 체계",
    path: "산출물/02_설계문서/08_후속_개선_로드맵_및_품질_검증_체계.md",
    importance: "업무별",
    category: "기획",
    summary:
      "중간 발표 이후 후속 기능 우선순위, 품질 게이트, 성능·배포 검증 계획.",
  },
  {
    id: "user-flow-review",
    title: "사용자 흐름 설계 검토안",
    path: "산출물/02_설계문서/09_사용자흐름_설계검토안.md",
    importance: "업무별",
    category: "기획",
    summary:
      "비회원 탐색부터 회원 전환·자격 점검·관심 공고·알림까지 전체 화면·API 사용자 흐름 검토.",
  },
  {
    id: "poc-fields",
    title: "외부 API 데이터 필드 명세서",
    path: "research/data-api-poc/reports/데이터_필드_명세서.md",
    importance: "업무별",
    category: "외부 데이터 조사",
    summary: "청약홈 분양정보·주택형 원천 필드와 내부 도메인 컬럼 매핑 명세.",
  },
  {
    id: "openapi-full",
    title: "전체 MVP OpenAPI 계약 (43개 API)",
    path: "산출물/02_설계문서/openapi.yaml",
    importance: "심화",
    category: "API 계약",
    kind: "openapi",
    summary:
      "2027/01/07 최종 발표 목표인 회원·추천·자금·생활환경·알림 포함 43개 API 계약 (현재 38개 구현 · 5개 501 스켈레톤).",
  },
  {
    id: "housing-rule-articles",
    title: "주택공급에 관한 규칙 조문별 판단표",
    path: "산출물/02_설계문서/06-2_주택공급규칙_조문별_판단표.md",
    importance: "심화",
    category: "정책·규칙",
    summary:
      "주택공급에 관한 규칙 법령 조문별 자격 조건 매핑과 자동 판정·보류 기준표.",
  },
  {
    id: "munrae-full-table",
    title: "문래 공고 전문 표 검증",
    path: "산출물/02_설계문서/06-3_문래공고_전문표_검증.md",
    importance: "심화",
    category: "정책·규칙",
    summary:
      "표본 공고(해링턴 플레이스 문래) 입주자모집공고문 원문과 fixture 대조 검증 기록.",
  },
  {
    id: "rental-income-assets",
    title: "공공임대와 소득·자산 근거표",
    path: "산출물/02_설계문서/06-4_임대와_소득자산_근거표.md",
    importance: "심화",
    category: "정책·규칙",
    summary:
      "공공임대·특별공급 유형별 소득 및 자산 기준 공식 출처와 판정 보류 범위 정리.",
  },
  {
    id: "real-notice-fixtures",
    title: "문래 외 실제 공고 Fixture 원문 근거",
    path: "산출물/02_설계문서/06-5_실제공고_fixture_근거.md",
    importance: "심화",
    category: "정책·규칙",
    summary:
      "문래 외 실제 청약 공고 표본의 수집·조회·판정 보류 테스트 입력 및 검증 근거.",
  },
  {
    id: "k6-load-test",
    title: "k6 핵심 조회 API 부하 테스트 비교",
    path: "산출물/03_테스트결과/k6-부하테스트-212.md",
    importance: "심화",
    category: "개발 준비",
    summary:
      "1,200건·12,000건 공고 환경에서 인덱스 개선 전후 조회·추천 API p95·처리량 실측 결과.",
  },
  {
    id: "post-midterm-safety",
    title: "중간 발표 이후 코드 안전장치 개선 계획",
    path: "docs/POST_MIDTERM_CODE_SAFETY.md",
    importance: "심화",
    category: "보안",
    summary:
      "회원 인증·프로필·알림 확장 과정에서 적용한 보안 경계·권한·예외 안전장치 점검 기록.",
  },
  {
    id: "poc-readme",
    title: "데이터 API PoC 실행 안내",
    path: "research/data-api-poc/README.md",
    importance: "심화",
    category: "외부 데이터 조사",
    summary: "외부 데이터 검증용 Python PoC 스크립트 구성 및 실행 방법.",
  },
  {
    id: "poc-summary-final",
    title: "마이청약 데이터 실증 최종 보고서",
    path: "research/data-api-poc/reports/회의_공유용_최종_보고서.md",
    importance: "심화",
    category: "외부 데이터 조사",
    summary:
      "실제 원천 API 응답 표본 기반 데이터 정합성·결측치 실증 분석 결과.",
  },
  {
    id: "poc-api-verify",
    title: "외부 API 호출 검증 결과",
    path: "research/data-api-poc/reports/API_검증_결과.md",
    importance: "심화",
    category: "외부 데이터 조사",
    summary:
      "후보 공공·지도 API별 호출 성공 여부, 할당량, 제약 조건 검증 기록.",
  },
  {
    id: "poc-feasibility",
    title: "기능별 외부 데이터 구현 가능성",
    path: "research/data-api-poc/reports/기능별_구현_가능성.md",
    importance: "심화",
    category: "외부 데이터 조사",
    summary: "MVP 요구사항별 외부 데이터 확보 가능 여부와 대체 설계 판단.",
  },
  {
    id: "poc-quality",
    title: "원천 데이터 품질 분석",
    path: "research/data-api-poc/reports/데이터_품질_분석.md",
    importance: "심화",
    category: "외부 데이터 조사",
    summary: "청약홈 원천 데이터의 누락·형식 편차·정규화 주의점 분석.",
  },
  {
    id: "repo-readme",
    title: "백엔드 저장소 README",
    path: "README.md",
    importance: "참고",
    category: "안내",
    summary:
      "로컬 Docker+bootRun 빠른 실행, 문래 Fixture 적재, /dev/verify 검증 및 Gradle 테스트 명령 요약.",
  },
  {
    id: "poc-apikey-guide",
    title: "외부 API 키 발급 가이드",
    path: "research/data-api-poc/reports/API_키_발급_가이드.md",
    importance: "참고",
    category: "외부 데이터 조사",
    summary: "공공데이터포털·지도 API 개발 키 발급 절차와 보안 보관 주의점.",
  },
  {
    id: "data-api-research",
    title: "마이청약 데이터 및 API 초기 조사서",
    path: "research/마이청약_데이터_API_조사.md",
    importance: "참고",
    category: "외부 데이터 조사",
    summary: "기획 초기 단계의 외부 데이터 출처 전반 조사 자료.",
  },
];

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Backend Markdown is written in another repository but rendered on this
// origin, so only http(s)/mailto and scheme-less (relative/anchor) URLs pass.
// Browsers ignore ASCII whitespace/control characters inside a scheme
// ("java\tscript:"), so they are removed before the scheme is inspected.
function isSafeHref(url) {
  const compact = String(url ?? "").replace(/[\u0000-\u0020\u007f]/g, "");
  if (/^(?:https?|mailto):/i.test(compact)) return true;
  return !/^[a-z][a-z0-9+.-]*:/i.test(compact);
}

/**
 * CommonMark는 `)**로`, `</code>**을`처럼 닫는 `**` 바로 뒤에 한글이 붙으면 굵게로 인식하지 않는다.
 * 그렇게 남은 `**…**`를 같은 문단 안에서만 <strong>으로 바꾼다. <pre> 안의 코드는 건드리지 않는다.
 */
export function repairUnparsedBold(html) {
  return String(html || "")
    .split(/(<pre[\s\S]*?<\/pre>)/g)
    .map((part, index) =>
      index % 2
        ? part
        : part.replace(
            /\*\*(?=[^\s*])((?:[^<*\n]|<code>[^<]*<\/code>)+?)(?<=[^\s*>]|<\/code>)\*\*/g,
            "<strong>$1</strong>",
          ),
    )
    .join("");
}

function stripTags(html) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function slugifyHeading(text, seen) {
  const base =
    text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .trim()
      .replace(/\s+/g, "-") || "section";
  const count = seen.get(base) || 0;
  seen.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

function renderDiagramFigure(diagram) {
  const cap = escapeHtml(diagram.caption);
  const w = diagram.width || 960;
  const h = diagram.height || 540;
  return `<figure class="source-diagram" data-diagram-id="${escapeHtml(diagram.id)}"><figcaption>${cap}</figcaption><div class="diagram-scroll" tabindex="0" role="region" aria-label="${cap}"><img class="diagram-light" alt="${cap}" width="${w}" height="${h}" src="./diagrams/${escapeHtml(diagram.id)}-light.svg" style="width:${w}px;max-width:none"><img class="diagram-dark" alt="${cap}" width="${w}" height="${h}" src="./diagrams/${escapeHtml(diagram.id)}-dark.svg" style="width:${w}px;max-width:none"></div></figure>`;
}

function isAsciiFlowDiagram(lang, code) {
  if (lang && lang !== "text" && lang !== "plaintext") return false;
  return /[┌┐┘]/.test(code) && /[─│▶▼▲◀]|-->/.test(code);
}

function normalizeHeadingKey(text) {
  return String(text || "")
    .replace(/#/g, "")
    .replace(/^[0-9]+(?:\.[0-9]+)*\.?\s*/, "")
    .replace(/·.*$/, "")
    .replace(/\(.*?\)/g, "")
    .replace(/\s+/g, "")
    .trim();
}

function headingSimilarityScore(diagram, headingPlain, preferCaption = false) {
  const hNorm = normalizeHeadingKey(headingPlain);
  if (!hNorm) return 0;
  const capNorm = normalizeHeadingKey(diagram.caption);
  if (preferCaption && capNorm === hNorm) return 120;
  for (const candidate of [diagram.afterHeadingText, diagram.caption]) {
    const cNorm = normalizeHeadingKey(candidate);
    if (!cNorm) continue;
    if (cNorm === hNorm) return 100;
    if (hNorm.includes(cNorm) || cNorm.includes(hNorm)) return 70;
    const prefixLen = Math.min(4, cNorm.length, hNorm.length);
    if (
      prefixLen >= 3 &&
      cNorm.slice(0, prefixLen) === hNorm.slice(0, prefixLen)
    )
      return 40;
  }
  return 0;
}

function injectRemainingDiagrams(html, remaining) {
  if (!remaining.length) return html;
  let out = html;
  const headingMatches = [
    ...out.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g),
  ].map((m) => ({
    fullTag: m[0],
    plain: stripTags(m[1]),
  }));
  const unplaced = [];
  for (const diag of [...remaining].reverse()) {
    const figure = renderDiagramFigure(diag);
    let best = null;
    let bestScore = 0;
    for (const hm of headingMatches) {
      const score = headingSimilarityScore(diag, hm.plain);
      if (score > bestScore) {
        bestScore = score;
        best = hm;
      }
    }
    if (best && bestScore >= 40) {
      const escapedTag = best.fullTag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const replaceRe = new RegExp(`(${escapedTag})`);
      if (replaceRe.test(out)) {
        out = out.replace(replaceRe, `$1${figure}`);
        continue;
      }
    }
    unplaced.unshift(figure);
  }
  if (unplaced.length) {
    const firstH2 = out.indexOf("<h2 ");
    if (firstH2 >= 0) {
      out = out.slice(0, firstH2) + unplaced.join("") + out.slice(firstH2);
    } else {
      out += unplaced.join("");
    }
  }
  return out;
}

const CI_SUMMARY_HTML =
  '<div class="ci-summary"><div><strong>10개</strong><span>develop 필수 상태 검사</span></div><div><strong>LINE 70%+</strong><span>단위·통합 합산 커버리지</span></div><div><strong>1명+</strong><span>팀 리뷰 승인 (공통 설정은 Code Owner)</span></div></div>';

const CI_FLOW_BLOCKS = [
  {
    headingPrefix: "결정",
    html: '<ol class="ci-flow" aria-label="CI 검사 흐름"><li><strong>코드 작성 및 Push</strong><span>이슈 번호 기반 작업 브랜치</span></li><li><strong>PR 생성</strong><span>GitHub Actions 병렬 자동 검증</span></li><li><strong>필수 검사 10개</strong><span>브랜치·PR·보안·OpenAPI·백엔드 CI</span></li><li><strong>코드 리뷰</strong><span>멘토/팀원 1명+, 공통은 Code Owner</span></li><li><strong>develop 병합</strong><span>Squash merge 및 보드 자동 갱신</span></li><li><strong>main 및 발표</strong><span>검증된 통합본만 발표 브랜치 반영</span></li></ol>',
  },
  {
    headingPrefix: "백엔드 빌드 및 검증",
    html: '<ol class="ci-flow" aria-label="백엔드 검증 단계"><li><strong>Gradle + Checkstyle</strong><span>Wrapper 무결성·컴파일·코드 스타일</span></li><li><strong>JUnit 5 + ArchUnit</strong><span>단위 테스트 및 13개 계층·보안 의존 규칙</span></li><li><strong>Testcontainers</strong><span>PostgreSQL 17.12 + Flyway V1~V9 통합 검증</span></li><li><strong>JaCoCo 70%+</strong><span>단위·통합 실행 합산 라인 커버리지</span></li><li><strong>SonarQube Cloud</strong><span>품질·보안 게이트 및 리포트 아카이브</span></li></ol>',
  },
  {
    headingPrefix: "CD",
    html: '<ol class="ci-flow" aria-label="배포 파이프라인 계획"><li><strong>Docker 이미지 빌드</strong><span>비루트 컨테이너 패키징</span></li><li><strong>Trivy / SBOM</strong><span>이미지 취약점 및 구성 요소 점검</span></li><li><strong>GHCR</strong><span>검증된 이미지 레지스트리 등록</span></li><li><strong>테스트/운영 배포</strong><span>서버 확정 및 승인 후 배포</span></li><li><strong>Health Check / Rollback</strong><span>대표 API 스모크 검증·실패 시 즉시 복구</span></li></ol>',
  },
];

function enhanceCiCdEasyHtml(html) {
  let out = html.replace(/(<\/h1>)/, `$1${CI_SUMMARY_HTML}`);
  for (const flow of CI_FLOW_BLOCKS) {
    const escaped = flow.headingPrefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(<h2[^>]*>${escaped}[^<]*<\\/h2>)`);
    if (regex.test(out)) {
      out = out.replace(regex, `$1${flow.html}`);
    } else {
      out += flow.html;
    }
  }
  return out;
}

function sanitizeInlineHtml(rawHtml, sourceCommit) {
  const trimmed = String(rawHtml || "").trim();
  if (!trimmed || trimmed.startsWith("<!--")) return "";
  if (/^<\/?(?:div|sub|sup|br)\b/i.test(trimmed)) {
    if (/^<br\b/i.test(trimmed)) return "<br>";
    if (/^<div\b/i.test(trimmed)) return "<div>";
    if (/^<\/div>/i.test(trimmed)) return "</div>";
    if (/^<sub\b/i.test(trimmed)) return "<sub>";
    if (/^<\/sub>/i.test(trimmed)) return "</sub>";
  }
  const imgMatch = trimmed.match(/<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/i);
  if (imgMatch) {
    const src = imgMatch[1];
    const alt =
      trimmed.match(/\balt=["']([^"']*)["']/i)?.[1] || "저장소 시각 자료";
    const href = /^https?:\/\//i.test(src)
      ? src
      : `https://github.com/kt-techup-back1/my-cheongyak/blob/${sourceCommit || "develop"}/${src.replace(/^\.?\//, "")}`;
    return `<a class="badge" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(alt)}</a>`;
  }
  return escapeHtml(trimmed);
}

function renderMdastInline(nodes, ctx) {
  return (nodes || [])
    .map((node) => {
      switch (node.type) {
        case "text":
          return escapeHtml(node.value);
        case "inlineCode":
          return `<code>${escapeHtml(node.value)}</code>`;
        case "strong":
          return `<strong>${renderMdastInline(node.children, ctx)}</strong>`;
        case "emphasis":
          return `<em>${renderMdastInline(node.children, ctx)}</em>`;
        case "delete":
          return `<del>${renderMdastInline(node.children, ctx)}</del>`;
        case "break":
          return "<br>";
        case "link": {
          const href = String(node.url || "");
          if (!isSafeHref(href)) return renderMdastInline(node.children, ctx);
          const external = /^https?:\/\//i.test(href);
          const attrs = external
            ? ' target="_blank" rel="noopener noreferrer"'
            : "";
          return `<a href="${escapeHtml(href)}"${attrs}>${renderMdastInline(node.children, ctx)}</a>`;
        }
        case "image": {
          const src = String(node.url || "");
          const alt = String(node.alt || "배지");
          if (src.startsWith("./diagrams/") || src.startsWith("/images/")) {
            return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy">`;
          }
          return `<span class="badge">${escapeHtml(alt)}</span>`;
        }
        case "html":
          return sanitizeInlineHtml(node.value, ctx.sourceCommit);
        default:
          return node.children
            ? renderMdastInline(node.children, ctx)
            : escapeHtml(node.value || "");
      }
    })
    .join("");
}

function renderMdastBlocks(nodes, ctx) {
  return (nodes || [])
    .map((node) => {
      switch (node.type) {
        case "heading": {
          const depth = Math.min(6, Math.max(1, node.depth || 2));
          const inner = renderMdastInline(node.children, ctx);
          const plain = stripTags(inner);
          ctx.currentHeadingText = plain;
          if (depth === 1) return `<h1>${inner}</h1>`;
          const id = slugifyHeading(plain, ctx.seenSlugs);
          if (depth === 2 || depth === 3) {
            ctx.toc.push({ level: depth, id, text: plain });
          }
          return `<h${depth} id="${escapeHtml(id)}">${inner}</h${depth}>`;
        }
        case "paragraph":
          return `<p>${renderMdastInline(node.children, ctx)}</p>`;
        case "blockquote":
          return `<blockquote>${renderMdastBlocks(node.children, ctx)}</blockquote>`;
        case "thematicBreak":
          return "<hr>";
        case "list": {
          const tag = node.ordered ? "ol" : "ul";
          const startAttr =
            node.ordered && node.start && node.start !== 1
              ? ` start="${node.start}"`
              : "";
          const items = (node.children || [])
            .map((li) => {
              const children = li.children || [];
              const contentHtml =
                children.length === 1 && children[0].type === "paragraph"
                  ? renderMdastInline(children[0].children, ctx)
                  : renderMdastBlocks(children, ctx);
              const checkPrefix =
                typeof li.checked === "boolean"
                  ? `<input type="checkbox" disabled${li.checked ? " checked" : ""} aria-label="${escapeHtml(stripTags(contentHtml) || (li.checked ? "완료 항목" : "미완료 항목"))}"> `
                  : "";
              return `<li>${checkPrefix}${contentHtml}</li>`;
            })
            .join("");
          return `<${tag}${startAttr}>${items}</${tag}>`;
        }
        case "table": {
          const [headerRow, ...bodyRows] = node.children || [];
          const headCells = (headerRow?.children || [])
            .map(
              (cell) =>
                `<th scope="col">${renderMdastInline(cell.children, ctx)}</th>`,
            )
            .join("");
          const rowsHtml = bodyRows
            .map(
              (row) =>
                `<tr>${(row.children || [])
                  .map(
                    (cell) =>
                      `<td>${renderMdastInline(cell.children, ctx)}</td>`,
                  )
                  .join("")}</tr>`,
            )
            .join("");
          return `<div class="table-wrap"><table><thead><tr>${headCells}</tr></thead><tbody>${rowsHtml}</tbody></table></div>`;
        }
        case "code": {
          const normalizedLang = String(node.lang || "")
            .trim()
            .toLowerCase();
          const text = String(node.value || "");
          if (
            normalizedLang === "mermaid" ||
            isAsciiFlowDiagram(normalizedLang, text)
          ) {
            let pickIdx = -1;
            let bestScore = 0;
            for (let i = 0; i < ctx.availableDiagrams.length; i += 1) {
              const sc = headingSimilarityScore(
                ctx.availableDiagrams[i],
                ctx.currentHeadingText,
                true,
              );
              if (sc > bestScore) {
                bestScore = sc;
                pickIdx = i;
              }
            }
            if (pickIdx < 0 && ctx.availableDiagrams.length > 0) pickIdx = 0;
            if (pickIdx >= 0) {
              const [picked] = ctx.availableDiagrams.splice(pickIdx, 1);
              return renderDiagramFigure(picked);
            }
            return `<div class="callout info"><div class="callout-title">구조 흐름 요약</div><p>원본 문서의 다이어그램 블록입니다. 텍스트 원본 노출 없이 핵심 연결 관계를 본문과 시각화 탭에서 안내합니다.</p></div>`;
          }
          const cls = normalizedLang
            ? ` class="language-${escapeHtml(normalizedLang)}"`
            : "";
          return `<div class="code-block"><pre tabindex="0"><code${cls}>${escapeHtml(text)}</code></pre></div>`;
        }
        case "html":
          return sanitizeInlineHtml(node.value, ctx.sourceCommit);
        default:
          return node.children ? renderMdastBlocks(node.children, ctx) : "";
      }
    })
    .join("\n");
}

/**
 * @param {{
 *   meta: Record<string, any>,
 *   markdown: string,
 *   diagrams?: Record<string, any>[],
 *   sourceCommit?: string,
 *   sourceDate?: string,
 *   mode?: string
 * }} opts
 */
export function buildMarkdownDocument({
  meta,
  markdown,
  diagrams = [],
  sourceCommit = "",
  sourceDate = "",
  mode = "public",
}) {
  const sanitizedMd = sanitizePortalText(markdown, mode);
  const sha256 = crypto.createHash("sha256").update(sanitizedMd).digest("hex");
  const sortedDiagrams = [...diagrams].sort(
    (a, b) => a.orderInDoc - b.orderInDoc,
  );
  const ctx = {
    availableDiagrams: [...sortedDiagrams],
    /** @type {{ level: number, id: string, text: string }[]} */
    toc: [],
    seenSlugs: new Map(),
    currentHeadingText: "",
    sourceCommit,
  };
  const tree = markdownParser.parse(sanitizedMd);
  let renderedHtml = repairUnparsedBold(renderMdastBlocks(tree.children, ctx));
  renderedHtml = injectRemainingDiagrams(renderedHtml, ctx.availableDiagrams);
  const { toc } = ctx;

  const originalHtml = renderedHtml;
  const easyHtml =
    meta.id === "ci-cd" ? enhanceCiCdEasyHtml(renderedHtml) : renderedHtml;
  const searchText = stripTags(renderedHtml).slice(0, 3000);

  return {
    ...meta,
    sourceCommit,
    sourceDate,
    sha256,
    stale: false,
    originalRestricted: false,
    toc,
    searchText,
    easyHtml,
    originalHtml,
  };
}

function formatExampleValue(mediaObj) {
  if (!mediaObj) return null;
  if (mediaObj.example !== undefined && mediaObj.example !== null) {
    return typeof mediaObj.example === "string"
      ? mediaObj.example
      : JSON.stringify(mediaObj.example, null, 2);
  }
  const firstNamed = Object.values(mediaObj.examples || {})[0];
  if (firstNamed?.value !== undefined && firstNamed?.value !== null) {
    return typeof firstNamed.value === "string"
      ? firstNamed.value
      : JSON.stringify(firstNamed.value, null, 2);
  }
  return null;
}
function refName(ref) {
  return typeof ref === "string" ? ref.split("/").pop() : "";
}

function resolveObject(node, root) {
  if (!node || typeof node !== "object") return node;
  if (
    node.$ref &&
    typeof node.$ref === "string" &&
    node.$ref.startsWith("#/")
  ) {
    const parts = node.$ref.slice(2).split("/");
    let cur = root;
    for (const p of parts) cur = cur?.[p];
    return cur || node;
  }
  return node;
}

function describeSchemaSummary(schemaNode) {
  if (!schemaNode) return "object";
  if (schemaNode.$ref) return refName(schemaNode.$ref);
  const parts = [schemaNode.type || (schemaNode.oneOf ? "oneOf" : "object")];
  if (schemaNode.format) parts.push(`형식: ${schemaNode.format}`);
  if (schemaNode.pattern) parts.push(`패턴: ${schemaNode.pattern}`);
  if (Array.isArray(schemaNode.enum))
    parts.push(`허용 값: ${JSON.stringify(schemaNode.enum)}`);
  if (schemaNode.minimum !== undefined)
    parts.push(`최소: ${schemaNode.minimum}`);
  if (schemaNode.maximum !== undefined)
    parts.push(`최대: ${schemaNode.maximum}`);
  return parts.join(" · ");
}

function buildApiSchemas(spec, mode) {
  const rawSchemas = spec?.components?.schemas || {};
  return Object.entries(rawSchemas).map(([name, def]) => {
    const reqSet = new Set(def?.required || []);
    const properties = Object.entries(def?.properties || {}).map(
      ([field, prop]) => ({
        field,
        type: describeSchemaSummary(prop),
        required: reqSet.has(field),
        nullable: Boolean(
          prop?.nullable ||
          (Array.isArray(prop?.type) && prop.type.includes("null")),
        ),
        description: sanitizePortalText(prop?.description || "", mode),
      }),
    );
    const combinations = (def?.oneOf || def?.anyOf || def?.allOf || [])
      .map((item) => describeSchemaSummary(item))
      .filter(Boolean);
    return {
      name,
      description: sanitizePortalText(def?.description || "", mode),
      schema: describeSchemaSummary(def),
      properties,
      combinations,
    };
  });
}

export function buildOpenApiDocument({
  meta,
  yamlText,
  sourceCommit = "",
  sourceDate = "",
  mode = "public",
}) {
  const sanitizedYaml = sanitizePortalText(yamlText, mode);
  const sha256 = crypto
    .createHash("sha256")
    .update(sanitizedYaml)
    .digest("hex");
  const spec = parseYamlText(sanitizedYaml);
  const notImplemented = new Set(
    spec?.["x-scaffolding-contract"]?.notImplemented?.operationIds || [],
  );

  const ops = {};
  const byTag = new Map();
  const methods = ["get", "post", "put", "delete", "patch"];

  for (const [apiPath, pathItem] of Object.entries(spec?.paths || {})) {
    const pathParams = (pathItem?.parameters || []).map((p) =>
      resolveObject(p, spec),
    );
    for (const method of methods) {
      const op = pathItem?.[method];
      if (!op) continue;
      const opId = op.operationId || `${method}_${apiPath}`;
      const key = `op-${opId}`;
      const mergedParams = [
        ...pathParams,
        ...(op.parameters || []).map((p) => resolveObject(p, spec)),
      ];
      const parameters = mergedParams.map((p) => ({
        name: p.name,
        where: p.in || "query",
        required: Boolean(p.required),
        schema: describeSchemaSummary(p.schema),
        description: sanitizePortalText(p.description || "", mode),
      }));

      const reqBody = resolveObject(op.requestBody, spec);
      const request = Object.entries(reqBody?.content || {}).map(
        ([media, mediaObj]) => ({
          media,
          schema: describeSchemaSummary(mediaObj?.schema),
          ref: mediaObj?.schema?.$ref ? refName(mediaObj.schema.$ref) : null,
          description: sanitizePortalText(reqBody?.description || "", mode),
          example: formatExampleValue(mediaObj),
        }),
      );

      const responses = Object.entries(op.responses || {}).map(
        ([code, rawRes]) => {
          const res = resolveObject(rawRes, spec);
          const headers = Object.entries(res?.headers || {}).map(
            ([hName, rawHeader]) => {
              const h = resolveObject(rawHeader, spec);
              return {
                name: hName,
                description: sanitizePortalText(h?.description || "", mode),
                schema: describeSchemaSummary(h?.schema),
              };
            },
          );
          const body = Object.entries(res?.content || {}).map(
            ([media, mediaObj]) => ({
              media,
              schema: describeSchemaSummary(mediaObj?.schema),
              ref: mediaObj?.schema?.$ref
                ? refName(mediaObj.schema.$ref)
                : null,
              description: "",
              example: formatExampleValue(mediaObj),
            }),
          );
          return {
            code,
            description: sanitizePortalText(res?.description || "", mode),
            headers,
            body,
          };
        },
      );

      const descText = sanitizePortalText(op.description || "", mode);
      const reqMatches = [...descText.matchAll(/\b(?:FR|AC)-\d{2}\b/g)].map(
        (m) => m[0],
      );
      const tagName = op.tags?.[0] || "기본 API";
      if (!byTag.has(tagName)) byTag.set(tagName, []);
      byTag.get(tagName).push({ key, method: method.toUpperCase(), opId });

      ops[key] = {
        operationId: opId,
        tag: tagName,
        summary: sanitizePortalText(op.summary || opId, mode),
        description: descText,
        body: descText || sanitizePortalText(op.summary || "", mode),
        method: method.toUpperCase(),
        path: apiPath,
        scaffoldingStatus: notImplemented.has(opId)
          ? "stub-501"
          : "implemented-or-target",
        requirements: [...new Set(reqMatches)],
        security: op.security || [],
        parameters,
        bodyRequired: Boolean(reqBody?.required),
        request,
        responses,
      };
    }
  }

  const schemas = buildApiSchemas(spec, mode);
  const toc = [];
  const seenSlugs = new Map();
  for (const [tag, entries] of byTag.entries()) {
    const tagId = `tag-${slugifyHeading(tag, seenSlugs)}`;
    toc.push({ level: 2, id: tagId, text: `${tag} (${entries.length})` });
    for (const entry of entries) {
      toc.push({
        level: 3,
        id: entry.key,
        text: `${entry.method} ${entry.opId}`,
      });
    }
  }
  toc.push({
    level: 2,
    id: "openapi-schemas",
    text: `스키마 정의 (${schemas.length})`,
  });
  toc.push({ level: 2, id: "raw-openapi-yaml", text: "전체 원본 YAML 원문" });

  const originalSections = [];
  const origSlugs = new Map();
  for (const [tag, entries] of byTag.entries()) {
    const tagId = `tag-${slugifyHeading(tag, origSlugs)}`;
    originalSections.push(
      `<h2 id="${escapeHtml(tagId)}">${escapeHtml(tag)} (${entries.length})</h2>`,
    );
    for (const entry of entries) {
      const opObj = ops[entry.key];
      originalSections.push(
        `<h3 id="${escapeHtml(entry.key)}"><code>${escapeHtml(entry.method)} ${escapeHtml(opObj.path)}</code> · ${escapeHtml(opObj.summary)}</h3><p>${escapeHtml(opObj.description || opObj.summary)}</p>`,
      );
    }
  }
  originalSections.push(
    `<h2 id="openapi-schemas">스키마 정의 (${schemas.length})</h2><div class="table-wrap"><table><thead><tr><th scope="col">스키마</th><th scope="col">형식</th><th scope="col">설명</th></tr></thead><tbody>${schemas
      .map(
        (s) =>
          `<tr><td><code>${escapeHtml(s.name)}</code></td><td>${escapeHtml(s.schema)}</td><td>${escapeHtml(s.description)}</td></tr>`,
      )
      .join("")}</tbody></table></div>`,
  );
  originalSections.push(
    `<h2 id="raw-openapi-yaml">전체 원본 YAML 원문</h2><div class="code-block"><pre><code class="language-yaml">${escapeHtml(sanitizedYaml)}</code></pre></div>`,
  );

  const originalHtml = originalSections.join("");
  const searchText = [
    meta.title,
    ...Object.values(ops).map(
      (o) => `${o.method} ${o.path} ${o.operationId} ${o.summary}`,
    ),
    ...schemas.map((s) => `${s.name} ${s.description}`),
  ]
    .join(" ")
    .slice(0, 12000);

  return {
    ...meta,
    sourceCommit,
    sourceDate,
    sha256,
    stale: false,
    originalRestricted: false,
    toc,
    searchText,
    apiLearning: {
      info: {
        title: sanitizePortalText(spec?.info?.title || meta.title, mode),
        version: spec?.info?.version || "",
        description: sanitizePortalText(spec?.info?.description || "", mode),
      },
      servers: (spec?.servers || [])
        .map((s) => (typeof s === "string" ? s : s?.url || ""))
        .filter(Boolean),
      ops,
      schemas,
    },
    easyHtml: "",
    originalHtml,
  };
}

export function augmentGlossaryWithTerms(baseGlossary, openApiDocs = []) {
  const glossary = baseGlossary.map((item) => ({ ...item }));
  const known = new Set(glossary.flatMap((g) => g.aliases || [g.term]));

  const registerTerm = (
    term,
    simple,
    sourceDocId = "openapi-first",
    sourceAnchor = "openapi-schemas",
  ) => {
    if (!term || known.has(term)) return;
    known.add(term);
    glossary.push({
      id: `auto-${term.toLowerCase().replace(/[^a-z0-9가-힣_-]/g, "-")}`,
      term,
      en: term,
      simple:
        simple ||
        `${term} — OpenAPI 계약에서 사용하는 스키마·필드·파라미터 식별자입니다.`,
      example: "",
      aliases: [term],
      contextAliases: [],
      sourceDocId,
      sourceAnchor,
    });
  };

  for (const doc of openApiDocs) {
    if (!doc.apiLearning) continue;
    for (const schema of doc.apiLearning.schemas || []) {
      registerTerm(
        schema.name,
        schema.description ||
          `${schema.name} (${schema.schema}) 데이터 구조입니다.`,
        doc.id,
        "openapi-schemas",
      );
      for (const prop of schema.properties || []) {
        registerTerm(
          prop.field,
          prop.description ||
            `${schema.name} 스키마의 ${prop.field} (${prop.type}) 필드입니다.`,
          doc.id,
          "openapi-schemas",
        );
      }
    }
    for (const [opKey, op] of Object.entries(doc.apiLearning.ops || {})) {
      for (const param of op.parameters || []) {
        registerTerm(
          param.name,
          param.description ||
            `${op.operationId} 요청의 ${param.where} 파라미터(${param.schema})입니다.`,
          doc.id,
          opKey,
        );
      }
    }
  }

  const EXTRA_SKELETON_TERMS = [
    [
      "DatabaseSettingsCheck",
      "앱 기동 시 DB 연결 주소·계정·프로필 오설정을 사전 점검해 공용 DB 사고를 막는 설정 검사기입니다.",
    ],
    [
      "PersonalRequestFilter",
      "개인화/임시 입력 경로에 Cache-Control: no-store와 Origin 출처 일치(CSRF 방어)를 강제하는 보안 필터입니다.",
    ],
    [
      "ScaffoldingProfiles",
      "개발(local/shared-dev/test) 프로필과 발표(demo) 프로필의 API·문서 노출 경계를 정의한 상수 클래스입니다.",
    ],
    [
      "ArchUnit",
      "계층 간 잘못된 참조나 도메인 간 내부 패키지 침범을 단위 테스트로 자동 차단하는 아키텍처 검증 도구입니다.",
    ],
    [
      "Testcontainers",
      "통합 테스트 실행 시 실제 PostgreSQL 17.12 컨테이너를 독립 기동해 Flyway와 쿼리를 검증하는 도구입니다.",
    ],
    [
      "REPEATABLE_READ",
      "하나의 트랜잭션 안에서 여러 테이블을 읽을 때 중간에 다른 트랜잭션이 커밋한 변경이 섞이지 않게 같은 시점의 스냅샷을 보장하는 격리 수준입니다.",
    ],
    [
      "NoticeLinks",
      "공고 원문 URL의 스킴을 검사해 http/https가 아닌 javascript: 등 위험한 링크를 null로 걸러내는 유틸리티입니다.",
    ],
    [
      "GuestAnswersValidator",
      "비회원 청약 답변 JSON의 허용 키, 실제 날짜, 금액 범위, 법정동 코드와 키 생략/null 차이를 검증하는 컴포넌트입니다.",
    ],
  ];
  for (const [term, desc] of EXTRA_SKELETON_TERMS) {
    registerTerm(term, desc, "learning-guide", "");
  }

  return glossary;
}
