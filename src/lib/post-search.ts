import type { PostMeta } from "./content-core";
export function filterPosts(
  posts: PostMeta[],
  query: string,
  category: string,
  tag: string,
  order: "newest" | "oldest",
): PostMeta[] {
  const normalize = (s: string) =>
    s.normalize("NFC").toLocaleLowerCase("ko-KR");
  const q = normalize(query.trim());
  return posts
    .filter(
      (p) =>
        (!category || p.category === category) &&
        (!tag || p.tags.includes(tag)) &&
        (!q ||
          normalize(
            [p.title, p.description, p.category, ...p.tags].join(" "),
          ).includes(q)),
    )
    .sort(
      (a, b) =>
        (order === "oldest" ? 1 : -1) *
        (a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug)),
    );
}
