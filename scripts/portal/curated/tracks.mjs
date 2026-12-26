export const FEATURE_TRACKS = [
  {
    id: "announcement-api",
    title: "공고 목록·상세 API 및 자격용 조회 계약",
    stage: "첫 통합 완료 · 전체 MVP 지도/자금 확장 진행",
    statusBadge: "첫 통합 2 API·자격 계약 완료 · 지도/자금 501 확장 중",
    group: "데이터·외부 연동 그룹",
    roleLabel: "공고 조회 담당",
    ownerRole: "공고 조회 담당",
    reviewerRole: "공고 수집 담당 (멘토)",
    parentIssue: { number: 57, title: "[상위] 공고 목록·자격용 공고 조회" },
    subIssues: [
      {
        number: 61,
        tag: "공고 1",
        title: "공고 목록 조회 API 구현",
        prerequisite: "없음 (공용 munrae.sql 및 변형 Fixture로 즉시 시작)",
        milestone: "12/16 중간 평가",
      },
      {
        number: 62,
        tag: "공고 2",
        title: "자격 분석용 공고 조회 계약 구현 (requireEligibilitySource)",
        prerequisite:
          "없음 (housingModelId null 처리 기준만 자격 분석 담당과 합의)",
        milestone: "12/16 중간 평가",
      },
    ],
    visualId: "api-sim",
    watchedPaths: [
      "src/main/java/kr/co/mycheongyak/housing/web/AnnouncementController.java",
      "src/main/java/kr/co/mycheongyak/housing/web/AnnouncementListController.java",
      "src/main/java/kr/co/mycheongyak/housing/application/AnnouncementQueryService.java",
      "src/main/java/kr/co/mycheongyak/housing/application/EligibilitySource.java",
      "src/main/java/kr/co/mycheongyak/housing/persistence/AnnouncementRepository.java",
      "src/integrationTest/java/kr/co/mycheongyak/AnnouncementListTest.java",
    ],
    purpose:
      "사용자가 서울·경기 청약 공고 목록을 취소 공고 없이 안정적인 순서로 탐색하게 하고, 자격 분석·추천 도메인이 공고·공급·주택형·일정을 반드시 '같은 개정(revision) 스냅샷'으로 읽도록 보장합니다. 첫 통합 범위인 목록(#61)·상세·자격용 조회 계약(#62)은 모두 구현 완료됐으며, 후속 지도 핀(#193)·필요 자금 계산(#188)·조회 성능 검증(#141)으로 확장 중입니다.",
    quickStart: [
      "`git switch develop && git pull` 후 `git switch -c feature/공고/61-announcement-list` 브랜치를 만듭니다.",
      "IntelliJ `TODO` 도구 창 → `Scope Based` 탭에서 `TODO 공고 조회`를 선택해 `[공고 1]`·`[공고 2]` 위치를 확인합니다.",
      "이미 완성된 `AnnouncementQueryService.getAnnouncement(long)`와 `FirstIntegrationTest`의 상세 검증 코드를 먼저 읽고 시작합니다.",
    ],
    implementationOrder: [
      {
        step: "1단계 · 이슈 #61 — Repository 목록 쿼리 선언 ([공고 1])",
        detail:
          "`AnnouncementRepository`에 `CANCELED_CONFIRMED` 상태를 제외하고, `region`이 null이면 전체(SEOUL·GYEONGGI), 값이 있으면 해당 지역만 조회하는 페이징 메서드를 선언합니다. 정렬 기준은 `noticeDate DESC NULLS LAST, id DESC`로 고정해 같은 공고일에서도 페이지 간 중복·누락이 없어야 합니다.",
        links: [
          {
            docId: "openapi-first",
            anchor: "op-listAnnouncements",
            badge: "OpenAPI",
            label: "listAnnouncements 계약",
          },
          {
            docId: "erd-schema",
            anchor: null,
            badge: "ERD",
            label: "announcement 컬럼·상태",
          },
        ],
      },
      {
        step: "2단계 · 이슈 #61 — AnnouncementQueryService.listAnnouncements 구현 ([공고 1])",
        detail:
          "`AnnouncementListController`에 쿼리 키·지역·페이지(0 이상)·크기(1~50) 검증 가드는 이미 구현되어 있습니다. Service에서는 조회 결과를 `AnnouncementPage.Summary`로 매핑하되 `id`는 문자열로 변환하고, `officialUrl`은 반드시 `NoticeLinks.publicLink(...)`를 통과시켜 위험 스킴을 제거합니다. 공급 유형 목록을 읽을 때 공고마다 추가 쿼리가 도는 N+1 문제와 큰 `page` 값에서의 `int` 오프셋 오버플로를 주의하세요.",
        links: [
          {
            docId: "learning-guide",
            anchor: null,
            badge: "학습 가이드",
            label: "요청→DB→응답 흐름",
          },
        ],
      },
      {
        step: "3단계 · 이슈 #62 — requireEligibilitySource 도메인 간 조회 계약 ([공고 2])",
        detail:
          "`EligibilityService`는 ArchUnit 규칙상 `housing.persistence`에 직접 접근할 수 없고 오직 `AnnouncementQueryService.requireEligibilitySource(announcementId, supplyId, housingModelId)`만 호출합니다. `REPEATABLE_READ` 읽기 전용 트랜잭션 안에서 공고·공급·주택형·수량·일정을 한 스냅샷으로 읽고, 다른 공고 소속의 `supplyId`/`housingModelId`이거나 해당 공급과 수량 행(`housing_model_supply`)이 연결되지 않은 주택형이면 `ApiException.resourceNotFound()`(404)를 던집니다.",
        links: [
          {
            docId: "team-prep",
            anchor: "합의할-경계",
            badge: "팀 준비",
            label: "housing → eligibility 계약",
          },
          {
            docId: "team-prep",
            anchor: null,
            badge: "팀 준비",
            label: "합의할 경계 확인",
          },
        ],
      },
      {
        step: "4단계 · 인수 테스트 활성화 및 스캐폴딩 501 정리",
        detail:
          "`AnnouncementListTest`에서 해당 이슈의 `@Disabled`를 메서드 단위로 해제하고 Given-When-Then 주석에 맞춰 검증을 작성합니다. `listAnnouncements` API가 완성되는 PR(#61)에서는 `openapi-first-integration.yaml`의 `x-scaffolding-contract` 목록, `ScaffoldingProfiles`/`ApiSecurity` 노출 범위, 기존 501 기대 테스트를 함께 갱신합니다.",
        links: [
          {
            docId: "team-guide",
            anchor: null,
            badge: "협업 가이드",
            label: "TODO·@Disabled 정리 규칙",
          },
        ],
      },
    ],
    concepts: [
      {
        title: "결정적 정렬(Deterministic Ordering)과 NULLS LAST 페이징",
        why: "목록을 1페이지, 2페이지 넘길 때 앞 페이지에서 본 공고가 다시 나오거나 일부 공고가 건너뛰어지면 사용자가 공고를 놓치게 됩니다.",
        problem:
          "`ORDER BY notice_date DESC` 하나만 쓰면 같은 날짜에 올라온 공고 여러 건의 순서가 DB 실행 계획마다 달라질 수 있고, PostgreSQL 기본 `DESC` 정렬에서는 `NULL` 날짜가 맨 위로 올라옵니다.",
        solution:
          "`notice_date DESC NULLS LAST, id DESC`처럼 날짜가 없는 행을 뒤로 보내고 고유 PK(`id`)를 보조 정렬 키(Tie-breaker)로 함께 지정합니다.",
        howItWorks:
          "날짜가 같더라도 `id`는 공고마다 유일하므로 전체 행의 순서가 수학적으로 하나로 고정되어 `OFFSET/LIMIT` 페이징 시 경계가 흔들리지 않습니다.",
        appliedInProject:
          "`AnnouncementListTest`의 같은 날짜·null 날짜·빈 페이지 시나리오가 바로 이 불변식을 검증합니다.",
      },
      {
        title: "도메인 간 스냅샷 격리 (REPEATABLE_READ)와 소속 검증",
        why: "자격 분석 도중 백그라운드 수집기가 공고를 개정(revision 증가)하면, 공고 본문은 구버전인데 일정이나 주택형 수량은 신버전이 섞인 잘못된 판정이 나올 수 있습니다.",
        problem:
          "기본 `READ_COMMITTED`에서는 한 메서드 안에서도 두 번째 SELECT 시점에 다른 트랜잭션이 커밋한 새 데이터를 읽을 수 있습니다. 또한 URL의 `announcementId=1024`와 `supplyId=9999`(다른 공고의 공급)를 검증 없이 조회하면 엉뚱한 공고 조건이 결합됩니다.",
        solution:
          "`@Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)`로 트랜잭션 첫 조회 시점의 스냅샷을 고정하고, 공고 ID와 하위 엔티티의 `announcementId` 일치를 강제합니다.",
        howItWorks:
          "PostgreSQL MVCC 스냅샷이 트랜잭션 종료까지 동일 버전을 보여주므로 반환되는 `EligibilitySource.revision`과 하위 공급·주택형·일정이 100% 같은 시점임이 보장됩니다.",
        appliedInProject:
          "이미 구현된 `getAnnouncement(long)` 상단 어노테이션과 엔티티 탐색 방식을 그대로 참고해 `requireEligibilitySource`에 적용하면 됩니다.",
      },
    ],
    prerequisites: [
      "Spring Data `Repository` 쿼리 메서드 / JPQL `@Query` 및 `Pageable`·`Page<T>` 기본 동작",
      "JPA 지연 로딩과 `@BatchSize(size = 32)`를 이용한 컬렉션 N+1 완화 원리 (`NoticeHousingModel` 참고)",
      "Java `record` 불변 DTO 조립 및 `NoticeLinks.publicLink` URL 화이트리스트 필터",
    ],
    testingAndDone: {
      scenarios: [
        "[정상·경계 #61] 지역 필터(`SEOUL`/`GYEONGGI`/생략), 같은 `noticeDate` 시 `id DESC` 순서, `noticeDate = null` 맨 뒤 정렬, 큰 페이지 빈 배열 `items: []` 및 `totalElements` 유지",
        "[예외·보안 #61] `CANCELED_CONFIRMED` 공고 목록 제외(`MISSING_UNCONFIRMED`는 포함), `javascript:` 원문 링크 `null` 치환, 허용되지 않은 쿼리 키·`size=0`·`size=51`에 대한 `400 INVALID_REQUEST` 유지",
        "[정상·예외 #62] `(1024, 2050, 3101)` 호출 시 동일 `revision` 스냅샷 반환, 타 공고 공급·주택형 또는 미연결 주택형 ID 전달 시 `404 RESOURCE_NOT_FOUND`",
      ],
      doneCriteria: [
        "`./gradlew clean check assemble` (단위 + Testcontainers 통합 + Checkstyle + JaCoCo 70%+) 통과",
        '구현 완료한 `TODO` 주석 삭제 및 해당 테스트 메서드의 `@Disabled`·`fail(...)`·"현재 미구현" 문구 정리',
        "API 완성 PR(#61)에서 `openapi-first-integration.yaml`의 `x-scaffolding-contract` 목록 및 501 기대 스캐폴딩 테스트 정리",
      ],
    },
    troubleshooting: [
      {
        symptom: "목록 조회 시 공고 20건당 추가 SELECT가 20번 실행됨 (N+1)",
        cause:
          "각 `Announcement`에서 `getSupplies()`를 루프 안에서 개별 지연 로딩할 때 배치 패치나 일괄 조회가 없는 경우 발생합니다.",
        fix: "조회된 공고 ID 목록으로 공급 유형을 한 번에 조회해 그룹핑하거나 Hibernate 배치 패치 전략이 실제 SQL 로그에서 몇 번 실행되는지 확인하세요.",
      },
      {
        symptom: "`page=214748364` 같은 큰 페이지 요청에서 500 오류 발생",
        cause:
          "`page * size`가 32비트 `int` 범위를 넘어 음수 오프셋이나 산술 예외가 발생할 수 있습니다.",
        fix: "`long` 연산으로 오프셋 상한을 다루거나 전체 건수를 넘는 오프셋일 때 빈 페이지를 안전하게 반환하는지 테스트로 검증하세요.",
      },
      {
        symptom:
          "`ArchitectureTest` 실패 (`otherDomainsDoNotReachIntoInternalLayers`)",
        cause:
          "`EligibilitySource` 등 `application` 계층 반환 타입에 `housing.persistence`의 JPA Entity를 그대로 노출했을 때 발생합니다.",
        fix: "도메인 외부로는 반드시 `housing.application` 패키지의 불변 `record`(`EligibilitySource`, `AnnouncementPage`)만 반환하세요.",
      },
    ],
    aiPrompts: [
      {
        label: "개념 학습용 프롬프트 (정답 코드 생성 금지)",
        prompt:
          "마이청약 백엔드의 `AnnouncementQueryService.getAnnouncement` 코드를 기준으로, `listAnnouncements`(#61)와 `requireEligibilitySource`(#62)를 직접 구현하려고 해. 완성 코드를 대신 작성하지 말고, (1) PostgreSQL에서 `notice_date DESC NULLS LAST, id DESC` 정렬을 Spring Data Repository에서 선언하는 방법의 장단점, (2) 목록에서 `supplyTypes`를 모을 때 N+1을 피하는 방법, (3) `REPEATABLE_READ`가 왜 자격 조회 계약에 필요한지 질문과 힌트 중심으로 설명해 줘.",
      },
      {
        label: "구현 후 셀프 리뷰·누락 검증 프롬프트",
        prompt:
          "내가 작성한 `AnnouncementRepository`, `AnnouncementQueryService`, `AnnouncementListTest` diff를 검토해 줘. 코드를 새로 짜지 말고 (1) `CANCELED_CONFIRMED` 제외 및 `MISSING_UNCONFIRMED` 유지 여부, (2) `NoticeLinks.publicLink` 적용 누락 여부, (3) 타 공고 소속 `supplyId`/`housingModelId`에 대한 404 처리, (4) 큰 `page` 입력 시 오버플로 방어, (5) `openapi-first-integration.yaml` 응답 필드 일치 여부만 날카롭게 지적해 줘.",
      },
    ],
    checklist: [
      "getAnnouncement 대표 구현과 FirstIntegrationTest를 읽고 응답 매핑·예외 패턴 파악",
      "#61 AnnouncementRepository 목록 쿼리 및 CANCELED_CONFIRMED 제외·NULLS LAST 정렬 구현",
      "#61 NoticeLinks.publicLink 적용, N+1 방지 확인 및 AnnouncementListTest [공고 1] 통과",
      "#62 requireEligibilitySource 소속·스냅샷 검증 구현 및 [공고 2] 시나리오 통과",
      "완료 TODO·@Disabled·x-scaffolding-contract 정리 후 ./gradlew clean check assemble 통과",
    ],
  },
  {
    id: "announcement-sync",
    title: "청약홈·LH 공고 수집·정규화 및 상태 전이",
    stage: "첫 통합 완료 · LH 일반/사전청약·수동 수집 확장",
    statusBadge: "청약홈·LH 수집 및 관리자 수동 수집·취소 확정 완료",
    group: "데이터·외부 연동 그룹",
    roleLabel: "공고 수집 담당 (멘토)",
    ownerRole: "공고 수집 담당",
    reviewerRole: "공통 기반 담당 (멘토)",
    parentIssue: { number: 58, title: "[상위] 청약홈 공고 수집과 상태 전이" },
    subIssues: [
      {
        number: 63,
        tag: "수집 1",
        title: "청약홈 원천 조회와 정규화 (Client · Mapper · SyncJob)",
        prerequisite:
          "착수 전 규제 4개 컬럼·housingAreaCodes 매핑 범위를 리뷰어와 먼저 합의해 이슈 #63에 기록",
        milestone: "12/16 중간 평가",
      },
      {
        number: 64,
        tag: "수집 2",
        title: "수집 공고 저장과 개정 관리 (apply · 공고별 트랜잭션 upsert)",
        prerequisite: "#63 착수 전 결정 확정",
        milestone: "12/16 중간 평가",
      },
      {
        number: 65,
        tag: "수집 3",
        title:
          "수집 누락·재등장·공식 취소 처리 (markMissing · applyCancellation · S06)",
        prerequisite: "#64",
        milestone: "12/16 중간 평가",
      },
    ],
    visualId: "erd-explorer",
    watchedPaths: [
      "src/main/java/kr/co/mycheongyak/integration/cheongyakhome/CheongyakHomeClient.java",
      "src/main/java/kr/co/mycheongyak/integration/cheongyakhome/CheongyakHomeMapper.java",
      "src/main/java/kr/co/mycheongyak/integration/cheongyakhome/AnnouncementSyncJob.java",
      "src/main/java/kr/co/mycheongyak/housing/application/AnnouncementImportService.java",
      "src/main/resources/db/migration/V1__first_integration.sql",
      "src/main/resources/db/migration/V2__protect_announcement_source_evidence.sql",
      "src/integrationTest/java/kr/co/mycheongyak/AnnouncementSyncTest.java",
    ],
    purpose:
      "청약홈 본청약(규제지역 포함)과 LH 일반·사전청약 원천 데이터를 수집·정규화해 저장하되, 외부 API 일부 페이지가 실패했을 때 정상 공고를 '사라진 공고'로 오판하지 않고, 반복 수집에서도 내부 PK와 유효 개정(revision)을 보존하며 공식 확인된 전체 취소만 취소 상태로 전환합니다. #63~#65 첫 통합 수집과 #189 관리자 수동 수집·#235 취소 확정이 구현 완료됐으며, 정정 사건 감지(#236)·주소 좌표 보강(#256)·잔여세대 수집(#297)으로 확장 중입니다.",
    quickStart: [
      "이슈 #63 본문의 **착수 전 결정**(V1 테이블의 규제 4개 컬럼 및 `housingAreaCodes`를 지금 `Notice`/`Announcement` 매핑에 포함할지 후속 범위로 둘지)부터 리뷰어와 합의합니다.",
      "IntelliJ `TODO` 창에서 `TODO 공고 수집` Scope를 열고 `integration.cheongyakhome` 패키지(`package-info.java` 포함)와 `AnnouncementImportService`를 순서대로 확인합니다.",
      "`fixtures/s06.json`의 11단계 상태 전이 시나리오와 `GuidedFixtureContractTest`를 읽어 목표 상태 기계를 파악합니다.",
    ],
    implementationOrder: [
      {
        step: "1단계 · 이슈 #63 — CheongyakHomeClient · Mapper · SyncJob ([수집 1])",
        detail:
          "`CheongyakHomeClient`에서 공고 목록·주택형 페이지를 조회하고 실패 페이지는 `succeeded=false`로 기록합니다(필터 조건 기대 건수는 `totalCount`가 아닌 `matchCount` 기준). `CheongyakHomeMapper`는 주택구분(`01→PRIVATE`, `03→NATIONAL`, 기타 `UNKNOWN`), 만원→원 단위 변환, 역전 일정 제외 및 `missingFields` 기록을 수행하고, `AnnouncementSyncJob`이 `COMPLETE`/`PARTIAL`/`FAILED` 증거가 담긴 `AnnouncementBatch`를 조립합니다.",
        links: [
          {
            docId: "poc-fields",
            anchor: null,
            badge: "필드 명세",
            label: "청약홈 원천 필드 매핑",
          },
          {
            docId: "erd-schema",
            anchor: null,
            badge: "ERD",
            label: "수집 배치 증거 테이블",
          },
        ],
      },
      {
        step: "2단계 · 이슈 #64 — 배치 증거 기록 및 공고 단위 멱등 Upsert ([수집 2])",
        detail:
          "`AnnouncementImportService.apply`는 먼저 `AnnouncementImportBatch` 감사 로그를 저장한 뒤, `TransactionTemplate`으로 공고 1건씩 트랜잭션을 분리해 `upsert`를 실행합니다(특정 공고 1건이 DB 제약에 실패해도 다른 공고 저장이 롤백되지 않게 격리). 동일 원천 키(`source, house_manage_no, notice_no`) 재수집 시 지문(`noticeFingerprint`)과 상태가 같으면 `revision`을 올리지 않고 `markSeen`만 갱신하며, 하위 주택형(`modelKey`)·일정(`eventKey`)·공급(`type`)의 기존 PK를 유지합니다.",
        links: [
          {
            docId: "team-prep",
            anchor: "합의할-경계",
            badge: "팀 준비",
            label: "integration → housing 계약",
          },
        ],
      },
      {
        step: "3단계 · 이슈 #65 — 완전 수집 누락·재등장·V2 공식 취소 ([수집 3])",
        detail:
          "`markMissing`은 배치 결과가 `Outcome.COMPLETE`이고 조회 범위에 포함되는 기존 공고만 `MISSING_UNCONFIRMED`로 전환합니다(`PARTIAL`/`FAILED`나 조회 범위 밖 공고는 기존 상태 유지, 이후 재등장 시 `ACTIVE` 복귀). `applyCancellation`은 `entireNotice == true`이고 원천 키·URL·일자·검증시각이 Flyway V2 `announcement_confirmed_cancellation_evidence` CHECK 제약을 만족할 때만 `CANCELED_CONFIRMED`로 전환합니다(부분 취소나 공식 취소 후 단순 재등장은 무시).",
        links: [
          {
            docId: "mvp-spec",
            anchor: null,
            badge: "기능정의서",
            label: "AC-01·AC-06 상태 전이",
          },
        ],
      },
    ],
    concepts: [
      {
        title:
          "부분 실패(Partial Failure)와 완전 수집 증거(Completeness Evidence)",
        why: "외부 공공 API는 일시적 타임아웃이나 특정 페이지 500 오류가 흔합니다. 이때 응답에 안 보였다는 이유만으로 멀쩡한 공고를 누락/취소 처리하면 서비스 신뢰도가 무너집니다.",
        problem:
          "수집 성공/실패를 단순 boolean이나 try-catch 무시로 다루면 '원천에서 진짜 사라진 것'과 '3페이지를 못 읽어서 안 보인 것'을 구분할 수 없습니다.",
        solution:
          "페이지별 성공 여부와 `matchCount` 대비 수신 고유 키 수를 `AnnouncementImportBatch`로 영속화해 `COMPLETE`일 때만 누락 전이(`markMissing`)를 허용합니다.",
        howItWorks:
          "1페이지라도 실패하거나 기대 행 수와 어긋나면 `PARTIAL`로 기록되어 기존 공고는 갱신하되 미수신 공고의 상태는 건드리지 않습니다.",
        appliedInProject:
          "`fixtures/s06.json`의 `partialFailure` → `completeMissing` → `reappears` 단계가 이 규칙을 그대로 검증합니다.",
      },
      {
        title: "멱등 Upsert와 하위 엔티티 ID 보존 + 지문 기반 Revision",
        why: "사용자가 공고 `1024`와 공급 `2050`, 주택형 `3101` 링크를 보고 있거나 자격 분석을 요청 중인데, 재수집 때마다 DELETE 후 INSERT로 ID가 바뀌면 모든 참조와 북마크가 깨집니다.",
        problem:
          "단순 전체 삭제 후 재삽입은 복합 FK(`housing_model_supply`, `announcement_schedule`)를 깨뜨리거나 PK를 계속 증가시키고, 변경이 없는데도 `revision`을 올려 불필요한 재검토를 유발합니다.",
        solution:
          "자연 키(`source+houseManageNo+noticeNo`, `modelKey`, `type`, `eventKey`)로 기존 엔티티를 찾아 변경 메서드를 호출하고, 정규화 콘텐츠의 해시(`noticeFingerprint`)나 상태가 달라질 때만 `revision`을 +1 증가시킵니다.",
        howItWorks:
          "반복 수집 시 데이터 변화가 없으면 `lastSeenAt`만 갱신(`UNCHANGED`)되고 ID와 `revision`은 그대로 유지됩니다.",
        appliedInProject:
          "`Announcement.applyContent`, `applyState`, `markSeen` 도메인 메서드가 이미 이 상태 변경 경계에 맞춰 설계되어 있습니다.",
      },
    ],
    prerequisites: [
      "Spring `RestClient` 동기 HTTP 호출, 타임아웃 및 쿼리 파라미터 인코딩 주의점(공공데이터포털 서비스 키)",
      "Spring `TransactionTemplate`을 이용한 프로그래밍 방식 트랜잭션 경계 분리",
      "PostgreSQL `CHECK` 제약(V1 `model_supply_quantity`, V2 `announcement_confirmed_cancellation_evidence`)과 JSONB 매핑",
    ],
    testingAndDone: {
      scenarios: [
        "[#63 단위] `CheongyakHomeFlowTest` — 페이지 실패 시 `PARTIAL` 판정, 중복 행 제거, 역전 일정 제외 및 `missingFields` 기록, 서비스 키 로그 비노출",
        "[#64 통합] `AnnouncementSyncTest` — 동일 입력 재적용 시 ID·`revision` 불변 및 `lastSeenAt` 갱신, 공고 내용 정정 시 `revision` 증가",
        "[#65 통합] `AnnouncementSyncTest` (`fixtures/s06.json` 11단계) — 부분 실패·범위 밖 보존, 완전 수집 누락→재등장 `ACTIVE` 복귀, 부분 취소 무시, 공식 취소 `CANCELED_CONFIRMED` 고정",
      ],
      doneCriteria: [
        "코드·테스트·예외 로그 어디에도 `DATA_GO_SERVICE_KEY` 원문이 남지 않음",
        "`./gradlew clean check assemble` 통과 및 완료된 `TODO`·`@Disabled`·`AnnouncementImportScaffoldingTest`/`CollectionScaffoldingTest` 정리",
      ],
    },
    troubleshooting: [
      {
        symptom:
          "공공데이터포털 호출 시 `SERVICE_KEY_IS_NOT_REGISTERED_ERROR` 발생",
        cause:
          "이미 URL 인코딩된 인증키(`%2B`, `%3D` 포함)를 `RestClient` URI 빌더가 이중 인코딩(`%252B`)할 때 자주 발생합니다.",
        fix: "Decoding 키를 환경변수로 넣고 빌더가 1회 인코딩하게 하거나 `URI` 생성 방식을 통일하고 단위 테스트로 인코딩 결과를 검증하세요.",
      },
      {
        symptom:
          "`CANCELED_CONFIRMED` 저장 시 Flyway V2 `announcement_confirmed_cancellation_evidence` CHECK 위반",
        cause:
          "`cancellation_evidence` JSON 내부의 `key.houseManageNo`/`key.noticeNo`가 테이블 컬럼과 다르거나 `entireNotice: true`, `officialUrl`(`http/https`), 날짜 형식이 누락된 경우입니다.",
        fix: "`V2__protect_announcement_source_evidence.sql`과 `AnnouncementMigrationTest`의 9가지 거부 케이스를 확인해 JSON 구조를 정확히 맞추세요.",
      },
    ],
    aiPrompts: [
      {
        label: "개념 학습·설계 점검 프롬프트 (정답 코드 생성 금지)",
        prompt:
          "마이청약 `AnnouncementImportService`와 `fixtures/s06.json`을 공부하고 있어. 코드를 대신 짜지 말고, (1) 왜 `@Transactional` 하나 대신 `TransactionTemplate`으로 공고별 트랜잭션을 쪼개야 하는지, (2) 하위 주택형·일정을 통째로 지우고 다시 넣지 않고 `modelKey`/`eventKey`로 매칭해 갱신할 때 고려할 삭제·수정 케이스가 무엇인지 단계별로 짚어 줘.",
      },
      {
        label: "구현 후 상태 전이·보안 셀프 리뷰 프롬프트",
        prompt:
          "내가 작성한 청약홈 수집·저장 PR diff를 리뷰해 줘. (1) `PARTIAL` 수집이나 조회 범위 밖 공고가 `MISSING_UNCONFIRMED`로 잘못 바뀌는 구멍이 없는지, (2) `CANCELED_CONFIRMED` 이후 원천에 재등장했을 때 다시 `ACTIVE`로 풀리는 버그가 없는지, (3) `RestClient` 예외 발생 시 URL 쿼리의 `serviceKey`가 로그에 찍힐 위험이 없는지 집중 점검해 줘.",
      },
    ],
    checklist: [
      "#63 규제 4개 컬럼 및 housingAreaCodes 매핑 범위 리뷰어 합의·이슈 기록",
      "#63 CheongyakHomeClient · Mapper · SyncJob 구현 및 CheongyakHomeFlowTest 통과",
      "#64 배치 증거 저장 및 TransactionTemplate 공고별 멱등 Upsert 구현",
      "#65 S06 11단계(누락·재등장·부분취소·공식취소) AnnouncementSyncTest 전부 통과",
      "서비스 키 비노출 확인, 스캐폴딩 테스트·TODO·@Disabled 정리 및 check 통과",
    ],
  },
  {
    id: "guest-draft",
    title: "비회원 임시 답변 CRUD 및 보안·요청 제한",
    stage: "첫 통합 완료 · 회원 프로필 이관 연동 완료",
    statusBadge: "임시 답변 4 API + 429 요청 제한 + 회원 이관 구현 완료",
    group: "개인화·서비스 그룹",
    roleLabel: "임시 입력 담당",
    ownerRole: "임시 입력 담당",
    reviewerRole: "공통 기반 담당 (멘토)",
    parentIssue: { number: 59, title: "[상위] 비회원 임시 답변 API" },
    subIssues: [
      {
        number: 66,
        tag: "임시 1·2",
        title: "비회원 임시 답변 생성·조회 및 자격용 requireActiveAnswers",
        prerequisite:
          "없음 (`GuestAnswersRequest`·`GuestAnswersValidator`·`PersonalRequestFilter`는 이미 구현됨!)",
        milestone: "12/16 중간 평가",
      },
      {
        number: 67,
        tag: "임시 3·4",
        title: "비회원 임시 답변 전체 교체(PUT)·멱등 삭제(DELETE)",
        prerequisite: "#66",
        milestone: "12/16 중간 평가",
      },
      {
        number: 68,
        tag: "임시 5",
        title: "비회원 임시 입력 요청 제한 (429 RATE_LIMITED & Retry-After)",
        prerequisite: "#66 완료 후 임계치·적용 위치를 리뷰어와 합의",
        milestone: "MVP 완성",
      },
    ],
    visualId: "seq-player",
    watchedPaths: [
      "src/main/java/kr/co/mycheongyak/member/guest/web/GuestDraftController.java",
      "src/main/java/kr/co/mycheongyak/member/guest/web/GuestAnswersRequest.java",
      "src/main/java/kr/co/mycheongyak/member/guest/application/GuestDraftService.java",
      "src/main/java/kr/co/mycheongyak/member/guest/application/GuestAnswersValidator.java",
      "src/main/java/kr/co/mycheongyak/member/guest/persistence/GuestDraft.java",
      "src/integrationTest/java/kr/co/mycheongyak/GuestDraftApiTest.java",
    ],
    purpose:
      "회원가입 전 사용자가 입력한 민감한 청약 조건(거주지·예치금·세대주·해외 체류 등)을 브라우저 쿠키로 안전하게 7일(168시간) 동안 저장·복원·교체·삭제하고, 자격 분석 도메인에 유효한 최신 답변을 제공합니다. 생성·조회(#66), 교체·삭제(#67), Bucket4j·Caffeine IP별 요청 제한 429(#68), 로그인 후 회원 프로필 이관(#184)까지 구현이 완료됐습니다.",
    quickStart: [
      "이미 완성되어 있는 `PersonalRequestFilter`(Origin 403·`no-store`), `GuestAnswersRequest`(16KB·중복 키 차단), `GuestAnswersValidator`(284개 법정동 코드·생략 vs `null` 보존)와 그 단위 테스트들을 먼저 읽어 내가 다시 짤 필요가 없는 앞단 방어선을 확인합니다.",
      "`#66`(생성·조회)은 이미 병합되어 있으니 `GuestDraftService.create`·`get`과 `GuestDraftController`의 쿠키 설정을 읽어 해시 저장과 쿠키 속성이 어떻게 연결됐는지 먼저 확인합니다.",
      "IntelliJ `TODO` 창에서 `TODO 임시 입력` Scope를 선택하면 아직 501인 `[임시 3]`~`[임시 5]`(교체·삭제·요청 제한)가 남아 있습니다. `#67`부터 새 브랜치로 착수합니다.",
    ],
    implementationOrder: [
      {
        step: "1단계 · 이슈 #66 (구현 완료) — 토큰 발급·SHA-256 해시 저장·생성(201/409) 및 쿠키 응답 ([임시 1])",
        detail:
          "`GuestDraftService.create`에서 현재 쿠키 토큰이 이미 유효(존재 + 미만료)하면 새 행을 만들지 않고 `ApiException.guestDraftExists()`(409)를 던집니다. 쿠키가 없거나 만료됐으면 `SecureRandom` 기반 충분한 엔트로피의 토큰을 생성하고 DB `guest_draft.token_hash`에는 해시만 저장합니다(`expiresAt = createdAt + 168시간`, Flyway CHECK 일치 필수!). `GuestDraftController.created`는 `HttpOnly`, `SameSite=Lax`, `Path=/api/v1`, host-only 쿠키를 설정하고 본문에는 토큰을 절대 넣지 않습니다(로컬 HTTP와 운영 HTTPS의 `Secure` 속성은 프로필 설정으로 리뷰어와 확인).",
        links: [
          {
            docId: "security",
            anchor: null,
            badge: "보안요구사항",
            label: "쿠키 속성·해시 저장 규칙",
          },
          {
            docId: "openapi-first",
            anchor: "op-createGuestDraft",
            badge: "OpenAPI",
            label: "createGuestDraft 계약",
          },
        ],
      },
      {
        step: "2단계 · 이슈 #66 (구현 완료) — 조회(200/404) 및 자격 분석용 requireActiveAnswers ([임시 2])",
        detail:
          "`get`과 `requireActiveAnswers`는 주입된 `Clock` 기준으로 `now >= expiresAt`(경계 시각 포함!)이면 만료로 판정합니다. 쿠키 누락·형식 불량·미존재·만료는 이유를 구분해 노출하지 않고 모두 동일하게 `ApiException.guestDraftNotFound()`(404)를 반환합니다. 응답 직렬화 시 사용자가 **아예 생략한 키**와 **`null`로 보낸 키**가 섞이지 않고 원본 그대로 복원되는지 꼭 확인하세요.",
        links: [
          {
            docId: "team-prep",
            anchor: "합의할-경계",
            badge: "팀 준비",
            label: "member.guest → eligibility 계약",
          },
        ],
      },
      {
        step: "3단계 · 이슈 #67 — 전체 교체 PUT(만료 불변) 및 멱등 삭제 DELETE 204 ([임시 3·4])",
        detail:
          "`replace`는 유효한 초안의 `answers` 전체를 새 답변으로 교체하되 최초 생성 시 정해진 `expiresAt`을 절대 연장하지 않습니다(`GuestDraft.replaceAnswers` 활용, 쿠키 재발급 안 함). `delete`는 해당 토큰 해시 행만 지우고 쿠키가 없거나 이미 삭제·만료된 상태에서 반복 호출해도 항상 `204 No Content`와 만료 `Set-Cookie`(`Max-Age=0`)를 반환합니다.",
        links: [
          {
            docId: "openapi-first",
            anchor: "op-replaceGuestDraft",
            badge: "OpenAPI",
            label: "PUT/DELETE 계약",
          },
        ],
      },
      {
        step: "4단계 · 이슈 #68 — 요청 제한 429 RATE_LIMITED + Retry-After ([임시 5])",
        detail:
          "무차별 토큰 대입과 저장소 남용을 막기 위해 리뷰어와 임계치·키 기준·적용 계층을 합의한 뒤 초과 시 `429 RATE_LIMITED` 오류 본문과 `Retry-After`(초) 헤더를 반환합니다.",
        links: [
          {
            docId: "security",
            anchor: null,
            badge: "보안요구사항",
            label: "2절 요청량 제한",
          },
        ],
      },
    ],
    concepts: [
      {
        title:
          "세션 토큰 해시 저장(Token Hashing)과 존재 은닉(404 Unification)",
        why: "비회원 쿠키 토큰은 비밀번호 없이 개인 청약 답변을 열람·수정하는 열쇠입니다.",
        problem:
          "DB에 토큰 원문을 그대로 저장하면 DB 백업이나 로그가 유출됐을 때 공격자가 즉시 쿠키를 위조할 수 있습니다. 또한 '없는 토큰(404)'과 '만료된 토큰(410)'을 다르게 응답하면 토큰 존재 여부를 추측할 단서를 주게 됩니다.",
        solution:
          "브라우저 쿠키에만 랜덤 원문 토큰을 1회 전달하고 서버 DB에는 단방향 SHA-256 해시만 저장하며, 누락·불일치·만료를 모두 같은 `404 GUEST_DRAFT_NOT_FOUND`로 응답합니다.",
        howItWorks:
          "요청이 오면 쿠키 값을 해시해 `findByTokenHash`로 조회하고 `Clock.instant()`와 `expiresAt`을 비교합니다. 원문은 서버 어디에도 남지 않습니다.",
        appliedInProject:
          "`CreatedDraft.toString()`이 이미 `token=***`로 마스킹되어 있고, `application.yml`의 `logServerErrorDetail: false`가 DB 제약 오류 시 답변 행 로그 유출을 차단합니다.",
      },
      {
        title: "JSON 키 생략(Omitted) vs 명시적 null의 의미 차이",
        why: "청약 자격 사전점검에서 '아직 질문을 안 답한 상태'와 '질문을 봤지만 잘 모르겠음(null)을 고른 상태'는 안내 문구와 후속 질문이 다릅니다.",
        problem:
          '일반 Java POJO 필드로 역직렬화하면 키를 생략했을 때와 `"overseasStayExceeded": null`을 보냈을 때 둘 다 Java `null`이 되어 구분이 사라집니다.',
        solution:
          "`JsonNode` / `Map` 키 존재 여부(`containsKey` / `has`)를 보존하는 `GuestAnswers`와 JSONB 컬럼을 그대로 연결합니다.",
        howItWorks:
          "`GuestDraft.answers`(`Map<String, Object>`)는 값이 `null`인 엔트리를 제거하지 않고 저장하며, `SkeletonPersistenceMappingTest`가 PostgreSQL JSONB 왕복 보존을 검증하고 있습니다.",
        appliedInProject:
          "`GuestDraftService`에서 `GuestAnswers` ↔ `GuestDraft` 변환 시 `null` 값을 가진 키를 필터링해 버리지 않도록 주의하세요.",
      },
    ],
    prerequisites: [
      "HTTP 쿠키 보안 속성(`HttpOnly`, `Secure`, `SameSite=Lax`, `Path`, `Max-Age`)과 `ResponseCookie` 사용법",
      "`java.security.SecureRandom`, `MessageDigest` (`SHA-256`), Base64 URL-safe 인코딩 및 `java.time.Clock` 테스트 시간 제어",
      "동시 요청 시 DB `UNIQUE (token_hash)` 또는 경합 예외(`DataIntegrityViolationException`)를 500 대신 계약 오류로 다루는 방법",
    ],
    testingAndDone: {
      scenarios: [
        "[#66] 생성 201 + `Set-Cookie` 속성 + 본문 토큰 비노출, 유효 쿠키로 재생성 시 409, 만료 쿠키로 재생성 시 새 초안 201",
        "[#66] 같은 쿠키 조회 200 (생략 키 vs `null` 키 보존, `Cache-Control: no-store`), 다른 브라우저/만료 경계(`now == expiresAt`) 조회 404, DB에 원문 토큰 0건(`GuestDraftPersistenceTest`)",
        "[#67] PUT 교체 시 답변은 바뀌고 `expiresAt`은 최초 값 그대로 유지, DELETE 반복 호출 시 모두 204 + 만료 쿠키",
        "[#68] 제한 초과 시 `429 RATE_LIMITED` + `Retry-After` 헤더 반환",
      ],
      doneCriteria: [
        "`./gradlew clean check assemble` 통과, 답변 원문·쿠키 토큰 로그 노출 0건",
        "각 API 완성 PR에서 해당 `operationId`를 `x-scaffolding-contract`에서 제거하고 `@Disabled` 및 `GuestScaffoldingTest` 정리",
      ],
    },
    troubleshooting: [
      {
        symptom: "`guest_draft` INSERT 시 PostgreSQL CHECK 제약 오류 발생",
        cause:
          "Flyway V1에 `CHECK (expires_at = created_at + interval '168 hours')`가 걸려 있어 `createdAt`과 `expiresAt`을 서로 다른 `Instant.now()` 호출로 계산하면 마이크로초 차이로 실패합니다.",
        fix: "`Instant now = clock.instant();`를 한 번만 읽어 `createdAt = now`와 `expiresAt = now.plus(Duration.ofHours(168))`로 정확히 일치시키세요.",
      },
      {
        symptom:
          "로컬 `http://localhost:8080` 테스트에서 브라우저가 쿠키를 저장·전송하지 않음",
        cause:
          "`Secure` 쿠키 속성이 고정 `true`일 때 환경이나 HTTP 클라이언트에 따라 비-HTTPS 연결에서 쿠키가 거부될 수 있습니다.",
        fix: "현재 구현은 `Secure`를 항상 켠 채로 쿠키를 발급합니다. HTTP 환경에서 쿠키가 저장되지 않으면 원인을 `Secure` 속성부터 의심하고, 로컬 확인 방법은 공통 기반 담당 리뷰어와 맞추세요.",
      },
    ],
    aiPrompts: [
      {
        label: "개념 학습용 프롬프트 (정답 코드 생성 금지)",
        prompt:
          "마이청약 비회원 임시 답변(`GuestDraftService`, `GuestDraftController`)을 구현하려고 해. 정답 코드는 작성하지 말고, (1) `SecureRandom` 토큰 길이와 SHA-256 해시 저장의 동작 원리, (2) Spring `ResponseCookie`의 `HttpOnly`·`SameSite=Lax`·host-only·`Path=/api/v1`가 각각 어떤 공격을 막는지, (3) `Clock`을 주입받아 168시간 만료 경계를 단위 테스트하는 방법을 설명해 줘.",
      },
      {
        label: "보안·경계 케이스 셀프 리뷰 프롬프트",
        prompt:
          "내 `GuestDraftService`·`GuestDraftController` 구현과 테스트 diff를 보안 요구사항 기준으로 감사해 줘. (1) 토큰 원문이 응답 JSON, 예외 메시지, `toString`, 로그 어디에도 남지 않는지, (2) `now.equals(expiresAt)` 정확히 168시간 경계에서 만료(404) 처리되는지, (3) PUT 교체 시 `expiresAt`이 연장되지 않는지, (4) 생략된 JSON 키와 `null` 값 키가 둘 다 손실 없이 복원되는지 확인해 줘.",
      },
    ],
    checklist: [
      "PersonalRequestFilter · GuestAnswersRequest · GuestAnswersValidator 기존 구현 및 테스트 숙지",
      "(완료) #66 토큰 생성·SHA-256 해시 저장·168시간 만료·쿠키 응답 및 조회/requireActiveAnswers 구현",
      "(완료) #66 GuestDraftServiceTest · GuestDraftPersistenceTest · GuestDraftApiTest [임시 1·2] 통과",
      "#67 PUT 만료 유지 전체 교체 · DELETE 멱등 204 구현 및 [임시 3·4] 통과",
      "#68 429 RATE_LIMITED + Retry-After 합의·구현 및 스캐폴딩 정리 후 check 통과",
    ],
  },
  {
    id: "eligibility",
    title: "민영 일반공급 자격 사전점검 · 요약 · 가점 엔진",
    stage: "첫 통합 완료 · 회원 분석·자격 요약·가점 구현 완료",
    statusBadge: "자격 분석·요약·가점 구현 완료 · 수집 공고 공통 규칙 확장 중",
    group: "개인화·서비스 그룹",
    roleLabel: "자격 분석 담당",
    ownerRole: "자격 분석 담당",
    reviewerRole: "공통 기반 담당 (멘토)",
    parentIssue: { number: 60, title: "[상위] 민영 일반공급 자격 사전점검" },
    subIssues: [
      {
        number: 69,
        tag: "자격 1",
        title: "자격 분석 요청의 초안 우선 확인 및 공고·공급 소속 검증",
        prerequisite:
          "제공자 대역(Mock/Stub) 단위 작업은 즉시 시작 가능 · 실제 API 통합은 #62, #66 병합 후 연결",
        milestone: "12/16 중간 평가",
      },
      {
        number: 70,
        tag: "자격 2",
        title:
          "자격 판정 규칙 선택(RuleSetCatalog)과 조건별 평가(EligibilityEvaluator)",
        prerequisite:
          "없음 (`fixtures/s03.json` 7개 경계 시나리오로 즉시 독립 개발 가능!)",
        milestone: "12/16 중간 평가",
      },
      {
        number: 71,
        tag: "자격 2",
        title: "자격 분석 결과 조립과 실제 공고·임시 답변 통합 연동",
        prerequisite: "#69, #70, #62(공고 계약), #67(임시 답변 교체)",
        milestone: "12/16 중간 평가",
      },
    ],
    visualId: "eligibility-sim",
    watchedPaths: [
      "src/main/java/kr/co/mycheongyak/eligibility/web/EligibilityController.java",
      "src/main/java/kr/co/mycheongyak/eligibility/application/EligibilityService.java",
      "src/main/java/kr/co/mycheongyak/eligibility/application/EligibilityResult.java",
      "src/main/java/kr/co/mycheongyak/eligibility/domain/EligibilityEvaluator.java",
      "src/main/java/kr/co/mycheongyak/eligibility/domain/RuleSetCatalog.java",
      "src/test/java/kr/co/mycheongyak/eligibility/domain/EligibilityEvaluatorTest.java",
      "src/integrationTest/java/kr/co/mycheongyak/EligibilityApiTest.java",
      "fixtures/s03.json",
    ],
    purpose:
      "검증된 법령·공고 근거만으로 성년·신청 가능 지역·해당지역 계속 거주·주택형별 예치금 조건을 평가하고, 미확인 조건이 남으면 허위 '신청 가능' 대신 `NEEDS_REVIEW`와 조건별 근거를 투명하게 안내합니다. 첫 통합(#69~#71)에 더해 회원 자격 분석(#192), 다공고 자격 요약·가점(#191)이 구현 완료됐으며, 현재 문래 표본 규칙 적용 상태에서 수집 공고 공통 규칙(#331·#332)과 잔여세대 판정(#215)으로 확장 중입니다.",
    quickStart: [
      "다른 팀원 작업과 의존성이 전혀 없는 **이슈 #70 (`RuleSetCatalog` · `EligibilityEvaluator` + `fixtures/s03.json`)** 부터 바로 시작할 수 있습니다. #69(초안 우선 확인·소속 검증)는 이미 `EligibilityService.analyze` 앞부분에 구현되어 있으니 호출 순서만 읽어 두세요.",
      "IntelliJ `TODO` 창에서 `TODO 자격 분석` Scope를 열고 `06_청약규칙.md`, `fixtures/s03.json`, `EligibilityEvaluatorTest`의 Given-When-Then 가이드를 함께 펼쳐 둡니다.",
      "문래 S03 기대 결과 세부 조건 코드를 리뷰어와 먼저 대조한 뒤 구현에 들어갑니다.",
    ],
    implementationOrder: [
      {
        step: "1단계 · 이슈 #70 — RuleSetCatalog.select 및 EligibilityEvaluator.evaluate ([자격 2])",
        detail:
          "`RuleSetCatalog`는 기준일(`noticeDate`)·주택 분류(`PRIVATE`)·공급 유형(`GENERAL`)에 맞는 법령 규칙 키를 고르고, 공고별 규칙은 `noticeFingerprint`가 승인된 지문과 정확히 일치할 때만 연결합니다. `EligibilityEvaluator`는 DB 없이 순수 입력(`EligibilitySource`, `GuestAnswers`)만 받아 키 생략(`NOT_ANSWERED`), `null`(`UNKNOWN`), 실제 값(`MET`/`NOT_MET`)을 판정하고 `fixtures/s03.json`의 서울 2년 경계(`2024-11-13` vs `2024-11-14`), 예치금 300만 원 경계(`2,999,999원`), 인천 거주자 우선공급 구분 등을 계산합니다.",
        links: [
          {
            docId: "eligibility-rules",
            anchor: null,
            badge: "06 청약규칙",
            label: "민영 일반공급 판정표",
          },
          {
            docId: "openapi-first",
            anchor: "op-analyzeGuestEligibility",
            badge: "OpenAPI",
            label: "FirstEligibilityResult 스키마",
          },
        ],
      },
      {
        step: "2단계 · 이슈 #69 (구현 완료) — 초안 우선 확인 및 공고·공급 소속 확인 순서 ([자격 1])",
        detail:
          "`EligibilityService.analyze`는 **반드시 ① `drafts.requireActiveAnswers(cookieToken)`을 가장 먼저 호출**해 유효한 쿠키가 없으면 공고 DB를 읽지 않고 즉시 `404 GUEST_DRAFT_NOT_FOUND`를 반환해야 합니다(보안 요구사항 1절). 그 다음 ② `announcements.requireEligibilitySource(announcementId, supplyId, housingModelId)`를 호출해 타 공고 공급/주택형 불일치 시 `404 RESOURCE_NOT_FOUND`를 반환합니다.",
        links: [
          {
            docId: "security",
            anchor: null,
            badge: "보안요구사항",
            label: "초안 소유권 우선 검증",
          },
        ],
      },
      {
        step: "3단계 · 이슈 #71 — 공고 상태별 분기·결과 조립 및 실제 통합 연동 ([자격 2])",
        detail:
          "공고가 `CANCELED_CONFIRMED`이면 조건 평가를 실행하지 않고 `reason: NOTICE_CANCELED`와 빈 `checks`를 반환하며, `MISSING_UNCONFIRMED` 등 근거가 불완전하면 `MISSING_NOTICE_EVIDENCE`로 보류합니다. 첫 통합 범위의 정상 민영 일반공급 평가에서는 종합 `status: NEEDS_REVIEW`, `rankGroup: UNKNOWN`, `score: null`, `receiptRouteScheduleIds: []` 규칙을 지킵니다. #62·#67이 `develop`에 병합된 뒤 `EligibilityApiTest`를 활성화해 전체 흐름을 완주합니다.",
        links: [
          {
            docId: "team-prep",
            anchor: "공용-표본과-기대값",
            badge: "팀 준비",
            label: "S03 기대값 및 첫 통합 제약",
          },
        ],
      },
    ],
    concepts: [
      {
        title: "순수 도메인 평가기(Pure Domain Evaluator) 분리로 병렬 개발하기",
        why: "5인 팀에서 공고 DB 담당과 회원 쿠키 담당이 끝날 때까지 자격 분석 담당이 손을 놓고 있으면 1주일 안에 통합을 마칠 수 없습니다.",
        problem:
          "판정 로직 안에 `Repository` 조회나 `HttpServletRequest` 쿠키 파싱이 뒤섞여 있으면 DB와 웹 서버 없이는 규칙 하나도 테스트할 수 없습니다.",
        solution:
          "외부 조회는 `EligibilityService`(`application`)가 맡고, 실제 청약 법령 계산은 순수 Java 객체만 받는 `EligibilityEvaluator`(`domain`)로 완전히 격리합니다.",
        howItWorks:
          "`EligibilityEvaluatorTest`는 Docker도 Spring 컨텍스트도 띄우지 않고 밀리초 단위로 수십 개의 날짜·금액 경계 시나리오를 즉시 검증합니다.",
        appliedInProject:
          "`ArchitectureTest`가 `domain`과 `application`이 `web`이나 타 도메인 `persistence`를 참조하지 못하게 자동으로 지켜 줍니다.",
      },
      {
        title: "보수적 사전점검(Fail-Safe NEEDS_REVIEW)과 확인 순서 보안",
        why: "청약에서 부적격 당첨은 청약통장 효력 상실과 재당첨 제한이라는 실제 금전·기회 손실로 이어집니다.",
        problem:
          "첫 통합에서는 세대원 전원 주택 소유 이력이나 1·2순위 세부 가점 전체를 아직 검증하지 않는데, 확인한 4개 조건만 맞았다고 `ELIGIBLE(신청 가능)`을 띄우면 사용자를 오도합니다.",
        solution:
          "미검증 조건이 남아 있거나 원천 지문이 미확인일 때는 종합 상태를 `NEEDS_REVIEW`로 고정하고, 조건별로 무엇이 `MET`이고 무엇이 `NOT_ANSWERED`/`UNKNOWN`/`NOT_MET`인지 근거와 함께 보여줍니다.",
        howItWorks:
          "개별 `ConditionCheck`에는 명확한 충족/미충족을 담되, 상위 `EligibilityResult.status`와 `reason` 우선순위가 과장 판정을 막아 줍니다.",
        appliedInProject:
          "문서에 없는 청약 규칙을 임의로 추측해 추가하지 않고 `06_청약규칙.md`와 `fixtures/s03.json`에 정의된 근거만 코드화해야 합니다.",
      },
    ],
    prerequisites: [
      "`java.time.LocalDate` 날짜 경계 비교(`isBefore`, `isAfter`, `minusYears(2)`와 윤년/당일 포함 경계)",
      "`GuestAnswers`에서 생략된 키(`NOT_ANSWERED`)와 `null` 값(`UNKNOWN`), 실제 값 읽는 법",
      "Mockito 대역(`mock`/`when`)을 이용한 `EligibilityServiceTest` 호출 순서(`InOrder`) 검증",
    ],
    testingAndDone: {
      scenarios: [
        "[#70 단위] `EligibilityEvaluatorTest` — `fixtures/s03.json` 경계(서울 `2024-11-13` 충족 vs `2024-11-14` 미충족, 예치금 `2,999,999원` 미충족, 해외 체류 `YES`/`null`/생략 구분, 인천 거주자 `METROPOLITAN_OTHER`), 미지원 주택분류/지문 보류",
        "[#69 단위·통합] 쿠키 없을 때 `requireEligibilitySource`가 호출되지 않고 `404 GUEST_DRAFT_NOT_FOUND` 반환, 타 공고 공급 ID `404 RESOURCE_NOT_FOUND`",
        "[#71 통합] 임시 답변 `PUT` 교체 직후 분석 시 최신 답변 반영, 종합 `NEEDS_REVIEW` 및 취소 공고 미평가 검증",
      ],
      doneCriteria: [
        "`06_청약규칙.md`에 없는 임의 규칙 미추가, `fixtures/s03.json` 전 시나리오 일치",
        "`./gradlew clean check assemble` 통과 및 `#71` 완성 시 `x-scaffolding-contract`·`@Disabled`·`EligibilityScaffoldingTest` 정리",
      ],
    },
    troubleshooting: [
      {
        symptom:
          "서울 2년 계속 거주 시작일 경계(`2024-11-13` vs `2024-11-14`)가 하루 어긋남",
        cause:
          "`<`와 `<=`(`isAfter` vs `!isAfter`)를 혼동하면 기준일 `2026-11-13`로부터 정확히 2년 전인 `2024-11-13` 전입자가 탈락 처리됩니다.",
        fix: "`fixtures/s03.json`의 `seoulAtBoundary`(`2024-11-13` → `MET`, `LOCAL`)와 `seoulNextDay`(`2024-11-14` → `NOT_MET`, `METROPOLITAN_OTHER`) 두 케이스를 나란히 단위 테스트로 고정하세요.",
      },
      {
        symptom:
          "쿠키 없이 없는 공고 ID로 요청했는데 `RESOURCE_NOT_FOUND`가 반환됨",
        cause:
          "`EligibilityService.analyze`에서 공고 조회를 `requireActiveAnswers`보다 먼저 호출했기 때문입니다.",
        fix: "항상 `drafts.requireActiveAnswers(cookieToken)`을 첫 줄에서 먼저 실행하고 `Mockito.verifyNoInteractions(announcements)`로 고정하세요.",
      },
    ],
    aiPrompts: [
      {
        label: "청약 규칙·경계값 학습 프롬프트 (정답 코드 생성 금지)",
        prompt:
          "`06_청약규칙.md`와 `fixtures/s03.json`을 바탕으로 `EligibilityEvaluator`(#70)를 설계하고 있어. 완성 코드는 주지 말고, (1) 문래 공고(기준일 2026-11-13, 전용 84.9409㎡)의 7개 S03 시나리오가 각각 왜 그런 기대값을 갖는지, (2) 생략(`NOT_ANSWERED`)과 `null`(`UNKNOWN`)을 조건 평가와 종합 `reason` 우선순위에서 어떻게 구분해야 하는지 표와 질문으로 정리해 줘.",
      },
      {
        label: "구현 후 규칙 정합성·아키텍처 셀프 리뷰 프롬프트",
        prompt:
          "내 `RuleSetCatalog`, `EligibilityEvaluator`, `EligibilityService` diff를 리뷰해 줘. (1) 문서에 없는 임의 청약 규칙이 들어가지 않았는지, (2) `drafts.requireActiveAnswers`가 공고 조회보다 항상 먼저 실행되는지, (3) 취소·미확인 지문 공고에서 평가가 안전하게 보류되는지, (4) `rankGroup: UNKNOWN`, `score: null`, `receiptRouteScheduleIds: []` 첫 통합 계약이 지켜졌는지 검토해 줘.",
      },
    ],
    checklist: [
      "06_청약규칙.md · fixtures/s03.json 7개 시나리오 검토 및 리뷰어와 기대 결과 확인",
      "#70 RuleSetCatalog.select · EligibilityEvaluator.evaluate 구현 및 단위 테스트 통과",
      "(완료) #69 EligibilityService 초안 우선 확인 순서 구현 및 대역 단위 테스트 통과",
      "#71 공고 상태 분기·EligibilityResult 조립 및 #62·#67 병합 후 EligibilityApiTest 통과",
      "스캐폴딩 501·x-scaffolding-contract·TODO·@Disabled 정리 및 check 통과",
    ],
  },
  {
    id: "common-setup",
    title: "공통 기반 · 로컬 환경 · 보안/오류 · CI 운영",
    stage: "첫 통합 기반 완료 (상시 참조)",
    statusBadge: "스켈레톤 구축 완료 (PR #43~#73)",
    group: "팀 공통 기반",
    roleLabel: "공통 기반 담당 (멘토) & 팀원 전원",
    ownerRole: "공통 기반 담당",
    reviewerRole: "CODEOWNERS 교차 승인",
    parentIssue: {
      number: 74,
      title: "[상위] 공통 기반·회원 인증·통합 지원",
    },
    subIssues: [
      {
        number: 72,
        tag: "공통 CI",
        title: "커버리지 판정 기준과 SonarCloud 게이트 확정",
        prerequisite: "첫 통합 스켈레톤 및 #56 병렬 착수 정비(#73) 반영 완료",
        milestone: "12/16 중간 평가",
      },
    ],
    visualId: "arch-diagram",
    watchedPaths: [
      "build.gradle",
      "compose.yaml",
      "src/main/resources/application.yml",
      "src/main/java/kr/co/mycheongyak/common/ApiException.java",
      "src/main/java/kr/co/mycheongyak/common/ApiInput.java",
      "src/main/java/kr/co/mycheongyak/common/config/DatabaseSettingsCheck.java",
      "src/main/java/kr/co/mycheongyak/common/dev/SampleDataLoader.java",
      "src/main/java/kr/co/mycheongyak/common/security/ApiSecurity.java",
      "src/main/java/kr/co/mycheongyak/common/security/PersonalRequestFilter.java",
      "src/test/java/kr/co/mycheongyak/ArchitectureTest.java",
    ],
    purpose:
      "모든 기능 트랙이 서로 충돌하거나 환경 설정에서 막히지 않도록 Java 21, Spring Boot 4.1.4, PostgreSQL 17.12(포트 15432), Flyway V1~V9(34개 테이블), 기본 거부 보안 체인·JWT·Bucket4j 요청 제한, 한국어 DB 설정 진단기, ArchUnit 13개 계층·보안 규칙, PR 필수 검사 및 ARM64 자동 배포 체계가 구축되어 있습니다.",
    quickStart: [
      "`docker compose up -d --wait db` → `.\\gradlew.bat bootRun` 두 줄만으로 로컬 서버·Flyway V1/V2·`SampleDataLoader`(문래 1024 + 가상 공고 9001~9059 총 60건)가 자동 기동됩니다.",
      "`http://localhost:8080/dev/verify`에서 공고 상세 200/400/404 응답을 브라우저에서 즉시 눈으로 확인할 수 있습니다.",
      "PR을 올리기 전 항상 `.\\gradlew.bat clean check assemble` 한 줄로 단위·통합·Checkstyle·JaCoCo 70%를 로컬에서 먼저 확인합니다.",
    ],
    implementationOrder: [
      {
        step: "1단계 · 로컬 Docker DB(15432) + bootRun + 문래 Fixture 확인",
        detail:
          "내 PC의 기존 PostgreSQL(5432)과 충돌하지 않도록 `compose.yaml`은 `127.0.0.1:15432`를 사용합니다. IntelliJ에서는 `main()` 옆 초록 버튼 대신 저장소에 공유된 `MyCheongyak (local)` 실행 구성을 선택해야 프로필이 정상 적용됩니다.",
        links: [
          {
            docId: "local-setup",
            anchor: null,
            badge: "환경 설정",
            label: "LOCAL_SETUP 전체 절차",
          },
        ],
      },
      {
        step: "2단계 · 새 API/기능 완성 시 공통 노출 경계 갱신 방법 이해",
        detail:
          "`ApiSecurity`는 등록되지 않은 경로를 모두 거부(404/403)하며, `ScaffoldingProfiles`와 `DevelopmentDocsController`는 `openapi-first-integration.yaml`의 `x-scaffolding-contract`를 읽습니다. 개발 환경에서는 `notImplemented.operationIds`에 있는 API에 501을 표시하고, `demo`(발표 시연)에서는 `demo.operationIds`에 승인한 API만 보여 줍니다. 구현 완료와 시연 승인은 따로 관리하므로, 담당 API를 완성한 PR에서는 `notImplemented` 목록에서 `operationId`를 빼고, 시연에 보여 줄 때만 `demo.operationIds`에 더합니다.",
        links: [
          {
            docId: "learning-guide",
            anchor: null,
            badge: "학습 가이드",
            label: "보안·프로필 동작 원리",
          },
        ],
      },
      {
        step: "3단계 · 브랜치·이슈·PR·10개 필수 CI 통과",
        detail:
          "작업 브랜치 이름(`feature/공고/61-...`), PR 제목(`feat: ...`), PR 본문(`Closes #61` 및 필수 섹션·체크박스 3개), Checkstyle, JaCoCo LINE 70%+, OpenAPI Redocly 린트가 모두 통과해야 병합할 수 있습니다.",
        links: [
          {
            docId: "team-guide",
            anchor: null,
            badge: "협업 가이드",
            label: "브랜치·PR 규칙",
          },
          {
            docId: "ci-cd",
            anchor: null,
            badge: "CI/CD",
            label: "10개 필수 상태 검사",
          },
        ],
      },
    ],
    concepts: [
      {
        title: "기동 전 안전장치(Fail-Fast Config Check)와 프로필 격리",
        why: "초보 팀원이 가장 많이 겪는 사고는 환경변수 오타로 원인 모를 스택트레이스에 막히거나, 실수로 팀 공용 DB에 로컬 마이그레이션을 실행해 버리는 것입니다.",
        problem:
          "Spring 기본 오류 메시지는 영어 스택트레이스가 길고 때로는 연결 문자열이나 제약 위반 행 데이터(개인 답변)가 로그에 섞여 나올 수 있습니다.",
        solution:
          "`DatabaseSettingsCheck`가 DB 연결 전에 URL·풀러·프로필 오염을 검사해 한국어 해결책을 출력하고, `logServerErrorDetail: false`와 `127.0.0.1` 루프백 바인딩으로 유출 경로를 원천 차단합니다.",
        howItWorks:
          "`local` 프로필에서 원격 DB 주소가 감지되면 Flyway가 돌기 전에 즉시 기동을 중단합니다.",
        appliedInProject:
          "`DatabaseSettingsCheckTest`와 `ServerBindingConfigTest`가 20여 가지 오설정 시나리오를 자동으로 지키고 있습니다. DB가 막혔을 때 요청이 오래 매달리지 않도록 연결 대기 5초·쿼리 10초·소켓 읽기 30초 상한을 두었고, 서버 오류 로그에는 SQL 문장과 DB 오류 메시지가 남지 않도록 껐습니다(#76, #104).",
      },
    ],
    prerequisites: [
      "Git 브랜치 생성(`git switch -c`), 커밋, 원격 push 및 Pull Request 기본 흐름",
      "Docker Desktop(Linux 컨테이너 모드) 실행 상태 확인 및 JDK 21 설정",
    ],
    testingAndDone: {
      scenarios: [
        "`./gradlew test` — Docker 없이 단위 테스트 및 `ArchitectureTest`(5대 계층 규칙) 통과",
        "`./gradlew integrationTest` — Testcontainers PostgreSQL 17.12 독립 컨테이너에서 Flyway V1·V2 및 API 계약 통과",
        "`./gradlew clean check assemble` — Checkstyle + 단위/통합 합산 JaCoCo LINE 70%+ 검증 통과",
      ],
      doneCriteria: [
        "`build.gradle`, `compose.yaml`, `.github/**`, `db/migration/**`, `security/**` 수정 시 CODEOWNERS 리뷰 승인 필수",
        "의존성 변경 시 `./gradlew dependencies --write-locks`로 `gradle.lockfile` 동기화",
      ],
    },
    troubleshooting: [
      {
        symptom:
          "IntelliJ에서 실행했더니 `DATABASE_URL`이 비어 있다며 기동이 멈춤",
        cause:
          "`MyCheongyakApplication.main` 옆 실행 버튼은 Gradle `bootRun`에 설정된 기본 `local` 프로필을 읽지 못합니다.",
        fix: "우측 상단 실행 구성 드롭다운에서 저장소 공유 구성인 **`MyCheongyak (local)`**을 선택하거나 터미널에서 `.\\gradlew.bat bootRun`을 실행하세요.",
      },
      {
        symptom:
          "Checkstyle 실패 (`AvoidStarImport`, `UnusedImports`, `NewlineAtEndOfFile`)",
        cause:
          "IntelliJ 자동 import가 `java.util.*` 별표 import를 만들었거나 파일 끝 개행이 빠진 경우입니다.",
        fix: "`config/checkstyle/checkstyle.xml` 규칙에 맞춰 개별 import로 풀고 `./gradlew checkstyleMain checkstyleTest checkstyleIntegrationTest`로 바로 확인하세요.",
      },
    ],
    aiPrompts: [
      {
        label: "로컬 실행·CI 오류 해결 프롬프트",
        prompt:
          "마이청약 백엔드에서 `./gradlew clean check assemble` 실행 중 아래 오류가 발생했어. 비밀번호나 민감정보는 모두 마스킹했어. `docs/LOCAL_SETUP.md`와 `config/checkstyle/checkstyle.xml`, `ArchitectureTest.java` 규칙을 기준으로 원인과 정확한 수정 순서만 짧게 알려 줘:\n\n[여기에 오류 로그 붙여넣기]",
      },
    ],
    checklist: [
      "JDK 21 · Docker Desktop 준비 및 docker compose up -d --wait db 정상 기동",
      "gradlew bootRun 실행 시 SampleDataLoader 표본 60건 자동 적재 및 /api/v1/announcements/1024 200 응답 확인",
      "/dev/verify 패널 및 /swagger-ui.html 문서 화면 로컬 확인",
      "gradlew clean check assemble 전체 테스트·Checkstyle·JaCoCo 70% 로컬 통과 확인",
      "IntelliJ TODO Scope 및 MyCheongyak (local) 실행 구성 확인",
    ],
  },
  {
    id: "followup-mvp",
    title:
      "전체 MVP 확장 (회원 JWT · 카카오 OAuth · 추천 · 생활환경 · 알림 · 배포)",
    stage:
      "중간 발표 이후 ~ 01/07 최종 발표 (전체 43 API 중 38개 구현 · 5개 501)",
    statusBadge: "38/43 API 구현 완료 · 지도/자금/달력/대시보드 5개 501",
    group: "전체 팀 (전체 MVP 완성 및 01/07 최종 발표 검증)",
    roleLabel: "전체 5인 팀 MVP 확장",
    reviewerRole: "멘토·코드오너 교차 리뷰",
    parentIssue: {
      number: 33,
      title: "마이청약 전체 MVP 외부 API 및 데이터 사전 조사·검증",
    },
    subIssues: [
      {
        number: 33,
        tag: "사전 조사",
        title:
          "전체 MVP 외부 API 및 데이터 사전 조사·검증 (8개 주택 유형·지도·도보 10분·OAuth·이메일)",
        prerequisite: "기능 구현이 아닌 독립 데이터 검증 작업",
        milestone: "뼈대잡기 → 중간 발표 이후 설계 확정",
      },
      {
        number: 39,
        tag: "데이터 확인",
        title: "서울·경기 8개 주택 유형 원천 필드·정정/취소 정보 확인",
        prerequisite: "#33 하위 항목",
        milestone: "중간 발표 이후",
      },
    ],
    visualId: "doc-graph",
    watchedPaths: [
      "산출물/02_설계문서/openapi.yaml",
      "산출물/02_설계문서/04_MVP_기능정의서.md",
      "산출물/02_설계문서/07_MVP_구현명세_및_인수기준.md",
      "docs/CI_CD.md",
      "docs/DEPLOYMENT.md",
    ],
    purpose:
      "전체 MVP 43개 API 중 38개가 구현됐습니다(첫 통합 7개, 가입·로그인·세션 4개, 이메일 확인·비밀번호 재설정 4개, 카카오 로그인·연결 3개, 회원 탈퇴 1개, 프로필·선호 4개, 비회원 입력 이관 1개, 관심 공고 3개, 알림·수신 설정 4개, 자격 요약·가점 2개, 맞춤 추천 1개, 주변 시설·도보 경로 2개, 관리자 2개). 남은 5개(지도 핀, 필요 자금 계산, 청약 달력 2개, 대시보드)는 앞단 검증과 보안이 연결된 501 스켈레톤 상태이며, 위치 검색은 PostGIS 대신 위·경도 열과 거리 계산으로 처리합니다.",
    quickStart: [
      "12/16 중간 발표 전까지는 후속 33개 API 코드를 미리 작성하지 않고 첫 통합 7개 API 완성에 집중합니다 (#33 외부 데이터 사전 조사는 문서·PoC로만 별도 진행).",
      "12/17 이후 최우선 착수 대상은 부트캠프 필수 과업인 **실제 JWT 인증·인가 + 비회원 임시 답변 회원 이관(`importGuestDraft`) + 본인 관심 공고**입니다.",
      "성능(k6)과 컨테이너 배포(Docker·GitHub Actions) 등 KT 선택 과업 6개는 `docs/CI_CD.md`의 측정·완료 기준을 따릅니다.",
    ],
    implementationOrder: [
      {
        step: "1순위 (12/17~12/24) · JWT 회원 인증·카카오 OAuth·비회원 초안 이관·관심 공고",
        detail:
          "Access Token + `HttpOnly` Refresh 쿠키(`mycheongyak_refresh`) 회전, 비밀번호 해시(이메일 소유 확인 인증은 이번 범위에서 빼고 심화로 검토), 본인 리소스 인가, `Idempotency-Key` 기반 비회원 답변→회원 프로필 멱등 이관을 먼저 완성합니다.",
        links: [
          {
            docId: "openapi-full",
            anchor: null,
            badge: "전체 OpenAPI",
            label: "40개 API 초안",
          },
          {
            docId: "security",
            anchor: null,
            badge: "보안요구사항",
            label: "회원 인증·토큰 보안",
          },
        ],
      },
      {
        step: "2순위 · 일반공급 전체 판정·순위·가점 → 특별공급(생애최초·신혼부부) 및 자금 추정",
        detail:
          "첫 통합의 사전점검을 확장해 세대·무주택·순위·가점 계산과 주택형별 분양가 기반 초기 필요 자금(LTV·한도 근거 명시)을 연결합니다.",
        links: [
          {
            docId: "eligibility-rules",
            anchor: null,
            badge: "06 청약규칙",
            label: "순위·가점 규칙",
          },
        ],
      },
      {
        step: "3순위 · PostGIS 반경 후보 + 도보 10분 생활환경 10종 & 맞춤 추천·알림 + KT 선택 과업 6개",
        detail:
          "#33 조사 결과에서 승인·쿼터·저장 조건이 검증된 외부 API만 연결합니다(직선거리와 실제 도보 시간 엄격 구분). 이후 가상 공고 1만 건·20 VU k6 전후 성능 측정과 Docker 배포 파이프라인을 검증합니다.",
        links: [
          {
            docId: "ci-cd",
            anchor: null,
            badge: "CI/CD",
            label: "KT 선택 과업 6개 기준",
          },
        ],
      },
    ],
    concepts: [
      {
        title: "왜 40개 API를 한 번에 만들지 않고 첫 통합 7개부터 끊어서 갈까?",
        why: "외부 공공·지도 API의 필드 누락이나 호출 한도, 팀원 간 계층 결합 문제를 40개 API 스캐폴딩 뒤에 발견하면 전체 테이블과 계약을 다 뜯어고쳐야 합니다.",
        problem:
          "설계서에만 있는 40개 API를 코드 껍데기로 미리 깔아 두면 테스트 유지비와 충돌만 늘어나고 실제 동작하는 핵심 가치가 늦어집니다.",
        solution:
          "공고 수집 → 목록/상세 → 비회원 입력 → 자격 사전점검으로 이어지는 7개 핵심 수직 슬라이스(Vertical Slice)를 먼저 끝까지 관통해 DB·보안·테스트 기반을 증명한 뒤 수평 확장합니다.",
        howItWorks:
          "`openapi-first-integration.yaml`(중간 발표 계약)과 `openapi.yaml`(전체 MVP 초안)을 분리해 Redocly CI로 두 문서의 문법과 호환성을 동시에 관리합니다.",
        appliedInProject:
          "포털의 모든 화면에서도 '구현 완료' · '스켈레톤 501' · '후속 설계 초안'을 현재 동기화된 개수로 명확히 구분해 착시를 방지합니다.",
      },
    ],
    prerequisites: [
      "첫 통합 7개 API 및 Flyway V1·V2 안정화 완료",
      "#33 외부 API(청약홈 8유형, 지도·도보 경로, 카카오 OAuth, 이메일) 라이선스·할당량 검증 표 확정",
    ],
    testingAndDone: {
      scenarios: [
        "JWT 인증·리프레시 회전·타인 관심 공고 접근 차단(403) 단위·통합 테스트",
        "k6 격리 환경(가상 공고 1만 건, 20 VU, 3분 유지) 인덱스/쿼리 개선 전후 동일 조건 p95·RPS·오류율 비교 기록",
        "Docker 비루트 이미지 빌드·Trivy 검사·Health Check 및 실패 시 이전 정상 이미지 롤백 검증",
      ],
      doneCriteria: [
        "2027/01/04 최종 시연 컷라인 기준 실제 서버·DB에서 실행 검증된 기능만 최종 발표본에 포함",
      ],
    },
    troubleshooting: [
      {
        symptom: "직선거리 반경 결과를 '도보 10분 이내'로 표시하는 설계 오류",
        cause:
          "하천·철도·대로가 가로막힌 단지는 직선 500m여도 실제 도보 20분 이상 걸릴 수 있습니다.",
        fix: "PostGIS 공간 인덱스는 1차 후보 필터링에만 쓰고, 실제 도보 시간은 보행 경로 API 근거가 확인된 경우에만 구분해 표시하세요(#33 완료 기준).",
      },
    ],
    aiPrompts: [
      {
        label: "외부 API 사전 조사(#33) 정리 보조 프롬프트",
        prompt:
          "이슈 #33 완료 기준에 맞춰 내가 직접 호출해 본 외부 API 응답 메모를 정리하려고 해. API 키는 모두 제거했어. 추측으로 없는 필드를 채우지 말고, 확인된 사실만 기준으로 [제공처 / 확보 필드 / 호출 한도·비용 / DB 저장·캐싱 허용 여부 / 직선거리 vs 도보경로 구분 / 판정(사용 가능·조건부·승인 대기·불가)] 표로 구조화해 줘.",
      },
    ],
    checklist: [
      "#33 서울·경기 8개 주택 유형 및 생활환경 10종 외부 API 호출·저장 조건 검증",
      "12/16 첫 통합 7개 API 중간 발표 완주 후 회원·인증 스키마(V3+) 확정",
      "12/24 컷라인 전 JWT 인증·비회원 초안 이관·본인 관심 공고 통합 검증",
      "k6 동일 조건 전후 부하 측정 및 Docker 빌드·헬스체크·롤백 증거 확보",
    ],
  },
];
