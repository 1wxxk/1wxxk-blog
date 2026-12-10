import DOMPurify from "dompurify";
import {
  applyReadableGlossary,
  bindApiFlows,
  bindCheongyakPrimerControls,
  bindSourceDiagrams,
  mountFixedDiagram,
  mountVisualWidget,
} from "./modules/dom-diagrams.js";
import { createIssueLoader } from "./modules/issues-data.js";
import { buildCodeHref, buildDocHref, parseRoute } from "./modules/router.js";
import { compileGlossaryIndex, searchPortal } from "./modules/search-glossary.js";
import { renderSearchBody } from "./modules/search-ui.js";
import { createPortalStore } from "./modules/state.js";
import { esc, ICONS } from "./modules/ui-helpers.js";
import { renderCodeStudioView } from "./modules/views-code.js";
import {
  renderCatalogItemsHtml,
  renderCatalogView,
  withMineScope,
  renderCheongyakView,
  renderDocDetailView,
  renderGlossaryItemsHtml,
  renderGlossaryView,
} from "./modules/views-docs.js";
import {
  renderFeatureDetailView,
  renderFeaturesListView,
} from "./modules/views-features.js";
import {
  renderBranchValidatorResult,
  renderHomeView,
  renderPortalFrame,
  renderSearchModalHtml,
  renderStartView,
} from "./modules/views-home-start.js";
import { renderDecisionDetailView, renderDecisionsListView } from "./modules/views-decisions.js";
import { renderIssueDetailView, renderIssuesOverviewView } from "./modules/views-issues.js";
import { renderVisualsLabView } from "./modules/visuals.js";

const DATA = globalThis.__PORTAL_DATA__ || { documents: [], features: [], glossary: [] };
const store = createPortalStore(globalThis.localStorage);
const glossaryIndex = compileGlossaryIndex(DATA.glossary || []);
const docChunkCache = new Map();
const issueLoader = createIssueLoader();
let issuesCtxCache = null;

const uiState = {
  mobileMenuOpen: false,
  searchOpen: false,
  searchQuery: "",
  searchKind: "전체",
  activeVisualTool: "all",
  catalogFilters: { imp: "전체", cat: "전체", q: "", mine: false },
  glossaryQuery: "",
  branchDraft: { type: "feature", domain: "공고", issue: "61", slug: "announcement-list" },
};

let themeBusy = false;
let cleanupToc = null;
let renderSeq = 0;
let preserveScrollOnce = false;
let restoreFocusSelector = "";
let searchOpenerEl = null;
let activePopover = null;
let activePopoverAnchor = null;
let popoverRaf = 0;

// Document chunks are generated from another team's repository. The build
// already escapes them and `portal:verify` rejects script-capable markup;
// DOMPurify keeps a tampered or mis-generated chunk inert on this origin.
// External links carry target="_blank" together with rel="noopener noreferrer".
const CHUNK_SANITIZE_CONFIG = { ADD_ATTR: ["target"], FORBID_TAGS: ["form"] };

function sanitizeChunkHtml(html) {
  return DOMPurify.sanitize(typeof html === "string" ? html : "", CHUNK_SANITIZE_CONFIG);
}

async function ensureDocChunkLoaded(docId) {
  if (docChunkCache.has(docId)) return docChunkCache.get(docId);
  try {
    const res = await fetch(`./data/docs/${encodeURIComponent(docId)}.json`);
    if (!res.ok) return null;
    const raw = await res.json();
    const json = {
      id: String(raw?.id ?? docId),
      easyHtml: sanitizeChunkHtml(raw?.easyHtml),
      originalHtml: sanitizeChunkHtml(raw?.originalHtml),
    };
    docChunkCache.set(docId, json);
    return json;
  } catch {
    return null;
  }
}

