import { categories, type Category } from "../config/site";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import { toString } from "mdast-util-to-string";
import GithubSlugger from "github-slugger";
import { labs } from "../features/lab/catalog";
import { projects } from "../config/projects";
export { filterPosts } from "./post-search";
export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: Category;
  tags: string[];
  readingMinutes: number;
  sample: boolean;
  project?: string;
  lab?: string;
}
export interface Post extends PostMeta {
  body: string;
  toc: { id: string; text: string; level: number }[];
}
export function parsePost(slug: string, raw: string): Post | null {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
    throw new Error(`잘못된 글 파일명: ${slug}`);
  const { data, content } = matter(raw);
  if (data.draft === true) return null;
  for (const key of ["title", "description", "date", "category"])
    if (typeof data[key] !== "string" || !data[key].trim())
      throw new Error(
        `${slug}: ${key} 문자열이 필요합니다. 날짜는 따옴표로 감싸세요.`,
      );
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
    Number.isNaN(Date.parse(data.date)) ||
    new Date(data.date).toISOString().slice(0, 10) !== data.date
  )
    throw new Error(`${slug}: 올바른 YYYY-MM-DD 날짜가 필요합니다.`);
  if (!categories.includes(data.category))
    throw new Error(`${slug}: 알 수 없는 카테고리 ${data.category}`);
  if (
    !Array.isArray(data.tags) ||
    !data.tags.every(
      (t: unknown) => typeof t === "string" && t.trim().length > 0,
    )
  )
    throw new Error(`${slug}: tags는 비어 있지 않은 문자열 배열이어야 합니다.`);
  for (const key of ["project", "lab"])
    if (data[key] !== undefined && typeof data[key] !== "string")
      throw new Error(`${slug}: ${key}는 문자열이어야 합니다.`);
  if (data.lab && !labs.some((l) => l.slug === data.lab))
    throw new Error(`${slug}: 등록되지 않은 Lab ${data.lab}`);
  if (data.project && !projects.some((p) => p.slug === data.project))
    throw new Error(`${slug}: 등록되지 않은 프로젝트 ${data.project}`);
  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    category: data.category,
    tags: Array.from(new Set(data.tags as string[])),
    readingMinutes: Math.max(1, Math.ceil(content.length / 650)),
    sample: data.sample === true,
    project: data.project,
    lab: data.lab,
    body: content,
    toc: headingOutline(content),
  };
}
export function headingOutline(body: string): Post["toc"] {
  const tree = unified().use(remarkParse).use(remarkMdx).parse(body);
  const slugger = new GithubSlugger();
  const outline: Post["toc"] = [];
  // Include every heading in slug accounting, even H1 headings excluded from the TOC.
  const walk = (node: typeof tree | (typeof tree.children)[number]) => {
    if (node.type === "heading") {
      const text = toString(node),
        id = slugger.slug(text);
      if (node.depth === 2 || node.depth === 3)
        outline.push({ id, text, level: node.depth });
    }
    if ("children" in node)
      for (const child of node.children)
        walk(child as (typeof tree.children)[number]);
  };
  walk(tree);
  return outline;
}
