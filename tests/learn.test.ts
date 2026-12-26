import { test } from "node:test";
import assert from "node:assert/strict";
import { navigation } from "../src/config/site";
import sitemap from "../src/app/sitemap";
import {
  learnSeries,
  learnTracks,
  lessonHref,
  seriesHref,
} from "../src/features/learn/catalog";
import {
  getLearnCatalog,
  getLearnTracks,
  parseReviewedLesson,
  publishedSeriesPaths,
  readLesson,
} from "../src/lib/learn";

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

test("the backend roadmap keeps 6 tracks and 26 ordered series with Java basics and intermediate lessons", async () => {
  const tracks = await getLearnTracks();
  assert.deepEqual(
    tracks.map((track) => track.slug),
    ["java", "spring-web", "database", "spring-db", "jpa", "advanced"],
  );
  assert.equal(learnTracks.length, 6);
  assert.equal(learnSeries.length, 26);

  const catalog = await getLearnCatalog();
  assert.equal(catalog.length, 26);
  assert.deepEqual(
    tracks[0].series.map((series) => series.slug),
    [
      "java-basics",
      "java-intermediate-1",
      "java-intermediate-2",
      "java-advanced-1",
      "java-advanced-2",
      "java-advanced-3",
    ],
  );

  const javaBasics = catalog.find((series) => series.slug === "java-basics");
  const javaIntermediate1 = catalog.find(
    (series) => series.slug === "java-intermediate-1",
  );
  assert.ok(javaBasics);
  assert.ok(javaIntermediate1);

  assert.deepEqual(
    javaBasics.lessons.map((lesson) => lesson.slug),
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
  const oopLesson = javaBasics.lessons.find(
    (lesson) => lesson.slug === "object-oriented-programming",
  );
  assert.equal(oopLesson?.related?.length, 3);

  assert.deepEqual(
    javaIntermediate1.lessons.map((lesson) => lesson.slug),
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
  assert.equal(seriesHref(javaBasics), "/learn/java-basics");
  assert.equal(
    lessonHref(javaBasics, javaBasics.lessons[0]),
    "/learn/java-basics/classes-and-data",
  );
});

test("Learn entry, published series, and lessons are discoverable through navigation and sitemap", async () => {
  assert.ok(navigation.some((item) => item.href === "/learn"));
  const paths = (await sitemap()).map((item) => new URL(item.url).pathname);
  assert.ok(paths.includes("/learn"));

  const seriesPaths = await publishedSeriesPaths();
  assert.deepEqual(seriesPaths, [
    "/learn/java-basics",
    "/learn/java-intermediate-1",
  ]);
  for (const seriesPath of seriesPaths) {
    assert.ok(paths.includes(seriesPath), seriesPath);
  }

  const catalog = await getLearnCatalog();
  for (const series of catalog) {
    const hasPublished = series.lessons.some((lesson) => lesson.published);
    assert.equal(paths.includes(seriesHref(series)), hasPublished);
    for (const lesson of series.lessons) {
      assert.equal(
        paths.includes(lessonHref(series, lesson)),
        lesson.published,
      );
    }
  }
});

test("all Java basics and intermediate-1 lessons are public while upcoming series have no published lessons", async () => {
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
  assert.equal(
    await readLesson({ slug: "java-basics" }, { slug: "missing-lesson" }),
    null,
  );
});
