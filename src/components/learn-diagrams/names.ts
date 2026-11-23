/** Every Learn diagram, keyed as `<lesson-slug>/<two-digit-number>`.
 *  Plain data so tests can import it without compiling any JSX. */
export const learnDiagramNames = [
  "access-modifiers/01",
  "access-modifiers/02",
  "classes-and-data/01",
  "classes-and-data/02",
  "classes-and-data/03",
  "classes-and-data/04",
  "classes-and-data/05",
  "classes-and-data/06",
  "constructors/01",
  "constructors/02",
  "constructors/04",
  "jvm-memory-and-static/01",
  "jvm-memory-and-static/02",
  "jvm-memory-and-static/03",
  "jvm-memory-and-static/08",
  "jvm-memory-and-static/09",
  "jvm-memory-and-static/10",
  "jvm-memory-and-static/11",
  "jvm-memory-and-static/12",
  "object-oriented-programming/01",
  "packages/01",
  "packages/02",
  "primitive-and-reference/01",
  "primitive-and-reference/02",
  "primitive-and-reference/04",
  "primitive-and-reference/05",
  "primitive-and-reference/06",
  "primitive-and-reference/07",
] as const;

export type LearnDiagramName = (typeof learnDiagramNames)[number];
