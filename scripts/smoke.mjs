import assert from "node:assert/strict";
const base = process.env.SMOKE_BASE_URL || "http://127.0.0.1:3100";
const paths = [
  "/",
  "/about",
  "/blog",
  "/blog?tag=JPA",
  "/blog/jpa-n-plus-one",
  "/blog/pessimistic-lock",
  "/blog/spring-mvc-lifecycle",
  "/blog/measuring-performance",
  "/learn",
  "/learn/java-basics",
  "/learn/java-intermediate-1",
  ...[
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
  ].map((slug) => `/learn/java-basics/${slug}`),
  ...[
    "object-class",
    "immutable-object",
    "string-class",
    "wrapper-and-class",
    "enum",
    "date-and-time",
    "nested-and-inner-class",
    "exception-handling",
  ].map((slug) => `/learn/java-intermediate-1/${slug}`),
  "/lab",
  "/lab/n-plus-one",
  "/lab/concurrency",
  "/lab/spring-mvc",
  "/projects",
  "/projects/nemo",
  "/projects/aimong",
  "/projects/replynoti",
  "/projects/my-cheongyak",
  "/blog/replynoti-development",
];
for (const path of paths) {
  const r = await fetch(`${base}${path}`);
  assert.equal(r.status, 200, path);
  const text = await r.text();
  assert.ok(text.includes("1wxxk"), path);
  assert.ok(text.includes('rel="canonical"'), `canonical ${path}`);
  assert.ok(!text.includes("페이지를 불러오지 못했습니다."), `render ${path}`);
  if (path === "/blog") {
    // Static export must ship the post list in HTML, not only a Suspense fallback.
    assert.ok(
      text.includes('href="/blog/jpa-n-plus-one"'),
      "post list in /blog HTML",
    );
  }
  if (
    path.startsWith("/learn/java-basics/") ||
    path.startsWith("/learn/java-intermediate-1/")
  ) {
    assert.ok(!text.includes("학습 글 준비 중"), `published ${path}`);
    assert.ok(!text.includes("비공개 검수용"), `no private banner ${path}`);
    assert.ok(
      !text.includes('name="robots" content="noindex'),
      `indexable ${path}`,
    );
    // Diagrams are HTML/SVG now, so no lesson may reference a PNG diagram.
    assert.ok(!/learn-media[^"']*\.png/.test(text), `no PNG diagram ${path}`);
  }
  if (path === "/learn/java-basics/classes-and-data") {
    assert.ok(text.includes('class="diagram-card"'), `diagrams in ${path}`);
    assert.ok(text.includes('class="ld"'), `HTML diagram body in ${path}`);
  }
  console.log(`PASS ${path}`);
}
for (const [path, type, needle] of [
  ["/rss.xml", "application/rss+xml", "jpa-n-plus-one"],
  ["/sitemap.xml", "application/xml", "/lab/concurrency"],
  ["/robots.txt", "text/plain", "Sitemap:"],
]) {
  const r = await fetch(`${base}${path}`);
  assert.equal(r.status, 200);
  assert.ok(r.headers.get("content-type")?.includes(type));
  assert.ok((await r.text()).includes(needle));
  console.log(`PASS ${path}`);
}
const og = await fetch(`${base}/opengraph-image`);
assert.equal(og.status, 200);
assert.ok(og.headers.get("content-type")?.includes("image/png"));
assert.equal(
  Buffer.from(await og.arrayBuffer())
    .subarray(1, 4)
    .toString(),
  "PNG",
);
console.log("PASS Open Graph PNG");
for (const filename of [
  "PretendardVariable.woff2",
  "JetBrainsMonoVariable.woff2",
  "JetBrainsMonoVariable-Italic.woff2",
]) {
  const font = await fetch(`${base}/fonts/${filename}`);
  assert.equal(font.status, 200, filename);
  assert.equal(
    Buffer.from(await font.arrayBuffer())
      .subarray(0, 4)
      .toString(),
    "wOF2",
    filename,
  );
  console.log(`PASS local ${filename}`);
}
for (const path of [
  "/learn-media/java-basics/classes-and-data/07-quiz-blog.html",
  "/learn-media/java-intermediate-1/object-class/09-object-to-string-blog.html",
]) {
  const media = await fetch(`${base}${path}`);
  assert.equal(media.status, 200, path);
  console.log(`PASS ${path}`);
}
for (const path of [
  "/missing-page",
  "/blog/missing-post",
  "/learn/java-basics/missing-lesson",
  "/projects/missing-project",
  "/lab/missing-lab",
]) {
  const r = await fetch(`${base}${path}`);
  assert.equal(r.status, 404, path);
  console.log(`PASS 404 ${path}`);
}
console.log(`All HTTP checks passed (${base}).`);
