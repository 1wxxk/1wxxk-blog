import { expect, test } from "@playwright/test";
import matter from "gray-matter";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

type DiagramIssueKind =
  "render-size" | "text-text" | "text-rect-edge" | "text-path" | "text-viewbox";

interface DiagramIssue {
  kind: DiagramIssueKind;
  detail: string;
}

interface FigureReport {
  figureIndex: number;
  alt: string;
  issues: DiagramIssue[];
}

interface PageInspectionResult {
  figureCount: number;
  svgCount: number;
  reports: FigureReport[];
}

interface LessonFinding {
  route: string;
  figureIndex: number;
  alt: string;
  issues: DiagramIssue[];
}

async function collectDiagramLessons(learnRoot: string): Promise<string[]> {
  const routes: string[] = [];
  const seriesEntries = (await readdir(learnRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const series of seriesEntries) {
    const seriesDir = path.join(learnRoot, series.name);
    const files = (await readdir(seriesDir))
      .filter((file) => file.endsWith(".mdx"))
      .sort((a, b) => a.localeCompare(b));

    for (const file of files) {
      const raw = await readFile(path.join(seriesDir, file), "utf8");
      const { data, content } = matter(raw);
      if (data.draft === true) continue;
      if (!/<LearnDiagram\b/.test(content)) continue;
      routes.push(`/learn/${series.name}/${file.slice(0, -4)}`);
    }
  }

  return routes;
}

function formatFindings(findings: LessonFinding[]): string {
  return findings
    .map((finding) => {
      const label = finding.alt ? ` (${finding.alt})` : "";
      const lines = finding.issues.map(
        (issue) => `  - [${issue.kind}] ${issue.detail}`,
      );
      return `${finding.route} #${finding.figureIndex + 1}${label}\n${lines.join("\n")}`;
    })
    .join("\n\n");
}

function inspectDiagramsInPage(): PageInspectionResult {
  interface Box {
    x: number;
    y: number;
    w: number;
    h: number;
    x2: number;
    y2: number;
  }

  interface RectShape extends Box {
    domIdx: number;
    opaque: boolean;
  }

  interface CircleShape {
    cx: number;
    cy: number;
    r: number;
    domIdx: number;
    opaque: boolean;
  }

  interface TextItem extends Box {
    text: string;
    domIdx: number;
  }

  const isOpaqueFill = (el: Element): boolean => {
    const style = window.getComputedStyle(el);
    const fill = style.fill?.trim().toLowerCase() ?? "";
    if (!fill || fill === "none" || fill === "transparent") return false;
    const fillOpacity = Number.parseFloat(style.fillOpacity || "1");
    const opacity = Number.parseFloat(style.opacity || "1");
    if (fillOpacity <= 0.5 || opacity <= 0.5) return false;
    const rgbaMatch = fill.match(
      /^rgba\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*([\d.]+)\s*\)$/,
    );
    if (rgbaMatch && Number.parseFloat(rgbaMatch[1]) <= 0.5) return false;
    return true;
  };

  const getRelativeMatrix = (
    svg: SVGSVGElement,
    el: SVGGraphicsElement,
  ): DOMMatrix | null => {
    const svgCtm = svg.getScreenCTM();
    const elCtm = el.getScreenCTM();
    if (!svgCtm || !elCtm) return null;
    try {
      return svgCtm.inverse().multiply(elCtm);
    } catch {
      return null;
    }
  };

  const toSvgBox = (svg: SVGSVGElement, el: SVGGraphicsElement): Box | null => {
    let raw: DOMRect;
    try {
      raw = el.getBBox();
    } catch {
      return null;
    }
    if (raw.width <= 0 || raw.height <= 0) return null;
    const mat = getRelativeMatrix(svg, el);
    if (!mat) {
      return {
        x: raw.x,
        y: raw.y,
        w: raw.width,
        h: raw.height,
        x2: raw.x + raw.width,
        y2: raw.y + raw.height,
      };
    }
    const corners = [
      new DOMPoint(raw.x, raw.y).matrixTransform(mat),
      new DOMPoint(raw.x + raw.width, raw.y).matrixTransform(mat),
      new DOMPoint(raw.x, raw.y + raw.height).matrixTransform(mat),
      new DOMPoint(raw.x + raw.width, raw.y + raw.height).matrixTransform(mat),
    ];
    const xs = corners.map((pt) => pt.x);
    const ys = corners.map((pt) => pt.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    return {
      x: minX,
      y: minY,
      w: maxX - minX,
      h: maxY - minY,
      x2: maxX,
      y2: maxY,
    };
  };

  const isInsideRect = (t: Box, r: Box, margin: number): boolean =>
    t.x >= r.x + margin &&
    t.x2 <= r.x2 - margin &&
    t.y >= r.y + margin &&
    t.y2 <= r.y2 - margin;

  const isPointInRect = (x: number, y: number, r: RectShape): boolean =>
    x >= r.x && x <= r.x2 && y >= r.y && y <= r.y2;

  const isPointInCircle = (x: number, y: number, c: CircleShape): boolean =>
    Math.hypot(x - c.cx, y - c.cy) <= c.r;

  const isPathPointOccluded = (
    px: number,
    py: number,
    pathIdx: number,
    text: TextItem,
    rects: RectShape[],
    circles: CircleShape[],
  ): boolean => {
    const tcx = (text.x + text.x2) / 2;
    const tcy = (text.y + text.y2) / 2;
    for (const r of rects) {
      if (!r.opaque || r.domIdx <= pathIdx || r.domIdx >= text.domIdx) continue;
      if (isPointInRect(px, py, r) && isPointInRect(tcx, tcy, r)) return true;
    }
    for (const c of circles) {
      if (!c.opaque || c.domIdx <= pathIdx || c.domIdx >= text.domIdx) continue;
      if (isPointInCircle(px, py, c) && isPointInCircle(tcx, tcy, c)) {
        return true;
      }
    }
    return false;
  };

  const checkTextOverlaps = (texts: TextItem[]): DiagramIssue[] => {
    const issues: DiagramIssue[] = [];
    for (let i = 0; i < texts.length; i++) {
      for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i];
        const b = texts[j];
        const ox = Math.min(a.x2, b.x2) - Math.max(a.x, b.x);
        const oy = Math.min(a.y2, b.y2) - Math.max(a.y, b.y);
        if (ox > 1 && oy > 1) {
          issues.push({
            kind: "text-text",
            detail: `"${a.text}" <-> "${b.text}" (overlap ${Math.round(ox)}x${Math.round(oy)}px)`,
          });
        }
      }
    }
    return issues;
  };

  const checkTextRectAndViewBox = (
    texts: TextItem[],
    rects: RectShape[],
    vb: { width: number; height: number },
  ): DiagramIssue[] => {
    const issues: DiagramIssue[] = [];
    const sizableRects = rects.filter((r) => r.w >= 25 && r.h >= 16);

    for (const t of texts) {
      const ownerRects = sizableRects.filter(
        (r) => r.opaque && r.domIdx < t.domIdx && isInsideRect(t, r, 2),
      );

      for (const r of sizableRects) {
        const hOverlap = t.x2 > r.x - 1 && t.x < r.x2 + 1;
        const vOverlap = t.y2 > r.y - 1 && t.y < r.y2 + 1;
        if (!hOverlap || !vOverlap) continue;
        if (isInsideRect(t, r, 2)) continue;

        // If an opaque owner card painted above `r` cleanly encloses `t`, `r`'s edge is occluded.
        const occludedByOwner = ownerRects.some((o) => o.domIdx > r.domIdx);
        if (occludedByOwner) continue;

        const crossesTop = t.y < r.y + 3 && t.y2 > r.y - 2;
        const crossesBottom = t.y < r.y2 + 2 && t.y2 > r.y2 - 3;
        const crossesLeft = t.x < r.x + 3 && t.x2 > r.x - 2;
        const crossesRight = t.x < r.x2 + 2 && t.x2 > r.x2 - 3;
        const edges = [
          crossesTop && "top",
          crossesBottom && "bottom",
          crossesLeft && "left",
          crossesRight && "right",
        ].filter(Boolean);

        if (edges.length > 0) {
          issues.push({
            kind: "text-rect-edge",
            detail: `"${t.text}" crosses [${edges.join(",")}] of rect(${Math.round(r.x)},${Math.round(r.y)},${Math.round(r.x2)},${Math.round(r.y2)})`,
          });
        }
      }

      if (
        vb.width > 0 &&
        (t.x < -1 || t.x2 > vb.width + 1 || t.y < -1 || t.y2 > vb.height + 1)
      ) {
        issues.push({
          kind: "text-viewbox",
          detail: `"${t.text}" (${Math.round(t.x)},${Math.round(t.y)},${Math.round(t.x2)},${Math.round(t.y2)}) outside viewBox(0,0,${vb.width},${vb.height})`,
        });
      }
    }

    return issues;
  };

  const checkTextPaths = (
    svg: SVGSVGElement,
    texts: TextItem[],
    rects: RectShape[],
    circles: CircleShape[],
    domIndex: Map<Element, number>,
  ): DiagramIssue[] => {
    const issues: DiagramIssue[] = [];
    const paths = [...svg.querySelectorAll("path")].filter(
      (p) => !p.closest("defs") && !p.closest("marker"),
    );

    for (const p of paths) {
      let len = 0;
      try {
        len = p.getTotalLength();
      } catch {
        continue;
      }
      if (len < 10) continue;

      const mat = getRelativeMatrix(svg, p);
      const pathIdx = domIndex.get(p) ?? -1;
      const samples = Math.min(80, Math.max(12, Math.ceil(len / 8)));
      const pts: Array<{ x: number; y: number }> = [];
      for (let s = 1; s < samples; s++) {
        const raw = p.getPointAtLength((len * s) / samples);
        const pt = mat ? new DOMPoint(raw.x, raw.y).matrixTransform(mat) : raw;
        pts.push({ x: pt.x, y: pt.y });
      }

      for (const t of texts) {
        const hit = pts.some(
          (pt) =>
            pt.x > t.x + 2 &&
            pt.x < t.x2 - 2 &&
            pt.y > t.y + 3 &&
            pt.y < t.y2 - 3 &&
            !isPathPointOccluded(pt.x, pt.y, pathIdx, t, rects, circles),
        );
        if (hit) {
          const d = (p.getAttribute("d") || "").slice(0, 48);
          issues.push({
            kind: "text-path",
            detail: `"${t.text}" pierced by path("${d}")`,
          });
        }
      }
    }

    return issues;
  };

  const inspectSvg = (svg: SVGSVGElement): DiagramIssue[] => {
    const domIndex = new Map<Element, number>();
    const allEls = [...svg.querySelectorAll("*")];
    for (let i = 0; i < allEls.length; i++) {
      domIndex.set(allEls[i], i);
    }

    const rects: RectShape[] = [];
    for (const r of svg.querySelectorAll("rect")) {
      if (r.closest("defs") || r.closest("marker")) continue;
      const box = toSvgBox(svg, r);
      if (!box) continue;
      rects.push({
        ...box,
        domIdx: domIndex.get(r) ?? -1,
        opaque: isOpaqueFill(r),
      });
    }

    const circles: CircleShape[] = [];
    for (const c of svg.querySelectorAll("circle")) {
      if (c.closest("defs") || c.closest("marker")) continue;
      const box = toSvgBox(svg, c);
      if (!box) continue;
      circles.push({
        cx: (box.x + box.x2) / 2,
        cy: (box.y + box.y2) / 2,
        r: Math.min(box.w, box.h) / 2,
        domIdx: domIndex.get(c) ?? -1,
        opaque: isOpaqueFill(c),
      });
    }

    const texts: TextItem[] = [];
    for (const t of svg.querySelectorAll("text")) {
      if (t.closest("defs") || t.closest("marker")) continue;
      const label = (t.textContent || "").trim();
      if (!label) continue;
      const box = toSvgBox(svg, t);
      if (!box) continue;
      texts.push({
        ...box,
        text: label,
        domIdx: domIndex.get(t) ?? -1,
      });
    }

    const vb = svg.viewBox.baseVal;
    return [
      ...checkTextOverlaps(texts),
      ...checkTextRectAndViewBox(texts, rects, {
        width: vb.width,
        height: vb.height,
      }),
      ...checkTextPaths(svg, texts, rects, circles, domIndex),
    ];
  };

  const figures = [...document.querySelectorAll("figure.diagram-card")];
  const reports: FigureReport[] = [];
  let svgCount = 0;

  for (let figureIndex = 0; figureIndex < figures.length; figureIndex++) {
    const fig = figures[figureIndex];
    const alt = fig.getAttribute("aria-label") || "";
    const issues: DiagramIssue[] = [];
    const bounds = fig.getBoundingClientRect();

    if (bounds.width < 100 || bounds.height < 40) {
      issues.push({
        kind: "render-size",
        detail: `diagram-card rendered too small (${Math.round(bounds.width)}x${Math.round(bounds.height)}px)`,
      });
    }

    const svgs = [...fig.querySelectorAll("svg")];
    svgCount += svgs.length;
    for (const svg of svgs) {
      issues.push(...inspectSvg(svg));
    }

    if (issues.length > 0) {
      reports.push({ figureIndex, alt, issues });
    }
  }

  return { figureCount: figures.length, svgCount, reports };
}

test("all Learn SVG diagrams render without text, border, path, or viewBox collisions", async ({
  page,
}) => {
  test.setTimeout(90000);
  const learnRoot = path.resolve("content/learn");
  const routes = await collectDiagramLessons(learnRoot);
  expect(routes.length).toBeGreaterThan(0);

  await page.setViewportSize({ width: 1440, height: 900 });

  const findings: LessonFinding[] = [];
  let totalFigures = 0;
  let totalSvgs = 0;

  for (const route of routes) {
    await page.goto(route, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const result = await page.evaluate(inspectDiagramsInPage);
    totalFigures += result.figureCount;
    totalSvgs += result.svgCount;

    for (const report of result.reports) {
      findings.push({ route, ...report });
    }
  }

  expect(totalFigures).toBeGreaterThan(0);
  expect(totalSvgs).toBeGreaterThan(0);
  expect(findings, formatFindings(findings)).toEqual([]);
});
