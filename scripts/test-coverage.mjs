import { mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

mkdirSync(".quality-reports", { recursive: true });
const run = spawnSync(
  process.execPath,
  [
    "--import",
    "tsx",
    "--test",
    "--experimental-test-coverage",
    "--test-coverage-include=src/**",
    "--test-coverage-include=public/my-cheongyak/http-status.js",
    "--test-coverage-include=public/my-cheongyak/modules/*.js",
    "--test-coverage-lines=80",
    "--test-coverage-branches=91",
    "--test-coverage-functions=93",
    "--test-reporter=spec",
    "--test-reporter-destination=stdout",
    "--test-reporter=lcov",
    "--test-reporter-destination=.quality-reports/lcov.info",
    "tests/*.test.ts",
  ],
  { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 },
);
process.stdout.write(run.stdout ?? "");
process.stderr.write(run.stderr ?? "");
writeFileSync(".quality-reports/coverage.txt", run.stdout ?? "");
if (run.error) throw run.error;
process.exitCode = run.status ?? 1;
