import { test } from "node:test";
import assert from "node:assert/strict";
import * as articleToc from "../src/lib/article-toc";
const { activeHeadingId } = articleToc;

test("active link scrolls only far enough to remain visible inside a long TOC", () => {
  assert.ok("tocScrollDelta" in articleToc);
  const scrollDelta = articleToc.tocScrollDelta as (
    list: { top: number; bottom: number },
    link: { top: number; bottom: number },
  ) => number;
  assert.equal(
    scrollDelta({ top: 100, bottom: 300 }, { top: 290, bottom: 320 }),
    20,
  );
  assert.equal(
    scrollDelta({ top: 100, bottom: 300 }, { top: 80, bottom: 110 }),
    -20,
  );
  assert.equal(
    scrollDelta({ top: 100, bottom: 300 }, { top: 120, bottom: 160 }),
    0,
  );
});

test("the first section is active before its heading reaches the reading line", () => {
  assert.equal(
    activeHeadingId(
      [
        { id: "intro", top: 400 },
        { id: "next", top: 860 },
      ],
      128,
    ),
    "intro",
  );
});

test("the last heading at or above the reading line is active", () => {
  assert.equal(
    activeHeadingId(
      [
        { id: "intro", top: -800 },
        { id: "section", top: 128 },
        { id: "subsection", top: 129 },
      ],
      128,
    ),
    "section",
  );
});

test("the active heading moves back when scrolling up", () => {
  assert.equal(
    activeHeadingId(
      [
        { id: "intro", top: -90 },
        { id: "section", top: -20 },
        { id: "subsection", top: 150 },
      ],
      128,
    ),
    "section",
  );
});

test("the final section is active at the bottom of a scrollable page", () => {
  assert.equal(
    activeHeadingId(
      [
        { id: "intro", top: -80 },
        { id: "last", top: 300 },
      ],
      128,
      true,
    ),
    "last",
  );
});

test("a page without headings has no active section", () => {
  assert.equal(activeHeadingId([], 128), null);
});
