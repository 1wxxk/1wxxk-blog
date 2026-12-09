const RESOURCE_ID_RE = /^[1-9][0-9]{0,18}$/;
const MAX_LONG_STR = "9223372036854775807";

function isValidResourceId(raw) {
  const s = String(raw ?? "");
  if (!RESOURCE_ID_RE.test(s)) return false;
  if (s.length < MAX_LONG_STR.length) return true;
  return s <= MAX_LONG_STR;
}

function errorResponse(status, code, message, headers) {
  return {
    status,
    headers: headers ?? { "Cache-Control": "no-store" },
    isActualSkeletonBehavior: true,
    note: "실제 스켈레톤 앞단 가드(ApiInput / PersonalRequestFilter / ApiExceptionHandler) 동작과 동일합니다.",
    body: { code, message },
  };
}

function simulateGetAnnouncement(input) {
  const id = String(input.announcementId ?? "1024");
  if (!isValidResourceId(id)) {
    return errorResponse(400, "INVALID_REQUEST", "요청 형식 또는 값이 올바르지 않습니다.");
  }
  if (id === "1024") {
    return {
      status: 200,
      headers: { "Content-Type": "application/json" },
      isActualSkeletonBehavior: true,
      note: "현재 스켈레톤(163c391)에 완전 구현된 대표 API 응답 구조입니다 (fixtures/munrae.sql).",
      body: {
        id: "1024",
        announcementRevision: 1,
        title: "해링턴 플레이스 문래",
        region: "SEOUL",
        noticeDate: "2026-11-13",
        sourceStatus: "ACTIVE",
        housingClassification: "PRIVATE",
        supplyTypes: ["GENERAL", "MULTI_CHILD", "NEWLYWED", "FIRST_TIME_BUYER", "ELDERLY_PARENT_SUPPORT", "INSTITUTION_RECOMMENDATION", "NEWBORN"],
        complexesCount: 1,
        housingModelsCount: 3,
        schedulesCount: 8,
      },
    };
  }
  if (id === "1025") {
    return {
      status: 200,
      headers: { "Content-Type": "application/json" },
      isActualSkeletonBehavior: true,
      note: "공식 취소(CANCELED_CONFIRMED) 공고는 상세 조회에서 취소 근거 URL을 포함해 반환하며 위험 링크(javascript:)는 null로 정제됩니다.",
      body: {
        id: "1025",
        announcementRevision: 3,
        title: "취소 변형 검증용 공고",
        region: "GYEONGGI",
        sourceStatus: "CANCELED_CONFIRMED",
        officialUrl: null,
        cancellationOfficialUrl: "https://www.applyhome.co.kr/cancel-notice/1025",
      },
    };
  }
  return errorResponse(404, "RESOURCE_NOT_FOUND", "요청한 공고 또는 공급 방식을 찾을 수 없습니다.");
}

function simulateListAnnouncements(mode, input) {
  const region = String(input.region ?? "");
  const page = Number.parseInt(String(input.page ?? "0"), 10);
  const size = Number.parseInt(String(input.size ?? "20"), 10);
  if (
    (region && region !== "SEOUL" && region !== "GYEONGGI") ||
    Number.isNaN(page) ||
    page < 0 ||
    Number.isNaN(size) ||
    size < 1 ||
    size > 50 ||
    input.unknownQueryKey
  ) {
    return errorResponse(400, "INVALID_REQUEST", "요청 형식 또는 값이 올바르지 않습니다.");
  }
  if (mode === "skeleton") {
    return errorResponse(501, "NOT_IMPLEMENTED", "아직 구현되지 않은 기능입니다. (이슈 #61 [공고 1] TODO)");
  }
  const items =
    region === "GYEONGGI"
      ? []
      : [
          {
            id: "1024",
            title: "해링턴 플레이스 문래",
            region: "SEOUL",
            noticeDate: "2026-11-13",
            sourceStatus: "ACTIVE",
            supplyTypes: ["GENERAL", "NEWLYWED", "FIRST_TIME_BUYER"],
          },
        ];
  return {
    status: 200,
    headers: { "Content-Type": "application/json" },
    isActualSkeletonBehavior: false,
    note: "이슈 #61 구현 완료 시 기대되는 첫 통합 OpenAPI 계약 응답입니다 (CANCELED_CONFIRMED 제외).",
    body: { items, page, size, totalElements: items.length },
  };
}

