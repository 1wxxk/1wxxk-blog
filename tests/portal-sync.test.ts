import assert from "node:assert/strict";
import test from "node:test";
import {
  getCommitMeta,
  listTrackedFiles,
  readTrackedFile,
} from "../scripts/portal/git-reader.mjs";
import {
  extractArchUnitRules,
  extractJavaFacts,
  parseTodoComments,
} from "../scripts/portal/extract-java-facts.mjs";
import {
  classifyApiOperations,
  extractEntityTableMappings,
  extractEnvironmentFacts,
  parseFlywayMigrations,
} from "../scripts/portal/extract-db-api-facts.mjs";
import {
  computeCuratedStaleness,
  sanitizePortalText,
  verifyPortalSafety,
} from "../scripts/portal/sanitize-and-verify.mjs";
import {
  augmentGlossaryWithTerms,
  buildMarkdownDocument,
  buildOpenApiDocument,
} from "../scripts/portal/build-documents.mjs";
import {
  resolveDefaultBackendRepo,
  runPortalSync,
  verifyPortalBundleMemory,
} from "../scripts/portal/sync-portal.mjs";

test("parseTodoComments parses both assigned (#issue) and unassigned tagged TODO blocks", () => {
  const sample = `
package kr.co.mycheongyak.housing.application;
public class SampleService {
    public void list() {
        // TODO(김동윤, #61): [공고 1] 지역·취소 필터, 날짜/ID 정렬, 페이징과 총건수를 구현한다.
        //   1) AnnouncementRepository에 목록 쿼리를 추가한다.
        //   2) 공고일 내림차순 정렬을 적용한다.
        throw ApiException.notImplemented();
    }
    public void legacy() {
        // TODO: [수집 2] 반복 수집 시 ID와 revision을 유지한다.
        throw ApiException.notImplemented();
    }
}
`;
  const todos = parseTodoComments(
    sample,
    "src/main/java/kr/co/mycheongyak/housing/application/SampleService.java",
  );
  assert.equal(todos.length, 2);
  assert.equal(todos[0].issueNumber, 61);
  assert.equal(todos[0].tag, "공고 1");
  assert.equal(todos[0].rawAssignee, "김동윤");
  assert.equal(todos[0].steps.length, 2);
  assert.match(todos[0].summary, /지역·취소 필터/);
  assert.equal(todos[1].issueNumber, null);
  assert.equal(todos[1].tag, "수집 2");

  const issueOnly = parseTodoComments(
    `// TODO(#215): 잔여세대 판정 확장`,
    "src/main/java/kr/co/mycheongyak/eligibility/domain/RuleSetCatalog.java",
  );
  assert.equal(issueOnly.length, 1);
  assert.equal(issueOnly[0].issueNumber, 215);
  assert.equal(issueOnly[0].rawAssignee, null);
  assert.equal(issueOnly[0].trackId, "eligibility");
});

