import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  learnSeries,
  learnTracks,
  lessonHref,
  seriesHref,
} from "@/features/learn/catalog";
import { getLearnCatalog } from "@/lib/learn";

type Params = Promise<{ series: string }>;

export function generateStaticParams() {
  return learnSeries
    .filter((series) => series.lessons.length > 0)
    .map((series) => ({ series: series.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { series: seriesSlug } = await params;
  const series = learnSeries.find((item) => item.slug === seriesSlug);
  if (!series || series.lessons.length === 0) return {};
  return {
    title: `${series.title} · Learn`,
    description: series.description,
    alternates: { canonical: seriesHref(series) },
  };
}

export default async function SeriesPage({ params }: { params: Params }) {
  const { series: seriesSlug } = await params;
  const catalog = await getLearnCatalog();
  const series = catalog.find((item) => item.slug === seriesSlug);
  const track = series
    ? learnTracks.find((item) => item.slug === series.trackSlug)
    : undefined;
  if (!series || series.lessons.length === 0 || !track) notFound();

  const publishedLessons = series.lessons.filter((lesson) => lesson.published);
  const publishedSeries = catalog.filter((item) =>
    item.lessons.some((lesson) => lesson.published),
  );
  const currentSeriesIndex = publishedSeries.findIndex(
    (item) => item.slug === series.slug,
  );
  const previousSeries =
    currentSeriesIndex > 0 ? publishedSeries[currentSeriesIndex - 1] : null;
  const nextSeries =
    currentSeriesIndex >= 0 ? publishedSeries[currentSeriesIndex + 1] : null;

  return (
    <div className="wrap narrow learn-series-page">
      <nav aria-label="현재 위치" className="breadcrumb learn-breadcrumb">
        <Link href="/learn">Learn</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/learn#${track.slug}`}>{track.title}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{series.title}</span>
      </nav>

      <header className="article-header learn-series-header">
        <p className="eyebrow">
          STAGE {track.stage} · {track.title}
        </p>
        <h1>{series.title}</h1>
        <p className="lead">{series.description}</p>
        <div className="learn-series-header-meta">
          <div className="tags">
            {series.keywords.map((keyword) => (
              <span key={keyword} className="tag">
                {keyword}
              </span>
            ))}
          </div>
          <span className="mono small muted">
            {publishedLessons.length}/{series.lessons.length}강 공개
          </span>
        </div>
      </header>

      <section aria-label="시리즈 목차">
        <ol className="lesson-list">
          {series.lessons.map((lesson, index) => (
            <li key={lesson.slug}>
              <Link href={lessonHref(series, lesson)}>
                <span className="mono lesson-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <strong>{lesson.title}</strong>
                  <small>{lesson.description}</small>
                </span>
                <span className="lesson-status">
                  {lesson.published ? "읽기" : "준비 중"}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {(previousSeries || nextSeries) && (
        <nav
          className="article-adjacent"
          aria-label="이전 시리즈와 다음 시리즈"
        >
          {previousSeries && (
            <Link href={seriesHref(previousSeries)}>
              <span>이전 시리즈</span>
              {previousSeries.title}
            </Link>
          )}
          {nextSeries && (
            <Link href={seriesHref(nextSeries)}>
              <span>다음 시리즈</span>
              {nextSeries.title}
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
