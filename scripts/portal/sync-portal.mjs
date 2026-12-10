import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import {
  augmentGlossaryWithTerms,
  buildMarkdownDocument,
  buildOpenApiDocument,
  DOCUMENT_REGISTRY,
} from "./build-documents.mjs";
import { DESIGN_DECISIONS } from "./curated/decisions.mjs";
import { FEATURE_TRACKS } from "./curated/tracks.mjs";
import {
  CODE_WALKTHROUGHS,
  COMMON_PILLARS,
  MVP_SCOPE_COMPARISON,
} from "./curated/walkthroughs.mjs";
import {
  classifyApiOperations,
  extractEntityTableMappings,
  extractEnvironmentFacts,
  parseFlywayMigrations,
} from "./extract-db-api-facts.mjs";
import { extractJavaFacts } from "./extract-java-facts.mjs";
import { buildIssueSnapshot, fetchGithubRaw } from "./github-issues.mjs";
import {
  getCommitMeta,
  listTrackedToolBlobs,
  readTrackedFilesBatch,
} from "./git-reader.mjs";
import {
  computeCuratedStaleness,
  sanitizeDeep,
  verifyPortalSafety,
} from "./sanitize-and-verify.mjs";

const THIS_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(THIS_DIR, "../..");
const CURATED_BASE_PATH = path.join(THIS_DIR, "assets/curated-base.json");
const CURATED_SHAS_PATH = path.join(
  THIS_DIR,
  "assets/curated-baseline-shas.json",
);

