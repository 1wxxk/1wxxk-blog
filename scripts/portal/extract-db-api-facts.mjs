import matter from "gray-matter";

function parseYamlText(yamlSource) {
  return matter(`---\n${yamlSource}\n---\n`).data;
}

function splitTopLevelCommas(block) {
  const items = [];
  let current = "";
  let depth = 0;
  let inQuote = false;
  for (const ch of block) {
    if (ch === "'") inQuote = !inQuote;
    if (!inQuote) {
      if (ch === "(") depth += 1;
      if (ch === ")") depth = Math.max(0, depth - 1);
    }
    if (ch === "," && depth === 0 && !inQuote) {
      if (current.trim()) items.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim()) items.push(current.trim());
  return items;
}

function isTableConstraintItem(entry) {
  return /^(?:CONSTRAINT\b|PRIMARY\s+KEY\b|UNIQUE\b|FOREIGN\s+KEY\b|CHECK\b)/i.test(
    entry,
  );
}

function parseColumnDefinition(entry) {
  const cleaned = entry.replace(/\s+/g, " ").trim();
  const match = cleaned.match(/^([a-z_][a-z0-9_]*)\s+([^\s,]+(?:\[\])?)(.*)$/i);
  if (!match) return null;
  const rest = match[3] || "";
  return {
    name: match[1],
    type: match[2],
    notNull: /\bNOT\s+NULL\b/i.test(rest) || /\bPRIMARY\s+KEY\b/i.test(rest),
    primaryKey: /\bPRIMARY\s+KEY\b/i.test(rest),
    unique: /\bUNIQUE\b/i.test(rest),
    references:
      rest.match(/\bREFERENCES\s+([a-z_][a-z0-9_]*)\s*\(([^)]+)\)/i)?.[0] ||
      null,
    check: rest.match(/\bCHECK\s*\((.+)\)$/i)?.[1] || null,
  };
}

export function parseFlywayMigrations(migrations) {
  const tableMap = new Map();
  const indexes = [];

  for (const mig of migrations) {
    const stripped = mig.content.replace(/--[^\r\n]*/g, "");
    const createRegex =
      /CREATE\s+TABLE\s+([a-z_][a-z0-9_]*)\s*\(([\s\S]*?)\)\s*;/gi;
    for (const m of stripped.matchAll(createRegex)) {
      const name = m[1];
      const entries = splitTopLevelCommas(m[2]);
      const columns = [];
      const constraints = [];
      for (const entry of entries) {
        if (isTableConstraintItem(entry)) {
          constraints.push(entry.replace(/\s+/g, " ").trim());
        } else {
          const col = parseColumnDefinition(entry);
          if (col) columns.push(col);
        }
      }
      tableMap.set(name, {
        name,
        definedIn: mig.name,
        columns,
        constraints,
      });
    }

    const alterRegex =
      /ALTER\s+TABLE\s+([a-z_][a-z0-9_]*)\s+ADD\s+CONSTRAINT\s+([a-z_][a-z0-9_]*)\s+([\s\S]*?);/gi;
    for (const m of stripped.matchAll(alterRegex)) {
      const target = tableMap.get(m[1]);
      if (target) {
        target.constraints.push(
          `[${mig.name}] CONSTRAINT ${m[2]} ${m[3].replace(/\s+/g, " ").trim()}`,
        );
      }
    }

    const indexRegex =
      /CREATE\s+(?:UNIQUE\s+)?INDEX\s+([a-z_][a-z0-9_]*)\s+ON\s+([a-z_][a-z0-9_]*)\s*\(([^)]+)\)\s*;/gi;
    for (const m of stripped.matchAll(indexRegex)) {
      indexes.push({
        name: m[1],
        table: m[2],
        columns: m[3].replace(/\s+/g, " ").trim(),
        definedIn: mig.name,
      });
    }
  }

  return {
    tables: [...tableMap.values()],
    indexes,
  };
}

function camelToSnake(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();
}

export function extractEntityTableMappings(tables, javaFiles) {
  const entityByTable = new Map();
  for (const file of javaFiles) {
    if (!file.content.includes("@Entity")) continue;
    const tableName =
      file.content.match(/@Table\s*\(\s*name\s*=\s*"([^"]+)"/)?.[1] ||
      camelToSnake(file.content.match(/\bclass\s+([A-Za-z0-9_]+)/)?.[1] || "");
    const entityName =
      file.content.match(/\bclass\s+([A-Za-z0-9_]+)/)?.[1] || "";
    const mappedColumns = new Set();
    for (const cm of file.content.matchAll(
      /@Column\s*\([^)]*name\s*=\s*"([^"]+)"/g,
    )) {
      mappedColumns.add(cm[1]);
    }
    const lines = file.content.split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      const fieldMatch = lines[i].match(
        /^\s*private\s+(?!static\b)[A-Za-z0-9_<>,.?\[\] ]+\s+([a-zA-Z0-9_]+)\s*;/,
      );
      if (!fieldMatch) continue;
      const prev = lines.slice(Math.max(0, i - 4), i).join(" ");
      if (/@OneToMany|@ManyToOne|@Transient/.test(prev)) continue;
      mappedColumns.add(camelToSnake(fieldMatch[1]));
    }
    entityByTable.set(tableName, {
      entityName,
      entityPath: file.path,
      mappedColumns,
    });
  }

  return tables.map((table) => {
    const entity = entityByTable.get(table.name);
    const unmappedColumns = entity
      ? table.columns
          .map((c) => c.name)
          .filter((colName) => !entity.mappedColumns.has(colName))
      : table.columns.map((c) => c.name);
    return {
      tableName: table.name,
      entityName: entity?.entityName ?? null,
      entityPath: entity?.entityPath ?? null,
      columnCount: table.columns.length,
      unmappedColumns,
    };
  });
}

