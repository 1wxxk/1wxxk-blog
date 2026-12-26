export const CODE_WALKTHROUGHS = [
  {
    id: "get-announcement",
    title:
      "대표 구현 API 완전 해부: GET /api/v1/announcements/{announcementId}",
    badge: "실제 구현 완료 · 200 / 400 / 404 전 구간 동작",
    summary:
      "현재 백엔드에서 처음부터 끝까지 실제로 동작하는 대표 엔드포인트입니다. HTTP 요청이 보안 필터를 통과해 경로 검증, REPEATABLE_READ 트랜잭션, JPA 연관 배치 로딩, 위험 링크 정제, JSON 직렬화 또는 공통 오류 응답으로 나가기까지의 실제 코드를 단계별로 따라갑니다.",
    watchedPaths: [
      "src/main/java/kr/co/mycheongyak/common/security/ApiSecurity.java",
      "src/main/java/kr/co/mycheongyak/common/ApiInput.java",
      "src/main/java/kr/co/mycheongyak/housing/web/AnnouncementController.java",
      "src/main/java/kr/co/mycheongyak/housing/application/AnnouncementQueryService.java",
      "src/main/java/kr/co/mycheongyak/housing/persistence/Announcement.java",
      "src/main/java/kr/co/mycheongyak/housing/application/NoticeLinks.java",
      "src/main/java/kr/co/mycheongyak/common/web/ApiExceptionHandler.java",
    ],
    scenarios: [
      {
        id: "ok-1024",
        label: "정상 조회 (1024 · 해링턴 플레이스 문래 → 200 OK)",
        request: "GET /api/v1/announcements/1024",
        expectedStatus: 200,
        activeSteps: [0, 1, 2, 3, 4, 5, 6],
        outcomeSummary:
          "문래 공고(1024), 단지(1101), 주택형 3종(3101~3103) 및 공급별 수량 21건, 공급 유형 7종(2050~2056), 일정 8건을 단일 스냅샷으로 조립해 200 JSON으로 반환합니다.",
      },
      {
        id: "bad-id-abc",
        label: "잘못된 경로 값 (0, -1, abc, overflow → 400 INVALID_REQUEST)",
        request: "GET /api/v1/announcements/0",
        expectedStatus: 400,
        activeSteps: [0, 1, 6],
        outcomeSummary:
          '2단계 ApiInput.id("0")에서 정규식 [1-9][0-9]{0,18} 불일치로 즉시 ApiException.invalidRequest()가 발생하며, Service나 DB 커넥션을 전혀 점유하지 않고 400 JSON + Cache-Control: no-store로 종료됩니다.',
      },
      {
        id: "missing-9999",
        label: "존재하지 않는 공고 (9999 → 404 RESOURCE_NOT_FOUND)",
        request: "GET /api/v1/announcements/9999",
        expectedStatus: 404,
        activeSteps: [0, 1, 2, 3, 6],
        outcomeSummary:
          "4단계 AnnouncementRepository.findById(9999L)가 Optional.empty()를 반환하면 ApiException.resourceNotFound()가 던져져 404 JSON으로 변환됩니다.",
      },
      {
        id: "cancelled-1025",
        label:
          "공식 취소 변형 공고 (1025 → 200 + 취소 URL 노출 & 위험 링크 null)",
        request: "GET /api/v1/announcements/1025",
        expectedStatus: 200,
        activeSteps: [0, 1, 2, 3, 4, 5, 6],
        outcomeSummary:
          "상세 API는 북마크 진입 사용자를 위해 취소된 공고도 200으로 사실대로 안내합니다(목록에서만 제외). 단, sourceStatus가 CANCELED_CONFIRMED일 때만 취소 근거 URL을 노출하고 javascript: 링크는 NoticeLinks가 null로 제거합니다.",
      },
    ],
    steps: [
      {
        order: 1,
        layer: "Security Filter",
        file: "src/main/java/kr/co/mycheongyak/common/security/ApiSecurity.java",
        symbol: "ApiSecurity.apiChain",
        title: "기본 거부(Deny-by-Default) 보안 체인 통과",
        why: "실수로 열어 둔 내부 엔드포인트가 외부에 노출되지 않도록 허용 목록에 명시된 경로만 통과시킵니다.",
        detail:
          "`/api/v1/announcements/{announcementId}`의 `GET` 요청은 모든 프로필(`local`, `shared-dev`, `demo`, 기본)에서 `permitAll()`로 열려 있습니다. 반면 등록되지 않은 경로는 404, 허용되지 않은 `POST` 등은 403으로 필터 단계에서 즉시 차단됩니다.",
        codeExcerpt: `http.authorizeHttpRequests(auth -> {
    auth.requestMatchers(error).permitAll();
    auth.requestMatchers("/api/v1/announcements/{announcementId}").permitAll();
    if (development) {
        auth.requestMatchers(personal, list).permitAll();
    }
    if (docs) {
        auth.requestMatchers(documentation).permitAll();
    }
    auth.anyRequest().denyAll();
});`,
      },
      {
        order: 2,
        layer: "Web Controller",
        file: "src/main/java/kr/co/mycheongyak/housing/web/AnnouncementController.java",
        symbol: "AnnouncementController.getAnnouncement & ApiInput.id",
        title: "경로 식별자 정규식 및 64비트 정수 경계 검증",
        why: "`@PathVariable long`에 Spring 기본 바인딩만 맡기면 공백·선행 0(`01024`)·오버플로 예외 처리 방식이 제각각이 됩니다.",
        detail:
          "경로 변수를 `String`으로 받은 뒤 `ApiInput.id(announcementId)`에서 `[1-9][0-9]{0,18}` 정규식과 `Long.parseLong` 오버플로를 먼저 검사합니다. 실패 시 DB까지 가지 않고 `400 INVALID_REQUEST`를 던집니다.",
        codeExcerpt: `@GetMapping(value = "/api/v1/announcements/{announcementId}", produces = "application/json")
public AnnouncementDetail getAnnouncement(@PathVariable String announcementId) {
    return service.getAnnouncement(ApiInput.id(announcementId));
}`,
      },
      {
        order: 3,
        layer: "Application Service",
        file: "src/main/java/kr/co/mycheongyak/housing/application/AnnouncementQueryService.java",
        symbol: "AnnouncementQueryService.getAnnouncement",
        title: "REPEATABLE_READ 읽기 전용 트랜잭션 시작",
        why: "`open-in-view: false` 설정이므로 지연 로딩 컬렉션은 반드시 Service 트랜잭션 안에서 일관된 시점으로 읽어야 합니다.",
        detail:
          "`@Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)`가 걸려 있어, 공고 본문을 읽은 직후 수집 배치가 주택형이나 일정을 수정하더라도 한 응답 안에는 섞이지 않습니다.",
        codeExcerpt: `@Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
public AnnouncementDetail getAnnouncement(long id) {
    Announcement announcement = announcements.findById(id)
            .orElseThrow(ApiException::resourceNotFound);`,
      },
      {
        order: 4,
        layer: "JPA Persistence",
        file: "src/main/java/kr/co/mycheongyak/housing/persistence/Announcement.java",
        symbol: "AnnouncementRepository.findById & @BatchSize(32)",
        title: "엔티티 그래프 조회 및 주택형별 수량 배치 로딩",
        why: "주택형이 여러 개일 때 각 주택형의 공급별 수량(`housing_model_supply`)을 하나씩 조회하면 N+1 쿼리가 발생합니다.",
        detail:
          '`Announcement`는 읽기 전용 `@OneToMany`(`complexes`, `models`, `supplies`, `schedules`, `@OrderBy("id ASC")`)를 가지며, `NoticeHousingModel.quantities`에 `@BatchSize(size = 32)`가 적용되어 최대 32개 주택형의 수량을 `IN (...)` 쿼리 한 번으로 묶어 가져옵니다.',
        codeExcerpt: `@OneToMany(fetch = FetchType.LAZY)
@JoinColumn(name = "housing_model_id", insertable = false, updatable = false)
@BatchSize(size = 32)
@OrderBy("supplyId ASC")
private List<NoticeHousingModelQuantity> quantities; // NoticeQuantity 매핑`,
      },
      {
        order: 5,
        layer: "PostgreSQL (Flyway V1·V2)",
        file: "src/main/resources/db/migration/V1__first_integration.sql",
        symbol:
          "announcement · notice_complex · housing_model · announcement_supply · housing_model_supply · announcement_schedule",
        title:
          "DB 불변식(복합 FK · 수량 CHECK · V2 취소 증거)이 보장된 데이터 읽기",
        why: "애플리케이션 코드 실수가 있더라도 다른 공고의 단지나 공급이 연결된 오염 데이터는 DB 레벨에서 원천 거부됩니다.",
        detail:
          "`munrae.sql` 기준 공고 `1024`에 단지 `1101`, 공급 7건(`2050 GENERAL` 등), 주택형 3건(`3101 84A` 등), 수량 21건(`CONFIRMED`), 일정 8건(`4103` 1순위 해당지역 등)이 복합 외래 키(`announcement_id` 포함)로 묶여 있습니다.",
        codeExcerpt: `FOREIGN KEY (announcement_id, notice_complex_id)
    REFERENCES notice_complex (announcement_id, id),
CONSTRAINT model_supply_quantity CHECK (
    (status = 'CONFIRMED' AND household_count IS NOT NULL AND household_count >= 0)
    OR (status IN ('SOURCE_EMPTY', 'UNVERIFIED_MAPPING') AND household_count IS NULL)
)`,
      },
      {
        order: 6,
        layer: "Domain Safety & DTO Mapping",
        file: "src/main/java/kr/co/mycheongyak/housing/application/NoticeLinks.java",
        symbol: "NoticeLinks.publicLink & AnnouncementDetail 조립",
        title: "XSS 스킴 필터링, 단지 미배정 주택형 분리, KST 시간대 변환",
        why: "외부 수집 데이터에 `javascript:` 링크나 불완전한 부분 취소 정보가 들어 있어도 프론트엔드 XSS나 오안내로 이어지면 안 됩니다.",
        detail:
          "`NoticeLinks.publicLink`가 `http`/`https` 외의 URL을 `null`로 정제하고, `sourceStatus`가 `CANCELED_CONFIRMED`일 때만 `cancellationOfficialUrl`을 노출합니다. `noticeComplexId == null`인 주택형은 `unassignedHousingModels`로 안전하게 분리하며 시각은 `+09:00`(Asia/Seoul)으로 직렬화합니다.",
        codeExcerpt: `String scheme = uri.getScheme();
if (scheme == null || (!scheme.equalsIgnoreCase("http") && !scheme.equalsIgnoreCase("https"))) {
    return null;
}
if (uri.getHost() == null || uri.getUserInfo() != null) {
    return null;
}`,
      },
      {
        order: 7,
        layer: "HTTP JSON Response / Error Advice",
        file: "src/main/java/kr/co/mycheongyak/common/web/ApiExceptionHandler.java",
        symbol: "AnnouncementDetail (200) 또는 ApiExceptionHandler (400/404)",
        title: "OpenAPI 계약과 1:1 일치하는 최상위 JSON 응답 반환",
        why: "불필요한 중첩 래퍼 없이 OpenAPI 스키마 그대로 직렬화하고, 오류 시에는 내부 스택트레이스 없이 고정 코드만 내려보냅니다.",
        detail:
          '정상 시 `200 OK`와 `AnnouncementDetail` JSON이 반환되고, `ApiException` 발생 시 `ApiExceptionHandler`가 `Cache-Control: no-store` 헤더와 `{"code": "...", "message": "..."}` 2필드 JSON을 반환합니다.',
        codeExcerpt: `@ExceptionHandler(ApiException.class)
ResponseEntity<ApiException.ApiError> handle(ApiException exception) {
    return ResponseEntity.status(exception.status())
            .header(HttpHeaders.CACHE_CONTROL, "no-store")
            .body(exception.error());
}`,
      },
    ],
  },
  {
    id: "personal-guard-chain",
    title:
      "개인화 경로 보안·입력 방어선 해부: POST /api/v1/guest/draft (403 → 400 → 201)",
    badge: "보안·검증·임시 답변 4 API + 429 요청 제한 구현 완료",
    summary:
      "비회원 임시 입력(POST·GET·PUT·DELETE)과 IP별 요청 제한(429)이 모두 동작합니다. 앞단의 기능 플래그(`my-cheongyak.guest.api-enabled`)·Origin CSRF 방어·JSON 크기/중복 키 차단·284개 법정동 코드 검증이 어떤 순서로 요청을 걸러 내는지 확인하세요.",
    watchedPaths: [
      "src/main/java/kr/co/mycheongyak/common/security/PersonalRequestFilter.java",
      "src/main/java/kr/co/mycheongyak/member/guest/web/GuestAnswersRequest.java",
      "src/main/java/kr/co/mycheongyak/member/guest/application/GuestAnswersValidator.java",
      "src/main/java/kr/co/mycheongyak/member/guest/web/GuestDraftController.java",
    ],
    scenarios: [
      {
        id: "bad-origin",
        label: "타 사이트/Origin 누락 요청 → 403 REQUEST_ORIGIN_REJECTED",
        request: "POST /api/v1/guest/draft (Origin: https://evil.example)",
        expectedStatus: 403,
        activeSteps: [0, 1],
        outcomeSummary:
          "컨트롤러나 JSON 파서가 실행되기 전에 PersonalRequestFilter가 Origin 불일치를 감지해 즉시 403 REQUEST_ORIGIN_REJECTED와 Cache-Control: no-store를 반환합니다.",
      },
      {
        id: "bad-json-or-code",
        label:
          "중복 키 JSON / 16KB 초과 / 잘못된 법정동 코드 → 400 INVALID_REQUEST",
        request: "POST /api/v1/guest/draft (Origin 일치, 잘못된 시군구 코드)",
        expectedStatus: 400,
        activeSteps: [0, 1, 2, 3],
        outcomeSummary:
          "GuestAnswersRequest와 GuestAnswersValidator가 허용되지 않은 필드, 평년 2월 29일, 시도-시군구 불일치, 날짜 역전을 400으로 먼저 차단합니다.",
      },
      {
        id: "valid-reaches-todo",
        label:
          "정상 입력 통과 → 201 Created + Set-Cookie (임시 답변 CRUD 완료)",
        request: "POST /api/v1/guest/draft (Origin 일치, 유효한 답변 JSON)",
        expectedStatus: 201,
        activeSteps: [0, 1, 2, 3, 4],
        outcomeSummary:
          "모든 보안·형식 검증과 IP 요청 제한(30회/분)을 통과한 GuestAnswers 객체가 GuestDraftService.create(answers, token)에 도달해 SHA-256 토큰 해시와 함께 저장되고, 컨트롤러가 SecureCookie.header로 HttpOnly 쿠키와 함께 201을 돌려줍니다.",
      },
    ],
    steps: [
      {
        order: 1,
        layer: "Profile / Feature Gate",
        file: "src/main/java/kr/co/mycheongyak/common/dev/ScaffoldingProfiles.java",
        symbol: "ScaffoldingProfiles & my-cheongyak.guest.api-enabled",
        title: "기능 플래그·프로필 이중 게이트로 공개 범위 통제",
        why: "아직 검증 중인 API나 비회원 경로가 운영 기본 프로필에 실수로 열리지 않도록 프로필과 설정 플래그로 이중 잠금합니다.",
        detail:
          "`GuestDraftController`는 `my-cheongyak.guest.api-enabled=true`(개발·`demo` 기본 켜짐, 운영 기본 꺼짐)일 때만 등록되고, 미완성 501 API는 `ScaffoldingProfiles.DEVELOPMENT` 조건으로만 열립니다.",
        codeExcerpt: `public static final String DEVELOPMENT = "(local | shared-dev | development | test) & !demo";
public static final String GUEST_ANALYSIS = "(" + DEVELOPMENT + ") | demo";`,
      },
      {
        order: 2,
        layer: "CSRF / Origin Filter",
        file: "src/main/java/kr/co/mycheongyak/common/security/PersonalRequestFilter.java",
        symbol: "PersonalRequestFilter.doFilterInternal",
        title: "no-store 강제 + 허용 메서드(405) + Origin 단일 일치(403) 검증",
        why: "쿠키(`mycheongyak_draft`)가 자동 전송되는 경로이므로 외부 악성 웹페이지의 교차 출처 요청(CSRF)을 막아야 합니다.",
        detail:
          '모든 응답에 `Cache-Control: no-store`를 붙이고, `POST`/`PUT`/`DELETE`는 `Origin` 헤더가 정확히 1개이며 `my-cheongyak.origin`(로컬 `http://localhost:8080`, `"null"` 절대 불허)과 일치할 때만 통과시킵니다.',
        codeExcerpt: `response.setHeader(HttpHeaders.CACHE_CONTROL, "no-store");
if (origins.size() != 1 || !allowedOrigin.equals(origins.getFirst())) {
    errors.write(response, 403, ApiException.invalidOrigin().error());
    return;
}`,
      },
      {
        order: 3,
        layer: "Strict JSON Parser",
        file: "src/main/java/kr/co/mycheongyak/member/guest/web/GuestAnswersRequest.java",
        symbol: "GuestAnswersRequest.read",
        title: "Content-Type · 16KB 크기 상한 · 중복 키 및 후행 토큰 차단",
        why: '대용량 페이로드 DoS나 `{"depositAmountWon":0, "depositAmountWon":5000000}` 같은 중복 키 파서 해석 차이를 원천 차단합니다.',
        detail:
          "최대 16,384바이트까지만 스트림에서 읽고 Jackson 3의 `STRICT_DUPLICATE_DETECTION`과 `FAIL_ON_TRAILING_TOKENS`로 엄격하게 파싱합니다.",
        codeExcerpt: `JsonMapper.builder()
        .enable(StreamReadFeature.STRICT_DUPLICATE_DETECTION)
        .enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
        .build();`,
      },
      {
        order: 4,
        layer: "Domain Input Validator",
        file: "src/main/java/kr/co/mycheongyak/member/guest/application/GuestAnswersValidator.java",
        symbol: "GuestAnswersValidator.validate & ResidenceCodes",
        title:
          "허용 키 · 실제 달력 날짜 · 284개 법정동 코드 · 생략 vs null 보존",
        why: "잘못된 행정구역 코드나 역전된 거주 시작일이 DB에 저장되면 자격 분석 단계에서 오판정이 발생합니다.",
        detail:
          "`residence-codes.properties`의 행안부 법정동 코드(경기도 일반구→상위 시 매핑 및 시 전입일 ≥ 도 전입일 검사 포함)를 검증한 뒤 불변 `GuestAnswers`로 감쌉니다.",
        codeExcerpt: `public GuestAnswers validate(JsonNode root) {
    // 허용된 질문 키만 통과시키며, 키 생략(미응답)과 명시적 null(모름)을 그대로 보존합니다.
}`,
      },
      {
        order: 5,
        layer: "Service Entry",
        file: "src/main/java/kr/co/mycheongyak/member/guest/application/GuestDraftService.java",
        symbol: "GuestDraftService.create ([임시 1] #66)",
        title:
          "검증 완료된 GuestAnswers가 서비스에서 해시 저장되고 쿠키가 발급됨",
        why: "앞단에서 보안·형식 검증이 끝난 입력만 서비스에 도달하므로, 서비스는 토큰 해시·만료·중복 생성(409) 같은 저장 규칙에만 집중할 수 있습니다.",
        detail:
          "유효한 기존 초안이 있으면 409, 없거나 만료됐으면 32바이트 난수 토큰을 만들고 SHA-256 해시만 저장합니다. 만료는 최초 저장 + 168시간입니다. 컨트롤러는 HttpOnly·Secure·SameSite=Lax·Path=/api/v1 쿠키를 설정합니다.",
        codeExcerpt: `@Transactional
public CreatedDraft create(GuestAnswers answers, String currentToken) {
    // 유효한 기존 초안이면 409, 아니면 난수 토큰을 만들고 해시만 저장(168h)
}`,
      },
    ],
  },
];

