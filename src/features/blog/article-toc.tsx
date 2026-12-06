"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Post } from "@/lib/content-core";
import { connectArticleToc } from "@/lib/article-toc";

export function ArticleToc({ headings }: { headings: Post["toc"] }) {
  const listRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    return connectArticleToc(
      list,
      document.querySelector<HTMLElement>(".article-layout article"),
    );
  }, [headings]);

  return (
    <aside className="article-toc">
      <p>ON THIS PAGE</p>
      <nav ref={listRef} className="article-toc-list" aria-label="이 글의 목차">
        {headings.map((heading, index) => (
          <Link
            key={heading.id}
            className={heading.level === 3 ? "subheading" : ""}
            href={`#${heading.id}`}
            aria-current={index === 0 ? "location" : undefined}
          >
            {heading.text}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
