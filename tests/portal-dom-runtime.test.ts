import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
import {
  applyReadableGlossary,
  bindApiFlows,
  bindCheongyakPrimerControls,
  bindSourceDiagrams,
  mountFixedDiagram,
  mountVisualWidget,
} from "../public/my-cheongyak/modules/dom-diagrams.js";
import { compileGlossaryIndex } from "../public/my-cheongyak/modules/search-glossary.js";

type Listener = (event: Record<string, unknown>) => void;

class MiniNode {
  nodeType: number;
  tagName: string;
  nodeValue: string | null;
  parentElement: MiniNode | null = null;
  children: MiniNode[] = [];
  attrs = new Map<string, string>();
  dataset: Record<string, string> = {};
  listeners = new Map<string, Listener[]>();
  classes = new Set<string>();
  hidden = false;
  disabled = false;
  type = "";
  title = "";
  value = "";
  cellIndex = 0;
  style: Record<string, unknown> & { setProperty(k: string, v: string): void } =
    {
      setProperty(k: string, v: string) {
        this[k] = v;
      },
    };

  constructor(tagName: string, nodeType = 1, nodeValue: string | null = null) {
    this.tagName = tagName.toUpperCase();
    this.nodeType = nodeType;
    this.nodeValue = nodeValue;
  }

  get className() {
    return [...this.classes].join(" ");
  }
  set className(val: string) {
    this.classes = new Set(
      String(val || "")
        .split(/\s+/)
        .filter(Boolean),
    );
  }

  classList = {
    add: (...names: string[]) => names.forEach((n) => this.classes.add(n)),
    toggle: (name: string, force?: boolean) => {
      const next =
        force === undefined ? !this.classes.has(name) : Boolean(force);
      if (next) this.classes.add(name);
      else this.classes.delete(name);
      return next;
    },
    contains: (name: string) => this.classes.has(name),
  };

  get textContent(): string {
    if (this.nodeType === 3) return this.nodeValue || "";
    return this.children.map((c) => c.textContent).join("");
  }
  set textContent(val: string) {
    this.children = val
      ? [this.attachChild(new MiniNode("#text", 3, String(val)))]
      : [];
  }

  private _rawHtml = "";
  get innerHTML() {
    return this._rawHtml || this.textContent;
  }
  set innerHTML(html: string) {
    this._rawHtml = html;
    this.children = parseMiniHtmlChildren(html, this);
  }

  private attachChild(child: MiniNode): MiniNode {
    if (child.tagName === "#FRAGMENT") {
      for (const grand of [...child.children]) this.attachChild(grand);
      return child;
    }
    child.parentElement = this;
    return child;
  }

  append(...nodes: (MiniNode | string)[]) {
    for (const item of nodes) {
      const node =
        typeof item === "string" ? new MiniNode("#text", 3, item) : item;
      if (node.tagName === "#FRAGMENT") {
        for (const grand of [...node.children]) {
          grand.parentElement = this;
          this.children.push(grand);
        }
      } else {
        node.parentElement = this;
        this.children.push(node);
      }
    }
  }

  prepend(...nodes: MiniNode[]) {
    for (const node of [...nodes].reverse()) {
      node.parentElement = this;
      this.children.unshift(node);
    }
  }

  before(node: MiniNode) {
    if (!this.parentElement) return;
    const idx = this.parentElement.children.indexOf(this);
    node.parentElement = this.parentElement;
    if (idx >= 0) this.parentElement.children.splice(idx, 0, node);
  }

  replaceWith(node: MiniNode) {
    if (!this.parentElement) return;
    const parent = this.parentElement;
    const idx = parent.children.indexOf(this);
    if (idx < 0) return;
    if (node.tagName === "#FRAGMENT") {
      for (const c of node.children) c.parentElement = parent;
      parent.children.splice(idx, 1, ...node.children);
    } else {
      node.parentElement = parent;
      parent.children.splice(idx, 1, node);
    }
  }

  replaceChildren(...nodes: MiniNode[]) {
    this.children = [];
    this.append(...nodes);
  }

  remove() {
    if (!this.parentElement) return;
    const idx = this.parentElement.children.indexOf(this);
    if (idx >= 0) this.parentElement.children.splice(idx, 1);
    this.parentElement = null;
  }

  cloneNode(deep = false): MiniNode {
    const copy = new MiniNode(this.tagName, this.nodeType, this.nodeValue);
    copy.classes = new Set(this.classes);
    copy.attrs = new Map(this.attrs);
    copy.dataset = { ...this.dataset };
    copy.value = this.value;
    if (deep) {
      for (const c of this.children) copy.append(c.cloneNode(true));
    }
    return copy;
  }

