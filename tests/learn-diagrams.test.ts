import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { learnDiagramNames } from "../src/components/learn-diagrams/names";

const learnRoot = path.resolve("content/learn");
const mediaRoot = path.resolve("public/learn-media");

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? walk(path.join(dir, entry.name))
        : [path.join(dir, entry.name)],
    ),
  );
  return nested.flat();
}

async function diagramTags() {
  const files = (await walk(learnRoot)).filter((file) => file.endsWith(".mdx"));
  const tags: { file: string; tag: string }[] = [];
  for (const file of files) {
    const source = await readFile(file, "utf8");
    for (const match of source.matchAll(/<LearnDiagram\b[^>]*>/g)) {
      tags.push({ file: path.relative(learnRoot, file), tag: match[0] });
    }
  }
  return tags;
}

test("every LearnDiagram references a registered HTML diagram by name", async () => {
  const tags = await diagramTags();
  assert.equal(tags.length, 28);
  for (const { file, tag } of tags) {
    assert.doesNotMatch(tag, /\bsrc=/, `${file} still uses an image src`);
    const name = tag.match(/\bname="([a-z0-9-]+\/\d{2})"/)?.[1];
    assert.ok(name, `${file} has a LearnDiagram without a name: ${tag}`);
    assert.ok(
      (learnDiagramNames as readonly string[]).includes(name),
      `${file} references an unregistered diagram: ${name}`,
    );
    assert.match(tag, /\balt="[^"]+"/, `${file} needs an alt text: ${tag}`);
  }
});

test("every registered diagram is used exactly once", async () => {
  const used = (await diagramTags()).map(
    ({ tag }) => tag.match(/\bname="([^"]+)"/)?.[1],
  );
  assert.equal(new Set(used).size, used.length, "a diagram is used twice");
  assert.deepEqual([...used].sort(), [...learnDiagramNames].sort());
});

test("Learn media no longer ships PNG diagrams", async () => {
  const files = await walk(mediaRoot);
  assert.deepEqual(
    files.filter((file) => file.toLowerCase().endsWith(".png")),
    [],
  );
});
