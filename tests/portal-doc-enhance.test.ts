import assert from "node:assert/strict";
import test from "node:test";

import {
  enhanceCodeBlocks,
  renderSectionOutline,
} from "../public/my-cheongyak/modules/doc-enhance.js";

const block = (lang: string, lines: number) =>
  `<div class="code-block"><pre tabindex="0"><code class="language-${lang}">${Array.from({ length: lines }, (_, i) => `line ${i} &quot;x&quot;`).join("\n")}</code></pre></div>`;

test("짧은 코드와 셸 명령은 펼친 채 복사 버튼을 갖는다", () => {
  const short = enhanceCodeBlocks(block("java", 5));
  assert.ok(!short.includes("<details"));
  assert.ok(short.includes("5줄") && short.includes("data-copy-text="));
  const shell = enhanceCodeBlocks(block("powershell", 30));
  assert.ok(!shell.includes("<details"), "실행 명령은 접지 않는다");
});

test("긴 비실행 코드는 언어·줄 수·첫 줄 미리보기와 함께 접힌다", () => {
  const html = enhanceCodeBlocks(block("json", 20));
  assert.match(html, /<details class="fold doc-code-fold"><summary>/);
  assert.ok(html.includes("코드 json · 20줄"));
  assert.ok(html.includes("line 0 &quot;x&quot;"));
  assert.ok(
    !html.includes('data-copy-text="line 0 "'),
    "속성 따옴표가 이스케이프된다",
  );
});

const sec = (n: number, extra = "") =>
  `<h2 id="s${n}">${n}. 절</h2><p>${n}번째 절의 핵심은 이렇습니다. 그 뒤 설명이 이어집니다.</p>${extra}`;

test("절이 4개 미만이면 개요를 만들지 않는다", () => {
  assert.equal(
    renderSectionOutline(sec(1) + sec(2) + sec(3), (id: string) => `#${id}`),
    "",
  );
});

test("절 개요는 첫 문장과 표·코드·그림 개수를 보여 준다", () => {
  const html =
    sec(1, "<table></table><table></table>") +
    sec(2, "<pre></pre>") +
    sec(3, "<figure></figure>") +
    sec(4);
  const out = renderSectionOutline(html, (id: string) => `#/x/${id}`);
  assert.ok(out.includes("절 4개"));
  assert.ok(out.includes('href="#/x/s1"'));
  assert.ok(out.includes("1번째 절의 핵심은 이렇습니다."));
  assert.ok(
    out.includes("표 2") && out.includes("코드 1") && out.includes("그림 1"),
  );
  assert.ok(!out.includes("data-toc-target"), "목차 활성 로직과 분리된다");
});

test("언어가 없거나 비어 있는 코드, 빈 입력, 긴 첫 줄·긴 첫 문장도 안전하다", () => {
  assert.equal(enhanceCodeBlocks(undefined as unknown as string), "");
  const noLang = enhanceCodeBlocks(
    '<div class="code-block"><pre><code>a</code></pre></div>',
  );
  assert.ok(noLang.includes(">text<") && noLang.includes("1줄"));
  const empty = enhanceCodeBlocks('<div class="code-block"><pre></pre></div>');
  assert.ok(empty.includes("1줄"));

  const longLine = `<div class="code-block"><pre><code class="language-yaml">${`${"k".repeat(90)}\n`.repeat(15)}</code></pre></div>`;
  assert.ok(enhanceCodeBlocks(longLine).includes("…"));
  const blankFirst = `<div class="code-block"><pre><code class="language-json">${"\n".repeat(0)}${" \n".repeat(14)}x</code></pre></div>`;
  assert.ok(enhanceCodeBlocks(blankFirst).includes("<details"));

  const long = "가".repeat(300);
  const html = [1, 2, 3, 4]
    .map(
      (n) =>
        `<h2 id="a${n}">${n}</h2>${n === 1 ? `<p>${long}</p>` : n === 2 ? "<ul><li>x</li></ul>" : "<p>짧은 문장</p>"}`,
    )
    .join("");
  const out = renderSectionOutline(html, (id: string) => `#${id}`);
  assert.ok(out.includes("…"));
  assert.ok(out.includes("짧은 문장"));
  assert.ok(out.includes("open"), "절이 적으면 펼친 채 시작");
  assert.equal(
    renderSectionOutline(undefined as unknown as string, () => ""),
    "",
  );
});

test("절이 7개 이상이면 개요는 접힌 채 시작하고 '목차' 절은 제외한다", () => {
  const html = ["목차", "a", "b", "c", "d", "e", "f", "g"]
    .map((t, i) => `<h2 id="x${i}">${t}</h2><p>본문 ${i}입니다.</p>`)
    .join("");
  const out = renderSectionOutline(html, (id: string) => `#${id}`);
  assert.ok(out.includes("절 7개"));
  assert.ok(!out.includes('<details class="doc-outline" open'));
  assert.ok(!out.includes(">목차<"));
});

test("스켈레톤은 상태 문구와 aria-busy를 갖고 카드 수를 따른다", async () => {
  const { renderCardSkeletons, renderDocSkeleton } =
    await import("../public/my-cheongyak/modules/skeleton.js");
  const doc = renderDocSkeleton();
  assert.ok(doc.includes('aria-busy="true"') && doc.includes("불러오는 중"));
  const cards = renderCardSkeletons(4);
  assert.equal(cards.match(/class="sk-card"/g)?.length, 4);
  assert.ok(renderCardSkeletons().includes("sk-grid"));
});
