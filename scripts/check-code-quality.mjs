import { ESLint } from "eslint";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const reports = ".quality-reports";
const baselinePath = "quality-baseline.json";
const update = process.argv.includes("--update-baseline");
const report = (name, value) =>
  writeFileSync(
    path.join(reports, name),
    JSON.stringify(value, null, 2) + "\n",
  );
mkdirSync(reports, { recursive: true });

const tracked = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
  {
    encoding: "utf8",
  },
)
  .split("\0")
  .filter(Boolean);
const slash = (value) => value.replaceAll("\\", "/");
const counts = (keys) => {
  const result = {};
  for (const key of keys) result[key] = (result[key] ?? 0) + 1;
  return Object.fromEntries(
    Object.entries(result).sort(([a], [b]) => a.localeCompare(b)),
  );
};

const lint = new ESLint({ overrideConfigFile: "eslint.quality.config.mjs" });
const results = await lint.lintFiles([
  "src/**/*.{ts,tsx,js,mjs}",
  "public/my-cheongyak/app.js",
  "public/my-cheongyak/http-status.js",
  "public/my-cheongyak/modules/*.js",
]);
const findings = [];
for (const file of results) {
  const relative = slash(path.relative(process.cwd(), file.filePath));
  for (const msg of file.messages) {
    if (msg.fatal || !msg.ruleId)
      throw new Error(relative + ": " + msg.message);
    findings.push({
      file: relative,
      rule: msg.ruleId,
      line: msg.line,
      message: msg.message,
    });
  }
}
if (!results.length) throw new Error("No files analyzed by SonarJS");
report("sonarjs.json", { files: results.length, findings });
console.log("SonarJS:", results.length, "files,", findings.length, "findings");

const knip = spawnSync(
  process.execPath,
  ["node_modules/knip/bin/knip.js", "--reporter", "json", "--no-progress"],
  {
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  },
);
if (![0, 1].includes(knip.status))
  throw new Error(knip.stderr || "Knip execution failed");
if (knip.stderr) process.stderr.write(knip.stderr);
const data = JSON.parse(knip.stdout);
if (!Array.isArray(data.issues)) throw new Error("Invalid Knip report");
const issues = [];
for (const entry of data.issues) {
  const file = slash(entry.file);
  if (!tracked.includes(file) && file !== "package.json") {
    throw new Error("Unexpected Knip file: " + file);
  }
  for (const [type, list] of Object.entries(entry)) {
    if (!Array.isArray(list)) continue;
    for (const item of list)
      issues.push({ file, type, name: item.name ?? JSON.stringify(item) });
  }
}
report("knip.json", issues);
console.log("Knip:", issues.length, "review candidates");

const current = {
  sonarjs: counts(findings.map((x) => x.file + "|" + x.rule + "|" + x.message)),
  knip: counts(issues.map((x) => x.file + "|" + x.type + "|" + x.name)),
};
if (update) {
  writeFileSync(baselinePath, JSON.stringify(current, null, 2) + "\n");
  console.log("Baseline saved; review changes before committing.");
} else {
  const baseline = JSON.parse(readFileSync(baselinePath, "utf8"));
  const added = [];
  for (const kind of Object.keys(current)) {
    for (const [key, count] of Object.entries(current[kind])) {
      if (count > (baseline[kind][key] ?? 0)) added.push(kind + ": " + key);
    }
  }
  if (added.length) {
    console.error("New quality findings:\n" + added.join("\n"));
    process.exitCode = 1;
  } else console.log("No new findings relative to reviewed baseline.");
}