function togglePortalTheme(event) {
  if (themeBusy) return;
  const root = document.documentElement;
  const next = root.classList.contains("dark") ? "light" : "dark";
  const applyNext = () => {
    globalThis.__tabTheme?.set(next);
    store.update((prev) => ({ ...prev, theme: next }));
  };
  const reduced = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) {
    applyNext();
    return;
  }
  const rect = event.currentTarget.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const maxR = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
  root.style.setProperty("--theme-transition-x", `${cx}px`);
  root.style.setProperty("--theme-transition-y", `${cy}px`);
  root.style.setProperty("--theme-transition-radius", `${maxR}px`);
  root.dataset.themeTransition = next;
  themeBusy = true;
  document
    .startViewTransition(applyNext)
    .finished.finally(() => {
      themeBusy = false;
      delete root.dataset.themeTransition;
      root.style.removeProperty("--theme-transition-x");
      root.style.removeProperty("--theme-transition-y");
      root.style.removeProperty("--theme-transition-radius");
    })
    .catch(() => {});
}

function closeGlossaryPopover(restoreFocus = false) {
  if (popoverRaf) cancelAnimationFrame(popoverRaf);
  popoverRaf = 0;
  const prevAnchor = activePopoverAnchor;
  activePopover?.remove();
  activePopover = null;
  activePopoverAnchor = null;
  if (restoreFocus && prevAnchor?.isConnected) {
    prevAnchor.focus({ preventScroll: true });
  }
}

function clampPopoverPosition() {
  if (!activePopover || !activePopoverAnchor) return;
  if (!activePopoverAnchor.isConnected) {
    closeGlossaryPopover(false);
    return;
  }
  const rect = activePopoverAnchor.getBoundingClientRect();
  const margin = 14;
  const gap = 8;
  const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom || 0;
  const topBound = Math.max(margin, headerBottom);
  const bottomBound = innerHeight - margin;
  if (rect.bottom <= topBound || rect.top >= bottomBound) {
    activePopover.style.visibility = "hidden";
    return;
  }
  activePopover.style.visibility = "visible";
  const spaceBelow = Math.max(0, bottomBound - rect.bottom - gap);
  const spaceAbove = Math.max(0, rect.top - topBound - gap);
  const naturalH = activePopover.scrollHeight + activePopover.offsetHeight - activePopover.clientHeight;
  const below = naturalH <= spaceBelow || spaceBelow >= spaceAbove;
  activePopover.style.maxHeight = `${Math.max(120, below ? spaceBelow : spaceAbove)}px`;
  const popRect = activePopover.getBoundingClientRect();
  const top = below ? rect.bottom + gap : Math.max(topBound, rect.top - gap - popRect.height);
  const left = Math.min(Math.max(margin, rect.left), Math.max(margin, innerWidth - popRect.width - margin));
  activePopover.style.top = `${top}px`;
  activePopover.style.left = `${left}px`;
}

function openGlossaryPopover(termId, buttonEl) {
  closeGlossaryPopover(false);
  const item = (DATA.glossary || []).find((g) => g.id === termId);
  if (!item) return;

  const pop = document.createElement("div");
  pop.className = "glossary-popover";
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", `${item.term} 용어 설명`);
  const sourceHtml = item.sourceDocId
    ? `<div class="popover-foot"><a class="text-link" href="${buildDocHref(item.sourceDocId, "original", item.sourceAnchor || null)}">원본 출처 보기 ${ICONS.arrowRight}</a></div>`
    : "";
  pop.innerHTML = [
    '<div class="glossary-popover-head"><div>',
    `<div class="glossary-popover-title">${esc(item.term)}</div>`,
    item.en ? `<div class="glossary-popover-en">${esc(item.en)}</div>` : "",
    "</div>",
    `<button type="button" class="icon-btn" data-close-pop aria-label="용어 설명 닫기">${ICONS.close}</button>`,
    "</div>",
    `<p>${esc(item.simple || "")}</p>`,
    item.example ? `<div class="glossary-popover-example"><strong>예시:</strong> ${esc(item.example)}</div>` : "",
    sourceHtml,
  ].join("");

  (buttonEl.closest("dialog[open]") || document.body).append(pop);
  activePopover = pop;
  activePopoverAnchor = buttonEl;
  clampPopoverPosition();
  const closeBtn = pop.querySelector("[data-close-pop]");
  closeBtn?.focus({ preventScroll: true });
  closeBtn?.addEventListener("click", () => closeGlossaryPopover(true));
}

