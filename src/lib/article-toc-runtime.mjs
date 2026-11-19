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
  const targets = links.flatMap((link) => {
    const id = link.getAttribute("href")?.slice(1);
    const element = id ? document.getElementById(id) : null;
    return id && element ? [{ id, element, link }] : [];
  });
  let frame = 0;
  /** @type {string | null | undefined} */
  let active;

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
    const root = document.documentElement;
    const scrollPadding = parseFloat(getComputedStyle(root).scrollPaddingTop);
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

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);
  const articleObserver = new ResizeObserver(scheduleUpdate);
  if (article) articleObserver.observe(article);
  const listObserver = new ResizeObserver(revealActive);
  listObserver.observe(list);
  scheduleUpdate();

  return () => {
    window.removeEventListener("scroll", scheduleUpdate);
    window.removeEventListener("resize", scheduleUpdate);
    window.removeEventListener("hashchange", scheduleUpdate);
    articleObserver.disconnect();
    listObserver.disconnect();
    cancelAnimationFrame(frame);
  };
}
