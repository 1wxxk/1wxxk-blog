import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeShiki from "@shikijs/rehype";
import { getCodeTheme } from "@/lib/code-theme.mjs";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx";
import { mdxPolicy } from "@/lib/mdx-policy";
import { ArticleToc } from "@/features/blog/article-toc";
import { learnSeries, lessonHref, seriesHref } from "@/features/learn/catalog";
import { getLearnCatalog, readLesson } from "@/lib/learn";

type Params = Promise<{ series: string; slug: string }>;

export function generateStaticParams() {
  return learnSeries.flatMap((series) =>
    series.lessons.map((lesson) => ({
      series: series.slug,
      slug: lesson.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { series: seriesSlug, slug } = await params;
  const series = learnSeries.find((s) => s.slug === seriesSlug);
  const lesson = series?.lessons.find((l) => l.slug === slug);
  if (!series || !lesson) return {};
  const reviewed = await readLesson(series, lesson);
  return {
    title: `${lesson.title} · ${series.title}`,
    description: lesson.description,
    alternates: { canonical: lessonHref(series, lesson) },
    ...(reviewed ? {} : { robots: { index: false, follow: true } }),
  };
}

function SeriesNav({
  series,
  slug,
}: {
  series: Awaited<ReturnType<typeof getLearnCatalog>>[number];
  slug: string;
}) {
  return (
    <nav aria-label="시리즈 학습 목차" className="series-nav">
      <p className="eyebrow">
        <Link className="series-nav-title" href={seriesHref(series)}>
          {series.title}
        </Link>
      </p>
      <ol>
        {series.lessons.map((lesson, index) => (
          <li key={lesson.slug}>
            <Link
              aria-current={slug === lesson.slug ? "page" : undefined}
              href={lessonHref(series, lesson)}
            >
              <span className="mono">{String(index + 1).padStart(2, "0")}</span>
              <span>
                {lesson.title}
                {!lesson.published && <small>준비 중</small>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default async function LessonPage({ params }: { params: Params }) {
  const { series: seriesSlug, slug } = await params;
  const catalog = await getLearnCatalog();
  const series = catalog.find((s) => s.slug === seriesSlug);
  const index = series?.lessons.findIndex((l) => l.slug === slug) ?? -1;
  if (!series || index < 0) notFound();
  const lesson = series.lessons[index];
  const reviewed = await readLesson(series, lesson);
  const rendered = reviewed
    ? await compileMDX({
        source: reviewed.body,
        components: mdxComponents,
        options: {
          ...mdxPolicy,
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              [rehypeShiki, { theme: await getCodeTheme() }],
            ],
          },
        },
      })
    : null;
  const previous = series.lessons[index - 1];
  const next = series.lessons[index + 1];
  const publishedSeries = catalog.filter((item) =>
    item.lessons.some((itemLesson) => itemLesson.published),
  );
  const seriesIndex = publishedSeries.findIndex(
    (item) => item.slug === series.slug,
  );
  const nextPublishedSeries =
    !next && seriesIndex >= 0 ? publishedSeries[seriesIndex + 1] : null;

  return (
    <div
      className={`wrap article-layout learn-layout${reviewed?.toc.length ? " has-toc" : ""}`}
    >
      <aside className="learn-sidebar">
        <SeriesNav series={series} slug={slug} />
      </aside>
      <article>
        <nav aria-label="현재 위치" className="breadcrumb learn-breadcrumb">
          <Link href="/learn">Learn</Link>
          <span aria-hidden="true">/</span>
          <Link href={seriesHref(series)}>{series.title}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{index + 1}강</span>
        </nav>
        <details className="learn-mobile-series">
          <summary>
            시리즈 목차 · {index + 1}/{series.lessons.length}
          </summary>
          <SeriesNav series={series} slug={slug} />
        </details>
        <header
          className="article-header"
          data-pagefind-body={reviewed ? true : undefined}
          data-pagefind-meta="kind:학습"
        >
          <p className="eyebrow">
            {series.topic} · LESSON {String(index + 1).padStart(2, "0")}
          </p>
          <h1>{lesson.title}</h1>
          <p className="lead">{lesson.description}</p>
        </header>
        {!!reviewed?.toc.length && (
          <details className="mobile-toc learn-mobile-toc">
            <summary>이 글의 목차</summary>
            {reviewed.toc.map((h) => (
              <Link
                key={h.id}
                className={h.level === 3 ? "subheading" : ""}
                href={`#${h.id}`}
              >
                {h.text}
              </Link>
            ))}
          </details>
        )}
        {rendered ? (
          <div className="prose" data-pagefind-body>
            {rendered.content}
          </div>
        ) : (
          <div className="callout">
            <div>
              <strong>학습 글 준비 중</strong>
              <p>
                이 주제는 학습 경로에 등록되어 있습니다. 본문은 내용과 출처를
                검토한 뒤 공개합니다.
              </p>
            </div>
          </div>
        )}
        {!!lesson.related?.length && (
          <section className="related-articles">
            <h2>실무와 연결하기</h2>
            {lesson.related.map((item) => (
              <p key={item.href}>
                <Link className="text-link" href={item.href}>
                  {item.label} <ArrowUpRight size={14} />
                </Link>
              </p>
            ))}
          </section>
        )}
        <nav className="article-adjacent" aria-label="이전 학습과 다음 학습">
          {previous && (
            <Link href={lessonHref(series, previous)}>
              <span>이전 학습{!previous.published && " · 준비 중"}</span>
              {previous.title}
            </Link>
          )}
          {next && (
            <Link href={lessonHref(series, next)}>
              <span>다음 학습{!next.published && " · 준비 중"}</span>
              {next.title}
            </Link>
          )}
          {nextPublishedSeries && (
            <Link href={seriesHref(nextPublishedSeries)}>
              <span>다음 시리즈</span>
              {nextPublishedSeries.title}
            </Link>
          )}
        </nav>
      </article>
      {!!reviewed?.toc.length && <ArticleToc headings={reviewed.toc} />}
    </div>
  );
}