export const COMMON_PILLARS = [
  {
    id: "profiles-db-safety",
    title: "프로필 격리와 DB 오설정 사전 차단",
    classes: [
      "ScaffoldingProfiles",
      "DatabaseSettingsCheck",
      "DatabaseSettingsFailureAnalyzer",
      "application.yml",
    ],
    why: "로컬 Docker DB, 팀 공용 Supabase, 발표용 데모 환경은 허용해야 할 API와 마이그레이션 권한이 완전히 다릅니다.",
    problem:
      "환경변수 하나가 잘못 남아 있을 때 로컬 Flyway가 공용 DB에 돌거나, 제약 위반 에러 메시지에 사용자 임시 답변 행이 통째로 로그에 찍힐 수 있습니다.",
    solution:
      "`local`(127.0.0.1:15432, Flyway 자동)과 `shared-dev`(루프백 바인딩, Flyway 비활성, `.env.shared-dev`)를 분리하고, Bean 생성 전 `DatabaseSettingsCheck`로 URL·풀러·루프백 여부를 강제하며 Hikari `logServerErrorDetail: false`를 적용했습니다.",
    howItWorks:
      "오설정 시 Spring 기동 즉시 `DatabaseSettingsFailureAnalyzer`가 비밀번호 노출 없이 한국어 원인과 해결 명령을 콘솔에 안내합니다.",
  },
  {
    id: "unified-validation-errors",
    title: "일관된 입력 검증과 2필드 오류 계약",
    classes: [
      "ApiInput",
      "ApiException",
      "ApiExceptionHandler",
      "ApiErrorController",
      "ApiErrorResponse",
    ],
    why: "컨트롤러마다 오류 JSON 모양이 다르거나 Tomcat 기본 HTML/스택트레이스가 섞여 나오면 프론트엔드와 테스트가 깨지고 내부 구조가 노출됩니다.",
    problem:
      "Spring 기본 오류 응답은 경로·예외 메시지를 노출할 위험이 있고, `HttpStatus`를 `application` 계층에서 쓰면 웹 프레임워크 의존이 도메인으로 침투합니다.",
    solution:
      '`ApiException`은 순수 `int status`와 `String code`만 갖고, 웹 계층의 `ApiExceptionHandler`와 `ApiErrorController`가 모든 4xx/5xx를 `{"code", "message"}` + `Cache-Control: no-store`로 통일합니다.',
    howItWorks:
      "예상치 못한 500 장애가 발생해도 서버 로그에는 예외 클래스 이름만 기록하고 클라이언트에는 고정 문구 `INTERNAL_ERROR`만 반환해 SQL/개인정보 유출을 막습니다.",
  },
  {
    id: "security-filter-chain",
    title: "기본 거부(Deny-by-Default) 보안 및 XSS·CSRF 방어",
    classes: ["ApiSecurity", "PersonalRequestFilter", "NoticeLinks"],
    why: "비회원 쿠키 기반 개인화 API와 외부 원천 URL을 다루므로 인증 전 단계부터 CSRF, 캐시 유출, `javascript:` 링크 공격을 방어해야 합니다.",
    problem:
      "블랙리스트 방식 보안 설정은 새 컨트롤러를 추가했을 때 실수로 무방비 공개되기 쉽습니다.",
    solution:
      "`ApiSecurity` 마지막 규칙을 `anyRequest().denyAll()`로 잠그고, 쿠키를 쓰는 개인 경로에는 `PersonalRequestFilter`로 `Origin` 단일 일치 검증을, 외부 공고 링크에는 `NoticeLinks.publicLink`로 `http/https` 화이트리스트를 적용했습니다.",
    howItWorks:
      "새 API를 만들 때는 반드시 `ApiSecurity` 허용 매처와 프로필 조건을 함께 검토해야 열리므로 의도치 않은 노출이 불가능합니다.",
  },
  {
    id: "archunit-and-testing",
    title: "ArchUnit 13개 계층·보안 규칙과 2단계 테스트·커버리지 게이트",
    classes: [
      "ArchitectureTest",
      "FirstIntegrationTest",
      "GuidedFixtureContractTest",
    ],
    why: "5명이 동시에 6개 도메인 구역을 합칠 때 한 도메인이 다른 도메인의 `Repository`나 `Entity`를 직접 호출하거나 요청 본문으로 `memberId`를 받기 시작하면 보안 결함과 연쇄 충돌이 일어납니다.",
    problem:
      "코드 리뷰만으로는 패키지 import 경계 위반, 하위 모듈 순환 의존, SecurityContext 직접 접근이나 낮아진 커버리지를 매번 놓치기 쉽습니다.",
    solution:
      "`./gradlew test`(Docker 없이 단위 + `ArchitectureTest` 13개 규칙)와 `./gradlew integrationTest`(Testcontainers PostgreSQL 17.12 + Flyway V1~V9 + 공용 Fixture 계약), 그리고 합산 JaCoCo LINE 70%+ 이중 검증 스크립트를 CI 필수 게이트로 묶었습니다.",
    howItWorks:
      "도메인·하위 모듈(`member`, `integration`) 경계, `@Entity`/`Repository` 위치, `@AuthenticationPrincipal` 강제, `ApiInput` 경유 규칙이 매 PR 빌드에서 자동으로 검증됩니다.",
  },
];

