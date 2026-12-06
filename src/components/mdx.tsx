import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { Callout, Comparison, MetricCard, BeforeAfter } from "./ui";
import { CodeBlock, CodeTabs, MdxPre } from "./code";
import { ArchitectureDiagram } from "./architecture-diagram";
import { ProfileArchitecture, ProfileBenchmark, ProfilePlayground } from "./agent-profile-visuals";
import { ContextAblationChart, ContextProgressChart, ContextSkillChart, ContextInputChart } from "./agent-context-visuals";
import { NPlusOneVisualizer } from "@/features/lab/n-plus-one";
import { ConcurrencyVisualizer } from "@/features/lab/concurrency";
import { StepVisualizer, MvcVisualizer } from "@/features/lab/mvc";
import { getPosts } from "@/lib/content";
import { ArticleCard } from "./article-card";
import { LearnDiagram, LearnExercise } from "./learn-media";

export function InteractiveDemo({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section aria-label={title || "인터랙티브 실험"}>
      {title && <h3>{title}</h3>}
      {children}
    </section>
  );
}
export async function RelatedArticles({ slugs }: { slugs: string[] }) {
  const posts = (await getPosts()).filter((p) => slugs.includes(p.slug));
  if (!posts.length) return null;
  return (
    <section className="related-articles">
      <h2>함께 읽기</h2>
      {posts.map((p) => (
        <ArticleCard key={p.slug} post={p} compact />
      ))}
    </section>
  );
}
function MetricGroup({ children }: { children: ReactNode }) {
  return <div className="metric-group">{children}</div>;
}

export const mdxComponents = {
  MetricGroup,
  LearnDiagram,
  LearnExercise,
  Callout,
  CodeBlock,
  CodeTabs,
  ArchitectureDiagram,
  ProfileArchitecture,
  ProfileBenchmark,
  ProfilePlayground,
  ContextAblationChart,
  ContextProgressChart,
  ContextSkillChart,
  ContextInputChart,
  Comparison,
  MetricCard,
  InteractiveDemo,
  StepVisualizer,
  BeforeAfter,
  RelatedArticles,
  NPlusOneVisualizer,
  ConcurrencyVisualizer,
  MvcVisualizer,
  pre: MdxPre,
  // The wrapper owns border, radius and horizontal scroll so the table itself
  // can stay display: table and fill the full article width.
  table: (props: React.ComponentPropsWithoutRef<"table">) => (
    <div className="table-wrap">
      <table {...props} />
    </div>
  ),
  a: ({
    href = "",
    children,
    ...props
  }: React.ComponentPropsWithoutRef<"a">) =>
    (href.startsWith("/") || href.startsWith("#")) ? (
      <Link href={href} {...props}>
        {children}
      </Link>
    ) : (
      <a
        href={href}
        {...props}
        {...(href.startsWith("https://")
          ? { target: "_blank", rel: "noreferrer" }
          : {})}
      >
        {children}
      </a>
    ),
  // Use local /public images; always provide meaningful alt, width and height.
  ContentImage: ({
    src,
    alt,
    width = 1200,
    height = 630,
  }: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  }) => (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 760px) 90vw, 744px"
    />
  ),
};