test("extractJavaFacts distinguishes implemented methods, 501 stubs, dependencies, and disabled tests", () => {
  const prodJava = `
package kr.co.mycheongyak.housing.application;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import kr.co.mycheongyak.housing.persistence.AnnouncementRepository;

@Service
public class AnnouncementQueryService {
    private final AnnouncementRepository announcements;

    public AnnouncementQueryService(AnnouncementRepository announcements) {
        this.announcements = announcements;
    }

    @Transactional(readOnly = true)
    public AnnouncementDetail getAnnouncement(long id) {
        return announcements.findById(id).orElseThrow();
    }

    @Transactional(readOnly = true)
    public AnnouncementPage listAnnouncements(String region, int page, int size) {
        // TODO(김동윤, #61): [공고 1] 목록 조회를 구현한다.
        throw ApiException.notImplemented();
    }
}
`;
  const testJava = `
package kr.co.mycheongyak;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;

class AnnouncementListTest {
    @Test
    void activeCheck() {}

    @Test
    @Disabled("[공고 1]")
    void filterAndSort() {
        // 준비(Given): 문래 공고와 취소 공고를 넣는다.
        // 실행(When): GET /api/v1/announcements 호출
        // 확인(Then): 취소 제외 200 반환
    }
}
`;
  const facts = extractJavaFacts([
    {
      path: "src/main/java/kr/co/mycheongyak/housing/application/AnnouncementQueryService.java",
      content: prodJava,
    },
    {
      path: "src/integrationTest/java/kr/co/mycheongyak/AnnouncementListTest.java",
      content: testJava,
    },
  ]);

  assert.equal(facts.productionClasses.length, 1);
  const cls = facts.productionClasses[0];
  assert.equal(cls.name, "AnnouncementQueryService");
  assert.equal(cls.domain, "housing");
  assert.equal(cls.layer, "application");
  assert.deepEqual(cls.dependencies, ["AnnouncementRepository"]);
  const getMethod = cls.methods.find((m) => m.name === "getAnnouncement");
  const listMethod = cls.methods.find((m) => m.name === "listAnnouncements");
  assert.equal(getMethod?.status, "implemented");
  assert.equal(listMethod?.status, "stub-501");
  assert.equal(facts.testClasses.length, 1);
  assert.equal(facts.testClasses[0].activeCount, 1);
  assert.equal(facts.testClasses[0].disabledCount, 1);
  assert.equal(
    facts.testClasses[0].disabledScenarios[0].disabledReason,
    "[공고 1]",
  );
});

test("extractArchUnitRules parses enforced layer and cycle tests", () => {
  const archJava = `
package kr.co.mycheongyak;
import com.tngtech.archunit.junit.ArchTest;
import org.junit.jupiter.api.Test;
class ArchitectureTest {
    @ArchTest
    static final ArchRule applicationHasNoWebDependency = noClasses().that().resideInAPackage("..application..").should().dependOnClassesThat().resideInAnyPackage("..web..");
    @ArchTest
    void topLevelPackagesDoNotFormCycles() {}
    @Test
    void memberModulesExposeOnlyApplication() {}
}
`;
  const rules = extractArchUnitRules(archJava);
  assert.equal(rules.length, 3);
  assert.equal(rules[0].id, "applicationHasNoWebDependency");
  assert.equal(rules[1].id, "topLevelPackagesDoNotFormCycles");
  assert.equal(rules[2].id, "memberModulesExposeOnlyApplication");
});

test("parseFlywayMigrations and extractEntityTableMappings parse V1+V2 tables, constraints, indexes, and unmapped columns", () => {
  const v1 = `
CREATE TABLE announcement (
    id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY CHECK (id > 0),
    source text NOT NULL,
    house_manage_no text NOT NULL,
    notice_no text NOT NULL,
    speculative_overheated text,
    UNIQUE (source, house_manage_no, notice_no)
);
CREATE TABLE guest_draft (
    id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    token_hash text NOT NULL UNIQUE,
    created_at timestamptz NOT NULL,
    expires_at timestamptz NOT NULL,
    CHECK (expires_at = created_at + interval '168 hours')
);
CREATE INDEX guest_draft_expires_at_idx ON guest_draft (expires_at);
`;
  const v2 = `
ALTER TABLE announcement
    ADD CONSTRAINT announcement_source_key_not_blank
        CHECK (source ~ '[^[:space:]]');
`;
  const schema = parseFlywayMigrations([
    { name: "V1__first_integration.sql", content: v1 },
    { name: "V2__protect_announcement_source_evidence.sql", content: v2 },
  ]);
  assert.equal(schema.tables.length, 2);
  const ann = schema.tables.find((t) => t.name === "announcement");
  assert.ok(ann);
  assert.equal(ann.columns.length, 5);
  assert.ok(
    ann.constraints.some((c: string) =>
      c.includes("announcement_source_key_not_blank"),
    ),
  );
  assert.equal(schema.indexes.length, 1);
  assert.equal(schema.indexes[0].name, "guest_draft_expires_at_idx");

  const entityJava = `
package kr.co.mycheongyak.housing.persistence;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
@Entity
@Table(name = "announcement")
public class Announcement {
    @Id
    private Long id;
    private String source;
    private String houseManageNo;
    private String noticeNo;
}
`;
  const mappings = extractEntityTableMappings(schema.tables, [
    {
      path: "src/main/java/kr/co/mycheongyak/housing/persistence/Announcement.java",
      content: entityJava,
    },
  ]);
  const annMap = mappings.find(
    (m: { tableName: string }) => m.tableName === "announcement",
  );
  assert.equal(annMap?.entityName, "Announcement");
  assert.deepEqual(annMap?.unmappedColumns, ["speculative_overheated"]);
});