function connectPortalToc(initialAnchor) {
  const desktopNav = document.querySelector(".doc-toc-list");
  const contentRoot =
    document.getElementById("original-prose") ||
    document.querySelector(".doc-main .plain-prose") ||
    document.querySelector(".cg");
  if (!desktopNav || !contentRoot) return null;

  const allTocLinks = [...document.querySelectorAll("[data-toc-target]")];
  const entries = [...desktopNav.querySelectorAll("[data-toc-target]")]
    .map((a) => ({ id: a.dataset.tocTarget, el: document.getElementById(a.dataset.tocTarget), link: a }))
    .filter((x) => Boolean(x.el));
  if (!entries.length) return null;

  let pinnedId = initialAnchor || null;
  let pinnedY = null;
  let pinTimer = 0;
  let rafId = 0;

  const highlight = (activeId) => {
    for (const link of allTocLinks) {
      if (link.dataset.tocTarget === activeId) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    const activeLink = entries.find((e) => e.id === activeId)?.link;
    if (activeLink && desktopNav.clientHeight) {
      const box = desktopNav.getBoundingClientRect();
      const item = activeLink.getBoundingClientRect();
      if (item.top < box.top) desktopNav.scrollTop += item.top - box.top;
      else if (item.bottom > box.bottom) desktopNav.scrollTop += item.bottom - box.bottom;
    }
  };

  const computeCurrent = () => {
    rafId = 0;
    if (pinnedId && pinnedY !== null && pinnedY !== scrollY) pinnedId = null;
    if (pinnedId) return;
    const tabsBottom = document.querySelector(".mode-tabs")?.getBoundingClientRect().bottom || 0;
    const line = Math.max(104, tabsBottom) + 24;
    const reachedBottom = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let picked = entries[0].id;
    if (reachedBottom) {
      picked = entries.at(-1).id;
    } else {
      for (const item of entries) {
        if (item.el.getBoundingClientRect().top > line) break;
        picked = item.id;
      }
    }
    highlight(picked);
  };

  const queueSync = () => {
    if (!rafId) rafId = requestAnimationFrame(computeCurrent);
  };
  const armPin = () => {
    clearTimeout(pinTimer);
    pinTimer = setTimeout(() => {
      if (pinnedId) pinnedY = scrollY;
    }, 180);
  };

  const onTocClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.currentTarget;
    const target = entries.find((x) => x.id === link.dataset.tocTarget);
    if (!target) return;
    const href = link.getAttribute("href");
    if (href && location.hash !== href) history.pushState(null, "", href);
    e.preventDefault();
    store.update((prev) => ({ ...prev, lastLocation: href || location.hash }));
    pinnedId = target.id;
    pinnedY = null;
    highlight(pinnedId);
    document.querySelector(".doc-mobile-toc")?.removeAttribute("open");
    const offset = Math.max(96, (document.querySelector(".mode-tabs")?.getBoundingClientRect().height || 20) + 76);
    scrollTo({ top: scrollY + target.el.getBoundingClientRect().top - offset, behavior: "instant" });
    armPin();
  };

  const releasePin = (e) => {
    if (e.target instanceof Element && e.target.closest(".doc-toc, .doc-mobile-toc")) return;
    pinnedId = null;
    queueSync();
  };

  allTocLinks.forEach((a) => a.addEventListener("click", onTocClick));
  addEventListener("scroll", queueSync, { passive: true });
  addEventListener("wheel", releasePin, { passive: true });
  addEventListener("touchstart", releasePin, { passive: true });
  addEventListener("resize", queueSync);
  const ro = new ResizeObserver(queueSync);
  ro.observe(contentRoot);

  if (pinnedId && entries.some((x) => x.id === pinnedId)) {
    highlight(pinnedId);
    armPin();
  } else {
    pinnedId = null;
    computeCurrent();
  }

  return () => {
    allTocLinks.forEach((a) => a.removeEventListener("click", onTocClick));
    removeEventListener("scroll", queueSync);
    removeEventListener("wheel", releasePin);
    removeEventListener("touchstart", releasePin);
    removeEventListener("resize", queueSync);
    ro.disconnect();
    cancelAnimationFrame(rafId);
    clearTimeout(pinTimer);
  };
}

