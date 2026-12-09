// Copies the pinned npm DOMPurify ES module into the portal (as .js so every
// static host serves it with a JavaScript MIME type), which is served
// without a bundler. tests/portal-modules.test.ts fails if the copy drifts
// from node_modules, so a Dependabot bump must be followed by `npm run portal:vendor`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const source = path.join(root, "node_modules/dompurify/dist/purify.es.mjs");
const target = path.join(root, "public/my-cheongyak/vendor/purify.es.js");

fs.mkdirSync(path.dirname(target), { recursive: true });
fs.copyFileSync(source, target);
console.log(
  `Copied ${path.relative(root, source)} -> ${path.relative(root, target)}`,
);