function simulatePersonalEndpoint(opId, mode, input) {
  const mutating = ["createGuestDraft", "replaceGuestDraft", "deleteGuestDraft", "analyzeGuestEligibility"].includes(opId);
  const origin = String(input.origin ?? "http://localhost:8080");
  if (mutating && origin !== "http://localhost:8080") {
    return errorResponse(403, "REQUEST_ORIGIN_REJECTED", "허용되지 않은 요청 출처입니다.");
  }
  if ((opId === "createGuestDraft" || opId === "replaceGuestDraft") && input.hasValidBody === false) {
    return errorResponse(400, "INVALID_REQUEST", "요청 형식 또는 값이 올바르지 않습니다.");
  }
  if (opId === "analyzeGuestEligibility") {
    if (!isValidResourceId(input.announcementId ?? "1024") || !isValidResourceId(input.supplyId ?? "2050")) {
      return errorResponse(400, "INVALID_REQUEST", "요청 형식 또는 값이 올바르지 않습니다.");
    }
  }
  if (mode === "skeleton") {
    return errorResponse(501, "NOT_IMPLEMENTED", "아직 구현되지 않은 기능입니다. (담당 이슈 TODO 위치)");
  }
  if (input.rateLimited) {
    return errorResponse(
      429,
      "RATE_LIMITED",
      "요청 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.",
      { "Cache-Control": "no-store", "Retry-After": "60" },
    );
  }
  return simulatePersonalContractOutcome(opId, input);
}

function simulatePersonalContractOutcome(opId, input) {
  const cookie = input.cookieState || "active";
  if (opId === "createGuestDraft") {
    if (cookie === "active") {
      return {
        status: 409,
        headers: { "Cache-Control": "no-store" },
        isActualSkeletonBehavior: false,
        note: "유효 쿠키가 이미 존재하면 새 행을 만들지 않고 409 GUEST_DRAFT_EXISTS를 반환합니다 (#66).",
        body: { code: "GUEST_DRAFT_EXISTS", message: "이미 유효한 임시 입력이 있습니다." },
      };
    }
    return {
      status: 201,
      headers: {
        "Cache-Control": "no-store",
        "Set-Cookie": "mycheongyak_draft=<random-token>; Path=/api/v1; Max-Age=604800; HttpOnly; SameSite=Lax",
      },
      isActualSkeletonBehavior: false,
      note: "토큰 원문은 Set-Cookie로만 전달하고 DB에는 SHA-256 해시만 저장합니다 (#66).",
      body: { answers: { birthDate: "1996-05-10" }, expiresAt: "2026-12-15T12:00:00Z" },
    };
  }
  if (opId === "deleteGuestDraft") {
    return {
      status: 204,
      headers: {
        "Cache-Control": "no-store",
        "Set-Cookie": "mycheongyak_draft=; Path=/api/v1; Max-Age=0; HttpOnly; SameSite=Lax",
      },
      isActualSkeletonBehavior: false,
      note: "쿠키 누락·만료·반복 삭제 모두 멱등하게 204를 반환합니다 (#67).",
      body: null,
    };
  }
  if (cookie !== "active") {
    return {
      status: 404,
      headers: { "Cache-Control": "no-store" },
      isActualSkeletonBehavior: false,
      note: "쿠키 누락·만료·불일치 모두 존재 여부를 은닉해 동일한 404 GUEST_DRAFT_NOT_FOUND를 반환합니다 (#66, #69).",
      body: { code: "GUEST_DRAFT_NOT_FOUND", message: "임시 입력을 찾을 수 없습니다." },
    };
  }
  if (opId === "analyzeGuestEligibility") {
    if (String(input.announcementId ?? "1024") !== "1024" || String(input.supplyId ?? "2050") !== "2050") {
      return {
        status: 404,
        headers: { "Cache-Control": "no-store" },
        isActualSkeletonBehavior: false,
        note: "쿠키 확인 후 공고 또는 공급 소속이 일치하지 않으면 404 RESOURCE_NOT_FOUND입니다 (#62, #69).",
        body: { code: "RESOURCE_NOT_FOUND", message: "요청한 공고 또는 공급 방식을 찾을 수 없습니다." },
      };
    }
    return {
      status: 200,
      headers: { "Cache-Control": "no-store" },
      isActualSkeletonBehavior: false,
      note: "첫 통합 목표 계약(#71): 검증된 조건만 판정하고 종합 status는 NEEDS_REVIEW를 반환합니다.",
      body: {
        announcementId: "1024",
        announcementRevision: 1,
        supplyId: "2050",
        status: "NEEDS_REVIEW",
        rankGroup: "UNKNOWN",
        score: null,
        receiptRouteScheduleIds: [],
      },
    };
  }
  return {
    status: 200,
    headers: { "Cache-Control": "no-store" },
    isActualSkeletonBehavior: false,
    note: "기존 최초 만료 시각(expiresAt)을 연장하지 않고 답변을 반환/교체합니다 (#66, #67).",
    body: { answers: { birthDate: "1996-05-10", overseasStayExceeded: null }, expiresAt: "2026-12-15T12:00:00Z" },
  };
}