function loadJsonIfExists(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function verifyPortalBundleMemory(
  { portalData, docChunks, svgTexts = [], extraTexts = [] },
  mode = "public",
) {
  const errors = [];
  const payloads = [
    JSON.stringify(portalData),
    ...Object.values(docChunks).map((chunk) => JSON.stringify(chunk)),
    ...svgTexts,
    ...extraTexts,
  ];

  const safety = verifyPortalSafety({ textPayloads: payloads }, mode);
  if (!safety.ok) {
    for (const v of safety.violations) {
      errors.push(`[${v.ruleId}] ${v.message} (${v.sample})`);
    }
  }

  const knownAliases = new Set(
    (portalData.glossary || []).flatMap((g) => g.aliases || [g.term]),
  );
  for (const doc of portalData.documents || []) {
    if (!doc.apiLearning) continue;
    for (const schema of doc.apiLearning.schemas || []) {
      if (!knownAliases.has(schema.name)) {
        errors.push(
          `Missing glossary coverage for OpenAPI schema: ${schema.name}`,
        );
      }
      for (const prop of schema.properties || []) {
        if (!knownAliases.has(prop.field)) {
          errors.push(
            `Missing glossary coverage for OpenAPI field: ${prop.field}`,
          );
        }
      }
    }
    for (const op of Object.values(doc.apiLearning.ops || {})) {
      for (const param of op.parameters || []) {
        if (!knownAliases.has(param.name)) {
          errors.push(
            `Missing glossary coverage for OpenAPI parameter: ${param.name}`,
          );
        }
      }
    }
  }

  const docIds = new Set((portalData.documents || []).map((d) => d.id));
  for (const track of portalData.features || []) {
    for (const step of track.implementationOrder || []) {
      for (const lk of step.links || []) {
        if (!docIds.has(lk.docId)) {
          errors.push(
            `Track ${track.id} references unknown docId: ${lk.docId}`,
          );
        }
      }
    }
  }

  for (const decision of portalData.decisions || []) {
    for (const ev of decision.evidence || []) {
      if (ev.docId && !docIds.has(ev.docId)) {
        errors.push(
          `Decision ${decision.id} references unknown docId: ${ev.docId}`,
        );
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
  };
}

function parseJsonSafe(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function runPortalSync({
  backendRepo = resolveDefaultBackendRepo(),
  ref = process.env.BACKEND_REF || "origin/develop",
  mode = "public",
  outDir = path.join(REPO_ROOT, "public/my-cheongyak"),
  dryRun = false,
  updateCuratedBaseline = false,
  issues = null,
  issuesRaw = null,
} = {}) {
  const commit = getCommitMeta(backendRepo, ref);
  const blobMap = listTrackedToolBlobs(backendRepo, commit.sha);
  const trackedPaths = [...blobMap.keys()].sort();
  const curatedBase = loadJsonIfExists(CURATED_BASE_PATH, {
    diagramManifest: [],
    diagramInteractions: {},
    glossary: [],
    cheongyakGuideHtml: "",
  });

  const neededPaths = new Set([
    ...trackedPaths.filter((p) => p.startsWith("src/") && p.endsWith(".java")),
    ...trackedPaths.filter(
      (p) =>
        p.startsWith("src/main/resources/db/migration/") && p.endsWith(".sql"),
    ),
    "산출물/02_설계문서/openapi-first-integration.yaml",
    "산출물/02_설계문서/openapi.yaml",
    "build.gradle",
    "gradle/wrapper/gradle-wrapper.properties",
    "compose.yaml",
    "fixtures/s03.json",
    "fixtures/s06.json",
    ...DOCUMENT_REGISTRY.map((d) => d.path),
  ]);
  const textByPath = readTrackedFilesBatch(backendRepo, blobMap, [
    ...neededPaths,
  ]);
  const getFile = (p) => textByPath.get(p) || "";

  const javaFiles = trackedPaths
    .filter((p) => p.startsWith("src/") && p.endsWith(".java"))
    .map((p) => ({ path: p, content: getFile(p) }));
  const javaFacts = sanitizeDeep(extractJavaFacts(javaFiles), mode);

  const migrationFiles = trackedPaths
    .filter(
      (p) =>
        p.startsWith("src/main/resources/db/migration/") && p.endsWith(".sql"),
    )
    .sort()
    .map((p) => ({
      name: path.posix.basename(p),
      path: p,
      content: getFile(p),
    }));
  const flyway = parseFlywayMigrations(migrationFiles);
  const entityMappings = extractEntityTableMappings(flyway.tables, javaFiles);

  const firstYaml = getFile(
    "산출물/02_설계문서/openapi-first-integration.yaml",
  );
  const fullYaml = getFile("산출물/02_설계문서/openapi.yaml");
  const apis = sanitizeDeep(classifyApiOperations(firstYaml, fullYaml), mode);

  const envFacts = extractEnvironmentFacts({
    buildGradle: getFile("build.gradle"),
    gradleWrapperProps: getFile("gradle/wrapper/gradle-wrapper.properties"),
    composeYaml: getFile("compose.yaml"),
    workflowFiles: trackedPaths.filter((p) =>
      p.startsWith(".github/workflows/"),
    ),
  });

  const s03 = blobMap.has("fixtures/s03.json")
    ? sanitizeDeep(parseJsonSafe(getFile("fixtures/s03.json"), {}), mode)
    : {};
  const s06 = blobMap.has("fixtures/s06.json")
    ? sanitizeDeep(parseJsonSafe(getFile("fixtures/s06.json"), {}), mode)
    : {};

  const fullDocuments = [];
  const docChunks = {};
  const missingDocuments = [];
  for (const meta of DOCUMENT_REGISTRY) {
    if (!blobMap.has(meta.path)) {
      missingDocuments.push(meta.id);
      continue;
    }
    const rawText = getFile(meta.path);
    const diagrams = (curatedBase.diagramManifest || []).filter(
      (d) => d.docId === meta.id,
    );
    const built =
      meta.kind === "openapi"
        ? buildOpenApiDocument({
            meta,
            yamlText: rawText,
            sourceCommit: commit.shortSha,
            sourceDate: commit.committedDate,
            mode,
          })
        : buildMarkdownDocument({
            meta,
            markdown: rawText,
            diagrams,
            sourceCommit: commit.shortSha,
            sourceDate: commit.committedDate,
            mode,
          });
    docChunks[built.id] = {
      id: built.id,
      easyHtml: built.easyHtml,
      originalHtml: built.originalHtml,
    };
    const slimDoc = { ...built };
    delete slimDoc.easyHtml;
    delete slimDoc.originalHtml;
    fullDocuments.push(slimDoc);
  }

  const openApiDocs = fullDocuments.filter((d) => Boolean(d.apiLearning));
  const glossary = sanitizeDeep(
    augmentGlossaryWithTerms(curatedBase.glossary || [], openApiDocs),
    mode,
  );

  // Stored as [{ path, blobSha }] so a file name such as "ApiTest.java" never
  // sits directly before a hex hash (gitleaks generic-api-key false positive).
  const baselineShas = Object.fromEntries(
    loadJsonIfExists(CURATED_SHAS_PATH, []).map((e) => [e.path, e.blobSha]),
  );
  const buildWatchedMap = (paths) => {
    const out = {};
    for (const p of paths || []) {
      out[p] = updateCuratedBaseline
        ? blobMap.get(p) || ""
        : baselineShas[p] || blobMap.get(p) || "";
    }
    return out;
  };

  const curatedEntriesForStaleness = [
    ...FEATURE_TRACKS.map((t) => ({
      id: `track:${t.id}`,
      watchedFiles: buildWatchedMap(t.watchedPaths),
    })),
    ...CODE_WALKTHROUGHS.map((w) => ({
      id: `walkthrough:${w.id}`,
      watchedFiles: buildWatchedMap(w.watchedPaths),
    })),
    ...DESIGN_DECISIONS.map((d) => ({
      id: `decision:${d.id}`,
      watchedFiles: buildWatchedMap(d.code),
    })),
  ];
  const staleness = computeCuratedStaleness(
    curatedEntriesForStaleness,
    blobMap,
  );
  const stalenessById = new Map(staleness.map((s) => [s.id, s]));

  const enrichedTracks = FEATURE_TRACKS.map((track) => {
    const trackTodos = javaFacts.productionTodos.filter(
      (td) => td.trackId === track.id,
    );
    const trackTestTodos = javaFacts.testTodos.filter(
      (td) => td.trackId === track.id,
    );
    const staleInfo = stalenessById.get(`track:${track.id}`) || {
      needsReview: false,
      changedFiles: [],
    };
    return sanitizeDeep(
      {
        ...track,
        steps: track.implementationOrder.map((item) => ({
          title: item.step,
          detail: item.detail,
          links: item.links || [],
        })),
        todos: trackTodos,
        testTodos: trackTestTodos,
        needsReview: staleInfo.needsReview,
        changedWatchedFiles: staleInfo.changedFiles,
      },
      mode,
    );
  });

  const enrichedWalkthroughs = CODE_WALKTHROUGHS.map((wt) => {
    const staleInfo = stalenessById.get(`walkthrough:${wt.id}`) || {
      needsReview: false,
      changedFiles: [],
    };
    return sanitizeDeep(
      {
        ...wt,
        needsReview: staleInfo.needsReview,
        changedWatchedFiles: staleInfo.changedFiles,
      },
      mode,
    );
  });

  const issuesPath = path.join(outDir, "data/issues.json");
  let issuesSnapshot = null;
  if (issuesRaw || issues === "github") {
    try {
      issuesSnapshot = buildIssueSnapshot({
        repo: "kt-techup-back1/my-cheongyak",
        ...(issuesRaw || fetchGithubRaw("kt-techup-back1/my-cheongyak")),
        tracks: FEATURE_TRACKS,
        todos: javaFacts.productionTodos,
        mode,
      });
    } catch (error) {
      // 이슈 조회에 실패해도 기존 정상 스냅샷을 유지하고 동기화는 계속합니다.
      console.warn(
        `[portal-sync] GitHub 이슈 스냅샷을 갱신하지 못해 기존 파일을 유지합니다: ${error.message}`,
      );
    }
  }
  const syncedAt = new Date().toISOString();
  if (issuesSnapshot) issuesSnapshot.fetchedAt = syncedAt;
  const issuesForMeta = issuesSnapshot || loadJsonIfExists(issuesPath, null);

  const portalData = {
    buildMode: mode,
    generatedAt: commit.committedDate,
    syncedAt,
    sourceRepo: "https://github.com/kt-techup-back1/my-cheongyak",
    sourceProjectUrl: "https://github.com/orgs/kt-techup-back1/projects/1",
    sourceRef: ref,
    sourceHeadCommit: commit.sha,
    sourceHeadShort: commit.shortSha,
    sourceHeadSubject: sanitizeDeep(commit.subject, mode),
    backendFacts: {
      environment: envFacts,
      java: javaFacts,
      database: sanitizeDeep(
        {
          tables: flyway.tables,
          indexes: flyway.indexes,
          entityMappings,
        },
        mode,
      ),
      apis,
      fixtures: {
        s03,
        s06,
      },
    },
    features: enrichedTracks,
    walkthroughs: enrichedWalkthroughs,
    decisions: sanitizeDeep(
      DESIGN_DECISIONS.map((d) => ({
        ...d,
        needsReview:
          stalenessById.get(`decision:${d.id}`)?.needsReview ?? false,
      })),
      mode,
    ),
    commonPillars: sanitizeDeep(COMMON_PILLARS, mode),
    mvpScopeComparison: sanitizeDeep(MVP_SCOPE_COMPARISON, mode),
    documents: fullDocuments,
    diagramInteractions: sanitizeDeep(
      curatedBase.diagramInteractions || {},
      mode,
    ),
    glossary,
    cheongyakGuideHtml: sanitizeDeep(
      curatedBase.cheongyakGuideHtml || "",
      mode,
    ),
  };

  const diagramsDir = path.join(outDir, "diagrams");
  const svgTexts = fs.existsSync(diagramsDir)
    ? fs
        .readdirSync(diagramsDir)
        .filter((name) => name.endsWith(".svg"))
        .map((name) => fs.readFileSync(path.join(diagramsDir, name), "utf8"))
    : [];

  if (missingDocuments.length) {
    console.warn(
      `[portal-sync] 백엔드에서 찾지 못한 등록 문서: ${missingDocuments.join(", ")}`,
    );
  }
  const verification = verifyPortalBundleMemory(
    {
      portalData,
      docChunks,
      svgTexts,
      extraTexts: issuesForMeta ? [JSON.stringify(issuesForMeta)] : [],
    },
    mode,
  );

  const syncMeta = {
    buildMode: mode,
    syncedAt,
    backendRepo: "kt-techup-back1/my-cheongyak",
    backendRef: ref,
    backendCommit: commit.sha,
    backendCommitShort: commit.shortSha,
    backendCommitDate: commit.committedDate,
    backendCommitSubject: portalData.sourceHeadSubject,
    counts: {
      documents: fullDocuments.length,
      productionClasses: javaFacts.counts.productionClassCount,
      productionTodos: javaFacts.counts.productionTodoCount,
      testTodos: javaFacts.counts.testTodoCount,
      tables: flyway.tables.length,
      implementedApis: apis.counts.implemented,
      firstIntegrationApis: apis.counts.firstIntegrationTotal,
      totalMvpApis: apis.counts.totalMvp,
      glossaryTerms: glossary.length,
      openIssues: issuesForMeta?.counts?.open ?? 0,
      openPulls: issuesForMeta?.counts?.openPulls ?? 0,
    },
    missingDocuments,
    issuesDigest: issuesForMeta?.digest ?? null,
    issuesSyncedAt: issuesSnapshot
      ? syncedAt
      : (loadJsonIfExists(path.join(outDir, "data/sync-meta.json"), {})
          .issuesSyncedAt ?? null),
    staleness,
  };

  if (!dryRun) {
    if (!verification.ok) {
      throw new Error(
        `Portal safety/integrity verification failed; aborting disk write:\n${verification.errors.join("\n")}`,
      );
    }
    const docsOutDir = path.join(outDir, "data/docs");
    fs.mkdirSync(docsOutDir, { recursive: true });
    // 백엔드에서 삭제·통합된 문서의 이전 청크가 정적 배포에 남지 않게 정리합니다.
    for (const file of fs.readdirSync(docsOutDir)) {
      if (file.endsWith(".json") && !(file.slice(0, -5) in docChunks)) {
        fs.rmSync(path.join(docsOutDir, file));
      }
    }
    for (const [docId, chunk] of Object.entries(docChunks)) {
      fs.writeFileSync(
        path.join(docsOutDir, `${docId}.json`),
        JSON.stringify(chunk),
        "utf8",
      );
    }
    if (issuesSnapshot) {
      fs.writeFileSync(
        issuesPath,
        `${JSON.stringify(issuesSnapshot, null, 1)}\n`,
        "utf8",
      );
    }
    fs.writeFileSync(
      path.join(outDir, "data/sync-meta.json"),
      `${JSON.stringify(syncMeta, null, 2)}\n`,
      "utf8",
    );
    fs.writeFileSync(
      path.join(outDir, "data.js"),
      `window.__PORTAL_DATA__ = ${JSON.stringify(portalData)};\n`,
      "utf8",
    );

    if (updateCuratedBaseline || !fs.existsSync(CURATED_SHAS_PATH)) {
      const recorded = new Map();
      for (const entry of curatedEntriesForStaleness) {
        for (const p of Object.keys(entry.watchedFiles)) {
          if (blobMap.has(p)) recorded.set(p, blobMap.get(p));
        }
      }
      const records = [...recorded].map(([p, blobSha]) => ({
        path: p,
        blobSha,
      }));
      fs.writeFileSync(
        CURATED_SHAS_PATH,
        `${JSON.stringify(records, null, 2)}\n`,
        "utf8",
      );
    }
  }

  return {
    portalData,
    docChunks,
    syncMeta,
    verification,
    issuesSnapshot,
  };
}

export function verifyGeneratedPortalDisk(
  outDir = path.join(REPO_ROOT, "public/my-cheongyak"),
  mode = "public",
) {
  const dataJsPath = path.join(outDir, "data.js");
  const docsDir = path.join(outDir, "data/docs");
  const diagramsDir = path.join(outDir, "diagrams");
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(dataJsPath, "utf8"), sandbox);
  const portalData = sandbox.window.__PORTAL_DATA__;
  const docChunks = {};
  if (fs.existsSync(docsDir)) {
    for (const file of fs
      .readdirSync(docsDir)
      .filter((f) => f.endsWith(".json"))) {
      const parsed = JSON.parse(
        fs.readFileSync(path.join(docsDir, file), "utf8"),
      );
      docChunks[parsed.id] = parsed;
    }
  }
  const svgTexts = fs.existsSync(diagramsDir)
    ? fs
        .readdirSync(diagramsDir)
        .filter((f) => f.endsWith(".svg"))
        .map((f) => fs.readFileSync(path.join(diagramsDir, f), "utf8"))
    : [];
  const issuesPath = path.join(outDir, "data/issues.json");
  const extraTexts = fs.existsSync(issuesPath)
    ? [fs.readFileSync(issuesPath, "utf8")]
    : [];
  return verifyPortalBundleMemory(
    { portalData, docChunks, svgTexts, extraTexts },
    mode,
  );
}

export function resolveDefaultBackendRepo() {
  if (process.env.BACKEND_REPO_PATH) return process.env.BACKEND_REPO_PATH;
  const candidates = [path.resolve(REPO_ROOT, "../my-cheongyak")];
  try {
    const commonGitDir = execFileSync(
      "git",
      ["rev-parse", "--git-common-dir"],
      {
        cwd: REPO_ROOT,
        encoding: "utf8",
      },
    ).trim();
    const commonRoot = path.dirname(path.resolve(REPO_ROOT, commonGitDir));
    candidates.push(
      path.resolve(commonRoot, "../my-cheongyak"),
      path.resolve(commonRoot, "../kt-techup-project/my-cheongyak"),
    );
  } catch {
    // Fall back to default sibling path
  }
  return candidates.find((dir) => fs.existsSync(dir)) || candidates[0];
}

function parseCliArgs(argv) {
  const opts = {
    backendRepo: resolveDefaultBackendRepo(),
    ref: process.env.BACKEND_REF || "origin/develop",
    mode: "public",
    outDir: path.join(REPO_ROOT, "public/my-cheongyak"),
    dryRun: false,
    verifyOnly: false,
    updateCuratedBaseline: false,
    issues: "github",
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--backend-repo") opts.backendRepo = argv[++i];
    else if (arg === "--ref") opts.ref = argv[++i];
    else if (arg === "--mode") opts.mode = argv[++i];
    else if (arg === "--out-dir") opts.outDir = path.resolve(argv[++i]);
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--verify-only") opts.verifyOnly = true;
    else if (arg === "--update-baseline") opts.updateCuratedBaseline = true;
    else if (arg === "--skip-issues") opts.issues = null;
  }
  return opts;
}

const isCliEntry =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCliEntry) {
  const cliOpts = parseCliArgs(process.argv.slice(2));
  if (cliOpts.verifyOnly) {
    const check = verifyGeneratedPortalDisk(cliOpts.outDir, cliOpts.mode);
    if (!check.ok) {
      console.error("Portal disk verification FAILED:", check.errors);
      process.exit(1);
    }
    console.log("Portal disk verification PASSED (0 violations).");
  } else {
    const res = runPortalSync(cliOpts);
    console.log(
      JSON.stringify(
        {
          ok: res.verification.ok,
          backendCommitShort: res.syncMeta.backendCommitShort,
          counts: res.syncMeta.counts,
          issuesDigest: res.syncMeta.issuesDigest,
          consistency: (res.issuesSnapshot?.consistency || []).length,
          staleEntries: res.syncMeta.staleness
            .filter((s) => s.needsReview)
            .map((s) => s.id),
        },
        null,
        2,
      ),
    );
  }
}
