// 문서 본문(쉽게 읽기) 가공: 코드 블록 접기·복사, 절 요약 패널.
// 입력은 sync 단계에서 이미 이스케이프된 HTML 문자열이다.
import { esc, ICONS } from "./ui-helpers.js";

const SHELL_LANGS = new Set(["bash", "sh", "shell", "powershell", "zsh", "cmd", "console"]);
const FOLD_MIN_LINES = 14;
const PREVIEW_MAX = 56;
const OUTLINE_OPEN_MAX = 6;

function plainText(html) {
  return String(html)
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function codeParts(blockInner) {
  const lang = /class="language-([\w+-]+)"/.exec(blockInner)?.[1] || "text";
  const raw = /<code[^>]*>([\s\S]*?)<\/code>/.exec(blockInner)?.[1] ?? "";
  const lines = raw.replace(/\n$/, "").split("\n");
  return { lang, raw, lines };
}

function renderCodeBlock(blockInner) {
  const { lang, raw, lines } = codeParts(blockInner);
  const count = lines.length;
  const copyText = raw.replace(/<[^>]+>/g, "").replace(/"/g, "&quot;");
  const head =
    `<div class="doc-code-head"><span class="doc-code-lang">${esc(lang)}</span>` +
    `<span class="doc-code-lines">${count}줄</span>` +
    `<button type="button" class="doc-code-copy" data-copy-text="${copyText}" aria-label="${esc(lang)} 코드 복사" title="복사">${ICONS.copy}</button></div>`;
  const block = `<div class="code-block doc-code">${head}${blockInner}</div>`;
  if (count < FOLD_MIN_LINES || SHELL_LANGS.has(lang)) return block;
  const first = plainText(lines.find((l) => l.trim()) || "");
  const preview = first.length > PREVIEW_MAX ? `${first.slice(0, PREVIEW_MAX)}…` : first;
  return (
    `<details class="fold doc-code-fold"><summary><span>코드 ${esc(lang)} · ${count}줄` +
    `<span class="doc-code-preview">${esc(preview)}</span></span></summary>${block}</details>`
  );
}

/** 코드 블록에 언어·줄 수·복사 버튼을 붙이고, 긴 비실행 코드는 접는다. */
export function enhanceCodeBlocks(html) {
  return String(html || "").replace(
    /<div class="code-block">([\s\S]*?)<\/div>/g,
    (_m, inner) => renderCodeBlock(inner),
  );
}

function sectionsOf(html) {
  const re = /<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g;
  const marks = [];
  let m;
  while ((m = re.exec(html))) marks.push({ id: m[1], title: plainText(m[2]), start: re.lastIndex });
  return marks.map((mark, i) => {
    const end = i + 1 < marks.length ? html.indexOf("<h2 ", mark.start) : html.length;
    return { ...mark, body: html.slice(mark.start, end < 0 ? html.length : end) };
  });
}

function firstSentence(body) {
  const p = /<p>([\s\S]*?)<\/p>/.exec(body)?.[1];
  const text = p ? plainText(p) : "";
  if (!text) return "";
  const cut = /^(.{20,120}?[.!?。]|.{20,120}?다\.)(\s|$)/.exec(text)?.[1] || text;
  return cut.length > 120 ? `${cut.slice(0, 118)}…` : cut;
}

function countOf(body, re) {
  return (body.match(re) || []).length;
}

function chipsOf(body) {
  const items = [
    ["표", countOf(body, /<table/g)],
    ["코드", countOf(body, /<pre/g)],
    ["그림", countOf(body, /<figure/g)],
  ].filter(([, n]) => n > 0);
  return items.map(([label, n]) => `<span class="doc-outline-chip">${label} ${n}</span>`).join("");
}

/** 절(h2)이 4개 이상이면 절별 한 줄 요약과 구성(표·코드·그림)을 보여 주는 개요를 만든다. */
export function renderSectionOutline(html, hrefOf) {
  const sections = sectionsOf(String(html || "")).filter((s) => s.title !== "목차");
  if (sections.length < 4) return "";
  const rows = sections
    .map((s) => {
      const lead = firstSentence(s.body);
      return (
        `<li><a href="${esc(hrefOf(s.id))}"><strong>${esc(s.title)}</strong>` +
        (lead ? `<span class="doc-outline-lead">${esc(lead)}</span>` : "") +
        `</a><span class="doc-outline-meta">${chipsOf(s.body)}</span></li>`
      );
    })
    .join("");
  return (
    `<details class="doc-outline"${sections.length <= OUTLINE_OPEN_MAX ? " open" : ""}><summary>이 문서의 절 ${sections.length}개 한눈에 보기</summary>` +
    `<ol>${rows}</ol></details>`
  );
}