test("classifyApiOperations separates implemented, skeleton-guarded, and planned-mvp endpoints", () => {
  const firstYaml = `
openapi: 3.1.0
info:
  title: First
  version: 0.4.0
x-scaffolding-contract:
  notImplemented:
    status: 501
    operationIds:
      - listAnnouncements
paths:
  /announcements:
    get:
      operationId: listAnnouncements
      summary: 공고 목록
      responses:
        "200":
          description: ok
  /announcements/{announcementId}:
    get:
      operationId: getAnnouncement
      summary: 공고 상세
      responses:
        "200":
          description: ok
`;
  const fullYaml = `
openapi: 3.1.0
info:
  title: Full
  version: 0.2.0
paths:
  /announcements:
    get:
      operationId: listAnnouncements
      summary: 공고 목록
      responses:
        "200":
          description: ok
  /announcements/{announcementId}:
    get:
      operationId: getAnnouncement
      summary: 공고 상세
      responses:
        "200":
          description: ok
  /auth/login:
    post:
      operationId: login
      summary: 로그인
      responses:
        "200":
          description: ok
`;
  const summary = classifyApiOperations(firstYaml, fullYaml);
  assert.equal(summary.counts.implemented, 1);
  assert.equal(summary.counts.skeletonGuarded, 1);
  assert.equal(summary.counts.plannedMvp, 1);
  assert.equal(summary.counts.totalMvp, 3);
  assert.equal(
    summary.operations.find((o) => o.operationId === "getAnnouncement")?.status,
    "implemented",
  );
  assert.equal(
    summary.operations.find((o) => o.operationId === "listAnnouncements")
      ?.status,
    "skeleton-guarded",
  );
  assert.equal(
    summary.operations.find((o) => o.operationId === "login")?.status,
    "planned-mvp",
  );

  const fullWithContract = `
openapi: 3.1.0
info:
  title: Full
  version: 0.2.0
x-scaffolding-contract:
  notImplemented:
    statusCode: 501
    operationIds:
      - getDashboard
paths:
  /announcements:
    get:
      operationId: listAnnouncements
      summary: 공고 목록
      responses:
        "200":
          description: ok
  /auth/login:
    post:
      operationId: login
      summary: 로그인
      responses:
        "200":
          description: ok
  /dashboard:
    get:
      operationId: getDashboard
      summary: 대시보드
      responses:
        "200":
          description: ok
`;
  const withContract = classifyApiOperations(firstYaml, fullWithContract);
  assert.equal(withContract.counts.implemented, 2);
  assert.equal(withContract.counts.skeletonGuarded, 2);
  assert.equal(withContract.counts.plannedMvp, 0);
  assert.equal(
    withContract.operations.find((o) => o.operationId === "login")?.status,
    "implemented",
  );
  assert.equal(
    withContract.operations.find((o) => o.operationId === "getDashboard")
      ?.status,
    "skeleton-guarded",
  );
});