export const MVP_SCOPE_COMPARISON = [
  {
    domain: "공고 수집 · 탐색",
    skeletonNow:
      "Flyway V1~V9 34개 테이블 완료 · 공고 상세·목록(GET /announcements) · 청약홈 본청약(규제지역 포함) & LH 일반·사전청약 수집 · 관리자 수동 수집(202/409)·취소 확정 구현 완료 (지도 핀·자금 2개 501)",
    midtermTarget:
      "첫 통합 완료 — 청약홈 서울·경기 APT 수집·개정·누락/취소(S06, #63~#65) + 공고 목록(#61) + 자격용 스냅샷 계약(#62)",
    finalMvpTarget:
      "지도 핀(#193)·필요 자금 추정(#188)·잔여세대 수집(#297)·주소 좌표 변환(#256)·정정 사건 감지(#236) 완성",
  },
  {
    domain: "비회원 임시 입력",
    skeletonNow:
      "POST/GET/PUT/DELETE /guest/draft 4개 API 구현 완료 · SHA-256 토큰 해시·168h 만료 · Origin/no-store · Bucket4j IP별 요청 제한 429 + 회원 로그인 후 이관(import-draft) 구현 완료",
    midtermTarget:
      "첫 통합 완료 — 비회원 임시 답변 4 API(#66·#67) + 429 요청 제한(#68)",
    finalMvpTarget:
      "초기·확장 검증기 판정 일치 보강(#250) 및 운영 공개 전 쿠키·파기 주기 최종 검증",
  },
  {
    domain: "청약 자격 · 가점 · 추천",
    skeletonNow:
      "비회원·회원 자격 분석(#60·#192) · 다공고 자격 요약 & 가점 계산(#191) · 맞춤 추천(#195, districtCode 필터만 501) 구현 완료 (문래 표본 규칙 적용, 수집 공고는 안전하게 보류)",
    midtermTarget:
      "첫 통합 완료 — 민영 일반공급 사전점검(POST .../eligibility, NEEDS_REVIEW + 조건별 근거, #69~#71)",
    finalMvpTarget:
      "수집된 민영 APT 일반·특별공급 공통 법령 규칙(#331·#332) · 잔여세대 판정(#215) · 시군구 필터(#354) · 달력/대시보드(3개 501)",
  },
  {
    domain: "회원 · 인증 · 관심 · 알림",
    skeletonNow:
      "이메일 가입·로그인·재발급·로그아웃(PBKDF2·JWT·Refresh 회전) · 이메일 확인·비밀번호 재설정 · 카카오 로그인·연결 · 회원 탈퇴 · 프로필·선호 4 API · 관심 공고 3 API · 알림·수신 설정 4 API 구현 완료",
    midtermTarget:
      "중간 발표 범위 제외 (12/17부터 부트캠프 필수 JWT 인증 최우선 착수 → 구현 완료)",
    finalMvpTarget:
      "메일 발송 작업자·도메인 인증(#308) · 실제 카카오/메일 연동 검증 · 탈퇴 접속기록 분리 보관(#352) · 프로필 삭제(#281)",
  },
  {
    domain: "생활환경 · 성능 · 운영 품질",
    skeletonNow:
      "주변 시설·도보 경로 2 API 구현 완료(위·경도 거리 계산, PostGIS 미사용) · k6 1,200/12,000건 인덱스 개선 전후 부하 측정(#212) · ARM64 이미지 출처 검증 + 맥미니 자동 배포/롤백 스크립트(#374) · ArchUnit 13규칙·JaCoCo 70%+·SonarCloud",
    midtermTarget:
      "첫 통합 7개 API E2E 시연 완주 및 커버리지/Sonar 게이트 확정(#72)",
    finalMvpTarget:
      "기본 시설 공공데이터 적재(#257) · 필요 자금 계산(#188) · 맥미니 자동 배포 외부 공개 검증(#213) · 01/07 최종 발표",
  },
];
