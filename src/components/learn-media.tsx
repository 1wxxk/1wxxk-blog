import { learnDiagrams } from "./learn-diagrams";
import { LearnExerciseFrame } from "./learn-exercise-frame";
import type { LearnDiagramName } from "./learn-diagrams/names";

function assertHtmlMediaPath(src: string) {
  const pattern =
    /^\/learn-media\/java-basics\/[a-z0-9-]+\/[A-Za-z0-9_-]+\.html$/;
  if (!pattern.test(src)) throw new Error(`Invalid Learn media path: ${src}`);
}

/** Renders a hand-built HTML/SVG diagram by name (see learn-diagrams/names). */
export function LearnDiagram({
  name,
  alt,
}: {
  name: LearnDiagramName;
  alt: string;
}) {
  const Diagram = learnDiagrams[name];
  if (!Diagram) throw new Error(`Unknown Learn diagram: ${name}`);
  return (
    <figure className="diagram-card" aria-label={alt}>
      <Diagram />
    </figure>
  );
}

export function LearnExercise({ src, title }: { src: string; title: string }) {
  assertHtmlMediaPath(src);
  return (
    <section className="exercise-frame" aria-label={title}>
      <div className="exercise-label">INTERACTIVE · 직접 실습</div>
      <LearnExerciseFrame src={src} title={title} />
      <a href={src} target="_blank" rel="noreferrer">
        전체 화면으로 실습하기 ↗
      </a>
    </section>
  );
}
