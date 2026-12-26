import { test } from "node:test";
import assert from "node:assert/strict";
import { navigation } from "../src/config/site";
import sitemap from "../src/app/sitemap";
import { getLearnCatalog, parseReviewedLesson } from "../src/lib/learn";

test("only an explicit reviewed non-draft lesson with content can be served", () => {
  const body = "## 예제\n본문";
  for (const frontmatter of [
    "",
    "draft: false",
    "reviewed: true",
    "draft: true\nreviewed: true",
    'draft: false\nreviewed: "true"',
  ]) {
    assert.equal(
      parseReviewedLesson(`---\n${frontmatter}\n---\n${body}`),
      null,
    );
  }
  assert.equal(
    parseReviewedLesson("---\ndraft: false\nreviewed: true\n---\n   "),
    null,
  );
  assert.deepEqual(
    parseReviewedLesson(`---\ndraft: false\nreviewed: true\n---\n${body}`)?.toc,
    [{ id: "예제", text: "예제", level: 2 }],
  );
});

test("the Java curriculum keeps all ordered basics and intermediate topics", async () => {
  const catalog = await getLearnCatalog();
  assert.deepEqual(
    catalog.map((series) => series.slug),
    ["java-basics", "java-intermediate-1", "spring-boot", "database", "cs"],
  );
  assert.deepEqual(
    catalog[0].lessons.map((lesson) => lesson.slug),
    [
      "classes-and-data",
      "primitive-and-reference",
      "object-oriented-programming",
      "constructors",
      "packages",
      "access-modifiers",
      "jvm-memory-and-static",
      "final",
      "inheritance",
      "polymorphism",
      "polymorphism-in-practice",
      "polymorphism-and-design",
    ],
  );
  assert.deepEqual(
    catalog[1].lessons.map((lesson) => lesson.slug),
    [
      "object-class",
      "immutable-object",
      "string-class",
      "wrapper-and-class",
      "enum",
      "date-and-time",
      "nested-and-inner-class",
      "exception-handling",
    ],
  );
});

test("Learn entry is discoverable through navigation and sitemap", async () => {
  assert.ok(navigation.some((item) => item.href === "/learn"));
  const paths = (await sitemap()).map((item) => new URL(item.url).pathname);
  assert.ok(paths.includes("/learn"));
  const catalog = await getLearnCatalog();
  for (const series of catalog) {
    for (const lesson of series.lessons) {
      assert.equal(
        paths.includes(`/learn/${series.slug}/${lesson.slug}`),
        lesson.published,
      );
    }
  }
});

test("all Java basics and intermediate-1 lessons are public while unfinished series remain drafts", async () => {
  const catalog = await getLearnCatalog();
  assert.equal(
    catalog[0].lessons.filter((lesson) => lesson.published).length,
    12,
  );
  assert.equal(
    catalog[1].lessons.filter((lesson) => lesson.published).length,
    8,
  );
  assert.equal(
    catalog
      .slice(2)
      .flatMap((series) => series.lessons)
      .filter((lesson) => lesson.published).length,
    0,
  );
});
