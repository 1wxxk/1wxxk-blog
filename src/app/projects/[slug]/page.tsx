import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/config/projects";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Evidence, Callout } from "@/components/ui";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params,
    p = projects.find((p) => p.slug === slug);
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
  const { slug } = await params,
    p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <article className="wrap project-detail">
      <header className="page-intro">
        <Link className="breadcrumb" href="/projects">
          <ArrowLeft size={13} />
          Projects
        </Link>
        <p className="eyebrow">PROJECT CASE STUDY / {p.role}</p>
        <div className="project-title-row" style={{ marginTop: 15 }}>
          <h1>{p.name}</h1>
          <span>{p.korean}</span>
        </div>
        <p className="intro-copy">{p.description}</p>
        <div className="tags" style={{ marginTop: 25 }}>
          {p.stack.map((s) => (
            <span className="tag" key={s}>
              {s}
            </span>
          ))}
        </div>
        <div className="contact-links" style={{ marginTop: 20 }}>
          {p.github ? (
            <a
              className="text-link"
              href={p.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={14} />
            </a>
          ) : (
            <span className="small muted">GitHub 링크 미등록</span>
          )}
          {p.service ? (
            <a
              className="text-link"
              href={p.service}
              target="_blank"
              rel="noreferrer"
            >
              {p.slug === "replynoti" ? "다운로드" : "서비스"}{" "}
              <ArrowUpRight size={14} />
            </a>
          ) : (
            <span className="small muted">서비스 링크 미등록</span>
          )}
        </div>
      </header>
      {p.slug === "replynoti" && (
        <section className="lab-section">
          <h2>실제 설정 화면</h2>
          <Image
            src="/images/replynoti/settings-ko-dark.png"
            alt="ReplyNoti 한국어 다크 테마 설정 화면"
            width={1500}
            height={1290}
            sizes="(max-width: 760px) 90vw, 820px"
            style={{ width: "100%", height: "auto", borderRadius: "12px" }}
          />
          <p className="small muted">
            실제 UI의 내장 데모 데이터를 사용한 화면입니다.
          </p>
          <Link className="text-link" href="/blog/replynoti-development">
            전체 기술 개발기 <ArrowUpRight size={14} />
          </Link>
        </section>
      )}
      <section className="lab-section">
        <h2>담당한 일</h2>
        <ul className="prose" style={{ paddingLeft: 20, listStyle: "disc" }}>
          {p.responsibilities.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>
      <section className="lab-section">
        <h2>{p.slug === "replynoti" ? "앱의 큰 구조" : "서비스의 큰 구조"}</h2>
        <ArchitectureDiagram
          chart={p.diagram}
          caption={p.diagramNote}
          description={`${p.name} 개념 아키텍처. ${p.slug === "nemo" ? "Client에서 Spring Boot API로, JPA를 통해 PostgreSQL에 접근하고 AWS S3와 외부 QR API를 연결합니다." : p.slug === "replynoti" ? "UI Automation으로 상태를 읽고 Rust 상태 머신과 스마트 알림 정책을 거쳐 Windows 알림을 보냅니다." : "학습 Client에서 Spring Boot와 문제은행·학습 미션 도메인으로 연결합니다. Firebase 세부 연동은 확인 예정입니다."}`}
        />
      </section>
      <section className="lab-section">
        <h2>해결한 기술적 문제</h2>
        {p.problems.map((problem, i) => (
          <section className="project-problem" key={problem.title}>
            <p className="eyebrow" style={{ marginBottom: 10 }}>
              ENGINEERING NOTE / 0{i + 1}
            </p>
            <h3>{problem.title}</h3>
            <h4>원인</h4>
            <p>{problem.cause}</p>
            <h4>선택한 해결 방법</h4>
            <p>{problem.solution}</p>
            <h4>적용 결과</h4>
            <p>{problem.result}</p>
            <h4>트레이드오프</h4>
            <p>{problem.tradeoff}</p>
            <h4>배운 점</h4>
            <p>{problem.learning}</p>
            <div className="contact-links">
              {problem.lab && (
                <Link className="text-link" href={`/lab/${problem.lab}`}>
                  원리를 실험하기 <ArrowUpRight size={14} />
                </Link>
              )}
              <Link className="text-link" href={`/blog/${problem.article}`}>
                관련 기술 글 <ArrowUpRight size={14} />
              </Link>
            </div>
          </section>
        ))}
      </section>
      {p.slug === "nemo" && (
        <section className="lab-section">
          <h2>성능 측정 기록</h2>
          <Evidence />
        </section>
      )}
      <Callout title="이 사례의 공개 범위">
        {p.slug === "replynoti"
          ? "Windows 11 x64 및 공식 ChatGPT 데스크톱 앱 Chat 모드 대상 비공식 실험적 베타입니다. 다른 환경과 앱 버전의 호환성은 추가 검증이 필요합니다. 미리보기는 로컬에서 처리하지만 Windows 알림 기록에 남을 수 있습니다. 설치 파일은 코드 서명되지 않았습니다."
          : "제공된 프로젝트 설명과 측정 결과를 기준으로 작성했습니다. 저장소·테스트 원본·전체 운영 구성·미공개 정책은 자료 확인 후 보완합니다. 외부 API 최적화와 모니터링의 세부 수치는 기재하지 않았습니다."}
      </Callout>
    </article>
  );
}
