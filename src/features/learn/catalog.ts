import javaTrack from "./tracks/java.json";
import springWebTrack from "./tracks/spring-web.json";
import databaseTrack from "./tracks/database.json";
import springDbTrack from "./tracks/spring-db.json";
import jpaTrack from "./tracks/jpa.json";
import advancedTrack from "./tracks/advanced.json";
import type { Lesson, Series, Track } from "./types";

export type { Lesson, Series, Track };

export const learnTracks: Track[] = [
  javaTrack,
  springWebTrack,
  databaseTrack,
  springDbTrack,
  jpaTrack,
  advancedTrack,
];

export const learnSeries: Series[] = learnTracks.flatMap(
  (track) => track.series,
);

export function seriesHref(series: Pick<Series, "slug">) {
  return `/learn/${series.slug}`;
}

export function lessonHref(
  series: Pick<Series, "slug">,
  lesson: Pick<Lesson, "slug">,
) {
  return `/learn/${series.slug}/${lesson.slug}`;
}
