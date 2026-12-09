const STORAGE_KEY = "mycheongyak_portal_state_v1";
const EXPORT_SCHEMA = "mycheongyak-portal-progress-v1";

/**
 * @typedef {{
 *   theme: string,
 *   readDocs: Record<string, boolean>,
 *   checklists: Record<string, boolean>,
 *   quizAnswers: Record<string, number>,
 *   lastLocation: string,
 *   sidebarCollapsed: boolean,
 *   myTrack: string | null
 * }} PortalState
 */

/** @type {PortalState} */
const DEFAULT_STATE = {
  theme: "system",
  readDocs: {},
  checklists: {},
  quizAnswers: {},
  lastLocation: "#/",
  sidebarCollapsed: false,
  myTrack: null,
};

/** @returns {PortalState} */
function sanitizeLoadedState(parsed) {
  if (!parsed || typeof parsed !== "object") return { ...DEFAULT_STATE };
  return {
    theme: ["system", "light", "dark"].includes(parsed.theme) ? parsed.theme : "system",
    readDocs: parsed.readDocs && typeof parsed.readDocs === "object" ? { ...parsed.readDocs } : {},
    checklists:
      parsed.checklists && typeof parsed.checklists === "object" ? { ...parsed.checklists } : {},
    quizAnswers:
      parsed.quizAnswers && typeof parsed.quizAnswers === "object"
        ? { ...parsed.quizAnswers }
        : {},
    lastLocation: typeof parsed.lastLocation === "string" ? parsed.lastLocation : "#/",
    sidebarCollapsed: Boolean(parsed.sidebarCollapsed),
    myTrack:
      typeof parsed.myTrack === "string" && /^[a-z0-9-]{1,40}$/.test(parsed.myTrack)
        ? parsed.myTrack
        : null,
  };
}

/**
 * @param {{ getItem(key: string): string | null, setItem(key: string, value: string): void } | null} [storage]
 */
export function createPortalStore(storage = globalThis.localStorage) {
  let memoryFallback = false;
  /** @type {PortalState} */
  let state = {
    ...DEFAULT_STATE,
    readDocs: {},
    checklists: {},
    quizAnswers: {},
  };

  try {
    if (!storage) {
      memoryFallback = true;
    } else {
      const raw = storage.getItem(STORAGE_KEY);
      if (raw) state = sanitizeLoadedState(JSON.parse(raw));
    }
  } catch {
    memoryFallback = true;
  }

  function persist() {
    if (memoryFallback || !storage) return;
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      memoryFallback = true;
    }
  }

  function update(updater) {
    state = sanitizeLoadedState(updater(state));
    persist();
    return state;
  }

  return {
    getState: () => state,
    isUsingMemoryFallback: () => memoryFallback,
    update,
    setMyTrack(trackId) {
      return update((prev) => ({ ...prev, myTrack: trackId || null }));
    },
    toggleChecklist(key) {
      return update((prev) => ({
        ...prev,
        checklists: {
          ...prev.checklists,
          [key]: !prev.checklists[key],
        },
      }));
    },
    markDocRead(docId) {
      return update((prev) => ({
        ...prev,
        readDocs: {
          ...prev.readDocs,
          [docId]: true,
        },
      }));
    },
    exportProgressJson() {
      return JSON.stringify(
        {
          schema: EXPORT_SCHEMA,
          exportedAt: new Date().toISOString(),
          state,
        },
        null,
        2,
      );
    },
    importProgressJson(rawJson) {
      const parsed = JSON.parse(rawJson);
      if (!parsed || parsed.schema !== EXPORT_SCHEMA || typeof parsed.state !== "object") {
        throw new Error("유효하지 않은 포털 학습 기록 파일입니다.");
      }
      return update(() => parsed.state);
    },
    resetProgress() {
      return update((prev) => ({
        ...DEFAULT_STATE,
        theme: prev.theme,
      }));
    },
  };
}

const BRANCH_REGEX =
  /^(feature|fix|docs|chore|test|refactor)\/(공고|회원|매칭|생활환경|공통|notice|member|matching|location|common)\/([1-9][0-9]*)-([A-Za-z0-9가-힣]+(?:-[A-Za-z0-9가-힣]+)*)$/u;

export function validateBranchName(branchName) {
  const normalized = String(branchName || "").normalize("NFC").trim();
  const match = BRANCH_REGEX.exec(normalized);
  if (!match) {
    return {
      valid: false,
      normalized,
      issueNumber: null,
      reason:
        "형식은 <타입>/<도메인>/<이슈번호>-<요약> 이어야 합니다. 예: feature/공고/61-announcement-list",
    };
  }
  return {
    valid: true,
    normalized,
    type: match[1],
    domain: match[2],
    issueNumber: match[3],
    slug: match[4],
    gitCommand: `git switch develop && git pull && git switch -c ${normalized}`,
    prClosesLine: `Closes #${match[3]}`,
  };
}
