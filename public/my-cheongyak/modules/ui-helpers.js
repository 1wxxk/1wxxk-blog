export function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const CODE_MARK = "\u0000";

/**
 * 짧은 인라인 마크다운(`코드`, **굵게**, [글](https://…))만 안전하게 HTML로 바꾼다.
 * 먼저 전부 이스케이프하므로 입력의 HTML은 실행되지 않는다.
 * 코드 안의 `**`가 굵게로 오인되지 않도록 코드 조각은 잠시 치환해 둔다.
 */
export function formatInlineCode(value) {
  const codes = [];
  const text = esc(value)
    .replace(/`([^`]+)`/g, (_m, code) => {
      codes.push(`<code>${code}</code>`);
      return `${CODE_MARK}${codes.length - 1}${CODE_MARK}`;
    })
    .replace(/\*\*(?=\S)(.+?)(?<=\S)\*\*/g, "<strong>$1</strong>")
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noreferrer">$1</a>',
    );
  return text.replace(
    new RegExp(`${CODE_MARK}(\\d+)${CODE_MARK}`, "g"),
    (_m, index) => codes[Number(index)],
  );
}

/** 글자 수로 자르는 미리보기용: 마크다운 기호(백틱·**)를 걷어낸 평문. */
export function stripInlineMarks(value) {
  return String(value ?? "").replace(/`([^`]*)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

export const ICONS = {
  search:
    '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  sun: '<svg aria-hidden="true" class="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-14.93 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg aria-hidden="true" class="moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  book: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  fileText:
    '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8m8 4H8m8 4H8"/></svg>',
  code: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  layers:
    '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
  check:
    '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>',
  copy: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
  external:
    '<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  alert:
    '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
  arrowRight:
    '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>',
  panel:
    '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>',
  menu: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></svg>',
  close:
    '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
};

export function renderBadge(label, variant = "") {
  const cls = variant ? `badge ${variant}` : "badge";
  return `<span class="${cls}">${esc(label)}</span>`;
}

export function importanceBadgeClass(imp) {
  if (imp === "필수") return "essential";
  if (imp === "업무별") return "role";
  if (imp === "심화") return "deep";
  return "";
}

export function renderSimulationBanner(
  note = "이 도구는 브라우저 내 규격·경계값 학습 시뮬레이션이며 실제 백엔드 서버를 호출하지 않습니다. 실제 로컬 서버 응답은 bootRun 실행 후 http://localhost:8080/dev/verify 에서 검증하세요.",
) {
  return (
    '<div class="sim-disclaimer" role="note">' +
    renderBadge("로컬 시뮬레이션 · 실제 서버 실행 아님", "warn") +
    "<span>" +
    esc(note) +
    "</span></div>"
  );
}

function renderTableRow(row) {
  const cells = row.map((cell) => `<td>${cell}</td>`).join("");
  return `<tr>${cells}</tr>`;
}

export function renderPlainTable(headings, rows) {
  if (!rows || !rows.length) return "";
  const headHtml = headings.map((h) => `<th scope="col">${esc(h)}</th>`).join("");
  const bodyHtml = rows.map(renderTableRow).join("");
  return `<div class="table-wrap"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`;
}

export function renderFold(summaryHtml, bodyHtml, extraClass = "") {
  const cls = extraClass ? `fold ${extraClass}` : "fold";
  return `<details class="${cls}"><summary>${summaryHtml}</summary><div class="fold-body">${bodyHtml}</div></details>`;
}

/**
 * @param {string} repoUrl
 * @param {string} commitSha
 * @param {string} filePath
 * @param {number | string | null} [line]
 */
export function githubBlobUrl(repoUrl, commitSha, filePath, line) {
  const base = repoBaseUrl(repoUrl);
  const ref = commitSha || "develop";
  const suffix = line ? `#L${line}` : "";
  return `${base}/blob/${encodeURIComponent(ref)}/${filePath}${suffix}`;
}

// Strips trailing slashes in linear time (a /\/+$/ regex backtracks
// quadratically on long runs of "/" that are not at the end).
function repoBaseUrl(repoUrl) {
  const value = String(repoUrl || "https://github.com/kt-techup-back1/my-cheongyak");
  let end = value.length;
  while (end > 0 && value[end - 1] === "/") end -= 1;
  return value.slice(0, end);
}

export function githubIssueUrl(repoUrl, issueNumber) {
  const base = repoBaseUrl(repoUrl);
  return `${base}/issues/${encodeURIComponent(String(issueNumber))}`;
}
