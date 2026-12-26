import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import {
  EXERCISE_HEIGHT_MESSAGE,
  EXERCISE_HEIGHT_REQUEST,
  parseExerciseHeight,
} from "../src/lib/exercise-height";

const mediaRoot = path.resolve("public/learn-media");

async function exerciseFiles() {
  const files: string[] = [];
  for (const series of await readdir(mediaRoot, { withFileTypes: true })) {
    if (!series.isDirectory()) continue;
    const seriesDir = path.join(mediaRoot, series.name);
    for (const lesson of await readdir(seriesDir, { withFileTypes: true })) {
      if (!lesson.isDirectory()) continue;
      const lessonDir = path.join(seriesDir, lesson.name);
      for (const entry of await readdir(lessonDir)) {
        if (entry.endsWith(".html")) files.push(path.join(lessonDir, entry));
      }
    }
  }
  return files.sort();
}

test("exercise height messages are validated and clamped", () => {
  const ok = (height: unknown) =>
    parseExerciseHeight({ type: EXERCISE_HEIGHT_MESSAGE, height });
  assert.equal(ok(480), 480);
  assert.equal(ok(480.2), 481);
  assert.equal(ok(10), 160);
  assert.equal(ok(99999), 4000);
  for (const bad of [NaN, Infinity, "480", null, undefined, {}]) {
    assert.equal(ok(bad), null);
  }
  for (const data of [
    null,
    "480",
    42,
    { height: 480 },
    { type: "other", height: 480 },
  ]) {
    assert.equal(parseExerciseHeight(data), null);
  }
});

test("every exercise reports its height and shares the blog typography", async () => {
  const files = await exerciseFiles();
  assert.equal(files.length, 28);
  for (const file of files) {
    const html = await readFile(file, "utf8");
    const name = path.relative(mediaRoot, file);
    assert.ok(
      html.includes("new MessageChannel()"),
      name + ": isolated message port",
    );
    assert.ok(
      html.includes("location.origin, [channel.port2]"),
      name + ": explicit parent origin",
    );
    assert.ok(html.includes("data-learn-autoheight"), `${name}: height script`);
    assert.ok(
      html.includes(`"${EXERCISE_HEIGHT_MESSAGE}"`),
      `${name}: posts ${EXERCISE_HEIGHT_MESSAGE}`,
    );
    assert.ok(
      html.includes(`"${EXERCISE_HEIGHT_REQUEST}"`),
      `${name}: answers ${EXERCISE_HEIGHT_REQUEST}`,
    );
    assert.ok(html.includes("/*learn-typography*/"), `${name}: typography`);
    assert.ok(
      html.includes("data-learn-theme-palette"),
      name + ": adaptive palette",
    );
    assert.ok(
      html.includes("(prefers-color-scheme: light)"),
      name + ": follows embedded color scheme",
    );
  }
});

test("the sandboxed exercises may load the shared Pretendard file (CORS)", async () => {
  const headers = await readFile(path.resolve("public/_headers"), "utf8");
  const block = headers
    .split(/\n(?=\S)/)
    .find((entry) =>
      entry.startsWith("/learn-media/java-basics/PretendardVariable.woff2"),
    );
  assert.ok(block, "a _headers rule for the Pretendard file exists");
  assert.match(block, /Access-Control-Allow-Origin:\s*\*/);
});
