const PUBLIC_NAME_REPLACEMENTS = [
  [/강영훈(?:\s*님)?/g, "공고 수집 담당"],
  [/김동윤(?:\s*님)?/g, "공고 조회 담당"],
  [/박상민(?:\s*님)?/g, "자격 분석 담당"],
  [/심민승(?:\s*님)?/g, "임시 입력 담당"],
  [/김한욱(?:\s*님)?/g, "공통 기반 담당"],
];

const ALWAYS_REDACT_PATTERNS = [
  [
    /https?:\/\/(?:www\.)?(?:app\.)?notion\.(?:com|so)\/[^\s)"'<>]+/gi,
    "[팀 내부 Notion 문서]",
  ],
  [/\bPVT_[A-Za-z0-9_-]{10,}\b/g, "[PROJECT_BOARD_ID]"],
  [/[A-Za-z]:\\(?:Dev|Users)\\[^\s)"'<>]+/g, "[로컬 작업 경로]"],
  [
    /(?:예상\s*)?(?:읽기|읽는|독서|학습|열람)\s*(?:데\s*걸리는\s*)?(?:시간|분량)\s*[:：]?\s*(?:약\s*)?\d+\s*분(?:\s*읽기)?/g,
    "",
  ],
  [/\(약\s*\d+\s*분(?:\s*읽기|\s*분량|\s*소요)?\)/g, ""],
  [/(?:예상\s*)?(?:약\s*)?\d+\s*분\s*(?:읽기|독서|열람)/g, ""],
];

export function sanitizePortalText(input, mode = "public") {
  if (typeof input !== "string" || !input) return input;
  let result = input;
  for (const [pattern, replacement] of ALWAYS_REDACT_PATTERNS) {
    result = result.replace(pattern, replacement);
  }
  if (mode === "public") {
    // Keep documented sample addresses runnable in public copies without weakening
    // the privacy verifier; only exact known dummy addresses are normalized.
    result = result.replace(
      /(?<![\w.%+-])me@example\.test(?![\w.-])/g,
      "me@example.com",
    );
    result = result.replace(
      /(?<![\w.%+-])onboarding@resend\.dev(?![\w.-])/g,
      "onboarding@example.com",
    );
    for (const [pattern, replacement] of PUBLIC_NAME_REPLACEMENTS) {
      result = result.replace(pattern, replacement);
    }
  }
  return result;
}

export function sanitizeDeep(value, mode = "public") {
  if (typeof value === "string") return sanitizePortalText(value, mode);
  if (Array.isArray(value))
    return value.map((item) => sanitizeDeep(item, mode));
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = sanitizeDeep(v, mode);
    }
    return out;
  }
  return value;
}

