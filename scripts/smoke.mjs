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
  "/lab",
  "/lab/n-plus-one",
  "/lab/concurrency",
  "/lab/spring-mvc",
  "/projects",
  "/projects/nemo",
  "/projects/aimong",
];
for (const path of paths) {
  const r = await fetch(`${base}${path}`);
  assert.equal(r.status, 200, path);
  const text = await r.text();
  assert.ok(text.includes("1wxxk"), path);
  assert.ok(text.includes('rel="canonical"'), `canonical ${path}`);
  assert.ok(!text.includes("페이지를 불러오지 못했습니다."), `render ${path}`);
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
const font = await fetch(`${base}/fonts/PretendardVariable.woff2`);
assert.equal(font.status, 200);
assert.equal(
  Buffer.from(await font.arrayBuffer())
    .subarray(0, 4)
    .toString(),
  "wOF2",
);
console.log("PASS local Pretendard");
for (const path of [
  "/missing-page",
  "/blog/missing-post",
  "/projects/missing-project",
  "/lab/missing-lab",
]) {
  const r = await fetch(`${base}${path}`);
  assert.equal(r.status, 404, path);
  console.log(`PASS 404 ${path}`);
}
console.log(`All 24 HTTP checks passed (${base}).`);
