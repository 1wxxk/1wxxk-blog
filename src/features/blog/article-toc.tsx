"use client";

import { useEffect, useRef, useState } from "react";
import type { Post } from "@/lib/content-core";
import { activeHeadingId } from "@/lib/article-toc";

export function ArticleToc({ headings }: { headings: Post["toc"] }) {
  const [activeId, setActiveId] = useState<string | null>(
    headings[0]?.id ?? null,
  );
  const listRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = headings.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    let frame = 0;

    function update() {
      frame = 0;
      const root = document.documentElement;
      const scrollPadding = parseFloat(getComputedStyle(root).scrollPaddingTop);
      const readingLine =
        (Number.isFinite(scrollPadding) ? scrollPadding : 100) + 28;
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      setActiveId(
        activeHeadingId(
          targets.map(({ id, element }) => ({
            id,
            top: element.getBoundingClientRect().top,
          })),
          readingLine,
          atEnd,
        ),
      );
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    const article = document.querySelector(".article-layout article");
    if (article) observer.observe(article);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [headings]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const revealActive = () => {
      const link = list.querySelector<HTMLElement>('[aria-current="location"]');
      if (!link || !list.clientHeight) return;

      const listRect = list.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      if (linkRect.top < listRect.top) {
        list.scrollTop += linkRect.top - listRect.top;
      } else if (linkRect.bottom > listRect.bottom) {
        list.scrollTop += linkRect.bottom - listRect.bottom;
      }
    };

    revealActive();
    const observer = new ResizeObserver(revealActive);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeId]);

  return (
    <aside className="article-toc">
      <p>ON THIS PAGE</p>
      <nav ref={listRef} className="article-toc-list" aria-label="이 글의 목차">
        {headings.map((heading) => (
          <a
            key={heading.id}
            className={heading.level === 3 ? "subheading" : ""}
            href={`#${heading.id}`}
            aria-current={heading.id === activeId ? "location" : undefined}
          >
            {heading.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}
