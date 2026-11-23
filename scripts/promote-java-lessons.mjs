// Explicit one-time promotion of the eight user-authorized local learning drafts.
// This is deliberately not part of the build or deploy pipeline.
// Outdated: Learn diagrams are now HTML/SVG components (src/components/learn-diagrams),
// so the PNG-based <LearnDiagram src=... /> output below must not be regenerated.
import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";

if (!process.argv.includes("--confirmed-publication")) {
  throw new Error("Explicit publication authorization is required.");
}

const slugs = [
  "classes-and-data",
  "primitive-and-reference",
  "object-oriented-programming",
  "constructors",
  "packages",
  "access-modifiers",
  "jvm-memory-and-static",
  "final",
];
const draftRoot = path.resolve("content/learn-drafts/java-basics");
const publicRoot = path.resolve("public/learn-media/java-basics");
const targetRoot = path.resolve("content/learn/java-basics");
const lightDiagrams = new Set([
  "access-modifiers/01-image.png",
  "access-modifiers/02-image.png",
  "constructors/02-image.png",
  "jvm-memory-and-static/02-image.png",
  "jvm-memory-and-static/03-image.png",
  "jvm-memory-and-static/09-image.png",
  "jvm-memory-and-static/10-image.png",
  "primitive-and-reference/06-image.png",
  "primitive-and-reference/07-image.png",
]);
const escapeAttribute = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
let imageCount = 0,
  exerciseCount = 0;

function tableToMarkdown(table) {
  const rows = [...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((r) =>
    [...r[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) =>
      c[1]
        .trim()
        .replace(/\s*\n\s*/g, " ")
        .replaceAll("|", "\\|"),
    ),
  );
  if (!rows.length || rows.some((row) => row.length !== rows[0].length))
    throw new Error("Unexpected table structure");
  const line = (row) => `| ${row.join(" | ")} |`;
  return `\n${line(rows[0])}\n${line(rows[0].map(() => "---"))}\n${rows.slice(1).map(line).join("\n")}\n`;
}

function escapeMdxText(line) {
  // Preserve Markdown code spans, but encode MDX expression delimiters in prose.
  return line
    .split(/(`+[^`\n]*`+)/g)
    .map((part, idx) =>
      idx % 2
        ? part
        : part
            .replaceAll("{", "&#123;")
            .replaceAll("}", "&#125;")
            .replaceAll("<", "&lt;"),
    )
    .join("");
}

async function publishAsset(relative, slug, ext) {
  const pattern = new RegExp(`^${slug}/[A-Za-z0-9_-]+\\.${ext}$`);
  if (!pattern.test(relative))
    throw new Error(`Unexpected asset path: ${relative}`);
  const destination = path.join(publicRoot, relative);
  const source = path.join(draftRoot, "assets", relative);
  await mkdir(path.dirname(destination), { recursive: true });
  await copyFile(source, destination);
  return { source, url: `/learn-media/java-basics/${relative}` };
}

async function convertText(text, slug) {
  const normalized = text
    .replace(/<synced-block\b[^>]*>|<\/synced-block>/g, "")
    .replace(/<span\b[^>]*>|<\/span>/g, "")
    .replace(/<h1>\s*([^<]+?)\s*<\/h1>/g, "## $1")
    .replace(/<p\s*\/>|<\/?p>/g, "")
    .replace(/<code>([\s\S]*?)<\/code>/g, "`$1`")
    .replace(/<table\b[^>]*>[\s\S]*?<\/table>/g, tableToMarkdown);
  return (
    await Promise.all(
      normalized.split("\n").map(async (line) => {
        const img = line
          .trim()
          .match(/^!\[([^\]]*)\]\(assets\/([^ )]+\.png)\)$/);
        if (img) {
          const [, alt, relative] = img;
          const { source, url } = await publishAsset(relative, slug, "png");
          const data = await readFile(source);
          if (data.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a")
            throw Error(`Invalid PNG: ${relative}`);
          imageCount++;
          return `<LearnDiagram src="${url}" alt="${escapeAttribute(alt)}" width={${data.readUInt32BE(16)}} height={${data.readUInt32BE(20)}} tone="${lightDiagrams.has(relative) ? "light" : "dark"}" />`;
        }
        const embed = line
          .trim()
          .match(
            /^<iframe src="assets\/([^" ]+\.html)" title="([^"]+)"[^>]*><\/iframe>$/,
          );
        if (embed) {
          const [, original, title] = embed;
          const relative = original.replace(/\.html$/, "-blog.html");
          const { url } = await publishAsset(relative, slug, "html");
          exerciseCount++;
          return `<LearnExercise src="${url}" title="${escapeAttribute(title)}" />`;
        }
        if (/^\s*\[실습을 전체 화면으로 열기\]\(assets\//.test(line)) return "";
        if (
          line.includes("app.notion.com") ||
          line.includes("notion-file-block://") ||
          /<\/?[a-z][a-z-]*\b[^>]*>/i.test(line.replace(/`[^`]*`/g, ""))
        )
          throw Error(`Unconverted source markup in ${slug}`);
        return escapeMdxText(line.replace(/^# /, "## "));
      }),
    )
  ).join("\n");
}

