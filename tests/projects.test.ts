import { test } from "node:test";
import assert from "node:assert/strict";
import { isValidElement, type ReactNode } from "react";
import { projects } from "../src/config/projects";
import { projectStories } from "../src/config/project-stories";
import { ProjectGrid } from "../src/components/project-grid";
import ProjectsPage from "../src/app/projects/page";
import ProjectPage, {
  generateMetadata,
  generateStaticParams,
} from "../src/app/projects/[slug]/page";

interface LinkInfo {
  href: string;
  target?: string;
  rel?: string;
  text: string;
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  return "";
}

function collectLinks(node: ReactNode, out: LinkInfo[] = []): LinkInfo[] {
  if (Array.isArray(node)) {
    for (const child of node) collectLinks(child, out);
    return out;
  }
  if (!isValidElement<Record<string, unknown>>(node)) return out;
  const href = node.props.href;
  if (typeof href === "string") {
    out.push({
      href,
      target:
        typeof node.props.target === "string" ? node.props.target : undefined,
      rel: typeof node.props.rel === "string" ? node.props.rel : undefined,
      text: textOf(node.props.children as ReactNode).trim(),
    });
  }
  if (node.props.children !== undefined) {
    collectLinks(node.props.children as ReactNode, out);
  }
  return out;
}

test("my-cheongyak exposes the deployed service URL alongside its design docs portal", () => {
  const myCheongyak = projects.find((p) => p.slug === "my-cheongyak");
  assert.ok(myCheongyak);
  assert.equal(myCheongyak.service, "https://mycheongyak.1wxxk.com");
  assert.equal(
    "portal" in myCheongyak ? myCheongyak.portal : undefined,
    "/my-cheongyak/",
  );
  assert.match(projectStories["my-cheongyak"].scope, /mycheongyak\.1wxxk\.com/);
});

test("ProjectGrid and ProjectsPage render live service and portal links for my-cheongyak", () => {
  const pageEl = ProjectsPage();
  assert.ok(isValidElement(pageEl));

  const links = collectLinks(ProjectGrid());
  const serviceLink = links.find(
    (link) => link.href === "https://mycheongyak.1wxxk.com",
  );
  const portalLink = links.find((link) => link.href === "/my-cheongyak/");
  assert.ok(serviceLink, "service link on card");
  assert.equal(serviceLink.target, "_blank");
  assert.equal(serviceLink.rel, "noreferrer");
  assert.equal(serviceLink.text, "서비스");
  assert.ok(portalLink, "portal link on card");
  assert.equal(portalLink.text, "문서 포털");
});

test("ProjectPage renders service, design docs portal, and GitHub actions for all projects", async () => {
  assert.deepEqual(
    generateStaticParams(),
    projects.map((p) => ({ slug: p.slug })),
  );

  const validMeta = await generateMetadata({
    params: Promise.resolve({ slug: "my-cheongyak" }),
  });
  assert.equal(validMeta.title, "마이청약");
  assert.equal(validMeta.alternates?.canonical, "/projects/my-cheongyak");
  assert.deepEqual(
    await generateMetadata({ params: Promise.resolve({ slug: "missing" }) }),
    {},
  );

  const myCheongyakLinks = collectLinks(
    await ProjectPage({ params: Promise.resolve({ slug: "my-cheongyak" }) }),
  );
  const liveLink = myCheongyakLinks.find(
    (link) => link.href === "https://mycheongyak.1wxxk.com",
  );
  const portalLink = myCheongyakLinks.find(
    (link) => link.href === "/my-cheongyak/",
  );
  const githubLink = myCheongyakLinks.find(
    (link) => link.href === "https://github.com/kt-techup-back1/my-cheongyak",
  );
  assert.ok(liveLink);
  assert.equal(liveLink.text, "서비스 보기");
  assert.equal(liveLink.target, "_blank");
  assert.equal(liveLink.rel, "noreferrer");
  assert.ok(portalLink);
  assert.equal(portalLink.text, "설계문서 포털");
  assert.ok(githubLink);

  for (const slug of ["replynoti", "aimong", "nemo"] as const) {
    const el = await ProjectPage({ params: Promise.resolve({ slug }) });
    assert.ok(isValidElement(el));
  }
  await assert.rejects(
    ProjectPage({ params: Promise.resolve({ slug: "missing-project" }) }),
  );
});
