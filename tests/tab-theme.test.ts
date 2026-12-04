import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { tabThemeBootstrap } from "../src/lib/tab-theme-bootstrap";

test("the standalone portal uses the same bootstrap as the blog", () => {
  const html = readFileSync("public/my-cheongyak/index.html", "utf8");
  const script = html.match(/<script>\s*([\s\S]*?)<\/script>/)?.[1];
  assert.equal(
    script
      ?.trim()
      .split("\n")
      .map((line) => line.trim())
      .join("\n"),
    tabThemeBootstrap
      .split("\n")
      .map((line) => line.trim())
      .join("\n"),
  );
});

function storage(values = new Map<string, string>()) {
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
}
function openTab(
  localStorage: ReturnType<typeof storage>,
  sessionStorage = storage(),
) {
  const classes = new Set<string>();
  const media = { matches: false, addEventListener() {} };
  const root = {
    classList: {
      toggle(name: string, on: boolean) {
        if (on) classes.add(name);
        else classes.delete(name);
      },
    },
    style: { colorScheme: "" },
    dataset: { themeMode: "" },
  };
  const listeners = new Map<string, () => void>();
  const window = {
    localStorage,
    sessionStorage,
    matchMedia: () => media,
    dispatchEvent() {},
    addEventListener(name: string, fn: () => void) {
      listeners.set(name, fn);
    },
    __tabTheme: undefined as
      undefined | { get(): string; set(v: string): void; resolved(): string },
  };
  runInNewContext(tabThemeBootstrap, {
    window,
    document: { documentElement: root },
    location: { protocol: "https:" },
    Event,
  });
  return { theme: window.__tabTheme!, root, sessionStorage, listeners };
}

test("tabs isolate active theme and share only the default for new tabs", () => {
  const shared = storage();
  const a = openTab(shared);
  const b = openTab(shared);
  a.theme.set("dark");
  assert.equal(a.theme.resolved(), "dark");
  assert.equal(b.theme.resolved(), "light");
  const c = openTab(shared);
  assert.equal(c.theme.resolved(), "dark");
  b.theme.set("light");
  assert.equal(a.theme.resolved(), "dark");
  assert.equal(openTab(shared, a.sessionStorage).theme.resolved(), "dark");
  assert.equal(openTab(shared).theme.resolved(), "light");
  a.listeners.get("pageshow")?.();
  assert.equal(a.root.style.colorScheme, "dark");
});
