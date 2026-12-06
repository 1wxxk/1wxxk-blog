import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { connectArticleToc } from "../src/lib/article-toc-runtime.mjs";

type Handler = (event: Record<string, unknown>) => void;

class FakeElement {
  listeners = new Map<string, Set<Handler>>();
  attributes = new Map<string, string>();
  children: FakeElement[] = [];
  top = 0;
  bottom = 0;
  clientHeight = 200;
  scrollTop = 0;
  scrollHeight = 2000;
  scrollCalls = 0;
  closestMatch: FakeElement | null = null;

  addEventListener(type: string, handler: Handler) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type)!.add(handler);
  }
  removeEventListener(type: string, handler: Handler) {
    this.listeners.get(type)?.delete(handler);
  }
  fire(type: string, event: Record<string, unknown> = {}) {
    for (const handler of this.listeners.get(type) ?? []) handler(event);
  }
  querySelectorAll() {
    return this.children;
  }
  querySelector() {
    return this.children[0] ?? null;
  }
  getAttribute(name: string) {
    return this.attributes.get(name) ?? null;
  }
  setAttribute(name: string, value: string) {
    this.attributes.set(name, value);
  }
  removeAttribute(name: string) {
    this.attributes.delete(name);
  }
  getBoundingClientRect() {
    return { top: this.top, bottom: this.bottom };
  }
  contains(element: FakeElement): boolean {
    return (
      element === this || this.children.some((child) => child.contains(element))
    );
  }
  closest(selector: string) {
    if (selector === "a" && this.getAttribute("href")) return this;
    return this.closestMatch;
  }
  scrollIntoView() {
    this.scrollCalls++;
  }
}

function fixture(t: TestContext) {
  const list = new FakeElement();
  list.top = 100;
  list.bottom = 300;
  const article = new FakeElement();
  const mobile = new FakeElement();
  article.children = [mobile];
  const root = new FakeElement();
  const headings = new Map<string, FakeElement>();
  const links = ["intro", "section", "last"].map((id, index) => {
    const heading = new FakeElement();
    heading.top = 100 + index * 400;
    headings.set(id, heading);
    const link = new FakeElement();
    link.setAttribute("href", "#" + id);
    link.top = 100 + index * 110;
    link.bottom = link.top + 30;
    return link;
  });
  const missing = new FakeElement();
  missing.setAttribute("href", "#missing");
  list.children = [...links, missing, new FakeElement()];
  const timers = new Map<number, () => void>();
  const frames = new Map<number, () => void>();
  let sequence = 0;
  const win = Object.assign(new FakeElement(), {
    location: { pathname: "/article", hash: "" },
    scrollY: 0,
    innerHeight: 600,
    setTimeout(callback: () => void) {
      timers.set(++sequence, callback);
      return sequence;
    },
    clearTimeout(id: number) {
      timers.delete(id);
    },
  });
  const observers: Observer[] = [];
  class Observer {
    disconnected = false;
    observed: FakeElement[] = [];
    constructor(readonly callback: () => void) {
      observers.push(this);
    }
    observe(element: FakeElement) {
      this.observed.push(element);
    }
    disconnect() {
      this.disconnected = true;
    }
  }
  let padding = "100px";
  const globals = {
    window: win,
    document: {
      documentElement: root,
      getElementById: (id: string) => headings.get(id) ?? null,
    },
    Element: FakeElement,
    Node: FakeElement,
    innerHeight: win.innerHeight,
    getComputedStyle: () => ({
      scrollPaddingTop: padding,
      scrollMarginTop: "0px",
    }),
    requestAnimationFrame: (callback: () => void) => {
      frames.set(++sequence, callback);
      return sequence;
    },
    cancelAnimationFrame: (id: number) => frames.delete(id),
    ResizeObserver: Observer,
  };
  const restore: (() => void)[] = [];
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, {
      configurable: true,
      writable: true,
      value,
    });
    restore.push(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else Reflect.deleteProperty(globalThis, key);
    });
  }
  const disconnect = connectArticleToc(
    list as unknown as HTMLElement,
    article as unknown as HTMLElement,
  );
  t.after(() => {
    disconnect();
    restore.reverse().forEach((undo) => undo());
  });
  function flush(queue: Map<number, () => void>) {
    for (const [id, callback] of [...queue]) {
      queue.delete(id);
      callback();
    }
  }
  function active() {
    return links
      .find((link) => link.getAttribute("aria-current") === "location")
      ?.getAttribute("href");
  }
  function setScroll(y: number) {
    win.scrollY = y;
    headings.forEach((heading, id) => {
      heading.top = 100 + ["intro", "section", "last"].indexOf(id) * 400 - y;
    });
    win.fire("scroll");
    flush(frames);
  }
  return {
    list,
    mobile,
    links,
    headings,
    win,
    timers,
    frames,
    observers,
    disconnect,
    active,
    setScroll,
    flush,
    setPadding: (value: string) => {
      padding = value;
    },
  };
}

