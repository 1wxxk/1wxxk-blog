/** @param {{ id: string; top: number }[]} headings @param {number} readingLine @param {boolean} atEnd */
export function activeHeadingId(headings, readingLine, atEnd = false) {
  if (atEnd) return headings.at(-1)?.id ?? null;
  let active = headings[0]?.id ?? null;
  for (const heading of headings) {
    if (heading.top > readingLine) break;
    active = heading.id;
  }
  return active;
}

/** @param {{top:number;bottom:number}} list @param {{top:number;bottom:number}} link */
export function tocScrollDelta(list, link) {
  if (link.top < list.top) return link.top - list.top;
  if (link.bottom > list.bottom) return link.bottom - list.bottom;
  return 0;
}

/** @param {HTMLElement} list @param {HTMLElement | null} article */
export function connectArticleToc(list, article) {
  const links = Array.from(list.querySelectorAll('a[href^="#"]'));
  const mobileToc = article?.querySelector(".mobile-toc");
  const path = window.location.pathname;
  const targets = links.flatMap((link) => {
    const id = link.getAttribute("href")?.slice(1);
    const element = id ? document.getElementById(id) : null;
    return id && element ? [{ id, element, link }] : [];
  });
  let frame = 0;
  /** @type {string | null | undefined} */
  let active;
  /** @type {{id: string, settledY: number | null} | null} */
  let anchorSelection = null;
  let settleTimer = 0;
  let alignUntil = 0;

  function currentHash() {
    const fragment = window.location.hash.slice(1);
    try {
      return decodeURIComponent(fragment);
    } catch {
      return fragment;
    }
  }

  function revealActive() {
    const link = targets.find((target) => target.id === active)?.link;
    if (!link || !list.clientHeight) return;
    list.scrollTop += tocScrollDelta(
      list.getBoundingClientRect(),
      link.getBoundingClientRect(),
    );
  }

  function update() {
    frame = 0;
    if (
      anchorSelection?.settledY != null &&
      anchorSelection.settledY !== window.scrollY
    ) {
      anchorSelection = null;
    }
    // Keep the destination selected while native smooth scrolling is in flight.
    if (anchorSelection) return;
    const root = document.documentElement;
    const scrollPadding = Number.parseFloat(
      getComputedStyle(root).scrollPaddingTop,
    );
    const readingLine =
      (Number.isFinite(scrollPadding) ? scrollPadding : 100) + 28;
    const atEnd =
      window.scrollY > 0 &&
      window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    const next = activeHeadingId(
      targets.map(({ id, element }) => ({
        id,
        top: element.getBoundingClientRect().top,
      })),
      readingLine,
      atEnd,
    );
    setActive(next);
  }

  /** @param {string | null} next */
  function setActive(next) {
    if (next !== active) {
      active = next;
      for (const { id, link } of targets) {
        if (id === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
      revealActive();
    }
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function settleAnchor() {
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      if (!anchorSelection) return;
      // Layout changes (e.g. lazy diagrams) can move a newly requested anchor
      // after Next has calculated its scroll destination. Correct only while
      // settling this explicit fragment, not during ordinary reading.
      const target = targets.find(({ id }) => id === anchorSelection?.id);
      if (
        target &&
        window.location.pathname === path &&
        currentHash() === target.id &&
        performance.now() < alignUntil
      ) {
        const rect = target.element.getBoundingClientRect();
        const root = document.documentElement;
        const padding =
          Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
        const margin =
          Number.parseFloat(getComputedStyle(target.element).scrollMarginTop) ||
          0;
        const atEnd = window.scrollY + innerHeight >= root.scrollHeight - 2;
        if (
          Math.abs(rect.top - padding - margin) > 32 &&
          !(atEnd && rect.top >= padding && rect.top < innerHeight)
        ) {
          target.element.scrollIntoView({
            behavior: "instant",
            block: "start",
          });
        }
      }
      anchorSelection.settledY = window.scrollY;
    }, 180);
  }

  /** @param {string} id */
  function selectAnchor(id) {
    anchorSelection = { id, settledY: null };
    alignUntil = performance.now() + 3000;
    setActive(id);
    settleAnchor();
  }

  /** @param {MouseEvent} event */
  function onClick(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const target = targets.find(
      ({ link, id }) =>
        event.target instanceof Element &&
        (link.contains(event.target) ||
          (mobileToc?.contains(event.target) &&
            event.target.closest("a")?.getAttribute("href") === "#" + id)),
    );
    if (target) selectAnchor(target.id);
  }

  function updateFromHash() {
    if (window.location.pathname !== path) return;
    const hash = currentHash();
    const target = targets.find(({ id }) => id === hash);
    if (target && anchorSelection?.id !== target.id) selectAnchor(target.id);
    else if (!target) anchorSelection = null;
    scheduleUpdate();
  }

  function onScroll() {
    if (anchorSelection && anchorSelection.settledY === null) settleAnchor();
    scheduleUpdate();
  }

  function clearAnchor() {
    anchorSelection = null;
    alignUntil = 0;
    window.clearTimeout(settleTimer);
    scheduleUpdate();
  }

  /** @param {Event} event */
  function interruptAnchor(event) {
    if (
      event.target instanceof Node &&
      (list.contains(event.target) || mobileToc?.contains(event.target))
    )
      return;
    clearAnchor();
  }

  /** @param {KeyboardEvent} event */
  function onKeyDown(event) {
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    )
      return;
    if (
      ![
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
      ].includes(event.key)
    )
      return;
    if (
      event.target instanceof Element &&
      event.target.closest('input, textarea, select, [contenteditable="true"]')
    )
      return;
    if (
      event.key === " " &&
      event.target instanceof Element &&
      event.target.closest('button, summary, [role="button"]')
    )
      return;
    clearAnchor();
  }

  list.addEventListener("click", onClick);
  mobileToc?.addEventListener("click", onClick);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("wheel", interruptAnchor, { passive: true });
  window.addEventListener("touchstart", interruptAnchor, { passive: true });
  window.addEventListener("pointerdown", interruptAnchor, { passive: true });
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("hashchange", updateFromHash);
  const articleObserver = new ResizeObserver(() => {
    if (
      anchorSelection &&
      performance.now() < alignUntil &&
      currentHash() === anchorSelection.id
    ) {
      anchorSelection.settledY = null;
      settleAnchor();
    }
    scheduleUpdate();
  });
  if (article) articleObserver.observe(article);
  const listObserver = new ResizeObserver(revealActive);
  listObserver.observe(list);
  updateFromHash();

  return () => {
    list.removeEventListener("click", onClick);
    mobileToc?.removeEventListener("click", onClick);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("wheel", interruptAnchor);
    window.removeEventListener("touchstart", interruptAnchor);
    window.removeEventListener("pointerdown", interruptAnchor);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("resize", scheduleUpdate);
    window.removeEventListener("hashchange", updateFromHash);
    articleObserver.disconnect();
    listObserver.disconnect();
    cancelAnimationFrame(frame);
    window.clearTimeout(settleTimer);
  };
}
