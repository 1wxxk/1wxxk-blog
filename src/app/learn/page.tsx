import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/ui";
import { getLearnCatalog } from "@/lib/learn";
import { lessonHref } from "@/features/learn/catalog";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Java, Spring Boot, Database, CS를 순서대로 이해하는 백엔드 학습 경로.",
  alternates: { canonical: "/learn" },
};

export default async function LearnPage() {
  const catalog = await getLearnCatalog();
  return (
    <div className="wrap">
      <PageIntro eyebrow="LEARN / LEARNING PATHS" title="기초부터 차근차근">
        <p>
          단편적인 암기보다 연결된 원리를 이해합니다.
          <br />
          개념을 배우고, 코드로 확인하고, 실제 문제에 적용하는 학습 지도.
        </p>
      </PageIntro>
      <nav className="learn-topics" aria-label="학습 주제">
        {catalog.map((series) => (
          <Link
            className="filter-chip"
            key={series.slug}
            href={`#${series.slug}`}
          >
            {series.slug === "cs" ? series.topic : series.title}
          </Link>
        ))}
      </nav>
      <div className="learn-series-list">
        {catalog.map((series) => (
          <section
            key={series.slug}
            id={series.slug}
            className="learn-series-card"
          >
            <header>
              <p className="eyebrow">{series.topic}</p>
              <h2>{series.title}</h2>
              <p className="muted">{series.description}</p>
              <span className="small muted">
                {series.lessons.length
                  ? `${series.lessons.filter((l) => l.published).length}/${series.lessons.length} 공개`
                  : "커리큘럼 준비 중"}
              </span>
            </header>
            {series.lessons.length > 0 && (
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
            )}
            {series.slug === "spring-boot" && (
              <Link className="text-link" href="/lab/spring-mvc">
                Spring MVC 실험 먼저 보기 <ArrowRight size={14} />
              </Link>
            )}
            {series.slug === "database" && (
              <Link className="text-link" href="/lab/concurrency">
                트랜잭션 실험 먼저 보기 <ArrowRight size={14} />
              </Link>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