test("sanitizePortalText and verifyPortalSafety redact PII, Notion links, local paths, and reading-time badges", () => {
  const dirty = [
    "담당: 김동윤(리뷰 강영훈). 박상민님의 자격 분석과 심민승, 김한욱 협업.",
    "기획 링크: https://app.notion.com/p/42a9e3e335cc80858a47da8ea8972ac1?source=copy_link",
    "전원(약 20분) · 읽는 시간: 약 20분 · 예상 15분 읽기 (단, 도보 약 10분 및 도보 10분 판정은 유지!)",
    "로컬 경로: D:\\Dev\\kt-techup-project\\my-cheongyak 및 PVT_kwDOFbAyx84BuX_D",
  ].join("\n");

  const cleaned = sanitizePortalText(dirty, "public");
  assert.doesNotMatch(cleaned, /김동윤|강영훈|박상민|심민승|김한욱/);
  assert.doesNotMatch(cleaned, /notion\.com|notion\.so/);
  assert.doesNotMatch(cleaned, /약\s*20분|15분\s*읽기/);
  assert.match(cleaned, /도보 약 10분/);
  assert.match(cleaned, /도보 10분/);
  assert.doesNotMatch(cleaned, /D:\\Dev|PVT_kwDO/);

  const goodCheck = verifyPortalSafety({ textPayloads: [cleaned] }, "public");
  assert.equal(goodCheck.ok, true);
  assert.deepEqual(goodCheck.violations, []);

  const leakCheck = verifyPortalSafety(
    {
      textPayloads: [
        "박상민 담당 https://app.notion.com/p/123 postgres://user:secret@db.abc.supabase.co:5432/postgres 원본 Mermaid 소스",
      ],
    },
    "public",
  );
  assert.equal(leakCheck.ok, false);
  assert.ok(leakCheck.violations.length >= 3);
});

test("computeCuratedStaleness flags curated entries whose watched source blob SHAs changed", () => {
  const curated = [
    {
      id: "announcement-api",
      watchedFiles: {
        "src/main/java/A.java": "aaa111",
        "src/main/java/B.java": "bbb222",
      },
    },
  ];
  const currentBlobs = new Map([
    ["src/main/java/A.java", "aaa111"],
    ["src/main/java/B.java", "ccc333"],
  ]);
  const report = computeCuratedStaleness(curated, currentBlobs);
  assert.equal(report[0].needsReview, true);
  assert.deepEqual(report[0].changedFiles, ["src/main/java/B.java"]);
});

test("git-reader reads tracked files only from backend repo when present", (t) => {
  const backendPath = resolveDefaultBackendRepo();
  let meta;
  try {
    meta = getCommitMeta(backendPath, "origin/develop");
  } catch {
    t.skip("Backend repository not available in this environment");
    return;
  }
  assert.match(meta.sha, /^[0-9a-f]{40}$/);
  const files = listTrackedFiles(backendPath, meta.sha);
  assert.ok(files.includes("README.md"));
  assert.ok(
    !files.some((f) => f.startsWith(".local/") || f === "CLAUDE.local.md"),
  );
  const readme = readTrackedFile(backendPath, meta.sha, "README.md");
  assert.match(readme, /my-cheongyak/);
  assert.throws(() => readTrackedFile(backendPath, meta.sha, "../outside.txt"));
});

test("extractEnvironmentFacts parses Java, Spring Boot, PostgreSQL, JaCoCo, and CI checks", () => {
  const gradle = `
plugins {
    id 'org.springframework.boot' version '4.1.3'
}
java {
    toolchain {
        languageVersion = JavaLanguageVersion.of(21)
    }
}
minimum = 0.70
`;
  const compose = `
services:
  db:
    image: postgres:17.12-alpine
    ports:
      - "127.0.0.1:15432:5432"
`;
  const env = extractEnvironmentFacts({
    buildGradle: gradle,
    gradleWrapperProps:
      "distributionUrl=https\\://services.gradle.org/distributions/gradle-9.9.3-bin.zip",
    composeYaml: compose,
  });
  assert.equal(env.javaVersion, "21");
  assert.equal(env.springBootVersion, "4.1.3");
  assert.equal(env.gradleVersion, "9.9.3");
  assert.equal(env.postgresImage, "postgres:17.12-alpine");
  assert.equal(env.localDbPort, "15432");
  assert.equal(env.jacocoLineMinimum, "70%");
});

