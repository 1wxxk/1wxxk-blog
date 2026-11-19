import Image from "next/image";

function assertMediaPath(src: string, extension: "png" | "html") {
  const pattern = new RegExp(
    `^/learn-media/java-basics/[a-z0-9-]+/[A-Za-z0-9_-]+\\.${extension}$`,
  );
  if (!pattern.test(src)) throw new Error(`Invalid Learn media path: ${src}`);
}

export function LearnDiagram({
  src,
  alt,
  width,
  height,
  tone = "dark",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  tone?: "light" | "dark";
}) {
  assertMediaPath(src, "png");
  return (
    <figure className="diagram-card">
      <Image
        className={`diagram-${tone}`}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 760px) 90vw, 744px"
      />
    </figure>
  );
}

export function LearnExercise({ src, title }: { src: string; title: string }) {
  assertMediaPath(src, "html");
  return (
    <section className="exercise-frame" aria-label={title}>
      <div className="exercise-label">INTERACTIVE · 직접 실습</div>
      <iframe src={src} title={title} loading="lazy" sandbox="allow-scripts" />
      <a href={src} target="_blank" rel="noreferrer">
        전체 화면으로 실습하기 ↗
      </a>
    </section>
  );
}