function openSearchModal(triggerEl = null) {
  searchOpenerEl = triggerEl || document.getElementById("open-search-btn");
  uiState.searchOpen = true;
  void renderPortal().then(() => {
    document.getElementById("global-search-input")?.focus();
  });
}

function closeSearchModal() {
  if (!uiState.searchOpen) return;
  uiState.searchOpen = false;
  void renderPortal().then(() => {
    const target = document.getElementById("open-search-btn") || searchOpenerEl;
    target?.focus({ preventScroll: true });
  });
}

function bindSearchModalEvents() {
  const modal = document.getElementById("search-modal");
  const input = document.getElementById("global-search-input");
  if (!modal || !input) return;

  document.getElementById("close-search-btn")?.addEventListener("click", closeSearchModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeSearchModal();
  });

  const box = modal.querySelector(".modal-results");
  const closeOnPick = () => {
    uiState.searchOpen = false;
  };
  const refreshHits = () => {
    uiState.searchQuery = input.value;
    const hits = searchPortal(DATA, uiState.searchQuery, 400, issuesCtxCache);
    if (box) box.innerHTML = renderSearchBody(uiState.searchQuery, hits, uiState.searchKind);
  };

  input.addEventListener("input", () => {
    uiState.searchKind = "전체";
    refreshHits();
  });
  // 결과 영역은 다시 그려지므로 클릭은 위임으로 처리한다.
  box?.addEventListener("click", (e) => {
    const target = e.target instanceof Element ? e.target : null;
    const kindBtn = target?.closest("[data-search-kind]");
    if (kindBtn) {
      uiState.searchKind = kindBtn.dataset.searchKind;
      refreshHits();
      box.querySelector(`[data-search-kind="${CSS.escape(uiState.searchKind)}"]`)?.focus();
      return;
    }
    const suggest = target?.closest("[data-search-suggest]");
    if (suggest) {
      input.value = suggest.dataset.searchSuggest;
      uiState.searchKind = "전체";
      refreshHits();
      input.focus();
      return;
    }
    if (target?.closest("[data-search-pick]")) closeOnPick();
  });

  // 입력창 ↔ 결과 목록을 화살표로 오가고, 입력창에서 Enter로 첫 결과를 연다.
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Enter") return;
    const hits = [...modal.querySelectorAll(".search-hit")];
    if (!hits.length) return;
    const at = hits.indexOf(document.activeElement);
    if (e.key === "Enter") {
      if (document.activeElement !== input) return;
      e.preventDefault();
      closeOnPick();
      hits[0].click();
      return;
    }
    e.preventDefault();
    if (e.key === "ArrowDown") (hits[at + 1] || hits[hits.length - 1]).focus();
    else if (at <= 0) input.focus();
    else hits[at - 1].focus();
  });

  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const focusables = [...modal.querySelectorAll("input, button, a[href]")];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

