import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/config/projects";
import { projectStories } from "@/config/project-stories";
import { ArchitectureExplorer } from "@/components/architecture-explorer";
import { Evidence } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return p
    ? {
        title: p.name,
        description: p.description,
        alternates: { canonical: `/projects/${slug}` },
      }
    : {};
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const story = projectStories[p.slug];
  const portalHref = "portal" in p ? p.portal : "";
  return (
    <article
      className="wrap project-detail portfolio-detail"
      data-pagefind-body
      data-pagefind-meta="kind:프로젝트"
    >
      <header className="page-intro portfolio-detail-header">
        <Link className="breadcrumb" href="/projects">
          <ArrowLeft size={13} /> Projects
        </Link>
        <div className="portfolio-detail-heading">
          <Image
            className="portfolio-detail-icon"
            src={story.icon}
            alt=""
            width={80}
            height={80}
          />
          <div>
            <p className="eyebrow">
              {story.year} · {p.role}
              {"status" in p && p.status === "in-progress" && (
                <span className="portfolio-status portfolio-status-detail">
                  진행 중
                </span>
              )}
            </p>
            <h1>{p.name}</h1>
            <p className="small muted">{p.korean}</p>
          </div>
        </div>
        <h2 className="portfolio-tagline">{p.tagline}</h2>
        <p className="intro-copy">{p.description}</p>
        <div className="tags" style={{ marginTop: 20 }}>
          {p.stack.map((s) => (
            <span className="tag" key={s}>
              {s}
            </span>
          ))}
          {p.slug === "replynoti" && (
            <>
              <span className="tag">MIT License</span>
              <span className="tag">Beta</span>
            </>
          )}
        </div>
        {(p.github || p.service || portalHref) && (
          <div className="hero-actions portfolio-actions">
            {p.service && (
              <a
                className="button primary"
                href={p.service}
                {...(p.service.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {p.slug === "replynoti" ? "다운로드" : "서비스 보기"}{" "}
                <ArrowUpRight size={15} />
              </a>
            )}
            {portalHref && (
              <a className="button" href={portalHref}>
                설계문서 포털 <ArrowUpRight size={15} />
              </a>
            )}
            {p.github && (
              <a
                className="button"
                href={p.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
      </header>
      {p.slug === "replynoti" && (
        <figure className="portfolio-screenshot">
          <Image
            src="/images/replynoti/settings-ko-dark.png"
            alt="ReplyNoti 한국어 다크 테마 설정 화면"
            width={1500}
            height={1290}
            sizes="(max-width: 760px) 90vw, 820px"
          />
          <figcaption>
            실제 UI의 내장 데모 데이터를 사용한 설정 화면입니다.
          </figcaption>
        </figure>
      )}
      <section className="lab-section portfolio-story">
        <p className="eyebrow">WHY I BUILT IT</p>
        <h2>개발 배경</h2>
        {story.context.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
      <section className="lab-section portfolio-story">
        <p className="eyebrow">FEATURES</p>
        <h2>주요 기능</h2>
        <div className="portfolio-features">
          {story.features.map((feature) => (
            <div key={feature.title} className="portfolio-feature">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="lab-section portfolio-story">
        <p className="eyebrow">ARCHITECTURE</p>
        <h2>아키텍처</h2>
        <ArchitectureExplorer
          slug={p.slug}
          chart={p.diagram}
          caption={p.diagramNote}
          description={
            p.slug === "nemo"
              ? "Client에서 Spring Boot API로, JPA를 통해 PostgreSQL에 접근하고 AWS S3와 외부 QR API를 연결합니다."
              : p.slug === "replynoti"
                ? "UI Automation으로 상태를 읽고 Rust 상태 머신과 스마트 알림 정책을 거쳐 Windows 알림을 보냅니다."
                : p.slug === "my-cheongyak"
                  ? "Spring Security REST API가 공고·비회원 임시입력·자격분석 도메인으로 연결되고 수집 스케줄러가 청약홈 공공 API를 PostgreSQL에 저장합니다."
                  : "학습 Client에서 Spring Boot와 문제은행·학습 미션 도메인으로 연결합니다. Firebase 세부 연동은 확인 예정입니다."
          }
        />
      </section>
      <section className="lab-section portfolio-story">
        <p className="eyebrow">ENGINEERING CHALLENGES</p>
        <h2>기술적 도전</h2>
        {p.problems.map((problem) => (
          <section className="portfolio-challenge" key={problem.title}>
            <h3>{problem.title}</h3>
            <p>{problem.cause}</p>
            <p>{problem.solution}</p>
            <p>{problem.result}</p>
            <p>{problem.tradeoff}</p>
            {(problem.lab || problem.article) && (
              <div className="contact-links">
                {problem.lab && (
                  <Link className="text-link" href={`/lab/${problem.lab}`}>
                    원리를 실험하기 <ArrowUpRight size={14} />
                  </Link>
                )}
                {problem.article && (
                  <Link className="text-link" href={`/blog/${problem.article}`}>
                    관련 기술 글 <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            )}
          </section>
        ))}
      </section>
      {p.slug === "nemo" && (
        <section className="lab-section portfolio-story">
          <p className="eyebrow">RESULTS</p>
          <h2>성능 측정 기록</h2>
          <Evidence />
        </section>
      )}
      <section className="lab-section portfolio-story">
        <p className="eyebrow">RETROSPECTIVE</p>
        <h2>회고 및 개선 방향</h2>
        <p>{story.reflection}</p>
        <p className="small muted">{story.scope}</p>
      </section>
      {p.slug === "replynoti" && (
        <section className="lab-section portfolio-story">
          <h2>개발 과정 더 읽기</h2>
          <p>
            UI Automation, 상태 머신, 스마트 알림의 구현 방식은 기술 블로그에서
            자세히 설명했습니다.
          </p>
          <Link className="text-link" href="/blog/replynoti-development">
            ReplyNoti 개발기 읽기 <ArrowUpRight size={14} />
          </Link>
        </section>
      )}
    </article>
  );
}