export function simulateSkeletonApi({ opId, mode = "skeleton", input = {} }) {
  if (opId === "getAnnouncement") return simulateGetAnnouncement(input);
  if (opId === "listAnnouncements") return simulateListAnnouncements(mode, input);
  return simulatePersonalEndpoint(opId, mode, input);
}

export const S03_PRESETS = [
  {
    id: "seoulAtBoundary",
    label: "S03-1 서울 2년 경계 당일 (2024-11-13 → 해당지역 LOCAL 충족)",
    params: {
      sourceStatus: "ACTIVE",
      housingClassification: "PRIVATE",
      fingerprintVerified: true,
      adult: "MET",
      sidoCode: "11",
      seoulSince: "2024-11-13",
      depositWon: 3000000,
      overseasStay: "NO",
    },
  },
  {
    id: "seoulNextDay",
    label: "S03-2 서울 하루 부족 (2024-11-14 → 기타수도권 METROPOLITAN_OTHER)",
    params: {
      sourceStatus: "ACTIVE",
      housingClassification: "PRIVATE",
      fingerprintVerified: true,
      adult: "MET",
      sidoCode: "11",
      seoulSince: "2024-11-14",
      depositWon: 3000000,
      overseasStay: "NO",
    },
  },
  {
    id: "depositOneWonShort",
    label: "S03-3 예치금 1원 부족 (2,999,999원 → 예치금 NOT_MET)",
    params: {
      sourceStatus: "ACTIVE",
      housingClassification: "PRIVATE",
      fingerprintVerified: true,
      adult: "MET",
      sidoCode: "11",
      seoulSince: "2024-11-13",
      depositWon: 2999999,
      overseasStay: "NO",
    },
  },
  {
    id: "overseasStayExceeded",
    label: "S03-4 해외 체류 기준 초과 (YES → 계속 거주 NOT_MET)",
    params: {
      sourceStatus: "ACTIVE",
      housingClassification: "PRIVATE",
      fingerprintVerified: true,
      adult: "MET",
      sidoCode: "11",
      seoulSince: "2023-01-01",
      depositWon: 3000000,
      overseasStay: "YES",
    },
  },
  {
    id: "overseasStayUnknown",
    label: "S03-5 해외 체류 null (모름 → UNKNOWN 보류)",
    params: {
      sourceStatus: "ACTIVE",
      housingClassification: "PRIVATE",
      fingerprintVerified: true,
      adult: "MET",
      sidoCode: "11",
      seoulSince: "2023-01-01",
      depositWon: 3000000,
      overseasStay: "NULL",
    },
  },
  {
    id: "overseasStayNotAnswered",
    label: "S03-6 해외 체류 키 생략 (미응답 → NOT_ANSWERED)",
    params: {
      sourceStatus: "ACTIVE",
      housingClassification: "PRIVATE",
      fingerprintVerified: true,
      adult: "MET",
      sidoCode: "11",
      seoulSince: "2023-01-01",
      depositWon: 3000000,
      overseasStay: "OMITTED",
    },
  },
  {
    id: "incheonCurrentOnly",
    label: "S03-7 인천 현재 거주자 (시도 28 → 신청 가능 · 기타수도권)",
    params: {
      sourceStatus: "ACTIVE",
      housingClassification: "PRIVATE",
      fingerprintVerified: true,
      adult: "MET",
      sidoCode: "28",
      seoulSince: "",
      depositWon: 2500000,
      overseasStay: "NO",
    },
  },
];