function bindPageInteractions(route) {
  document.getElementById("theme-toggle-btn")?.addEventListener("click", togglePortalTheme);
  document.getElementById("menu-toggle-btn")?.addEventListener("click", () => {
    uiState.mobileMenuOpen = !uiState.mobileMenuOpen;
    requestRender();
  });
  document.getElementById("open-search-btn")?.addEventListener("click", (e) => {
    openSearchModal(e.currentTarget);
  });

  if (uiState.searchOpen) bindSearchModalEvents();

  document.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copyText || "";
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.innerHTML;
        if (btn.classList.contains("doc-code-copy")) btn.innerHTML = ICONS.check;
        else btn.textContent = "복사됨";
        setTimeout(() => {
          btn.innerHTML = orig;
        }, 1400);
      } catch {
        // Clipboard API unavailable
      }
    });
  });

  // 가로 스크롤이 생기는 표는 키보드로도 스크롤할 수 있게 한다.
  document.querySelectorAll(".table-wrap").forEach((wrap, index, all) => {
    if (wrap.scrollWidth > wrap.clientWidth + 1) {
      wrap.tabIndex = 0;
      wrap.setAttribute("role", "region");
      wrap.setAttribute("aria-label", `표 ${index + 1}/${all.length} (가로 스크롤)`);
    }
  });

  document.querySelectorAll("[data-set-my-track]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.setMyTrack || "";
      store.setMyTrack(id);
      preserveScrollOnce = true;
      restoreFocusSelector = `[data-set-my-track="${id}"]`;
      requestRender();
    });
  });

  document.querySelectorAll("[data-check-key]").forEach((cb) => {
    cb.addEventListener("change", () => {
      store.toggleChecklist(cb.dataset.checkKey);
    });
  });

  document.getElementById("toggle-sidebar-btn")?.addEventListener("click", () => {
    store.update((prev) => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }));
    requestRender();
  });

  document.querySelectorAll("[data-switch-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const docId = route.parts[1];
      const targetTab = btn.dataset.switchTab;
      const activeAnchor =
        document.querySelector(".doc-toc-list [aria-current='location']")?.dataset.tocTarget ||
        route.anchor ||
        null;
      location.hash = buildDocHref(docId, targetTab, activeAnchor);
    });
  });

  const resetCatalogFilters = () => {
    uiState.catalogFilters = { imp: "전체", cat: "전체", q: "", mine: false };
    requestRender();
  };
  document.querySelector("[data-catalog-reset]")?.addEventListener("click", resetCatalogFilters);
  document.querySelector("[data-filter-mine]")?.addEventListener("click", (e) => {
    uiState.catalogFilters.mine = !uiState.catalogFilters.mine;
    e.currentTarget.setAttribute("aria-pressed", String(uiState.catalogFilters.mine));
    refreshCatalogResults();
  });
  const refreshCatalogResults = () => {
    const container = document.getElementById("catalog-results");
    if (container) {
      container.innerHTML = renderCatalogItemsHtml(
        DATA.documents,
        withMineScope(DATA, store.getState(), uiState.catalogFilters),
      );
      container.querySelector("[data-catalog-reset]")?.addEventListener("click", resetCatalogFilters);
    }
  };
  document.querySelectorAll("[data-filter-imp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiState.catalogFilters.imp = btn.dataset.filterImp;
      document.querySelectorAll("[data-filter-imp]").forEach((chip) => {
        chip.setAttribute("aria-pressed", String(chip.dataset.filterImp === uiState.catalogFilters.imp));
      });
      refreshCatalogResults();
    });
  });
  document.getElementById("catalog-cat-select")?.addEventListener("change", (e) => {
    uiState.catalogFilters.cat = e.target.value;
    refreshCatalogResults();
  });
  document.getElementById("catalog-search-input")?.addEventListener("input", (e) => {
    uiState.catalogFilters.q = e.target.value;
    refreshCatalogResults();
  });

  document.getElementById("glossary-search-input")?.addEventListener("input", (e) => {
    uiState.glossaryQuery = e.target.value;
    const container = document.getElementById("glossary-results");
    if (container) container.innerHTML = renderGlossaryItemsHtml(DATA.glossary, uiState.glossaryQuery);
  });

  document.querySelectorAll("[data-viz-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiState.activeVisualTool = btn.dataset.vizTab;
      requestRender();
    });
  });

  document.getElementById("trace-scenario-select")?.addEventListener("change", (e) => {
    const wt = e.target.dataset.wtId || "get-announcement";
    location.hash = buildCodeHref("trace", { wt, scenario: e.target.value, step: 0 });
  });

  const branchForm = document.getElementById("branch-builder-form");
  if (branchForm) {
    const refreshBranch = () => {
      uiState.branchDraft = {
        type: document.getElementById("br-type")?.value || "feature",
        domain: document.getElementById("br-domain")?.value || "공고",
        issue: document.getElementById("br-issue")?.value || "61",
        slug: document.getElementById("br-slug")?.value || "task",
      };
      const out = document.getElementById("branch-validator-output");
      if (out) out.innerHTML = renderBranchValidatorResult(uiState.branchDraft);
    };
    branchForm.querySelectorAll("select, input").forEach((el) => {
      el.addEventListener("input", refreshBranch);
      el.addEventListener("change", refreshBranch);
    });
  }

  document.getElementById("export-progress-btn")?.addEventListener("click", () => {
    const blob = new Blob([store.exportProgressJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mycheongyak-portal-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("import-progress-input")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      store.importProgressJson(await file.text());
      requestRender();
    } catch {
      // Ignore malformed import file
    }
  });

  document.getElementById("reset-progress-btn")?.addEventListener("click", () => {
    store.resetProgress();
    requestRender();
  });
}