function collectOperations(parsedSpec) {
  const list = [];
  const methods = ["get", "post", "put", "delete", "patch"];
  for (const [apiPath, pathItem] of Object.entries(parsedSpec?.paths || {})) {
    for (const method of methods) {
      const op = pathItem?.[method];
      if (!op) continue;
      list.push({
        method: method.toUpperCase(),
        path: `/api/v1${apiPath}`,
        rawPath: apiPath,
        operationId: op.operationId || `${method}:${apiPath}`,
        summary: op.summary || "",
        tags: op.tags || [],
        responseCodes: Object.keys(op.responses || {}),
      });
    }
  }
  return list;
}

export function classifyApiOperations(firstYaml, fullYaml) {
  const firstDoc = parseYamlText(firstYaml);
  const fullDoc = parseYamlText(fullYaml);
  const notImplementedSet = new Set(
    firstDoc?.["x-scaffolding-contract"]?.notImplemented?.operationIds || [],
  );
  const fullScaffolding = fullDoc?.["x-scaffolding-contract"];
  const hasFullContract = Array.isArray(
    fullScaffolding?.notImplemented?.operationIds,
  );
  const fullNotImplementedSet = new Set(
    hasFullContract ? fullScaffolding.notImplemented.operationIds : [],
  );
  const firstOps = collectOperations(firstDoc);
  const firstIds = new Set(firstOps.map((o) => o.operationId));
  const fullOps = collectOperations(fullDoc);

  const operations = [];
  for (const op of firstOps) {
    operations.push({
      ...op,
      stage: "first-integration",
      status: notImplementedSet.has(op.operationId)
        ? "skeleton-guarded"
        : "implemented",
    });
  }
  for (const op of fullOps) {
    if (firstIds.has(op.operationId)) continue;
    let status = "planned-mvp";
    if (hasFullContract) {
      status = fullNotImplementedSet.has(op.operationId)
        ? "skeleton-guarded"
        : "implemented";
    }
    operations.push({
      ...op,
      stage: "followup-mvp",
      status,
    });
  }

  const implemented = operations.filter(
    (o) => o.status === "implemented",
  ).length;
  const skeletonGuarded = operations.filter(
    (o) => o.status === "skeleton-guarded",
  ).length;
  const plannedMvp = operations.filter(
    (o) => o.status === "planned-mvp",
  ).length;

  return {
    firstIntegrationVersion: firstDoc?.info?.version || "0.4.0",
    fullMvpVersion: fullDoc?.info?.version || "0.2.0",
    operations,
    counts: {
      implemented,
      skeletonGuarded,
      firstIntegrationTotal: firstOps.length,
      plannedMvp,
      totalMvp: operations.length,
    },
  };
}

export function extractEnvironmentFacts({
  buildGradle = "",
  gradleWrapperProps = "",
  composeYaml = "",
  workflowFiles = [],
}) {
  const javaVersion =
    buildGradle.match(/JavaLanguageVersion\.of\((\d+)\)/)?.[1] || "21";
  const springBootVersion =
    buildGradle.match(
      /org\.springframework\.boot'\s+version\s+'([^']+)'/,
    )?.[1] || "4.1.3";
  const gradleVersion =
    gradleWrapperProps.match(/gradle-([0-9.]+)-bin\.zip/)?.[1] || "9.9.3";
  const postgresImage =
    composeYaml.match(/image:\s*(postgres:[^\s\r\n]+)/)?.[1] ||
    "postgres:17.12-alpine";
  const localDbPort =
    composeYaml.match(/127\.0\.0\.1:(\d+):5432/)?.[1] || "15432";
  const jacocoRaw = buildGradle.match(/minimum\s*=\s*(0\.\d+)/)?.[1];
  const jacocoLineMinimum = jacocoRaw
    ? `${Math.round(Number.parseFloat(jacocoRaw) * 100)}%`
    : "70%";

  return {
    javaVersion,
    springBootVersion,
    gradleVersion,
    postgresImage,
    localDbPort,
    jacocoLineMinimum,
    workflowCount: workflowFiles.length,
  };
}
