import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import {
  parsePost,
  filterPosts,
  type Post,
  type PostMeta,
} from "./content-core";

export const getPosts = cache(async (): Promise<Post[]> => {
  const directory = path.join(process.cwd(), "content/posts");
  const files = (await readdir(directory)).filter((f) => f.endsWith(".mdx"));
  const posts = (
    await Promise.all(
      files.map(async (file) =>
        parsePost(
          file.slice(0, -4),
          await readFile(path.join(directory, file), "utf8"),
        ),
      ),
    )
  ).filter((p): p is Post => p !== null);
  return filterPosts(posts, "", "", "", "newest") as Post[];
});
export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug);
}
export function postMeta(post: Post): PostMeta {
  const { body, toc, ...meta } = post;
  void body;
  void toc;
  return meta;
}
export async function relatedPosts(post: PostMeta) {
  return (await getPosts())
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      post: p,
      score:
        p.tags.filter((t) => post.tags.includes(t)).length * 2 +
        (p.category === post.category ? 1 : 0) +
        (p.project && p.project === post.project ? 2 : 0),
    }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((p) => p.post);
}