async function resolveDocsRouteHtml(route, token) {
  const docId = route.parts[1];
  if (!docId) return renderCatalogView(DATA, uiState.catalogFilters, store.getState());
  const doc = (DATA.documents || []).find((d) => d.id === docId);
  const tab = route.query.tab === "original" ? "original" : "beginner";
  if (doc && !docChunkCache.has(docId)) {
    const appEl = document.getElementById("app");
    if (appEl) {
      appEl.innerHTML = renderPortalFrame({
        route,
        portalData: DATA,
        state: store.getState(),
        ctx: issuesCtxCache,
        uiState,
        mainHtml: renderDocDetailView(DATA, doc, null, store.getState(), tab, route.anchor),
        storageWarning: store.isUsingMemoryFallback(),
      });
    }
  }
  const chunk = doc ? await ensureDocChunkLoaded(docId) : null;
  if (token !== renderSeq) return null;
  if (doc) store.markDocRead(doc.id);
  return renderDocDetailView(DATA, doc, chunk, store.getState(), tab, route.anchor);
}

const SYNC_ROUTE_RENDERERS = {
  cheongyak: () => renderCheongyakView(DATA),
  start: () => renderStartView(DATA, uiState.branchDraft),
  code: (route) => renderCodeStudioView(DATA, route.query),
  visuals: () => renderVisualsLabView(uiState.activeVisualTool),
  glossary: () => renderGlossaryView(DATA, uiState.glossaryQuery),
  features: (route, state, issues) =>
    route.parts[1]
      ? renderFeatureDetailView(DATA, state, route.parts[1], route.query.tab || "overview", issues)
      : renderFeaturesListView(DATA, state, issues),
  issues: (route, state, issues) =>
    route.parts[1]
      ? renderIssueDetailView(DATA, issues, state, route.parts[1])
      : renderIssuesOverviewView(DATA, issues, state),
  decisions: (route) =>
    route.parts[1]
      ? renderDecisionDetailView(DATA, route.parts[1])
      : renderDecisionsListView(DATA, { area: route.query.area }),
};

async function resolveRouteMainHtml(route, state, token) {
  const head = route.parts[0] || "";
  if (head === "docs") return resolveDocsRouteHtml(route, token);
  const issues = await issueLoader.load();
  issuesCtxCache = issues;
  if (token !== renderSeq) return null;
  const fn = SYNC_ROUTE_RENDERERS[head];
  return fn ? fn(route, state, issues) : renderHomeView(DATA, state, issues);
}

// Event handlers fire renders without awaiting them; a failed render must
// still surface instead of becoming an unhandled promise rejection.
function requestRender() {
  renderPortal().catch((err) => {
    console.error("[portal] render failed", err);
  });
}

