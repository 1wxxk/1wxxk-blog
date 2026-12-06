"use client";
import { useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { categories } from "@/config/site";
import type { PostMeta } from "@/lib/content-core";
import { filterPosts } from "@/lib/post-search";
import { ArticleCard } from "@/components/article-card";

export function BlogExplorer({ posts }: { posts: PostMeta[] }) {
  const searchParams = useSearchParams();
  const initialTag = searchParams.get("tag") || "";
  return <BlogFilters key={initialTag} posts={posts} initialTag={initialTag} />;
}

/**
 * Static export cannot know `?tag=` at build time, so the Suspense boundary
 * around BlogExplorer prerenders this instead: the full, unfiltered list.
 */
export function BlogExplorerFallback({ posts }: { posts: PostMeta[] }) {
  return <BlogFilters posts={posts} initialTag="" />;
}

function BlogFilters({
  posts,
  initialTag,
}: {
  posts: PostMeta[];
  initialTag: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [tag, setTag] = useState(initialTag);
  const [order, setOrder] = useState<"newest" | "oldest">("newest");
  const sortMenu = useRef<HTMLDetailsElement>(null);
  const tags = Array.from(new Set(posts.flatMap((p) => p.tags))).sort((a, b) =>
    a.localeCompare(b, "ko"),
  );
  const results = filterPosts(posts, query, category, tag, order);
  function clear() {
    setQuery("");
    setCategory("");
    setTag("");
  }
  return (
    <>
      <div className="filter-area">
        <div className="search-sort">
          <label className="search-field">
            <Search size={17} className="muted" />
            <span className="sr-only">글 검색</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="궁금한 개념이나 키워드 검색"
              type="search"
            />
          </label>
          <details
            className="sort-menu"
            ref={sortMenu}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                event.currentTarget.open = false;
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && event.currentTarget.open) {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary
              aria-label={`글 정렬, ${order === "newest" ? "최신순" : "오래된순"}`}
            >
              {order === "newest" ? "최신순" : "오래된순"}
              <ChevronDown size={15} aria-hidden="true" />
            </summary>
            <div
              className="sort-options"
              role="group"
              aria-label="글 정렬 방식"
            >
              {(
                [
                  ["newest", "최신순"],
                  ["oldest", "오래된순"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-label={label}
                  aria-pressed={order === value}
                  onClick={() => {
                    setOrder(value);
                    if (sortMenu.current) {
                      sortMenu.current.open = false;
                      sortMenu.current.querySelector("summary")?.focus();
                    }
                  }}
                >
                  {label}
                  {order === value && <Check size={14} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </details>
        </div>
        <div className="filter-list" role="group" aria-label="카테고리 필터">
          <button
            className="filter-chip"
            aria-pressed={!category}
            onClick={() => setCategory("")}
          >
            전체 <span className="mono">{posts.length}</span>
          </button>
          {categories.map((c) => (
            <button
              key={c}
              className="filter-chip"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="tag-filters" role="group" aria-label="태그 필터">
          <span className="eyebrow">TAGS</span>
          <button aria-pressed={!tag} onClick={() => setTag("")}>
            전체
          </button>
          {tags.map((t) => (
            <button
              key={t}
              aria-pressed={tag === t}
              onClick={() => setTag(tag === t ? "" : t)}
            >
              #{t}
            </button>
          ))}
        </div>
      </div>
      <p className="results-label" role="status">
        {results.length}개의 글{category && ` · ${category}`}
        {tag && ` · #${tag}`}
      </p>
      <div className="article-list">
        {results.map((p) => (
          <ArticleCard key={p.slug} post={p} />
        ))}
      </div>
      {!results.length && (
        <div className="empty-state">
          <h2>아직 이 조건에 맞는 글이 없습니다.</h2>
          <p>다른 키워드를 검색하거나 필터를 풀어 보세요.</p>
          <button className="button" onClick={clear}>
            검색 조건 초기화
          </button>
        </div>
      )}
    </>
  );
}
