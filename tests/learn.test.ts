import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { navigation } from "../src/config/site";
import sitemap from "../src/app/sitemap";
import LearnPage from "../src/app/learn/page";
import SeriesPage, {
  generateMetadata as generateSeriesMetadata,
  generateStaticParams as generateSeriesStaticParams,
} from "../src/app/learn/[series]/page";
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

test("Learn hub and series index pages render roadmap tracks and series links", async () => {
  const learnHtml = renderToStaticMarkup(await LearnPage());
  assert.match(learnHtml, /2\/26 시리즈 공개 · 20개 학습 글/);
  assert.match(learnHtml, /href="#java"/);
  assert.match(learnHtml, /href="#advanced"/);
  assert.match(learnHtml, /href="\/learn\/java-basics"/);
  assert.match(learnHtml, /href="\/learn\/java-intermediate-1"/);
  assert.match(learnHtml, /href="\/lab\/spring-mvc"/);

  assert.deepEqual(generateSeriesStaticParams(), [
    { series: "java-basics" },
    { series: "java-intermediate-1" },
  ]);

  const validMeta = await generateSeriesMetadata({
    params: Promise.resolve({ series: "java-intermediate-1" }),
  });
  assert.equal(validMeta.title, "Java 중급 1 · Learn");
  assert.equal(validMeta.alternates?.canonical, "/learn/java-intermediate-1");
  assert.deepEqual(
    await generateSeriesMetadata({
      params: Promise.resolve({ series: "spring-intro" }),
    }),
    {},
  );

  const basicsHtml = renderToStaticMarkup(
    await SeriesPage({ params: Promise.resolve({ series: "java-basics" }) }),
  );
  assert.match(basicsHtml, /Java 기본/);
  assert.match(basicsHtml, /12\/12강 공개/);
  assert.match(basicsHtml, /다음 시리즈/);
  assert.match(basicsHtml, /href="\/learn\/java-intermediate-1"/);

  const mid1Html = renderToStaticMarkup(
    await SeriesPage({
      params: Promise.resolve({ series: "java-intermediate-1" }),
    }),
  );
  assert.match(mid1Html, /Java 중급 1/);
  assert.match(mid1Html, /8\/8강 공개/);
  assert.match(mid1Html, /이전 시리즈/);
  assert.match(mid1Html, /href="\/learn\/java-basics"/);

  await assert.rejects(
    SeriesPage({ params: Promise.resolve({ series: "missing-series" }) }),
  );
});