  setAttribute(k: string, v: string) {
    this.attrs.set(k, String(v));
    if (k.startsWith("data-")) {
      const camel = k
        .slice(5)
        .replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
      this.dataset[camel] = String(v);
    }
  }
  getAttribute(k: string) {
    return this.attrs.get(k) ?? null;
  }

  addEventListener(type: string, fn: Listener) {
    const arr = this.listeners.get(type) || [];
    arr.push(fn);
    this.listeners.set(type, arr);
  }

  trigger(type: string, extra: Record<string, unknown> = {}) {
    const ev = { target: this, currentTarget: this, ...extra };
    for (const fn of [...(this.listeners.get(type) || [])]) fn(ev);
  }

  focus() {}
  showModal() {
    this.setAttribute("open", "");
  }
  close() {
    this.attrs.delete("open");
    this.trigger("close");
  }

  matchesSelector(singleSel: string): boolean {
    if (this.nodeType !== 1) return false;
    const sel = singleSel.trim();
    if (!sel) return false;
    const idMatch = sel.match(/^#([A-Za-z0-9_-]+)$/);
    if (idMatch) return this.attrs.get("id") === idMatch[1];
    if (sel.startsWith(".")) {
      const [clsPart, attrPart] = sel.slice(1).split("[");
      if (clsPart && !this.classes.has(clsPart)) return false;
      if (attrPart) return this.matchesAttr("[" + attrPart);
      return true;
    }
    if (sel.startsWith("[")) return this.matchesAttr(sel);
    const [tagPart, rest] = sel.split(/(?=[.[])/);
    if (tagPart && this.tagName !== tagPart.toUpperCase()) return false;
    return rest ? this.matchesSelector(rest) : true;
  }

  private matchesAttr(attrExpr: string): boolean {
    const m = attrExpr.match(
      /^\[([A-Za-z0-9_-]+)(?:=["']?([^"'\]]+)["']?)?\]$/,
    );
    if (!m) return false;
    const key = m[1];
    const expected = m[2];
    let actual = this.attrs.get(key);
    if (actual === undefined && key.startsWith("data-")) {
      const camel = key
        .slice(5)
        .replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
      actual = this.dataset[camel];
    }
    if (actual === undefined) return false;
    return expected === undefined ? true : actual === expected;
  }

  matchesAny(selectorList: string): boolean {
    return selectorList.split(",").some((s) => this.matchesSelector(s));
  }

  closest(selectorList: string): MiniNode | null {
    if (this.matchesAny(selectorList)) return this;
    return this.parentElement ? this.parentElement.closest(selectorList) : null;
  }

  querySelectorAll(selectorList: string): MiniNode[] {
    const out: MiniNode[] = [];
    const walk = (n: MiniNode) => {
      for (const c of n.children) {
        if (c.nodeType === 1 && c.matchesAny(selectorList)) out.push(c);
        walk(c);
      }
    };
    walk(this);
    return out;
  }

  querySelector(selectorList: string): MiniNode | null {
    return this.querySelectorAll(selectorList)[0] ?? null;
  }
}

function parseMiniHtmlChildren(html: string, parent: MiniNode): MiniNode[] {
  const controls: MiniNode[] = [];
  const tagRe = /<(button|select)\b([^>]*)>/gi;
  for (const m of html.matchAll(tagRe)) {
    const el = new MiniNode(m[1]);
    const attrStr = m[2];
    for (const am of attrStr.matchAll(/([A-Za-z0-9_-]+)(?:="([^"]*)")?/g)) {
      el.setAttribute(am[1], am[2] ?? "");
      if (am[1] === "class") el.className = am[2] ?? "";
      if (am[1] === "value") el.value = am[2] ?? "";
    }
    el.parentElement = parent;
    controls.push(el);
  }
  return controls;
}

function installMiniDom() {
  const body = new MiniNode("body");
  const idMap = new Map<string, MiniNode>();
  const registerById = (id: string, tag = "div", value = "") => {
    const el = new MiniNode(tag);
    el.setAttribute("id", id);
    el.value = value;
    body.append(el);
    idMap.set(id, el);
    return el;
  };

  (globalThis as Record<string, unknown>).NodeFilter = { SHOW_TEXT: 4 };
  (globalThis as Record<string, unknown>).document = {
    body,
    createElement: (tag: string) => new MiniNode(tag),
    createElementNS: (_ns: string, tag: string) => new MiniNode(tag),
    createDocumentFragment: () => new MiniNode("#FRAGMENT", 11),
    createTextNode: (txt: string) => new MiniNode("#text", 3, txt),
    getElementById: (id: string) =>
      idMap.get(id) || body.querySelector(`#${id}`),
    createTreeWalker: (root: MiniNode) => {
      const texts: MiniNode[] = [];
      const collect = (n: MiniNode) => {
        for (const c of n.children) {
          if (c.nodeType === 3) texts.push(c);
          else collect(c);
        }
      };
      collect(root);
      let idx = 0;
      return {
        nextNode: () => (idx < texts.length ? texts[idx++] : null),
      };
    },
  };

  vm.runInThisContext(
    fs.readFileSync("public/my-cheongyak/d3-hierarchy.min.js", "utf8"),
  );
  return { body, registerById };
}

test("dom-diagrams mounts fixed diagrams, source SVG inspectors, API flows, glossary terms, primer, and visual widgets", () => {
  const { body, registerById } = installMiniDom();
  const glossaryIdx = compileGlossaryIndex([
    { id: "g-rent", term: "임대", aliases: ["임대"], simple: "빌려 사는 방식" },
    { id: "g-200", term: "200", aliases: ["200"], simple: "성공" },
  ]);

  // 1. mountFixedDiagram (D3 housing tree + row-based supply/system + readable glossary wrapper)
  const readableWrap = new MiniNode("div");
  readableWrap.className = "readable-document";
  const housingHost = new MiniNode("div");
  readableWrap.append(housingHost);
  body.append(readableWrap);

  mountFixedDiagram(housingHost, "unknown-kind", glossaryIdx);
  assert.equal(housingHost.children.length, 0);

  mountFixedDiagram(housingHost, "housing", glossaryIdx);
  const rentBtn = housingHost.querySelector("[data-fixed-node=rent]");
  assert.ok(rentBtn);
  rentBtn.trigger("click");
  assert.equal(rentBtn.getAttribute("aria-pressed"), "true");

  const systemHost = new MiniNode("div");
  readableWrap.append(systemHost);
  mountFixedDiagram(systemHost, "system", glossaryIdx);
  assert.ok(systemHost.querySelector(".fixed-chain-arrow"));

  // 2. bindSourceDiagrams (interactive stage, sequence prev/next, collapse toggle, modal dialog)
  const figure = new MiniNode("figure");
  figure.className = "source-diagram";
  figure.setAttribute("data-diagram-id", "b790d3178e49e33d");
  const caption = new MiniNode("figcaption");
  caption.textContent = "시스템 구조";
  const scroll = new MiniNode("div");
  scroll.className = "diagram-scroll";
  const imgL = new MiniNode("img");
  imgL.className = "diagram-light";
  imgL.setAttribute("width", "900");
  const imgD = new MiniNode("img");
  imgD.className = "diagram-dark";
  imgD.setAttribute("width", "900");
  scroll.append(imgL, imgD);
  figure.append(caption, scroll);
  readableWrap.append(figure);

  const mockPortalData = {
    backendFacts: {
      database: {
        tables: [
          {
            name: "announcement",
            definedIn: "V1",
            columns: [
              { name: "id", type: "BIGINT", primaryKey: true, notNull: true },
            ],
            constraints: ["PK"],
          },
          {
            name: "guest_draft",
            definedIn: "V1",
            columns: [
              { name: "id", type: "BIGINT", primaryKey: true, notNull: true },
            ],
            constraints: [],
          },
        ],
        indexes: [
          { name: "idx_1", table: "guest_draft", columns: "expires_at" },
        ],
        entityMappings: [
          {
            tableName: "announcement",
            entityName: "Announcement",
            unmappedColumns: [],
          },
        ],
      },
    },
    diagramInteractions: {
      b790d3178e49e33d: {
        title: "전체 구조",
        nodes: [
          {
            id: "n1",
            label: "공고 모듈",
            description: "임대 및 분양 처리",
            kind: "message",
          },
          {
            id: "n2",
            label: "DB 저장소",
            description: "테이블 보관",
            kind: "message",
          },
        ],
        variants: {
          light: {
            rects: [
              { id: "n1", box: [10, 10, 100, 50] },
              { id: "n2", box: [200, 10, 100, 50] },
            ],
            edges: [
              {
                from: "n1",
                to: "n2",
                points: [
                  [10, 10],
                  [200, 10],
                ],
              },
            ],
          },
          dark: {
            rects: [{ id: "n1", box: [10, 10, 100, 50] }],
            edges: [],
          },
        },
      },
    },
  };

  bindSourceDiagrams(readableWrap, mockPortalData, glossaryIdx);
  const hitBtn = figure.querySelector("[data-diagram-node=n1]");
  assert.ok(hitBtn);
  hitBtn.trigger("click");
  const allBtns = figure.querySelectorAll("button");
  const nextBtn = allBtns.find(
    (b) => b.getAttribute("aria-label") === "다음 동작",
  );
  const prevBtn = allBtns.find(
    (b) => b.getAttribute("aria-label") === "이전 동작",
  );
  nextBtn?.trigger("click");
  prevBtn?.trigger("click");
  const selectEl = figure.querySelector(".diagram-select");
  if (selectEl) {
    selectEl.value = "";
    selectEl.trigger("change");
  }
  const collapseBtn = allBtns.find((b) => b.textContent === "상세 구조 접기");
  collapseBtn?.trigger("click");
  assert.equal(scroll.hidden, true);
  collapseBtn?.trigger("click");
  assert.equal(scroll.hidden, false);

  const enlargeBtn = figure.querySelector(".diagram-enlarge");
  enlargeBtn?.trigger("click");
  const dialog = body.querySelector(".diagram-dialog");
  assert.ok(dialog);
  dialog.querySelector("button")?.trigger("click");

  // 3. bindApiFlows
  const flowWrap = new MiniNode("section");
  flowWrap.setAttribute("data-api-flow", "op-test");
  const step0 = new MiniNode("button");
  step0.className = "api-flow-step";
  step0.dataset.desc = "1단계";
  const step1 = new MiniNode("button");
  step1.className = "api-flow-step";
  step1.dataset.desc = "2단계";
  const flowDetail = new MiniNode("p");
  flowDetail.className = "api-flow-detail";
  const fPrev = new MiniNode("button");
  fPrev.setAttribute("data-prev", "");
  const fNext = new MiniNode("button");
  fNext.setAttribute("data-next", "");
  flowWrap.append(step0, step1, flowDetail, fPrev, fNext);
  bindApiFlows(readableWrap);
  readableWrap.append(flowWrap);
  bindApiFlows(readableWrap);
  fNext.trigger("click");
  assert.equal(flowDetail.textContent, "2단계");
  fPrev.trigger("click");
  step1.trigger("click");
  assert.equal(step1.getAttribute("aria-pressed"), "true");

  // 4. applyReadableGlossary
  const prose = new MiniNode("div");
  const p = new MiniNode("p");
  p.textContent = "임대 공고 조회";
  prose.append(p);
  applyReadableGlossary(prose, glossaryIdx);
  assert.ok(prose.querySelector(".readable-term"));

  // 5. bindCheongyakPrimerControls
  const regSel = registerById("cg-region", "select", "gyeonggi");
  const yrSel = registerById("cg-years", "select", "short");
  const resOut = registerById("cg-residence-result");
  registerById("cg-priority-result");
  registerById("cg-case-explanation");
  registerById("cg-price", "input", "80000");
  const loanIn = registerById("cg-loan", "input", "10");
  registerById("cg-deposit", "input", "10");
  registerById("cg-rate", "input", "4.0");
  registerById("cg-price-label");
  registerById("cg-loan-label");
  registerById("cg-deposit-label");
  registerById("cg-rate-label");
  registerById("cg-loan-result");
  registerById("cg-own-result");
  registerById("cg-deposit-result");
  registerById("cg-add-result");
  registerById("cg-interest-result");
  const loanBar = registerById("cg-loan-bar");
  registerById("cg-own-bar");

  bindCheongyakPrimerControls();
  assert.equal(resOut.textContent, "조건 충족");
  assert.equal(loanBar.textContent, "");
  regSel.value = "seoul";
  yrSel.value = "long";
  regSel.trigger("change");
  loanIn.value = "60";
  loanIn.trigger("input");
  assert.equal(loanBar.textContent, "대출 60%");

  // 6. mountVisualWidget across all 6 visual widget IDs
  for (const vid of [
    "erd-explorer",
    "api-sim",
    "eligibility-sim",
    "seq-player",
    "arch-diagram",
    "doc-graph",
  ]) {
    const box = new MiniNode("div");
    mountVisualWidget(box, vid, mockPortalData);
    if (vid === "api-sim") {
      box.querySelector("#asim-ann-id")?.trigger("change");
      const opSel = box.querySelector("#asim-op");
      if (opSel) {
        opSel.value = "listAnnouncements";
        opSel.trigger("change");
      }
      box.querySelector("#asim-region")?.trigger("change");
      box.querySelector("#asim-size")?.trigger("change");
      const opSel2 = box.querySelector("#asim-op");
      if (opSel2) {
        opSel2.value = "createGuestDraft";
        opSel2.trigger("change");
      }
      box.querySelector("#asim-origin")?.trigger("change");
      box.querySelector("#asim-cookie")?.trigger("change");
      box.querySelector("#asim-body")?.trigger("change");
    }
    for (const ctrl of box.querySelectorAll("button, select")) {
      if (ctrl.tagName === "SELECT") {
        ctrl.trigger("change");
      } else {
        ctrl.trigger("click");
      }
    }
    assert.ok(box.innerHTML.length > 50);
  }
});
