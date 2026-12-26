import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SiteFooter } from "../src/components/site-footer.mjs";
import { site, navigation } from "../src/config/site";

test("shared footer exposes the same Explore, Topics and General destinations", () => {
  const html = renderToStaticMarkup(
    createElement(SiteFooter, {
      name: site.name,
      profile: site.profile,
      navigation,
    }),
  );
  for (const label of ["Explore", "Topics", "General"])
    assert.ok(html.includes(`aria-label="${label}"`));
  for (const href of [
    "/",
    "/blog",
    "/learn",
    "/lab",
    "/projects",
    "/about",
    "/rss.xml",
    "/learn#java",
    "/learn#spring-web",
    "/learn#database",
    "/learn#jpa",
    "/learn#advanced",
  ])
    assert.ok(html.includes(`href="${href}"`), href);
  assert.ok(html.includes('href="https://github.com/1wxxk"'));
  assert.ok(!html.includes('href="mailto:"'));
});

test("private preview routes internal footer links through the local public site", () => {
  const origin = "http://127.0.0.1:3110";
  const html = renderToStaticMarkup(
    createElement(SiteFooter, {
      name: site.name,
      profile: site.profile,
      navigation,
      resolveHref: (href) => new URL(href, origin).href,
    }),
  );
  assert.ok(html.includes(`href="${origin}/learn#java"`));
  assert.ok(html.includes(`href="${origin}/rss.xml"`));
  assert.ok(html.includes('href="https://github.com/1wxxk"'));
});