async function renderPortal() {
  const token = ++renderSeq;
  cleanupToc?.();
  cleanupToc = null;
  closeGlossaryPopover(false);

  const route = parseRoute(location.hash);
  const keepY = preserveScrollOnce ? scrollY : null;
  preserveScrollOnce = false;
  if (route.path !== "/") {
    store.update((prev) => ({ ...prev, lastLocation: location.hash || "#/" }));
  }

  const mainHtml = await resolveRouteMainHtml(route, store.getState(), token);
  if (mainHtml === null || token !== renderSeq) return;

  const app = document.getElementById("app");
  if (!app) return;
  const searchHits = uiState.searchOpen
    ? searchPortal(DATA, uiState.searchQuery, 400, await issueLoader.load())
    : [];

  app.innerHTML =
    renderPortalFrame({
      route,
      portalData: DATA,
      state: store.getState(),
      ctx: issuesCtxCache,
      uiState,
      mainHtml,
      storageWarning: store.isUsingMemoryFallback(),
    }) + renderSearchModalHtml(uiState.searchQuery, searchHits, uiState.searchOpen, uiState.searchKind);

  app.querySelectorAll("[data-mount-visual]").forEach((el) => {
    mountVisualWidget(el, el.dataset.mountVisual, DATA);
  });
  app.querySelectorAll("[data-fixed-diagram]").forEach((el) => {
    mountFixedDiagram(el, el.dataset.fixedDiagram, glossaryIndex);
  });
  bindSourceDiagrams(app, DATA, glossaryIndex);
  bindApiFlows(app);
  app.querySelectorAll(".readable-document").forEach((el) => {
    applyReadableGlossary(el, glossaryIndex);
  });

  bindPageInteractions(route);
  if (route.parts[0] === "cheongyak") bindCheongyakPrimerControls();
  cleanupToc = connectPortalToc(route.anchor);

  if (route.anchor) {
    requestAnimationFrame(() => {
      const target = document.getElementById(route.anchor);
      if (!target) return;
      const offset = route.parts[0] === "cheongyak" ? 96 : 108;
      scrollTo({ top: scrollY + target.getBoundingClientRect().top - offset, behavior: "instant" });
    });
  } else if (keepY !== null) {
    scrollTo({ top: keepY, behavior: "instant" });
    if (restoreFocusSelector) {
      document.querySelector(restoreFocusSelector)?.focus({ preventScroll: true });
      restoreFocusSelector = "";
    }
  } else if (!uiState.searchOpen) {
    scrollTo(0, 0);
  }
}

document.addEventListener("click", (e) => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;
  const termBtn = target.closest(".term-btn[data-term]");
  if (termBtn) {
    e.preventDefault();
    openGlossaryPopover(termBtn.dataset.term, termBtn);
    return;
  }
  if (activePopover && !activePopover.contains(target)) {
    closeGlossaryPopover(false);
  }
  if (uiState.mobileMenuOpen && !target.closest("#main-nav, #menu-toggle-btn")) {
    uiState.mobileMenuOpen = false;
    document.getElementById("main-nav")?.classList.remove("is-open");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (activePopover) {
      e.preventDefault();
      closeGlossaryPopover(true);
      return;
    }
    if (uiState.searchOpen) {
      e.preventDefault();
      closeSearchModal();
      return;
    }
    if (uiState.mobileMenuOpen) {
      uiState.mobileMenuOpen = false;
      requestRender();
    }
    return;
  }
  const inField =
    e.target instanceof Element &&
    Boolean(e.target.closest("input, textarea, select, [contenteditable='true']"));
  if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (!inField && e.key === "/")) {
    e.preventDefault();
    openSearchModal();
  }
});

addEventListener(
  "scroll",
  () => {
    if (activePopover && !popoverRaf) {
      popoverRaf = requestAnimationFrame(() => {
        popoverRaf = 0;
        clampPopoverPosition();
      });
    }
  },
  { capture: true, passive: true },
);

addEventListener("resize", clampPopoverPosition);
let lastRoutePath = location.hash.split("#")[1] || "";
addEventListener("hashchange", () => {
  uiState.mobileMenuOpen = false;
  const routePath = location.hash.split("#")[1] || "";
  if (routePath !== lastRoutePath) {
    lastRoutePath = routePath;
    document.documentElement.setAttribute("data-route-enter", "");
    setTimeout(() => document.documentElement.removeAttribute("data-route-enter"), 500);
  }
  requestRender();
});

requestRender();
