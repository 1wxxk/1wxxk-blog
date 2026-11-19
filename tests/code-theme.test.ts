import assert from "node:assert/strict";
import { test } from "node:test";
import { highlightCode } from "../src/lib/code-theme.mjs";

test("Java code uses One Dark Vivid colors for distinct syntax tokens", async () => {
  const html = await highlightCode(
    'public class Demo { String label = "hello"; int n = 42; }',
    "java",
  );
  assert.match(html, /class="shiki one-dark-vivid"/);
  assert.match(html, /background-color:#282c34/i);
  assert.match(html, /color:#d55fde">public/i);
  assert.match(html, /color:#89ca78"> "hello"/i);
  assert.match(html, /color:#d19a66"> 42/i);
});

test("unrecognized languages preserve text as highlighted plain code", async () => {
  const html = await highlightCode("a < b && c > d", "unknown-language");
  assert.match(html, /class="shiki one-dark-vivid"/);
  assert.match(html, /a (?:&lt;|&#x3C;) b (?:&amp;|&#x26;){2} c (?:&gt;|>) d/i);
});
