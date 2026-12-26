import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/ui";
import { getLearnTracks } from "@/lib/learn";
import { lessonHref, seriesHref } from "@/features/learn/catalog";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "실전 자바부터 스프링 웹, 데이터베이스, JPA, 실무 심화까지 6단계 백엔드 학습 로드맵.",
  alternates: { canonical: "/learn" },
};

type LoadedTracks = Awaited<ReturnType<typeof getLearnTracks>>;
type LoadedSeries = LoadedTracks[number]["series"][number];

function SeriesTile({ series }: { series: LoadedSeries }) {
  const publishedLessons = series.lessons.filter((lesson) => lesson.published);
  const firstPublished = publishedLessons[0];
  const isPublished = publishedLessons.length > 0;

  return (
    <article
      id={series.slug}
      className={`learn-series-tile${isPublished ? " is-published" : " is-upcoming"}`}
    >
      <div className="learn-series-tile-top">
        <span className="mono learn-series-topic">{series.topic}</span>
        <span
          className={`mono learn-series-state${isPublished ? " is-published" : ""}`}
        >
          {isPublished ? `${publishedLessons.length}강 공개` : "준비 중"}
        </span>
      </div>
      <h3>
        {isPublished ? (
          <Link href={seriesHref(series)}>{series.title}</Link>
        ) : (
          series.title
        )}
      </h3>
      <p className="muted">{series.description}</p>
      <div className="tags">
        {series.keywords.map((keyword) => (
          <span key={keyword} className="tag">
            {keyword}
          </span>
        ))}
      </div>
      {isPublished && firstPublished && (
        <div className="learn-series-actions">
          <Link className="text-link" href={seriesHref(series)}>
            시리즈 목차 보기 <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link
            className="text-link learn-series-start"
            href={lessonHref(series, firstPublished)}
          >
            1강 바로 읽기
          </Link>
        </div>
      )}
    </article>
  );
}

export default async function LearnPage() {
  const tracks = await getLearnTracks();
  const allSeries = tracks.flatMap((track) => track.series);
  const publishedSeriesCount = allSeries.filter((series) =>
    series.lessons.some((lesson) => lesson.published),
  ).length;
  const publishedLessonCount = allSeries.reduce(
    (sum, series) =>
      sum + series.lessons.filter((lesson) => lesson.published).length,
    0,
  );

  return (
    <div className="wrap">
      <PageIntro
        eyebrow="LEARN / BACKEND ROADMAP"
        title="기초부터 실무 심화까지"
      >
        <p>
          단편적인 암기보다 연결된 원리를 이해합니다.
          <br />
          자바 언어 기초에서 스프링 웹, 데이터베이스, JPA, 실무 심화까지
          이어지는 6단계 학습 지도.
        </p>
      </PageIntro>

      <div className="learn-roadmap-summary">
        <span className="mono">
          {publishedSeriesCount}/{allSeries.length} 시리즈 공개 ·{" "}
          {publishedLessonCount}개 학습 글
        </span>
        <span className="small muted">{tracks.length}단계 백엔드 로드맵</span>
      </div>

      <nav className="learn-topics" aria-label="학습 트랙">
        {tracks.map((track) => (
          <Link
            className="filter-chip"
            key={track.slug}
            href={`#${track.slug}`}
          >
            <span className="mono">{track.stage}</span> {track.title}
          </Link>
        ))}
      </nav>

      <div className="learn-track-list">
        {tracks.map((track) => {
          const trackPublishedSeries = track.series.filter((series) =>
            series.lessons.some((lesson) => lesson.published),
          ).length;
          const trackPublishedLessons = track.series.reduce(
            (sum, series) =>
              sum + series.lessons.filter((lesson) => lesson.published).length,
            0,
          );
          const progressPercent = Math.round(
            (trackPublishedSeries / track.series.length) * 100,
          );

          return (
            <section
              key={track.slug}
              id={track.slug}
              className="learn-track-section"
            >
              <header className="learn-track-header">
                <div className="learn-track-copy">
                  <p className="eyebrow">STAGE {track.stage}</p>
                  <h2>{track.title}</h2>
                  <p className="muted">{track.description}</p>
                </div>
                <div className="learn-track-meta">
                  <span className="mono small">
                    {trackPublishedSeries > 0
                      ? `${trackPublishedSeries}/${track.series.length} 시리즈 · ${trackPublishedLessons}강 공개`
                      : `${track.series.length}개 시리즈 · 준비 중`}
                  </span>
                  <div className="learn-track-progress" aria-hidden="true">
                    <span style={{ width: `${progressPercent}%` }} />
                  </div>
                  {track.labLink && (
                    <Link className="text-link" href={track.labLink.href}>
                      {track.labLink.label}{" "}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </header>

              <div className="learn-series-grid">
                {track.series.map((series) => (
                  <SeriesTile key={series.slug} series={series} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
