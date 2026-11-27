import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/config/projects";
import { PageIntro } from "@/components/ui";
export const metadata: Metadata = {
  title: "Projects",
  description:
    "NEMO, AImong, ReplyNoti의 백엔드 설계와 성능 최적화, 로컬 유틸리티 개발 기록.",
  alternates: { canonical: "/projects" },
};
export default function ProjectsPage() {
  return (
    <div className="wrap">
      <PageIntro
        eyebrow="PROJECTS / FROM PROBLEM TO PROOF"
        title="만들면서 만난 문제들"
      >
        <p>
          기술을 사용한 목록보다, 선택의 이유를 기록합니다.
          <br />
          문제의 원인부터 해결 방법, 검증 결과와 남은 한계까지.
        </p>
      </PageIntro>
      <div className="project-list">
        {projects.map((p) => (
          <article className="project-card" key={p.slug}>
            <div className="project-art" aria-hidden="true">
              {p.slug === "nemo" ? (
                <div className="nemo-art">
                  <div className="photo-strip">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="photo-strip">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              ) : p.slug === "replynoti" ? (
                <Image
                  src="/images/replynoti/logo.png"
                  alt=""
                  width={100}
                  height={100}
                  style={{ objectFit: "contain" }}
                />
              ) : (
                <div className="aimong-mark">
                  Ai<span style={{ fontWeight: 300 }}>mong</span>
                </div>
              )}
            </div>
            <div className="project-card-content">
              <p className="eyebrow">{p.role}</p>
              <h2>
                {p.name}
                <span className="korean">{p.korean}</span>
              </h2>
              <h3>{p.tagline}</h3>
              <p>{p.description}</p>
              <div className="tags">
                {p.stack.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <Link className="text-link" href={`/projects/${p.slug}`}>
                프로젝트와 문제 해결 과정 <ArrowUpRight size={15} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
