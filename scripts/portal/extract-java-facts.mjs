const ISSUE_BY_TAG = {
  "공고 1": 61,
  "공고 2": 62,
  "수집 1": 63,
  "수집 2": 64,
  "수집 3": 65,
  "임시 1": 66,
  "임시 2": 66,
  "임시 3": 67,
  "임시 4": 67,
  "임시 5": 68,
  "자격 1": 69,
  "자격 2": 70,
};

const TRACK_BY_PREFIX = {
  공고: "announcement-api",
  수집: "announcement-sync",
  임시: "guest-draft",
  자격: "eligibility",
};

function inferTrackIdFromPath(filePath) {
  const p = String(filePath || "");
  if (p.includes("/eligibility/")) return "eligibility";
  if (
    p.includes("/integration/") ||
    p.includes("AnnouncementImportService") ||
    p.includes("AnnouncementLineageService")
  ) {
    return "announcement-sync";
  }
  if (p.includes("/member/guest/")) return "guest-draft";
  if (p.includes("HousingMvpService")) return "followup-mvp";
  if (p.includes("/housing/")) return "announcement-api";
  if (
    p.includes("/location/") ||
    p.includes("/personalization/") ||
    p.includes("/member/")
  ) {
    return "followup-mvp";
  }
  return "common-setup";
}

function parseTodoHeaderLine(trimmed, filePath = "") {
  const match = trimmed.match(
    /^\/\/\s*TODO(?:\((?:([^,)]+),\s*)?#(\d+)\))?:\s*(?:\[([^\]]+)\]\s*)?(.*)$/,
  );
  if (!match) return null;
  const rawAssignee = match[1]?.trim() || null;
  const explicitIssue = match[2] ? Number.parseInt(match[2], 10) : null;
  const tag = match[3]?.trim() || null;
  const tagPrefix = tag ? tag.split(/\s+/)[0] : null;
  return {
    rawAssignee,
    issueNumber: explicitIssue,
    resolvedIssueNumber:
      explicitIssue ?? (tag ? (ISSUE_BY_TAG[tag] ?? null) : null),
    tag,
    trackId: tagPrefix
      ? (TRACK_BY_PREFIX[tagPrefix] ?? "common-setup")
      : inferTrackIdFromPath(filePath),
    summary: match[4]?.trim() || "",
  };
}

export function parseTodoComments(source, filePath) {
  const lines = source.split(/\r?\n/);
  const todos = [];
  for (let i = 0; i < lines.length; i += 1) {
    const header = parseTodoHeaderLine(lines[i].trim(), filePath);
    if (!header) continue;
    const steps = [];
    let cursor = i + 1;
    while (cursor < lines.length) {
      const next = lines[cursor].trim();
      if (!next.startsWith("//") || parseTodoHeaderLine(next, filePath)) break;
      const body = next.replace(/^\/\/\s*/, "").trim();
      if (body) steps.push(body);
      cursor += 1;
    }
    todos.push({
      file: filePath,
      line: i + 1,
      ...header,
      steps,
    });
    i = cursor - 1;
  }
  return todos;
}

function resolveDomainAndLayer(packageName) {
  const rel = packageName.replace(/^kr\.co\.mycheongyak\.?/, "");
  if (!rel) return { domain: "root", layer: "bootstrap" };
  const parts = rel.split(".");
  const domain =
    parts[0] === "member" && parts[1] === "guest" ? "member.guest" : parts[0];
  const last = parts[parts.length - 1];
  const knownLayers = new Set([
    "web",
    "application",
    "domain",
    "persistence",
    "config",
    "security",
    "dev",
    "integration",
    "ratelimit",
    "validation",
    "cheongyakhome",
    "lh",
    "lhpresubscription",
    "kakao",
    "mail",
    "sync",
    "account",
    "answer",
    "interest",
    "notification",
    "profile",
    "purge",
  ]);
  return {
    domain,
    layer: knownLayers.has(last) ? last : "common",
  };
}

function extractTopAnnotations(lines, typeLineIdx) {
  const annotations = [];
  for (let i = Math.max(0, typeLineIdx - 8); i < typeLineIdx; i += 1) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith("@")) {
      annotations.push(trimmed.replace(/\s+/g, " "));
    }
  }
  return annotations;
}

