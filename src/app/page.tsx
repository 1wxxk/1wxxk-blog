import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { getPosts } from "@/lib/content";
import { SectionTitle, JsonLd } from "@/components/ui";
import { ArticleCard } from "@/components/article-card";
import { getLearnTracks } from "@/lib/learn";
import { ProjectGrid } from "@/components/project-grid";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const posts = await getPosts();
  const tracks = await getLearnTracks();
  return (
    <div className="wrap">
      <section className="home-hero home-hero-simple">
        <div>
          <p className="eyebrow">1wxxk</p>
          <h1>
            코드 너머의
            <br />
            <span>동작을 탐구합니다.</span>
          </h1>
          <p className="hero-description">
            Java와 Spring을 공부하며 마주한 질문을
            <br />
            코드와 실험으로 풀어갑니다.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/blog">
              글 읽기 <ArrowRight size={15} />
            </Link>
            <Link className="button" href="/about">
              이력서 보기 <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="home-section">
        <SectionTitle
          number="01"
          title="대표 실험"
          href="/lab"
          label="실험실 둘러보기"
        />
        <div className="featured-lab featured-lab-simple">
          <div className="featured-copy">
            <span className="eyebrow">JPA · PERFORMANCE</span>
            <h3>한 번 조회했는데, 쿼리는 왜 늘어날까?</h3>
            <p>N+1 문제와 해결 방법을 직접 조작하며 살펴봅니다.</p>
            <Link className="text-link" href="/lab/n-plus-one">
              실험해 보기 <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="home-section">
        <SectionTitle
          number="02"
          title="최근 글"
          href="/blog"
          label="모든 글 보기"
        />
        {posts.slice(0, 3).map((post) => (
          <ArticleCard key={post.slug} post={post} compact />
        ))}
      </section>
      <section className="home-section">
        <SectionTitle
          number="03"
          title="학습 시리즈"
          href="/learn"
          label="학습 경로 보기"
        />
        <div className="home-paths">
          {tracks.map((track) => {
            const publishedLessons = track.series.reduce(
              (sum, series) =>
                sum +
                series.lessons.filter((lesson) => lesson.published).length,
              0,
            );
            return (
              <Link
                key={track.slug}
                className="home-path"
                href={`/learn#${track.slug}`}
              >
                <span className="eyebrow">STAGE {track.stage}</span>
                <h3>
                  <span className="home-path-title">{track.title}</span>{" "}
                  <ArrowRight size={15} />
                </h3>
                <p>{track.description}</p>
                <span className="small muted">
                  {publishedLessons > 0
                    ? `${track.series.length}개 시리즈 · ${publishedLessons}개 공개`
                    : `${track.series.length}개 시리즈 · 준비 중`}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="home-section">
        <SectionTitle
          number="04"
          title="Projects"
          href="/projects"
          label="프로젝트 보기"
        />
        <ProjectGrid />
      </section>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          description: site.description,
          inLanguage: "ko-KR",
        }}
      />
    </div>
  );
}
