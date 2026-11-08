import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { compileMDX } from "next-mdx-remote/rsc";
import { mdxPolicy } from "../src/lib/mdx-policy";
test("trusted MDX preserves numeric and code-expression props used by interactive components", async () => {
  const { content } = await compileMDX({
    source: '<Probe value={8} code={"return album;"} />',
    options: mdxPolicy,
    components: {
      Probe: (props: { value?: number; code?: string }) =>
        createElement("span", {}, `${props.value}:${props.code}`),
    },
  });
  assert.equal(renderToStaticMarkup(content), "<span>8:return album;</span>");
});
test("dangerous globals remain blocked in trusted MDX expression mode", async () => {
  await assert.rejects(() =>
    compileMDX({ source: "{process.env.SECRET}", options: mdxPolicy }),
  );
});