function evaluatePriorityCondition(p) {
  if (p.sidoCode !== "11") {
    return {
      status: "NOT_MET",
      priorityGroup: ["41", "28"].includes(p.sidoCode) ? "METROPOLITAN_OTHER" : "NONE",
      reason: "서울 외 거주자는 해당지역(서울 2년) 우선 대상이 아닙니다.",
    };
  }
  if (p.overseasStay === "OMITTED") {
    return { status: "NOT_ANSWERED", priorityGroup: "UNKNOWN", reason: "해외 체류 초과 여부가 아직 입력되지 않았습니다." };
  }
  if (p.overseasStay === "NULL" || !p.seoulSince) {
    return { status: "UNKNOWN", priorityGroup: "UNKNOWN", reason: "계속 거주 시작일 또는 해외 체류 여부를 확인할 수 없습니다." };
  }
  if (p.overseasStay === "YES" || p.seoulSince > "2024-11-13") {
    return {
      status: "NOT_MET",
      priorityGroup: "METROPOLITAN_OTHER",
      reason: "기준일(2026-11-13) 기준 서울 2년 계속 거주 요건을 충족하지 않아 기타수도권으로 분류됩니다.",
    };
  }
  return {
    status: "MET",
    priorityGroup: "LOCAL",
    reason: "2024-11-13 이전 전입 및 해외 체류 미초과로 서울 해당지역 우선 조건을 충족합니다.",
  };
}

