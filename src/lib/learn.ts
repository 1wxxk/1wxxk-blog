import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { headingOutline } from "./content-core";
import {
  learnTracks,
  lessonHref,
  seriesHref,
  type Lesson,
  type Series,
  type Track,
} from "../features/learn/catalog";

// Opt-in only: copying an MDX file here never publishes it by itself.
export function parseReviewedLesson(raw: string) {
  const { data, content } = matter(raw);
  if (data.draft !== false || data.reviewed !== true || !content.trim())
    return null;
  return { body: content, toc: headingOutline(content) };
}

export async function readLesson(
  series: Pick<Series, "slug">,
  lesson: Pick<Lesson, "slug">,
) {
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

export async function getLearnTracks(): Promise<
  Array<
    Omit<Track, "series"> & {
      series: Array<
        Omit<Series, "lessons"> & {
          lessons: Array<Lesson & { published: boolean }>;
        }
      >;
    }
  >
> {
  return Promise.all(
    learnTracks.map(async (track) => ({
      ...track,
      series: await Promise.all(
        track.series.map(async (series) => ({
          ...series,
          lessons: await Promise.all(
            series.lessons.map(async (lesson) => ({
              ...lesson,
              published: !!(await readLesson(series, lesson)),
            })),
          ),
        })),
      ),
    })),
  );
}

export async function getLearnCatalog() {
  const tracks = await getLearnTracks();
  return tracks.flatMap((track) => track.series);
}

export async function publishedSeriesPaths() {
  const catalog = await getLearnCatalog();
  return catalog
    .filter((series) => series.lessons.some((lesson) => lesson.published))
    .map((series) => seriesHref(series));
}

export async function publishedLessonPaths() {
  const catalog = await getLearnCatalog();
  return catalog.flatMap((series) =>
    series.lessons
      .filter((lesson) => lesson.published)
      .map((lesson) => lessonHref(series, lesson)),
  );
}
