import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeShiki from "@shikijs/rehype";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { getPost, getPosts, relatedPosts } from "@/lib/content";
import { mdxComponents } from "@/components/mdx";
import { ArticleCard } from "@/components/article-card";
import { JsonLd } from "@/components/ui";
import { site } from "@/config/site";
import { mdxPolicy } from "@/lib/mdx-policy";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: `${post.date}T00:00:00+09:00`,
      url: `/blog/${post.slug}`,
      images: ["/opengraph-image"],
    },
  };
}
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { content } = await compileMDX({
    source: post.body,
    components: mdxComponents,
    options: {
      ...mdxPolicy,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeShiki,
            { themes: { light: "github-light", dark: "github-dark" } },
          ],
        ],
      },
    },
  });
  const all = await getPosts(),
    index = all.findIndex((p) => p.slug === slug),
    newer = all[index - 1],
    older = all[index + 1],
    related = await relatedPosts(post);
  const tocLinks = post.toc.map((h) => (
    <a
      key={h.id}
      className={h.level === 3 ? "subheading" : ""}
      href={`#${h.id}`}
    >
      {h.text}
    </a>
  ));
  return (
    <div className="wrap article-layout">
      <article>
        <header className="article-header">
          <Link href="/blog" className="breadcrumb">
            <ArrowLeft size={13} />
            Writing으로
          </Link>
          <div className="post-meta">
            <span className="post-category">{post.category}</span>
            <time dateTime={post.date}>{post.date.replaceAll("-", ".")}</time>
            <span>{post.readingMinutes}분 읽기</span>
          </div>
          <h1>{post.title}</h1>
          <p className="lead">{post.description}</p>
          <div className="tags">
            {post.tags.map((t) => (
              <Link
                className="tag"
                key={t}
                href={`/blog?tag=${encodeURIComponent(t)}`}
              >
                #{t}
              </Link>
            ))}
          </div>
          {post.sample && (
            <p className="sample-note">
              사이트 초기 콘텐츠로 작성한 샘플 글입니다. 프로젝트 수치는 작성자
              제공 자료이며, Java 코드는 원리를 보여주는 예제입니다.
            </p>
          )}
        </header>
        {!!post.toc.length && (
          <details className="mobile-toc">
            <summary>이 글의 목차</summary>
            {tocLinks}
          </details>
        )}
        <div className="prose">{content}</div>
        {post.lab && (
          <div className="callout">
            <div>
              <strong>읽었다면, 직접 확인해 보세요.</strong>
              <Link className="text-link" href={`/lab/${post.lab}`}>
                관련 Lab 열기 <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        )}
        {post.project && (
          <Link href={`/projects/${post.project}`} className="text-link">
            프로젝트의 문제 해결 과정 <ArrowUpRight size={14} />
          </Link>
        )}
        {related.length > 0 && (
          <section className="related-articles">
            <h2>다음으로 읽을 기록</h2>
            {related.map((p) => (
              <ArticleCard key={p.slug} post={p} compact />
            ))}
          </section>
        )}
        <nav className="article-adjacent" aria-label="이전 글과 다음 글">
          {older && (
            <Link href={`/blog/${older.slug}`}>
              <span>이전 글</span>
              {older.title}
            </Link>
          )}
          {newer && (
            <Link href={`/blog/${newer.slug}`}>
              <span>다음 글</span>
              {newer.title}
            </Link>
          )}
        </nav>
        <JsonLd
          value={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: `${post.date}T00:00:00+09:00`,
            author: { "@type": "Person", name: site.profile.name },
            mainEntityOfPage: `${site.url}/blog/${post.slug}`,
            image: `${site.url}/opengraph-image`,
          }}
        />
      </article>
      {!!post.toc.length && (
        <aside className="article-toc" aria-label="이 글의 목차">
          <p>ON THIS PAGE</p>
          {tocLinks}
        </aside>
      )}
    </div>
  );
}