export function simulateS03Eligibility(params) {
  if (params.sourceStatus === "CANCELED_CONFIRMED") {
    return { status: "NEEDS_REVIEW", reason: "NOTICE_CANCELED", priorityGroup: "UNKNOWN", checks: [] };
  }
  if (params.sourceStatus === "MISSING_UNCONFIRMED" || !params.fingerprintVerified) {
    return { status: "NEEDS_REVIEW", reason: "MISSING_NOTICE_EVIDENCE", priorityGroup: "UNKNOWN", checks: [] };
  }
  if (params.housingClassification !== "PRIVATE") {
    return { status: "NEEDS_REVIEW", reason: "UNSUPPORTED_RULE_SCOPE", priorityGroup: "UNKNOWN", checks: [] };
  }

  const areaMet = ["11", "41", "28"].includes(params.sidoCode) ? "MET" : "NOT_MET";
  const minDeposit = params.sidoCode === "11" ? 3000000 : params.sidoCode === "28" ? 2500000 : 2000000;
  const depositStatus = Number(params.depositWon) >= minDeposit ? "MET" : "NOT_MET";
  const priority = evaluatePriorityCondition(params);

  const checks = [
    { code: "ADULT_ELIGIBILITY", label: "성년 요건 (만 19세 이상)", status: params.adult || "MET", detail: "모집공고일(2026-11-13) 기준 성년 여부" },
    { code: "RESIDENCE_ELIGIBLE_AREA", label: "신청 가능 지역 (서울·경기·인천)", status: areaMet, detail: `시도 코드 ${params.sidoCode} 기준 수도권 신청 가능 여부` },
    { code: "LOCAL_PRIORITY_RESIDENCE", label: "해당지역 우선 (서울 2년 계속 거주)", status: priority.status, detail: priority.reason },
    { code: "SUBSCRIPTION_DEPOSIT", label: `주택형별 예치금 (85㎡ 이하 ${minDeposit.toLocaleString("ko-KR")}원)`, status: depositStatus, detail: `입력 예치금 ${Number(params.depositWon).toLocaleString("ko-KR")}원 비교` },
  ];

  const hasNotMet = checks.some((c) => c.status === "NOT_MET" && c.code !== "LOCAL_PRIORITY_RESIDENCE");
  const hasNotAnswered = checks.some((c) => c.status === "NOT_ANSWERED");
  const reason = hasNotMet
    ? "CONDITION_NOT_MET"
    : hasNotAnswered
      ? "MORE_INPUT_REQUIRED"
      : "PARTIAL_SCOPE_ONLY";

  return {
    status: "NEEDS_REVIEW",
    reason,
    priorityGroup: areaMet === "MET" ? priority.priorityGroup : "NONE",
    checks,
  };
}

export const S06_TRANSITION_STEPS = [
  { step: 1, key: "initial", batch: "COMPLETE", sourceStatus: "ACTIVE", revision: 1, summary: "최초 수집: 문래 공고(1024) 생성, revision=1, ACTIVE" },
  { step: 2, key: "repeat", batch: "COMPLETE", sourceStatus: "ACTIVE", revision: 1, summary: "동일 원천 재수집: 지문 동일 → ID·revision=1 유지, lastSeenAt만 갱신" },
  { step: 3, key: "partialFailure", batch: "PARTIAL", sourceStatus: "ACTIVE", revision: 1, summary: "외부 API 일부 페이지 실패(PARTIAL): 공고가 응답에서 빠져도 누락 전환 금지" },
  { step: 4, key: "duplicatePages", batch: "COMPLETE", sourceStatus: "ACTIVE", revision: 1, summary: "페이지 간 중복 행 수신: 원천 키 기준 멱등 병합, revision=1 유지" },
  { step: 5, key: "outsideScope", batch: "COMPLETE (타 범위)", sourceStatus: "ACTIVE", revision: 1, summary: "조회 기간/지역 밖 배치: 범위 밖 기존 공고 상태 보존" },
  { step: 6, key: "completeMissing", batch: "COMPLETE", sourceStatus: "MISSING_UNCONFIRMED", revision: 2, summary: "동일 범위 완전 수집(COMPLETE)에서 미수신 → MISSING_UNCONFIRMED 전환, revision=2" },
  { step: 7, key: "reappears", batch: "COMPLETE", sourceStatus: "ACTIVE", revision: 3, summary: "원천 재등장 → ACTIVE 자동 복귀, revision=3" },
  { step: 8, key: "dateCorrection", batch: "COMPLETE", sourceStatus: "ACTIVE", revision: 4, summary: "1순위 접수일(4103) 정정 감지 → 하위 ID 유지한 채 일정 갱신, revision=4" },
  { step: 9, key: "partialCancellation", batch: "entireNotice=false", sourceStatus: "ACTIVE", revision: 4, summary: "일부 주택형/부분 정정 알림(entireNotice:false) → 전체 취소 전환 거부, ACTIVE 유지" },
  { step: 10, key: "officialCancellation", batch: "entireNotice=true + V2 증거", sourceStatus: "CANCELED_CONFIRMED", revision: 5, summary: "공식 전체 취소 근거 확인 → CANCELED_CONFIRMED 전환, revision=5" },
  { step: 11, key: "reappearsAfterCancellation", batch: "COMPLETE", sourceStatus: "CANCELED_CONFIRMED", revision: 5, summary: "공식 취소 확정 후 단순 재수신 → CANCELED_CONFIRMED 유지(임의 부활 차단)" },
];

