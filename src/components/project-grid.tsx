import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/config/projects";

type ProjectArtwork = {
  year: string;
  role: string;
  icon: string;
  summary: string;
};

const artwork: Record<(typeof projects)[number]["slug"], ProjectArtwork> = {
  nemo: {
    year: "2025",
    role: "Backend · Team",
    icon: "/images/projects/nemo.png",
    summary:
      "흩어진 네컷사진을 저장하고 추억을 다시 꺼내 볼 수 있는 사진 관리 서비스.",
  },
  aimong: {
    year: "2026",
    role: "PM · Backend",
    icon: "/images/projects/aimong.png",
    summary: "초등학생이 문제와 학습 미션을 통해 AI를 이해하는 학습 서비스.",
  },
  replynoti: {
    year: "2026",
    role: "Solo Design & Dev",
    icon: "/images/replynoti/logo.png",
    summary:
      "ChatGPT 답변이 끝나면 Windows 알림으로 알려주는 무료 오픈소스 앱.",
  },
  "my-cheongyak": {
    year: "2026",
    role: "Backend · Team",
    icon: "/images/projects/my-cheongyak.png",
    summary:
      "서울·경기 청약 공고 탐색·설명 가능한 자격 분석 서비스와 인터랙티브 설계문서 포털.",
  },
};

export function ProjectGrid() {
  return (
    <div className="portfolio-grid">
      {projects.map((project) => {
        const art = artwork[project.slug];
        const portalHref = "portal" in project ? project.portal : undefined;
        if (portalHref) {
          return (
            <article className="portfolio-card" key={project.slug}>
              <div className="portfolio-card-link">
                <Link
                  href={`/projects/${project.slug}`}
                  className={`portfolio-art portfolio-art--${project.slug}`}
                  aria-label={`${project.name} 프로젝트 보기`}
                >
                  <span className="portfolio-year">{art.year}</span>
                  {"status" in project && project.status === "in-progress" && (
                    <span className="portfolio-status portfolio-status-card">
                      진행 중
                    </span>
                  )}
                  <Image
                    className="portfolio-icon"
                    src={art.icon}
                    alt=""
                    width={96}
                    height={96}
                  />
                </Link>
                <div className="portfolio-copy">
                  <div className="portfolio-card-heading">
                    <h3>
                      <Link href={`/projects/${project.slug}`}>
                        {project.name}
                      </Link>
                    </h3>
                    <span>{art.role}</span>
                  </div>
                  <p>{art.summary}</p>
                  <div className="portfolio-card-actions">
                    <Link
                      className="portfolio-more"
                      href={`/projects/${project.slug}`}
                    >
                      프로젝트 보기 <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <div className="portfolio-sub-links">
                      {project.service && (
                        <a
                          className="portfolio-sub-link"
                          href={project.service}
                          target="_blank"
                          rel="noreferrer"
                        >
                          서비스 <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      <a className="portfolio-sub-link" href={portalHref}>
                        문서 포털 <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        }
        return (
          <article className="portfolio-card" key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="portfolio-card-link"
              aria-label={`${project.name} 프로젝트 보기`}
            >
              <div className={`portfolio-art portfolio-art--${project.slug}`}>
                <span className="portfolio-year">{art.year}</span>
                <Image
                  className="portfolio-icon"
                  src={art.icon}
                  alt=""
                  width={96}
                  height={96}
                />
              </div>
              <div className="portfolio-copy">
                <div className="portfolio-card-heading">
                  <h3>{project.name}</h3>
                  <span>{art.role}</span>
                </div>
                <p>{art.summary}</p>
                <span className="portfolio-more">
                  프로젝트 보기 <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