const SAFETY_CHECKS = [
  {
    id: "notion-url",
    publicOnly: false,
    regex: /https?:\/\/(?:www\.)?(?:app\.)?notion\.(?:com|so)\//i,
    message: "내부 Notion 링크가 포함되어 있습니다.",
  },
  {
    id: "db-credential-uri",
    publicOnly: false,
    regex:
      /postgres(?:ql)?:\/\/[^/\s:@]+:(?!비밀번호@|\[YOUR-PASSWORD\]@|<password>@)[^@\s]+@[A-Za-z0-9.-]+/i,
    message: "자격 증명이 포함된 PostgreSQL 접속 URI가 검출되었습니다.",
  },
  {
    id: "local-machine-path",
    publicOnly: false,
    regex: /[A-Za-z]:\\(?:Dev|Users)\\/i,
    message: "로컬 PC 절대 경로가 포함되어 있습니다.",
  },
  {
    id: "project-board-node-id",
    publicOnly: false,
    regex: /\bPVT_[A-Za-z0-9_-]{10,}\b/,
    message: "내부 GitHub Project 노드 ID가 포함되어 있습니다.",
  },
  {
    id: "raw-mermaid-exposure",
    publicOnly: false,
    regex: /원본 Mermaid 소스/,
    message: "다이어그램 원본 Mermaid 노출 금지 위반이 검출되었습니다.",
  },
  {
    id: "reading-time-badge",
    publicOnly: false,
    regex:
      /(?:(?:예상\s*)?(?:읽기|읽는|독서)\s*시간\s*[:：]?\s*(?:약\s*)?\d+\s*분|\(약\s*\d+\s*분\)|(?:약\s*)?\d+\s*분\s*읽기)/,
    message: "예상 읽기 시간 표기 금지 원칙 위반이 검출되었습니다.",
  },
  {
    // Payloads may be raw HTML or JSON-encoded HTML (quotes as \"), so an
    // optional backslash precedes the attribute quote.
    id: "script-capable-markup",
    publicOnly: false,
    regex:
      /href\s*=\s*\\?["']?[\s\u0000-\u001f]*(?:javascript|vbscript|data)\s*:|<(?:script|iframe|object|embed)\b|<[a-z][^<>]*\son[a-z]+\s*=/i,
    message:
      "실행 가능한 스크립트 마크업(javascript: 링크, script/iframe, on* 이벤트 속성)이 포함되어 있습니다.",
  },
  {
    // Korean mobile numbers (010/011/016-019) and area-code landlines. Word
    // boundaries keep ids/hashes such as "term-d0179205287af5" from matching.
    id: "personal-phone",
    publicOnly: true,
    regex:
      /(?<![\w.-])(?:01[016789][-. ]?\d{3,4}[-. ]?\d{4}|0(?:2|[3-6][1-5])-\d{3,4}-\d{4})(?![\w-])/,
    message: "공개 모드에 전화번호 형태의 개인 연락처가 포함되어 있습니다.",
  },
  {
    // Bounded, start-anchored (lookbehind) pattern keeps the scan linear on
    // the ~1 MB bundle. Documentation domains and GitHub noreply are allowed.
    id: "personal-email",
    publicOnly: true,
    regex:
      /(?<![\w.%+-])[\w.%+-]{1,64}@(?!(?:[\w-]{1,63}\.){0,8}(?:example\.(?:com|org|net)|noreply\.github\.com)(?![\w.-]))[\w-]{1,63}(?:\.[\w-]{1,63}){0,8}\.[A-Za-z]{2,24}(?![\w-])/,
    message: "공개 모드에 이메일 주소가 포함되어 있습니다.",
  },
  {
    id: "team-real-names",
    publicOnly: true,
    regex: /(?:강영훈|김동윤|박상민|심민승|김한욱)/,
    message: "공개 모드에 팀원 실명이 남아 있습니다.",
  },
];

/**
 * @param {{ textPayloads?: string[] }} payload
 * @param {string} [mode]
 */
export function verifyPortalSafety({ textPayloads = [] }, mode = "public") {
  const violations = [];
  for (let idx = 0; idx < textPayloads.length; idx += 1) {
    const text = textPayloads[idx] || "";
    for (const rule of SAFETY_CHECKS) {
      if (rule.publicOnly && mode !== "public") continue;
      const match = text.match(rule.regex);
      if (match) {
        violations.push({
          ruleId: rule.id,
          payloadIndex: idx,
          sample: match[0].slice(0, 48),
          message: rule.message,
        });
      }
    }
  }
  return {
    ok: violations.length === 0,
    violations,
  };
}

export function computeCuratedStaleness(curatedEntries, currentBlobMap) {
  return curatedEntries.map((entry) => {
    const watched = entry.watchedFiles || {};
    const changedFiles = [];
    const missingFiles = [];
    for (const [filePath, recordedSha] of Object.entries(watched)) {
      const currentSha = currentBlobMap.get(filePath);
      if (!currentSha) {
        missingFiles.push(filePath);
      } else if (recordedSha && currentSha !== recordedSha) {
        changedFiles.push(filePath);
      }
    }
    return {
      id: entry.id,
      needsReview: changedFiles.length > 0 || missingFiles.length > 0,
      changedFiles,
      missingFiles,
    };
  });
}
