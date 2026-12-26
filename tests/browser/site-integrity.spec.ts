import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("exported pages, internal links, assets and SEO metadata are consistent", async ({
  page,
  request,
}) => {
  test.setTimeout(90000);
  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBe(true);
  const sitemap = await sitemapResponse.text();
  const urls = Array.from(
    sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
    (m) => new URL(m[1]),
  );
  expect(urls.length).toBeGreaterThan(20);
  const origin = urls[0].origin;
  expect(urls.every((url) => url.origin === origin)).toBe(true);
  expect(new Set(urls.map((url) => url.href)).size).toBe(urls.length);
  const paths = [
    ...new Set([
      ...urls.map((url) => url.pathname),
      "/search",
      "/my-cheongyak/",
    ]),
  ];
  const errors: string[] = [];
  const internal = new Map<string, string>();
  const fragments = new Map<string, Set<string>>();
  const anchors = new Map<string, string>();
  const published = !["localhost", "127.0.0.1"].includes(urls[0].hostname);
  for (const route of paths) {
    const response = await request.get(route);
    expect(response.status(), route).toBe(200);
    const html = await response.text();
    const parsed = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const refs = Array.from(
        doc.querySelectorAll(
          "a[href],img[src],script[src],iframe[src],link[rel=stylesheet],link[rel=preload],link[rel=modulepreload]",
        ),
      ).map((el) => ({
        value: el.getAttribute("href") ?? el.getAttribute("src") ?? "",
        tag: el.tagName,
      }));
      return {
        title: doc.title,
        lang: doc.documentElement.lang,
        canonical: doc
          .querySelector("link[rel=canonical]")
          ?.getAttribute("href"),
        robots: doc.querySelector("meta[name=robots]")?.getAttribute("content"),
        ids: Array.from(doc.querySelectorAll("[id]"), (el) => el.id),
        refs,
      };
    }, html);
    expect(parsed.title, route).not.toBe("");
    expect(parsed.lang, route).toBe("ko");
    if (urls.some((url) => url.pathname === route)) {
      expect(
        new URL(parsed.canonical ?? "https://invalid.invalid").href,
        route,
      ).toBe(new URL(route, origin).href);
      expect(parsed.robots?.includes("noindex") ?? false, route).toBe(
        !published,
      );
    }
    fragments.set(route, new Set(parsed.ids));
    for (const ref of parsed.refs) {
      if (!ref.value || ref.value.startsWith("data:")) continue;
      if (ref.value.startsWith("javascript:")) {
        errors.push(route + " javascript URL");
        continue;
      }
      let url: URL;
      try {
        url = new URL(ref.value, new URL(route, origin));
      } catch {
        continue;
      }
      if (url.origin !== origin || !["http:", "https:"].includes(url.protocol))
        continue;
      internal.set(url.pathname, route);
      if (
        ref.tag === "A" &&
        url.hash &&
        !url.pathname.startsWith("/my-cheongyak")
      ) {
        anchors.set(url.pathname + url.hash, route);
      }
    }
  }
  for (const [path, from] of internal) {
    const response = await request.get(path);
    if (!response.ok())
      errors.push(from + " -> " + path + " (" + response.status() + ")");
    await response.dispose();
  }
  for (const [href, from] of anchors) {
    const url = new URL(href, origin);
    const ids = fragments.get(url.pathname);
    if (ids && !ids.has(decodeURIComponent(url.hash.slice(1))))
      errors.push(from + " -> missing anchor " + href);
  }
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(origin + "/sitemap.xml");
  expect(robots).toContain(published ? "Allow: /" : "Disallow: /");
  const rss = await request.get("/rss.xml");
  expect(rss.ok()).toBe(true);
  expect(await rss.text()).toContain(origin + "/blog/");
  expect((await request.get("/pagefind/pagefind.js")).ok()).toBe(true);
  expect((await request.get("/__quality_missing__")).status()).toBe(404);
  console.log(
    "Checked",
    paths.length,
    "pages,",
    internal.size,
    "internal targets,",
    anchors.size,
    "fragment references",
  );
  expect(errors).toEqual([]);
});

test("export contains security policy for sandboxed exercises", async () => {
  const headers = (await readFile("out/_headers", "utf8")).replace(/\r/g, "");
  expect(headers).toContain("X-Content-Type-Options: nosniff");
  expect(headers).toContain("Referrer-Policy: strict-origin-when-cross-origin");
  expect(headers).toContain("X-Frame-Options: DENY");
  for (const prefix of [
    "/learn-media/java-basics/*",
    "/learn-media/java-intermediate-1/*",
  ]) {
    const exercise = headers.split(prefix)[1]?.split("\n\n")[0];
    expect(exercise, prefix).toBeTruthy();
    for (const directive of [
      "default-src 'none'",
      "frame-ancestors 'self'",
      "connect-src 'none'",
      "form-action 'none'",
      "object-src 'none'",
    ]) {
      expect(exercise, `${prefix} ${directive}`).toContain(directive);
    }
  }
});

test("served security headers preserve allowed iframe boundaries", async ({
  request,
}) => {
  for (const route of ["/", "/my-cheongyak/"]) {
    const res = await request.get(route);
    const headers = res.headers();
    expect(headers["content-security-policy"]).toContain("default-src 'self'");
    expect(headers["content-security-policy"]).toContain(
      "frame-ancestors 'none'",
    );
    expect(headers["content-security-policy"]).toContain("object-src 'none'");
    expect(headers["permissions-policy"]).toBe(
      "camera=(), microphone=(), geolocation=()",
    );
    expect(headers["x-frame-options"]).toBe("DENY");
  }
  for (const exercisePath of [
    "/learn-media/java-basics/classes-and-data/07-quiz-blog.html",
    "/learn-media/java-intermediate-1/object-class/09-object-to-string-blog.html",
  ]) {
    const res = await request.get(exercisePath);
    const headers = res.headers();
    expect(headers["content-security-policy"], exercisePath).toContain(
      "default-src 'none'",
    );
    expect(headers["content-security-policy"], exercisePath).toContain(
      "frame-ancestors 'self'",
    );
    expect(headers["content-security-policy"], exercisePath).not.toContain(
      "frame-ancestors 'none'",
    );
    expect(headers["x-frame-options"], exercisePath).toBe("SAMEORIGIN");
  }
});
