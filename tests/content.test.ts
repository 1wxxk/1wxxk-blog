import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parsePost,
  filterPosts,
  headingOutline,
  type PostMeta,
} from "../src/lib/content-core";

const sample = `---
title: 테스트 글
description: 내용을 설명합니다
date: "2026-11-02"
category: Database
tags: [JPA, PostgreSQL]
sample: true
---
## 원인
본문
## 원인
더 보기
`;
test("repository MDX metadata is parsed and invalid dates/categories fail usefully", () => {
  const p = parsePost("test-post", sample);
  assert.equal(p?.title, "테스트 글");
  assert.ok((p?.readingMinutes || 0) >= 1);
  assert.throws(() => parsePost("../secret", sample));
  assert.throws(() =>
    parsePost("test", sample.replace("2026-11-02", "2026-02-30")),
  );
  assert.throws(() =>
    parsePost(
      "test",
      sample.replace("category: Database", "category: Unknown"),
    ),
  );
  assert.equal(
    parsePost("test", sample.replace("sample: true", "draft: true")),
    null,
  );
});
test("TOC matches duplicate heading slugs and ignores fenced code", () => {
  const toc = headingOutline(
    "## 원인\n## 원인\n```md\n## 가짜\n```\n### **해결** 방법\n",
  );
  assert.deepEqual(
    toc.map((t) => t.id),
    ["원인", "원인-1", "해결-방법"],
  );
  assert.equal(toc[2].level, 3);
});
test("mistyped Lab and project references fail before publishing broken links", () => {
  assert.throws(() =>
    parsePost("test", sample.replace("sample: true", "lab: n-plus-ones")),
  );
  assert.throws(() =>
    parsePost("test", sample.replace("sample: true", "project: unknown")),
  );
  assert.equal(
    parsePost(
      "test",
      sample.replace("sample: true", "lab: n-plus-one\nproject: nemo"),
    )?.lab,
    "n-plus-one",
  );
});
const posts: PostMeta[] = [
  {
    slug: "a",
    title: "JPA 지연 로딩",
    description: "query",
    date: "2026-11-02",
    category: "Database",
    tags: ["JPA"],
    readingMinutes: 2,
    sample: true,
  },
  {
    slug: "b",
    title: "Spring MVC",
    description: "요청 흐름",
    date: "2026-10-01",
    category: "Spring Boot",
    tags: ["Java"],
    readingMinutes: 2,
    sample: true,
  },
];
test("search/category/tag intersect and sorting never mutates the source", () => {
  assert.equal(
    filterPosts(posts, "  jPa ", "Database", "JPA", "newest")[0]?.slug,
    "a",
  );
  assert.equal(
    filterPosts(posts, "jpa", "Spring Boot", "", "newest").length,
    0,
  );
  assert.equal(filterPosts(posts, "요청", "", "", "newest")[0]?.slug, "b");
  assert.equal(filterPosts(posts, "", "", "", "oldest")[0]?.slug, "b");
  assert.equal(posts[0].slug, "a");
});