test("TOC follows scrolling in both directions, reveals the active link and cleans up", (t) => {
  const f = fixture(t);
  f.flush(f.frames);
  assert.equal(f.active(), "#intro");
  f.setScroll(420);
  assert.equal(f.active(), "#section");
  f.setScroll(850);
  assert.equal(f.active(), "#last");
  assert.equal(f.list.scrollTop, 50);
  f.setScroll(0);
  assert.equal(f.active(), "#intro");
  f.setPadding("auto");
  f.setScroll(1400);
  assert.equal(f.active(), "#last");
  f.observers[1].callback();
  f.disconnect();
  assert.ok(f.observers.every((observer) => observer.disconnected));
  assert.ok(
    [...f.win.listeners.values()].every((handlers) => handlers.size === 0),
  );
  assert.ok(
    [...f.list.listeners.values()].every((handlers) => handlers.size === 0),
  );
  assert.equal(f.frames.size, 0);
  assert.equal(f.timers.size, 0);
});

test("TOC preserves explicit anchor while scrolling, then resumes following manual input", (t) => {
  const f = fixture(t);
  f.flush(f.frames);
  f.list.fire("click", { target: f.links[2], button: 0 });
  assert.equal(f.active(), "#last");
  f.win.location.hash = "#last";
  f.win.fire("hashchange");
  f.setScroll(420);
  assert.equal(f.active(), "#last");
  f.flush(f.timers);
  assert.equal(f.headings.get("last")!.scrollCalls, 1);
  f.win.fire("wheel", { target: f.links[2] });
  f.flush(f.frames);
  assert.equal(f.active(), "#last");
  f.win.fire("wheel", { target: new FakeElement() });
  f.flush(f.frames);
  assert.equal(f.active(), "#section");
  f.list.fire("click", { target: f.links[0], button: 0, ctrlKey: true });
  assert.equal(f.active(), "#section");
  f.win.location.hash = "#intro";
  f.win.fire("hashchange");
  assert.equal(f.active(), "#intro");
  f.observers[0].callback();
  f.flush(f.timers);
  f.setScroll(430);
  assert.equal(f.active(), "#section");
});

test("mobile anchor selection ignores unrelated keyboard input and handles invalid fragments", (t) => {
  const f = fixture(t);
  f.flush(f.frames);
  const mobileLink = new FakeElement();
  mobileLink.setAttribute("href", "#last");
  f.mobile.children = [mobileLink];
  f.mobile.fire("click", { target: mobileLink, button: 0 });
  assert.equal(f.active(), "#last");
  f.win.fire("keydown", { key: "a" });
  f.flush(f.frames);
  assert.equal(f.active(), "#last");
  const input = new FakeElement();
  input.closestMatch = input;
  f.win.fire("keydown", { key: "ArrowDown", target: input });
  f.flush(f.frames);
  assert.equal(f.active(), "#last");
  f.win.fire("keydown", { key: "ArrowDown" });
  f.flush(f.frames);
  assert.equal(f.active(), "#intro");
  f.win.location.hash = "#%invalid";
  f.win.fire("hashchange");
  f.flush(f.frames);
  assert.equal(f.active(), "#intro");
  f.win.location.pathname = "/other";
  f.win.location.hash = "#last";
  f.win.fire("hashchange");
  assert.equal(f.active(), "#intro");
});

test("TOC ignores modified clicks and keyboard shortcuts without losing the anchor", (t) => {
  const f = fixture(t);
  f.flush(f.frames);
  f.list.fire("click", { target: f.links[2], button: 0 });
  for (const event of [
    { defaultPrevented: true, button: 0 },
    { button: 1 },
    { button: 0, metaKey: true },
    { button: 0, shiftKey: true },
    { button: 0, altKey: true },
  ]) {
    f.list.fire("click", { target: f.links[0], ...event });
    assert.equal(f.active(), "#last");
  }
  for (const event of [
    { defaultPrevented: true },
    { ctrlKey: true },
    { metaKey: true },
    { altKey: true },
  ]) {
    f.win.fire("keydown", { key: "ArrowDown", ...event });
    f.flush(f.frames);
    assert.equal(f.active(), "#last");
  }
  const button = new FakeElement();
  button.closest = (selector) => (selector.includes("button") ? button : null);
  f.win.fire("keydown", { key: " ", target: button });
  f.flush(f.frames);
  assert.equal(f.active(), "#last");
  f.win.fire("keydown", { key: " ", target: new FakeElement() });
  f.flush(f.frames);
  assert.equal(f.active(), "#intro");
});
