import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import prettier from "prettier";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
const base =
  process.env.QUALITY_BASE_SHA ||
  git("merge-base", "HEAD", "origin/main").trim();
const ref = /^[0-9a-f]{40}$/i;
if (!ref.test(base)) throw new Error("Invalid quality base commit");
const files = new Set([
  ...git("diff", "--name-only", "--diff-filter=ACM", "-z", base, "HEAD").split(
    "\0",
  ),
  ...git("diff", "--name-only", "--diff-filter=ACM", "-z", "HEAD").split("\0"),
  ...git("ls-files", "--others", "--exclude-standard", "-z").split("\0"),
]);
const candidates = [...files].filter(
  (file) =>
    /^(src\/|tests\/|scripts\/|\.github\/|[^/]+$)/.test(file) &&
    /\.(?:[cm]?[jt]sx?|json|ya?ml|css)$/.test(file) &&
    !["package-lock.json", "quality-baseline.json", "next-env.d.ts"].includes(
      file,
    ) &&
    !["scripts/compare-local.mjs", "scripts/inspect-axe-local.mjs"].includes(
      file,
    ) &&
    existsSync(file),
);
const failures = [];
for (const file of candidates) {
  const info = await prettier.getFileInfo(file, {
    ignorePath: ".prettierignore",
  });
  if (info.ignored || !info.inferredParser) continue;
  const config = (await prettier.resolveConfig(file)) ?? {};
  if (
    !(await prettier.check(readFileSync(file, "utf8"), {
      ...config,
      filepath: file,
    }))
  )
    failures.push(file);
}
if (failures.length) {
  console.error("Format these changed source files:\n" + failures.join("\n"));
  process.exitCode = 1;
}
console.log("Prettier checked", candidates.length, "changed files.");