export function evaluateHousingPrimerResidence(region, years) {
  if (region === "unknown") {
    return {
      eligible: "확인할 수 없음",
      priority: "확인할 수 없음",
      eligibleKind: "unknown",
      priorityKind: "unknown",
      message: "거주 지역을 알 수 없어 두 조건을 확인할 수 없습니다.",
    };
  }
  if (region === "other") {
    return {
      eligible: "조건 미충족",
      priority: "우선 대상 아님",
      eligibleKind: "no",
      priorityKind: "no",
      message: "가상 공고의 신청 대상 지역에 포함되지 않습니다. 다른 공고에서는 조건이 다를 수 있습니다.",
    };
  }
  if (region === "seoul" && years === "long") {
    return {
      eligible: "조건 충족",
      priority: "우선 대상",
      eligibleKind: "ok",
      priorityKind: "ok",
      message: "신청 대상 지역과 서울 2년 계속 거주 우선 조건을 모두 충족하는 예시입니다.",
    };
  }
  if (region === "seoul" && years === "unknown") {
    return {
      eligible: "조건 충족",
      priority: "확인할 수 없음",
      eligibleKind: "ok",
      priorityKind: "unknown",
      message: "신청 대상 지역에는 포함되지만 계속 거주 기간을 몰라 지역 우선 조건은 확인할 수 없습니다.",
    };
  }
  if (region === "seoul") {
    return {
      eligible: "조건 충족",
      priority: "우선 대상 아님",
      eligibleKind: "ok",
      priorityKind: "no",
      message: "서울 거주자로 신청 대상 지역에 포함되지만, 가상 공고의 서울 2년 우선 조건은 만족하지 않습니다.",
    };
  }
  return {
    eligible: "조건 충족",
    priority: "우선 대상 아님",
    eligibleKind: "ok",
    priorityKind: "no",
    message: "수도권 거주자로 신청 대상 지역에 포함되지만 서울 거주 우선 대상은 아닙니다. 기타지역 접수 경로를 확인할 수 있습니다.",
  };
}

function formatKoreanManwon(manwonValue) {
  const man = Math.round(Number(manwonValue) || 0);
  const eok = Math.floor(man / 10000);
  const rem = man % 10000;
  const eokPart = eok ? `${eok}억 ` : "";
  const remPart = rem ? `${rem.toLocaleString("ko-KR")}만 ` : "";
  const unit = eok || rem ? "원" : "0원";
  return `${eokPart}${remPart}${unit}`;
}

export function calculateHousingFunds(price, ratio, deposit, rate) {
  const p = Number(price) || 0;
  const r = Number(ratio) || 0;
  const d = Number(deposit) || 0;
  const rt = Number(rate) || 0;
  const loan = (p * r) / 100;
  const own = p - loan;
  const down = (p * d) / 100;
  return {
    priceLabel: formatKoreanManwon(p),
    loanRatioLabel: `${r}%`,
    depositRatioLabel: `${d}%`,
    rateLabel: `${rt.toFixed(1)}%`,
    loanResult: formatKoreanManwon(loan),
    ownResult: formatKoreanManwon(own),
    depositResult: formatKoreanManwon(down),
    additionalOwnResult: formatKoreanManwon(Math.max(0, own - down)),
    monthlyInterestResult: formatKoreanManwon((loan * rt) / 100 / 12),
    loanPercent: r,
    ownPercent: 100 - r,
  };
}