test("buildMarkdownDocument preserves identical TOC anchors across modes, hides raw mermaid, and places diagrams", () => {
  const md = `# 아키텍처 문서

## 1. 전체 구조

설명 문단입니다.

\`\`\`mermaid
flowchart LR
  A --> B
\`\`\`

| 항목 | 값 |
| --- | --- |
| Java | 21 |

## 2. 세부 계층

\`\`\`java
public record Sample(long id) {}
\`\`\`
`;
  const doc = buildMarkdownDocument({
    meta: {
      id: "architecture",
      title: "시스템 아키텍처",
      path: "산출물/02_설계문서/05_시스템아키텍처_기술스택.md",
      importance: "필수",
      category: "아키텍처",
    },
    markdown: md,
    diagrams: [
      {
        id: "b790d3178e49e33d",
        docId: "architecture",
        orderInDoc: 0,
        caption: "1. 전체 구조",
        width: 1083,
        height: 1004,
        afterHeadingText: "1. 전체 구조",
      },
    ],
    mode: "public",
  });

  assert.equal(doc.toc.length, 2);
  assert.doesNotMatch(doc.easyHtml, /flowchart LR|원본 Mermaid 소스/);
  assert.doesNotMatch(doc.originalHtml, /flowchart LR|원본 Mermaid 소스/);
  assert.match(doc.easyHtml, /data-diagram-id="b790d3178e49e33d"/);
  assert.match(doc.originalHtml, /data-diagram-id="b790d3178e49e33d"/);
  assert.match(doc.easyHtml, /\.\/diagrams\/b790d3178e49e33d-light\.svg/);
  for (const item of doc.toc) {
    assert.match(doc.easyHtml, new RegExp(`id="${item.id}"`));
    assert.match(doc.originalHtml, new RegExp(`id="${item.id}"`));
  }
});

