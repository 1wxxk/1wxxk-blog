import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { projects } from "@/config/projects";

const artwork = {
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
} as const;

export function ProjectGrid() {
  return (
    <div className="portfolio-grid">
      {projects.map((project) => {
        const art = artwork[project.slug];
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
