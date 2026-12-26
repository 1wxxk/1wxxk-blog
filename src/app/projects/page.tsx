import type { Metadata } from "next";
import { projects } from "@/config/projects";
import { ProjectGrid } from "@/components/project-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "마이청약, ReplyNoti, AImong, NEMO — 직접 만든 제품과 기술적 문제 해결 기록.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="wrap">
      <header className="portfolio-intro">
        <p className="portfolio-kicker">Projects</p>
        <h1>
          직접 <span>만든 것들</span>
        </h1>
        <div className="portfolio-intro-bottom">
          <p>
            일상에서 발견한 문제를 코드로 해결하며 만든 프로젝트들입니다. 하나씩
            만들 때마다 새로운 것을 배웁니다.
          </p>
          <span>{projects.length} projects</span>
        </div>
      </header>
      <ProjectGrid />
    </div>
  );
}