test("buildMarkdownDocument drops script-capable link schemes from backend Markdown", () => {
  const md = `# 링크

## 목록

[a](javascript:alert(1)) [b](JaVaScRiPt:alert(2)) [c](data:text/html,x) [d](vbscript:x) [e](java&#x09;script:alert(3))

[ok1](https://github.com/kt-techup-back1/my-cheongyak) [ok2](#목록) [ok3](./README.md) [ok4](mailto:team@example.com)
`;
  const doc = buildMarkdownDocument({
    meta: {
      id: "links",
      title: "링크",
      path: "docs/links.md",
      importance: "참고",
      category: "기타",
    },
    markdown: md,
    diagrams: [],
    mode: "public",
  });
  for (const html of [doc.easyHtml, doc.originalHtml]) {
    assert.doesNotMatch(html, /href="\s*(?:javascript|data|vbscript|java)/i);
    assert.match(
      html,
      /href="https:\/\/github\.com\/kt-techup-back1\/my-cheongyak"/,
    );
    assert.match(html, /href="#목록"/);
    assert.match(html, /href="\.\/README\.md"/);
    assert.match(html, /href="mailto:team@example\.com"/);
    assert.ok(html.includes("<p>a b c d e</p>"));
  }
});

test("public portal normalizes the exact signup and login sample email without weakening privacy checks", () => {
  const sample = '{"email":"me@example.test"}';
  const cleaned = sanitizePortalText(sample, "public");
  assert.equal(cleaned, '{"email":"me@example.com"}');
  assert.equal(sanitizePortalText(sample, "internal"), sample);
  assert.equal(
    sanitizePortalText("발신: onboarding@resend.dev", "public"),
    "발신: onboarding@example.com",
  );
  assert.equal(
    sanitizePortalText("발신: onboarding@resend.dev", "internal"),
    "발신: onboarding@resend.dev",
  );
  assert.equal(
    verifyPortalSafety({ textPayloads: [cleaned] }, "public").ok,
    true,
  );

  const markdown = ["# 개발 환경 설정", "~~~sh", sample, sample, "~~~"].join(
    "\n",
  );
  const meta = {
    id: "local-setup",
    title: "개발 환경 설정",
    path: "docs/LOCAL_SETUP.md",
    importance: "필수",
    category: "개발 준비",
  };
  for (const mode of ["public", "internal"]) {
    const doc = buildMarkdownDocument({ meta, markdown, mode });
    const expected = mode === "public" ? "me@example.com" : "me@example.test";
    for (const html of [doc.easyHtml, doc.originalHtml]) {
      assert.equal(html.split(expected).length - 1, 2);
      assert.equal(verifyPortalSafety({ textPayloads: [html] }, mode).ok, true);
    }
  }

  for (const other of [
    "other@example.test",
    "someone.me@example.test",
    "me@example.test.co.kr",
    "sample@private-mail.test",
  ]) {
    assert.equal(sanitizePortalText(other, "public"), other);
    assert.ok(
      verifyPortalSafety({ textPayloads: [other] }, "public").violations.some(
        (violation) => violation.ruleId === "personal-email",
      ),
    );
  }
});

test("verifyPortalSafety rejects personal contact details in public payloads", () => {
  for (const [payload, ruleId] of [
    ["문의: 010-1234-5678", "personal-phone"],
    ["연락처 01012345678 입니다", "personal-phone"],
    ['"tel":"011.234.5678"', "personal-phone"],
    ["사무실 02-123-4567", "personal-phone"],
    ["담당 031-1234-5678", "personal-phone"],
    ["메일 hong.gildong@gmail.com 으로", "personal-email"],
    ["team-lead@kt-techup.co.kr", "personal-email"],
  ]) {
    const res = verifyPortalSafety({ textPayloads: [payload] }, "public");
    assert.ok(
      res.violations.some((v) => v.ruleId === ruleId),
      `${payload} should trigger ${ruleId}`,
    );
  }
  const safe = verifyPortalSafety(
    {
      textPayloads: [
        "mailto:team@example.com user@example.org 41898282+github-actions[bot]@users.noreply.github.com",
        "term-d0179205287af5 P01509854740 sha 0105abcdef 2026-12-09 v0101-2345-67890 L280.85601552146784",
      ],
    },
    "public",
  );
  assert.deepEqual(safe.violations, []);
  const internal = verifyPortalSafety(
    { textPayloads: ["010-1234-5678"] },
    "internal",
  );
  assert.equal(
    internal.ok,
    true,
    "contact rules apply only to the public bundle",
  );
});

test("verifyPortalSafety rejects script-capable markup in generated payloads", () => {
  for (const payload of [
    '<a href="javascript:alert(1)">x</a>',
    '<a href=" JavaScript:alert(1)">x</a>',
    "<script>alert(1)</script>",
    '<img src="x" onerror="alert(1)">',
    '<iframe src="https://evil.example"></iframe>',
  ]) {
    const res = verifyPortalSafety({ textPayloads: [payload] }, "internal");
    assert.equal(res.ok, false, payload);
    assert.ok(
      res.violations.some((v) => v.ruleId === "script-capable-markup"),
      payload,
    );
  }
  const safe = verifyPortalSafety(
    {
      textPayloads: [
        '<a href="https://x.example">a</a> <code>onerror="x"</code> 버튼 onClick 설명',
      ],
    },
    "internal",
  );
  assert.equal(safe.ok, true);
});

test("buildOpenApiDocument and augmentGlossaryWithTerms produce 100% glossary coverage for all fields and params", () => {
  const yaml = `
openapi: 3.1.0
info:
  title: 첫 통합 계약
  version: 0.4.0
servers:
  - url: /api/v1
paths:
  /announcements/{announcementId}:
    get:
      operationId: getAnnouncement
      summary: 공고 상세 조회
      parameters:
        - name: announcementId
          in: path
          required: true
          schema:
            $ref: "#/components/schemas/ResourceId"
      responses:
        "200":
          description: 성공
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/FirstAnnouncementDetail"
components:
  schemas:
    ResourceId:
      type: string
      description: 공개 식별자
    FirstAnnouncementDetail:
      type: object
      properties:
        brandNewField:
          type: string
          description: 신규 테스트 필드
`;
  const doc = buildOpenApiDocument({
    meta: {
      id: "openapi-first",
      title: "첫 통합 OpenAPI",
      path: "산출물/02_설계문서/openapi-first-integration.yaml",
      importance: "필수",
      category: "API 계약",
    },
    yamlText: yaml,
    mode: "public",
  });

  assert.ok(doc.apiLearning.ops["op-getAnnouncement"]);
  assert.equal(doc.apiLearning.schemas.length, 2);
  const augmented = augmentGlossaryWithTerms(
    [
      {
        id: "g-1",
        term: "announcementId",
        aliases: ["announcementId"],
        simple: "공고 ID",
      },
    ],
    [doc],
  );
  const allAliases = new Set(
    augmented.flatMap(
      (g: { aliases?: string[]; term: string }) => g.aliases || [g.term],
    ),
  );
  assert.ok(allAliases.has("ResourceId"));
  assert.ok(allAliases.has("FirstAnnouncementDetail"));
  assert.ok(allAliases.has("brandNewField"));
  assert.ok(allAliases.has("announcementId"));
});

test("verifyPortalBundleMemory rejects leaked PII or missing OpenAPI glossary coverage (fail-safe)", () => {
  const broken = verifyPortalBundleMemory(
    {
      portalData: {
        buildMode: "public",
        documents: [
          {
            id: "openapi-first",
            title: "박상민 실명 유출",
            apiLearning: {
              schemas: [{ name: "UnregisteredSchema", properties: [] }],
              ops: {},
            },
          },
        ],
        glossary: [],
        features: [],
      },
      docChunks: {},
      svgTexts: [],
    },
    "public",
  );
  assert.equal(broken.ok, false);
  assert.ok(broken.errors.some((e) => e.includes("team-real-names")));
  assert.ok(broken.errors.some((e) => e.includes("UnregisteredSchema")));
});

test("runPortalSync dry-run extracts full backend facts from origin/develop cleanly", (t) => {
  const backendPath = resolveDefaultBackendRepo();
  try {
    getCommitMeta(backendPath, "origin/develop");
  } catch {
    t.skip("Backend repository not available in this environment");
    return;
  }
  const result = runPortalSync({
    backendRepo: backendPath,
    ref: "origin/develop",
    mode: "public",
    dryRun: true,
  });
  assert.equal(
    result.verification.ok,
    true,
    result.verification.errors.join("; "),
  );
  assert.ok(result.portalData.documents.length >= 23);
  assert.ok(result.portalData.backendFacts.apis.counts.implemented >= 7);
  assert.equal(
    result.portalData.backendFacts.apis.counts.firstIntegrationTotal,
    7,
  );
  assert.ok(result.portalData.backendFacts.apis.counts.totalMvp >= 40);
  assert.ok(
    result.portalData.backendFacts.apis.counts.implemented <=
      result.portalData.backendFacts.apis.counts.totalMvp,
  );
  assert.ok(result.portalData.backendFacts.database.tables.length >= 8);
  assert.ok(
    result.portalData.backendFacts.java.counts.productionClassCount >= 45,
  );
  assert.ok(result.portalData.backendFacts.java.archRules.length >= 5);
});

test("repairUnparsedBold는 한글 조사 앞에서 남은 **굵게**를 복구하고 코드 블록은 건드리지 않는다", async () => {
  const { repairUnparsedBold } =
    await import("../scripts/portal/build-documents.mjs");
  assert.equal(
    repairUnparsedBold(
      "<p>목록에서 **<code>서버 실행</code>**을 고릅니다.</p>",
    ),
    "<p>목록에서 <strong><code>서버 실행</code></strong>을 고릅니다.</p>",
  );
  assert.equal(
    repairUnparsedBold("<p>**도메인별 계층(모듈러)**로 시작</p>"),
    "<p><strong>도메인별 계층(모듈러)</strong>로 시작</p>",
  );
  const pre = "<pre><code>db/migration/** 와 **</code></pre>";
  assert.equal(repairUnparsedBold(pre), pre);
  assert.equal(repairUnparsedBold("<p>a ** b</p>"), "<p>a ** b</p>");
  assert.equal(repairUnparsedBold(undefined as unknown as string), "");
});
