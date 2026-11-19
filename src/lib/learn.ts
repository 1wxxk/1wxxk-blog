import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { headingOutline } from "./content-core";
import {
  learnSeries,
  lessonHref,
  type Lesson,
  type Series,
} from "../features/learn/catalog";

// Opt-in only: copying an MDX file here never publishes it by itself.
export function parseReviewedLesson(raw: string) {
  const { data, content } = matter(raw);
  if (data.draft !== false || data.reviewed !== true || !content.trim())
    return null;
  return { body: content, toc: headingOutline(content) };
}

export async function readLesson(series: Series, lesson: Lesson) {
  try {
    const raw = await readFile(
      path.join(
        process.cwd(),
        "content/learn",
        series.slug,
        `${lesson.slug}.mdx`,
      ),
      "utf8",
    );
    return parseReviewedLesson(raw);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export async function getLearnCatalog() {
  return Promise.all(
    learnSeries.map(async (series) => ({
      ...series,
      lessons: await Promise.all(
        series.lessons.map(async (lesson) => ({
          ...lesson,
          published: !!(await readLesson(series, lesson)),
        })),
      ),
    })),
  );
}

export async function publishedLessonPaths() {
  const catalog = await getLearnCatalog();
  return catalog.flatMap((series) =>
    series.lessons
      .filter((lesson) => lesson.published)
      .map((lesson) => lessonHref(series, lesson)),
  );
}
