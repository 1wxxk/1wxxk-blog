/**
 * 설계 결정 기록(Decision Records).
 *
 * 원칙
 * - `reasons`·`revisit`은 백엔드 저장소 문서·코드에 실제로 있는 문장만 근거로 씁니다.
 *   각 근거는 `evidence`(문서 id + 앵커)로 포털 안에서 바로 열 수 있어야 합니다.
 * - 팀 문서에 적히지 않은 대안·장단점은 `basis: "general"`로 표시합니다. 화면에서
 *   "팀 문서 미명시 · 일반론"으로 구분되며, 팀이 합의한 사항으로 읽히면 안 됩니다.
 * - `code`는 결정이 구현된 백엔드 파일입니다. 이 경로가 바뀌면 동기화가 해설
 *   재검토 대상(staleness)으로 표시하고 자동 병합을 보류합니다.
 * - 정답 코드는 싣지 않습니다.
 */

const DOC = "doc";
const GENERAL = "general";

export const DESIGN_DECISIONS = [
  {
    id: "modular-monolith",
    title: "서버는 하나, 내부는 업무별로 나눈 모듈러 모놀리스",
    area: "아키텍처",
    summary:
      "서버를 하나만 운영하되 코드는 회원·공고·자격·자금 등 업무별 패키지로 나눕니다.",
    problem:
      "5명이 서로 다른 기능을 동시에 만들면서도 배포와 운영 부담은 낮아야 합니다.",
    decision:
      "단일 Spring Boot 서버와 단일 Gradle 프로젝트로 시작하고, 도메인별 Controller·Service·Repository를 분리합니다.",
    reasons: [
      {
        text: "다섯 명이 기능별로 개발하되 배포·운영 복잡도를 줄이기 위해서입니다.",
        basis: DOC,
      },
    ],
    alternatives: [
      {
        name: "MSA · Kafka · Redis 도입",
        basis: DOC,
        pros: "도메인별 독립 배포와 확장",
        cons: "운영·배포 복잡도 증가. 팀 문서는 도입 시점을 '실제 병목과 운영 요구가 확인될 때'로 미룹니다.",
      },
      {
        name: "패키지 구분 없는 단일 계층 구조",
        basis: GENERAL,
        pros: "초기 구조가 단순",
        cons: "5명이 같은 파일을 동시에 수정하기 쉽고 도메인 경계가 흐려집니다.",
      },
    ],
    tradeoffs: [
      {
        gain: "서버 하나만 배포·운영하면 되고 팀원이 도메인별로 병렬 개발할 수 있습니다.",
        cost: "도메인 경계는 코드 규칙으로 지켜야 합니다. 그래서 ArchUnit 규칙이 빌드에서 경계를 검사합니다.",
      },
    ],
    revisit: [
      {
        text: "MSA, Kafka, Redis 등은 실제 병목과 운영 요구가 확인될 때 검토합니다.",
        basis: DOC,
      },
    ],
    evidence: [
      {
        docId: "architecture",
        anchor: "1-전체-구조",
        label: "아키텍처 1. 전체 구조",
      },
      {
        docId: "architecture",
        anchor: "4-기술-스택",
        label: "아키텍처 4. 기술 스택",
      },
    ],
    code: ["src/test/java/kr/co/mycheongyak/ArchitectureTest.java"],
    trackIds: ["common-setup"],
    issues: [],
  },
  {
    id: "service-contract",
    title: "다른 도메인의 데이터는 Service 공개 메서드로만 읽는다",
    area: "아키텍처",
    summary:
      "자격 분석이 공고 데이터를 읽을 때 공고 Repository를 직접 부르지 않고 공고 Service의 조회 계약만 호출합니다.",
    problem:
      "도메인끼리 서로의 저장소와 내부 구조를 알면 한쪽 변경이 다른 쪽을 깨뜨립니다.",
    decision:
      "각 도메인은 web → application → persistence 한 방향으로만 호출하고, 다른 도메인 데이터는 그 도메인의 Service를 통해서만 가져옵니다.",
    reasons: [
      {
        text: "호출 경계를 서비스의 공개 메서드와 입력·결과 DTO로 표현합니다. 구현체가 실제로 달라지는 외부 연동 경계 등에서만 인터페이스를 검토합니다.",
        basis: DOC,
      },
      {
        text: "규칙은 ArchitectureTest가 빌드에서 검사하므로 사람의 기억에 의존하지 않습니다.",
        basis: DOC,
      },
    ],
    alternatives: [
      {
        name: "모든 경계에 인터페이스 추가",
        basis: DOC,
        pros: "구현 교체가 쉬움",
        cons: "문서는 구현체가 실제로 달라지는 경우에만 검토하도록 제한합니다. 지금은 구현체가 하나라 파일만 늘어납니다.",
      },
      {
        name: "다른 도메인 Repository 직접 호출",
        basis: GENERAL,
        pros: "코드가 짧음",
        cons: "테이블 구조 변경이 도메인 밖까지 번지고, 소속·개정 검증을 호출자마다 반복하게 됩니다.",
      },
    ],
    tradeoffs: [
      {
        gain: "공고 조회 담당이 내부 구현을 바꿔도 자격 분석 코드는 계약(requireEligibilitySource)만 지키면 됩니다.",
        cost: "도메인 사이에 필요한 조회는 공개 메서드를 먼저 설계해야 하고, 두 담당자가 계약을 합의해야 합니다.",
      },
    ],
    revisit: [
      {
        text: "구현체가 실제로 달라지는 외부 연동 경계에서는 인터페이스 도입을 검토합니다.",
        basis: DOC,
      },
    ],
    evidence: [
      {
        docId: "architecture",
        anchor: "2-내부-코드-구조",
        label: "아키텍처 2. 내부 코드 구조",
      },
      { docId: "repo-readme", anchor: null, label: "README 도메인 호출 규칙" },
    ],
    code: [
      "src/test/java/kr/co/mycheongyak/ArchitectureTest.java",
      "src/main/java/kr/co/mycheongyak/housing/application/AnnouncementQueryService.java",
      "src/main/java/kr/co/mycheongyak/eligibility/application/EligibilityService.java",
    ],
    trackIds: ["announcement-api", "eligibility"],
    issues: [62, 69, 71],
  },
  {
    id: "same-snapshot-read",
    title: "공고·공급·일정은 한 번의 읽기 트랜잭션으로 같은 개정을 읽는다",
    area: "데이터 일관성",
    summary:
      "수집기가 공고를 개정(revision)하는 중에도 한 요청 안의 공고·공급·일정·수량은 같은 시점의 데이터여야 합니다.",
    problem:
      "상세는 공고·공급·일정·수량을 여러 번의 SELECT로 나눠 읽습니다. 그 사이에 수집기가 커밋하면 구버전과 신버전이 섞입니다.",
    decision:
      "조회 메서드를 읽기 전용 REPEATABLE_READ 트랜잭션으로 묶고, 자격 분석에는 이 조회 결과(공고 버전 포함)를 그대로 넘깁니다.",
    reasons: [
      {
        text: "공고와 공급·일정은 한 조회 결과로 읽어 같은 공고 버전을 사용합니다. 트랜잭션 밖에서 자격 결과를 계산할 때는 해당 조회 결과와 임시 답변 사본을 사용합니다.",
        basis: DOC,
      },
    ],
    alternatives: [
      {
        name: "기본 READ_COMMITTED 유지",
        basis: GENERAL,
        pros: "추가 설정 없음",
        cons: "한 메서드 안에서도 두 번째 SELECT가 다른 트랜잭션의 커밋을 볼 수 있어 데이터가 섞일 수 있습니다.",
      },
      {
        name: "요청마다 공고 전체를 한 번의 쿼리로 읽기",
        basis: GENERAL,
        pros: "격리 수준을 올리지 않아도 됨",
        cons: "단지·주택형·공급·일정이 모두 걸린 거대한 조인이 되어 쿼리와 매핑이 복잡해집니다.",
      },
    ],
    tradeoffs: [
      {
        gain: "판정에 쓴 revision과 하위 데이터가 같은 시점임을 보장합니다.",
        cost: "읽기 트랜잭션이 길어지면 DB 자원을 오래 잡고, 호출하는 쪽이 바깥 트랜잭션으로 감싸면 격리 수준이 의도대로 적용되는지 확인해야 합니다. 현재 EligibilityService는 별도 트랜잭션 없이 공고 조회를 호출합니다.",
      },
    ],
    revisit: [
      {
        text: "팀 문서에 명시된 변경 조건은 없습니다. 상세 응답이 커지거나 수집 주기가 짧아지면 팀에서 다시 판단해야 합니다.",
        basis: GENERAL,
      },
    ],
    evidence: [
      {
        docId: "architecture",
        anchor: "도메인-내부-처리와-연결-경계",
        label: "아키텍처 · 도메인 내부 처리와 연결 경계",
      },
      {
        docId: "erd-schema",
        anchor: "2-테이블과-제약",
        label: "ERD 2. revision·지문",
      },
    ],
    code: [
      "src/main/java/kr/co/mycheongyak/housing/application/AnnouncementQueryService.java",
      "src/main/java/kr/co/mycheongyak/eligibility/application/EligibilityService.java",
    ],
    trackIds: ["announcement-api", "eligibility"],
    issues: [61, 62, 71],
  },
  {
    id: "collect-then-store",
    title:
      "공고는 미리 수집·정제해 저장하고, 실패해도 기존 데이터를 지우지 않는다",
    area: "데이터 수집",
    summary:
      "사용자 요청마다 청약홈을 부르지 않고, 스케줄러가 수집한 데이터를 우리 DB에서 조회합니다.",
    problem:
      "외부 API는 일부 페이지가 실패하거나 같은 공고가 반복해서 들어올 수 있습니다.",
    decision:
      "수집한 데이터를 검증·정규화해 저장하고, 원천 키 유일 제약으로 중복을 막으며, 외부 호출과 DB 트랜잭션을 분리합니다.",
    reasons: [
      {
        text: "공고를 미리 수집·정제하여 저장합니다. 원천 키를 고유 제약으로 관리하고 마지막 정상 수신 시각, 누락과 취소의 확인 상태를 기록합니다.",
        basis: DOC,
      },
      {
        text: "수집이 실패해도 기존 데이터를 지우지 않으며, 같은 공고를 다시 수집해도 UQ(source, house_manage_no, notice_no) 때문에 행이 늘지 않습니다.",
        basis: DOC,
      },
    ],
    alternatives: [
      {
        name: "요청 시 청약홈 API 직접 호출",
        basis: GENERAL,
        pros: "저장소와 수집 로직이 필요 없음",
        cons: "외부 장애와 호출 제한이 곧 서비스 장애가 되고, 정정·취소 이력과 revision을 관리할 수 없습니다.",
      },
    ],
    tradeoffs: [
      {
        gain: "외부 장애와 무관하게 목록·상세가 동작하고, 누락·취소를 확인된 상태로 관리합니다.",
        cost: "수집 지연만큼 최신성이 늦어지고, 누락과 취소를 구분하는 상태 전이를 직접 설계·검증해야 합니다.",
      },
    ],
    revisit: [
      {
        text: "공공데이터 운영 승인 여부와 공급자 대안은 P1 확인 항목입니다(외부 API 조사 문서).",
        basis: DOC,
      },
    ],
    evidence: [
      {
        docId: "architecture",
        anchor: "외부-데이터-수집",
        label: "아키텍처 · 외부 데이터 수집",
      },
      {
        docId: "erd-schema",
        anchor: "4-조회수집-경계",
        label: "ERD 4. 조회·수집 경계",
      },
      {
        docId: "learning-guide",
        anchor: "4-계획된-공고-수집-흐름",
        label: "학습 가이드 4. 공고 수집 흐름",
      },
    ],
    code: [
      "src/main/java/kr/co/mycheongyak/housing/application/AnnouncementImportService.java",
      "src/main/resources/db/migration/V1__first_integration.sql",
    ],
    trackIds: ["announcement-sync"],
    issues: [63, 64, 65],
  },
  {
    id: "guest-cookie-hash",
    title: "비회원 임시 입력은 JWT가 아니라 서버 발행 쿠키와 해시로 지킨다",
    area: "보안",
    summary:
      "로그인 없는 사용자의 청약 조건 입력을 브라우저 쿠키 하나로 소유 확인하고 7일 뒤 만료합니다.",
    problem:
      "개인 정보에 가까운 입력을 로그인 없이 저장·복원하면서도 다른 사람이 접근하거나 장기 보관되지 않아야 합니다.",
    decision:
      "서버가 HttpOnly 쿠키를 발행하고 DB에는 토큰 해시만 저장합니다. 만료는 최초 저장 + 7일 절대 시각이며 수정해도 연장하지 않습니다. 변경 요청은 Origin을 정확히 비교합니다.",
    reasons: [
      {
        text: "비회원은 로그인 없이 브라우저 쿠키 하나로 자기 입력에만 접근합니다. 서버에는 쿠키 값이 아니라 해시만 저장합니다.",
        basis: DOC,
      },
      {
        text: "CORS 허용이나 SameSite만으로 변경 요청을 승인하지 않고, 쿠키를 쓰는 POST·PUT·DELETE는 Origin을 서버 설정 출처와 비교합니다.",
        basis: DOC,
      },
      {
        text: "생성·조회(#66), 교체·삭제(#67), IP별 429 요청 제한(#68)이 모두 구현되어 32바이트 난수 토큰의 SHA-256 해시만 저장하고 SecureCookie로 HttpOnly·Secure·SameSite=Lax·Path=/api/v1 쿠키를 168시간 만료로 발급합니다.",
        basis: DOC,
      },
    ],
    alternatives: [
      {
        name: "JWT 등 토큰에 의존",
        basis: DOC,
        pros: "회원 인증과 같은 방식",
        cons: "문서는 임시 입력이 JWT에 의존하지 않도록 정했습니다. 로그인 전에는 발급할 주체가 없습니다.",
      },
      {
        name: "브라우저 localStorage에 답변 저장",
        basis: GENERAL,
        pros: "서버 저장소 불필요",
        cons: "서버가 자격 분석에 쓰려면 매번 답변을 전송해야 하고, 스크립트가 읽을 수 있으며 만료를 서버가 통제하지 못합니다.",
      },
      {
        name: "쿠키 값 자체를 DB에 저장",
        basis: DOC,
        pros: "구현이 단순",
        cons: "DB가 유출되면 쿠키로 바로 사용할 수 있습니다. 그래서 해시만 저장합니다.",
      },
    ],
    tradeoffs: [
      {
        gain: "스크립트가 쿠키를 읽지 못하고 DB 유출 시에도 토큰 원문이 노출되지 않습니다.",
        cost: "쿠키 방식이라 CSRF를 직접 막아야 하고(Origin 검사), 쿠키가 없거나 만료된 경우를 404로 통일하는 등 응답 규칙이 까다롭습니다.",
      },
    ],
    revisit: [
      {
        text: "배포 전 화면·API 출처, 쿠키의 만료·재발행 동작, 요청 제한값과 파기 주기를 확인합니다.",
        basis: DOC,
      },
      {
        text: "회원 기능은 JWT·OAuth 설정, 재설정·탈퇴 후 잔여 토큰 폐기와 이관 완료 기록의 보존기간을 확정한 후 검증합니다.",
        basis: DOC,
      },
    ],
    evidence: [
      {
        docId: "security",
        anchor: "2-첫-통합-임시-입력",
        label: "보안 2. 첫 통합 임시 입력",
      },
      {
        docId: "erd-schema",
        anchor: "2-테이블과-제약",
        label: "ERD · GUEST_DRAFT",
      },
    ],
    code: [
      "src/main/java/kr/co/mycheongyak/member/guest/application/GuestDraftService.java",
      "src/main/java/kr/co/mycheongyak/common/security/PersonalRequestFilter.java",
    ],
    trackIds: ["guest-draft"],
    issues: [66, 67, 68],
  },
  {
    id: "deny-by-default",
    title: "등록하지 않은 경로는 모두 거부하고, 구현 상태에 따라 노출한다",
    area: "보안",
    summary:
      "새 API를 만들고 보안 체인에 등록하지 않으면 404/403이 나는 것은 오류가 아니라 의도된 안전장치입니다.",
    problem:
      "구현 중인 엔드포인트가 실수로 외부에 열리면 미완성 기능이 노출됩니다.",
    decision:
      "Spring Security 체인의 마지막 규칙을 denyAll로 두고, 허용할 경로만 명시합니다. 개발·시연 프로필에서의 노출 범위는 별도로 관리합니다.",
    reasons: [
      {
        text: "등록하지 않은 경로는 모두 거부합니다.",
        basis: DOC,
      },
      {
        text: "ApiSecurity의 맨 마지막 규칙이 anyRequest().denyAll()이라 명시적으로 허용하지 않은 주소는 모두 막힙니다(코드 주석).",
        basis: DOC,
      },
    ],
    alternatives: [
      {
        name: "기본 허용 후 위험 경로만 차단",
        basis: GENERAL,
        pros: "새 API가 바로 동작",
        cons: "차단을 잊은 경로가 그대로 공개됩니다. 기본 거부는 실수가 안전한 쪽으로 향합니다.",
      },
    ],
    tradeoffs: [
      {
        gain: "미완성·내부 경로가 우연히 노출되지 않습니다.",
        cost: "새 API마다 허용 등록을 빠뜨리면 404가 납니다(학습 가이드의 '새 API 체크리스트'). 프로필(ScaffoldingProfiles)과 기능 플래그(GUEST_API_ENABLED, SIGN_IN_ENABLED, ALERT_API_ENABLED, EMAIL_AUTH_ENABLED)를 함께 관리하고 ScaffoldingProfileIntegrationTest가 문서와 실제 접근 범위의 일치를 검사합니다(#107).",
      },
    ],
    revisit: [
      {
        text: "후속 회원 JWT 요청은 인증 실패 401, 역할 부족 403으로 규칙을 확장합니다.",
        basis: DOC,
      },
    ],
    evidence: [
      { docId: "repo-readme", anchor: null, label: "README 기술 스택 · 보안" },
      {
        docId: "learning-guide",
        anchor: "왜-등록하지-않으면-404가-나나요",
        label: "학습 가이드 · 왜 404가 나나요",
      },
      {
        docId: "security",
        anchor: "1-역할과-접근-권한",
        label: "보안 1. 역할과 접근 권한",
      },
    ],
    code: [
      "src/main/java/kr/co/mycheongyak/common/security/ApiSecurity.java",
      "src/main/java/kr/co/mycheongyak/common/dev/ScaffoldingProfiles.java",
    ],
    trackIds: ["common-setup"],
    issues: [80, 81, 82, 107],
  },
  {
    id: "flyway-validate",
    title: "스키마 변경은 Flyway 파일로만, 앱은 검사만 한다",
    area: "데이터베이스",
    summary:
      "테이블을 JPA가 만들지 않고 SQL 마이그레이션 파일이 유일한 변경 경로입니다.",
    problem:
      "개발자마다 로컬 DB 스키마가 달라지거나 공용 DB가 의도치 않게 바뀌면 재현이 불가능해집니다.",
    decision:
      "Flyway 마이그레이션이 스키마를 만들고, Hibernate ddl-auto는 validate로 시작 시 엔티티와 테이블이 맞는지 검사만 합니다.",
    reasons: [
      {
        text: "변경 이력을 파일로 남기고, 앱은 테이블을 만들지 않고 검사만 합니다.",
        basis: DOC,
      },
      {
        text: "application.yml의 설정 주석: 스키마 변경은 오직 Flyway 마이그레이션(db/migration/V숫자__설명.sql)으로 합니다.",
        basis: DOC,
      },
    ],
    alternatives: [
      {
        name: "Hibernate ddl-auto: update",
        basis: GENERAL,
        pros: "엔티티만 고치면 테이블이 자동 변경",
        cons: "변경 이력이 남지 않고 환경마다 결과가 달라질 수 있습니다.",
      },
    ],
    tradeoffs: [
      {
        gain: "모든 환경이 같은 SQL 이력을 적용하고, 어긋나면 서버 시작 단계에서 바로 드러납니다.",
        cost: "컬럼 하나를 바꿔도 SQL 파일과 엔티티를 함께 고쳐야 하고, 적용된 파일 번호를 임의로 바꿀 수 없습니다.",
      },
    ],
    revisit: [
      {
        text: "현재 Flyway V1~V9(34개 테이블)까지 확장되었으며, 배포 환경에서는 마이그레이션 전용 계정으로 적용하고 앱은 검증(validate)만 수행합니다.",
        basis: DOC,
      },
    ],
    evidence: [
      {
        docId: "repo-readme",
        anchor: null,
        label: "README 기술 스택 · 스키마",
      },
      {
        docId: "learning-guide",
        anchor: "9-db-스키마-변경과-flyway",
        label: "학습 가이드 9. DB 스키마 변경과 Flyway",
      },
    ],
    code: [
      "src/main/resources/application.yml",
      "src/main/resources/db/migration/V1__first_integration.sql",
      "src/main/resources/db/migration/V2__protect_announcement_source_evidence.sql",
    ],
    trackIds: ["common-setup"],
    issues: [77],
  },
  {
    id: "composite-fk",
    title: "하위 데이터의 소속을 복합 FK와 유일 제약으로 DB가 보장한다",
    area: "데이터베이스",
    summary:
      "일정이나 수량이 다른 공고의 공급을 가리키는 일이 서비스 코드의 실수로도 생기지 않게 합니다.",
    problem:
      "단일 FK만 있으면 supply_id가 존재하기만 해도 통과해 다른 공고의 공급과 섞일 수 있습니다.",
    decision:
      "하위 테이블이 announcement_id를 함께 갖고 (announcement_id, supply_id)처럼 복합 FK로 참조합니다. 원천 키에는 유일 제약을 둡니다.",
    reasons: [
      {
        text: "일정이 (announcement_id, supply_id)로 공급을 참조하면 다른 공고의 공급을 가리킬 수 없습니다.",
        basis: DOC,
      },
      {
        text: "하위 데이터는 다른 공고와 섞이지 않게 소속 공고를 함께 가집니다.",
        basis: DOC,
      },
    ],
    alternatives: [
      {
        name: "단일 FK + 서비스 코드 검증",
        basis: GENERAL,
        pros: "테이블 구조가 단순",
        cons: "모든 저장·조회 코드가 소속 검증을 기억해야 하고, 한 번 빠뜨리면 잘못된 데이터가 저장됩니다.",
      },
    ],
    tradeoffs: [
      {
        gain: "잘못된 소속은 저장 단계에서 DB가 거부하므로 수집·조회 코드가 단순해집니다.",
        cost: "스키마가 복잡해지고, 수집 코드가 부모 키를 먼저 확정한 뒤 자식을 넣는 순서를 지켜야 합니다.",
      },
    ],
    revisit: [
      {
        text: "후속 도메인(자금·시설 등) 모델은 ERD 5절의 초안이며 확정 시 같은 원칙으로 검토합니다.",
        basis: DOC,
      },
    ],
    evidence: [
      {
        docId: "erd-schema",
        anchor: "2-테이블과-제약",
        label: "ERD 2. 테이블과 제약",
      },
    ],
    code: ["src/main/resources/db/migration/V1__first_integration.sql"],
    trackIds: ["announcement-sync", "announcement-api"],
    issues: [62, 64],
  },
  {
    id: "unknown-over-guess",
    title:
      "자격 판정은 모르면 UNKNOWN, 종합 결과는 항상 사용자 확인으로 남긴다",
    area: "도메인 규칙",
    summary:
      "근거가 부족한 조건을 충족/미충족으로 단정하지 않고, 최종 판단은 공식 공고 확인으로 넘깁니다.",
    problem:
      "잘못된 판정은 사용자가 신청 기회를 놓치거나 불필요한 접수를 하게 만듭니다.",
    decision:
      "조건별 상태는 MET / NOT_MET / NOT_ANSWERED / UNKNOWN으로 구분하고, 1차 통합의 종합 status는 항상 NEEDS_REVIEW입니다. 결과는 저장하지 않고 요청 시 계산합니다.",
    reasons: [
      {
        text: "모르면 UNKNOWN. 근거 없이 NOT_MET으로 단정하지 않습니다. 1차 통합 종합 결과는 항상 NEEDS_REVIEW입니다.",
        basis: DOC,
      },
      {
        text: "분석 결과를 첫 통합에서 별도 저장할 필요가 없습니다. 일관된 조회 결과와 유효한 임시 입력을 받아 요청 시 계산합니다.",
        basis: DOC,
      },
      {
        text: "원문 내용 지문이 달라지면 해당 공고별 규칙은 재검증 전까지 보류합니다.",
        basis: DOC,
      },
    ],
    alternatives: [
      {
        name: "충족/미충족 두 값으로 단순화",
        basis: GENERAL,
        pros: "화면과 코드가 단순",
        cons: "사용자가 답하지 않은 것과 규칙 근거가 없는 것을 구분하지 못해 오판정 위험이 커집니다.",
      },
      {
        name: "분석 결과를 DB에 저장",
        basis: DOC,
        pros: "재조회가 빠르고 이력이 남음",
        cons: "문서는 첫 통합에서 저장이 필요 없다고 판단했습니다. 개인 답변이 더 오래 남는 부담도 생깁니다.",
      },
    ],
    tradeoffs: [
      {
        gain: "잘못된 확신을 주지 않고, 규칙이 없는 영역은 정직하게 보류로 보여 줍니다.",
        cost: "사용자에게 '확인 필요'가 많이 보일 수 있고, 규칙이 검증될 때마다 평가기를 확장해야 합니다.",
      },
    ],
    revisit: [
      {
        text: "현재 회원·비회원 자격 분석, 다공고 자격 요약, 가점 계산(#191·#192)까지 확장되었으며, 문래 표본 규칙 외 수집된 민영 APT 일반·특별공급 공통 법령 규칙(#331·#332)과 잔여세대 판정(#215)으로 확장 중입니다.",
        basis: DOC,
      },
    ],
    evidence: [
      {
        docId: "learning-guide",
        anchor: "6-도메인-규칙-한눈에-보기",
        label: "학습 가이드 6. 도메인 규칙",
      },
      {
        docId: "architecture",
        anchor: "첫-통합-자격-분석",
        label: "아키텍처 · 첫 통합 자격 분석",
      },
      { docId: "eligibility-rules", anchor: null, label: "청약 자격 규칙" },
    ],
    code: [
      "src/main/java/kr/co/mycheongyak/eligibility/domain/EligibilityEvaluator.java",
      "src/main/java/kr/co/mycheongyak/eligibility/application/EligibilityResult.java",
    ],
    trackIds: ["eligibility"],
    issues: [70, 71],
  },
];