async function convertDraft(content, slug) {
  const source = content
    .replace(/^\s*# [^\n]+\n/, "")
    .replace(/^\s*> 비공개 작업용 원문 변환본\.[^\n]*\n/, "");
  const lines = source.replaceAll("\r\n", "\n").split("\n");
  let prose = [],
    pieces = [];
  for (let i = 0; i < lines.length; i++) {
    const start = lines[i].match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (!start) {
      prose.push(lines[i]);
      continue;
    }
    pieces.push(await convertText(prose.join("\n"), slug));
    prose = [];
    const fence = start[1],
      code = [lines[i]];
    let closed = false;
    while (++i < lines.length) {
      const stop = lines[i].match(/^\s*(`{3,}|~{3,})\s*$/);
      if (stop && stop[1][0] === fence[0] && stop[1].length >= fence.length) {
        code.push(lines[i]);
        closed = true;
        break;
      }
      // The one four-backtick source fence contains a stray opening three-backtick line.
      if (fence.length === 4 && code.length === 1 && lines[i].trim() === "```")
        continue;
      code.push(lines[i]);
    }
    if (!closed) throw Error(`Unclosed code fence in ${slug}`);
    pieces.push(code.join("\n"));
  }
  pieces.push(await convertText(prose.join("\n"), slug));
  const body = pieces.join("\n").trim();
  const tree = unified().use(remarkParse).use(remarkMdx).parse(body);
  function verify(node) {
    if (
      node.type === "mdxjsEsm" ||
      node.type === "mdxFlowExpression" ||
      node.type === "mdxTextExpression"
    )
      throw Error(`Unexpected code in ${slug}`);
    if (["mdxJsxFlowElement", "mdxJsxTextElement"].includes(node.type)) {
      if (!["LearnDiagram", "LearnExercise"].includes(node.name))
        throw Error(`Unexpected component ${node.name}`);
      for (const attribute of node.attributes) {
        if (
          attribute.type !== "mdxJsxAttribute" ||
          (typeof attribute.value === "object" &&
            attribute.value !== null &&
            !/^[0-9]+$/.test(attribute.value.value))
        )
          throw Error(`Unexpected expression in ${slug}`);
      }
    }
    for (const child of node.children ?? []) verify(child);
  }
  verify(tree);
  return body;
}

await mkdir(targetRoot, { recursive: true });
await mkdir(publicRoot, { recursive: true });
// Standalone demo pages retain their relative body-font URL.
await copyFile(
  "public/fonts/PretendardVariable.woff2",
  path.join(publicRoot, "PretendardVariable.woff2"),
);
await copyFile(
  "public/fonts/OFL.txt",
  path.join(publicRoot, "Pretendard-OFL.txt"),
);
for (const slug of slugs) {
  const { data, content } = matter(
    await readFile(path.join(draftRoot, `${slug}.md`), "utf8"),
  );
  const body = await convertDraft(content, slug);
  await writeFile(
    path.join(targetRoot, `${slug}.mdx`),
    `---\ntitle: ${JSON.stringify(data.title)}\ndraft: false\nreviewed: true\n---\n\n${body}\n`,
    "utf8",
  );
  console.log(`Published content: ${slug}`);
}
if (imageCount !== 28 || exerciseCount !== 9)
  throw Error(
    `Unexpected media counts: ${imageCount} images, ${exerciseCount} exercises`,
  );
console.log(
  `Promoted ${slugs.length} lessons, ${imageCount} images and ${exerciseCount} exercises.`,
);
