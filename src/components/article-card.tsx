import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PostMeta } from "@/lib/content-core";
export function ArticleCard({
  post,
  compact = false,
}: {
  post: PostMeta;
  compact?: boolean;
}) {
  return (
    <Link href={`/blog/${post.slug}`} className="writing-row">
      <div>
        <div className="post-meta">
          <span className="post-category">{post.category}</span>
          <time dateTime={post.date}>{post.date.replaceAll("-", ".")}</time>
          <span>{post.readingMinutes}분 읽기</span>
          {post.sample && <span>초기 샘플</span>}
        </div>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        {!compact && (
          <div className="tags">
            {post.tags.map((t) => (
              <span className="tag" key={t}>
                #{t}
              </span>
            ))}
          </div>
        )}
      </div>
      <ArrowUpRight size={17} className="muted" />
    </Link>
  );
}