function extractDependencies(source, className) {
  const deps = new Set();
  const fieldRegex =
    /private\s+final\s+([A-Z][A-Za-z0-9_.]*)\s+[a-zA-Z0-9_]+\s*;/g;
  for (const m of source.matchAll(fieldRegex)) {
    const simple = m[1].split(".").pop();
    if (
      simple &&
      simple !== className &&
      ![
        "String",
        "Pattern",
        "Clock",
        "JsonMapper",
        "RestClient",
        "TransactionTemplate",
      ].includes(simple)
    ) {
      deps.add(simple);
    }
  }
  return [...deps];
}

function findMatchingBrace(source, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === "{") depth += 1;
    if (ch === "}") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return source.length - 1;
}

function extractMethods(source, className, kind) {
  if (kind === "enum") return [];
  const methods = [];
  const methodRegex =
    /(?:^|\n)[ \t]*(?:@[A-Za-z0-9_]+(?:\([^)\n]*\))?[ \t]*\r?\n[ \t]*)*(?:public|protected|private)?[ \t]*(?:static[ \t]+)?(?:final[ \t]+)?([A-Za-z0-9_<>,.?\[\]]+)[ \t]+([a-z][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*(?:\{|;)/g;

  for (const match of source.matchAll(methodRegex)) {
    const returnType = match[1].trim();
    const name = match[2].trim();
    if (
      name === className ||
      [
        "if",
        "for",
        "while",
        "switch",
        "catch",
        "return",
        "throw",
        "new",
      ].includes(returnType)
    ) {
      continue;
    }
    const startOffset = match.index ?? 0;
    const line = source.slice(0, startOffset).split(/\r?\n/).length;
    const fullMatch = match[0];
    const isInterfaceDecl = fullMatch.trimEnd().endsWith(";");
    let body = "";
    if (!isInterfaceDecl) {
      const openBrace = startOffset + fullMatch.lastIndexOf("{");
      const closeBrace = findMatchingBrace(source, openBrace);
      body = source.slice(openBrace, closeBrace + 1);
    }
    const isStub = body.includes("ApiException.notImplemented()");
    const todos = parseTodoComments(body, "");
    methods.push({
      name,
      returnType,
      params: match[3].replace(/\s+/g, " ").trim(),
      line,
      status: isStub
        ? "stub-501"
        : isInterfaceDecl
          ? "contract"
          : "implemented",
      todoTags: todos.map((t) => t.tag).filter(Boolean),
    });
  }
  return methods;
}

function parseProductionFile(file) {
  if (file.path.endsWith("package-info.java")) return null;
  const lines = file.content.split(/\r?\n/);
  const pkgMatch = file.content.match(/^\s*package\s+([a-zA-Z0-9_.]+)\s*;/m);
  const packageName = pkgMatch?.[1] || "kr.co.mycheongyak";
  const typeRegex =
    /^\s*(?:public\s+)?(?:final\s+|abstract\s+)?(class|record|interface|enum)\s+([A-Za-z0-9_]+)/m;
  const typeMatch = typeRegex.exec(file.content);
  if (!typeMatch) return null;

  const typeLineIdx =
    file.content.slice(0, typeMatch.index).split(/\r?\n/).length - 1;
  const kind = typeMatch[1];
  const name = typeMatch[2];
  const { domain, layer } = resolveDomainAndLayer(packageName);
  const annotations = extractTopAnnotations(lines, typeLineIdx);
  const todos = parseTodoComments(file.content, file.path);
  const methods = extractMethods(file.content, name, kind);
  const hasStub =
    methods.some((m) => m.status === "stub-501") || todos.length > 0;

  return {
    name,
    kind,
    packageName,
    domain,
    layer,
    path: file.path,
    lineCount: lines.length,
    annotations,
    dependencies: extractDependencies(file.content, name),
    methods,
    todos,
    status: hasStub ? "partial-or-stub" : "implemented",
  };
}

function parseTestFile(file) {
  const pkgMatch = file.content.match(/^\s*package\s+([a-zA-Z0-9_.]+)\s*;/m);
  const typeMatch = file.content.match(/\bclass\s+([A-Za-z0-9_]+)/);
  if (!typeMatch) return null;
  const suite = file.path.includes("src/integrationTest/")
    ? "integrationTest"
    : "test";
  const classDisabledMatch = file.content.match(
    /@Disabled(?:\("([^"]*)"\))?[\s\S]{0,80}\bclass\s+/,
  );
  const testBlocks = file.content.split(/@Test\b/);
  let activeCount = 0;
  let disabledCount = 0;
  const disabledScenarios = [];

  for (let i = 1; i < testBlocks.length; i += 1) {
    const prevChunk = testBlocks[i - 1].slice(-160);
    const chunk = testBlocks[i];
    const methodMatch = chunk.match(
      /(?:void|[A-Za-z0-9_]+)\s+([a-zA-Z0-9_]+)\s*\(/,
    );
    const methodName = methodMatch?.[1] || `scenario_${i}`;
    const localDisabled =
      chunk.slice(0, 140).match(/@Disabled(?:\("([^"]*)"\))?/) ||
      prevChunk.match(/@Disabled(?:\("([^"]*)"\))?\s*$/);
    if (classDisabledMatch || localDisabled) {
      disabledCount += 1;
      disabledScenarios.push({
        methodName,
        disabledReason:
          localDisabled?.[1] || classDisabledMatch?.[1] || "disabled",
      });
    } else {
      activeCount += 1;
    }
  }

  return {
    name: typeMatch[1],
    packageName: pkgMatch?.[1] || "kr.co.mycheongyak",
    suite,
    path: file.path,
    activeCount,
    disabledCount,
    disabledScenarios,
    todos: parseTodoComments(file.content, file.path),
  };
}

export function extractArchUnitRules(archJavaSource) {
  if (!archJavaSource) return [];
  const rules = [];
  const seen = new Set();
  const fieldRuleRegex = /@ArchTest[\s\S]*?ArchRule\s+([A-Za-z0-9_]+)\s*=/g;
  for (const m of archJavaSource.matchAll(fieldRuleRegex)) {
    if (!seen.has(m[1])) {
      seen.add(m[1]);
      rules.push({ id: m[1] });
    }
  }
  const methodRuleRegex =
    /@(?:ArchTest|Test)\s+(?:public\s+|private\s+|protected\s+)?void\s+([A-Za-z0-9_]+)\s*\(/g;
  for (const m of archJavaSource.matchAll(methodRuleRegex)) {
    if (!seen.has(m[1])) {
      seen.add(m[1]);
      rules.push({ id: m[1] });
    }
  }
  return rules;
}

export function extractJavaFacts(files) {
  const productionClasses = [];
  const testClasses = [];
  let archRules = [];

  for (const file of files) {
    if (file.path.startsWith("src/main/java/") && file.path.endsWith(".java")) {
      const parsed = parseProductionFile(file);
      if (parsed) productionClasses.push(parsed);
    } else if (
      (file.path.startsWith("src/test/java/") ||
        file.path.startsWith("src/integrationTest/java/")) &&
      file.path.endsWith(".java")
    ) {
      if (file.path.endsWith("ArchitectureTest.java")) {
        archRules = extractArchUnitRules(file.content);
      }
      const parsedTest = parseTestFile(file);
      if (parsedTest) testClasses.push(parsedTest);
    }
  }

  const productionTodos = productionClasses.flatMap((c) => c.todos);
  const testTodos = testClasses.flatMap((t) => t.todos);

  return {
    productionClasses,
    testClasses,
    productionTodos,
    testTodos,
    archRules,
    counts: {
      productionClassCount: productionClasses.length,
      implementedClassCount: productionClasses.filter(
        (c) => c.status === "implemented",
      ).length,
      stubClassCount: productionClasses.filter(
        (c) => c.status !== "implemented",
      ).length,
      productionTodoCount: productionTodos.length,
      testTodoCount: testTodos.length,
      activeTestMethodCount: testClasses.reduce(
        (acc, t) => acc + t.activeCount,
        0,
      ),
      disabledTestMethodCount: testClasses.reduce(
        (acc, t) => acc + t.disabledCount,
        0,
      ),
    },
  };
}
