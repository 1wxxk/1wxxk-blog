import { compileGlossaryIndex, findGlossaryMatches } from "./search-glossary.js";
import {
  calculateHousingFunds,
  evaluateHousingPrimerResidence,
} from "./simulators.js";
import {
  renderApiSimWidgetHtml,
  renderArchWidgetHtml,
  renderDocGraphWidgetHtml,
  renderEligibilitySimWidgetHtml,
  renderErdWidgetHtml,
  renderSeqPlayerWidgetHtml,
} from "./visuals.js";

const FIXED_LAYOUTS = {
  housing: {
    title: "집을 받는 두 가지 방법",
    desc: "집을 사는 경우와 빌리는 경우를 나누어 보세요.",
    nodes: [
      ["root", "주택 공급", "집을 받을 기회를 신청합니다.", "구매 또는 임대에 따라 신청 조건과 계약 방식이 달라집니다."],
      ["buy", "분양", "집을 사는 방식", "민간분양과 공공분양 등이 있습니다. 집값, 공급별 자격과 계약 일정을 확인합니다."],
      ["rent", "임대", "집을 빌려 사는 방식", "행복주택, 국민임대, 매입임대, 전세임대 등 유형에 따라 대상·소득·자산 조건이 다릅니다."],
      ["private", "민간분양", "민간 사업자의 공급", "공고에서 주택 분류와 신청 기준을 확인합니다."],
      ["public", "공공분양", "공공기관의 공급", "무주택, 통장 납입 등 해당 공고 조건을 확인합니다."],
      ["rtypes", "여러 임대 유형", "행복·국민·매입·전세", "임대 유형별로 신청 대상과 계약 조건이 다릅니다."],
    ],
    edges: [["root", "buy"], ["root", "rent"], ["buy", "private"], ["buy", "public"], ["rent", "rtypes"]],
  },
  supply: {
    title: "공고 하나에 연결되는 정보",
    desc: "집 종류와 신청 물량을 따로 확인해야 하는 이유입니다.",
    nodes: [
      ["notice", "한빛아파트 공고", "가상 100세대", "공고일, 주소, 공식 원문 등 전체 정보를 담습니다."],
      ["model59", "59㎡ 집", "50세대", "면적과 구조, 집값, 일반·특별 물량을 확인합니다."],
      ["model84", "84㎡ 집", "50세대", "같은 공고라도 집 종류별 가격과 신청 물량이 다릅니다."],
      ["gen", "일반공급", "59㎡ 30 / 84㎡ 25", "특정 지원 대상이 아닌 일반 신청 물량입니다. 기본 자격과 통장 기준을 확인합니다."],
      ["special", "특별공급", "59㎡ 20 / 84㎡ 25", "처음 집을 사는 사람 등 별도 대상과 조건이 있는 물량입니다."],
      ["schedule", "접수 일정", "공급·지역·순위별", "같은 날짜여도 신청 대상이 다른 일정은 구분합니다."],
    ],
    edges: [["notice", "model59"], ["notice", "model84"], ["model59", "gen"], ["model59", "special"], ["model84", "gen"], ["model84", "special"], ["gen", "schedule"], ["special", "schedule"]],
  },
  eligibility: {
    title: "내 청약 조건은 어떻게 확인하나요?",
    desc: "각 조건은 별도로 판단하고, 확인할 수 없는 조건을 통과시키지 않습니다.",
    nodes: [
      ["input", "공고 + 내 답변", "기준일과 집 종류 확인", "공식 모집공고와 사용자가 알려 준 최신 정보를 가져옵니다."],
      ["age", "기본 자격", "신청할 수 있나요?", "나이, 신청 대상 지역 등 공고에서 정한 기본 조건을 확인합니다."],
      ["rank", "순위", "어느 순서인가요?", "청약통장 기간 등 기준에 따른 1·2순위입니다. 첫 연결에서는 순위를 확정하지 않습니다."],
      ["area", "지역 우선", "먼저 고려되나요?", "우선 지역 거주 조건에 해당하는지 별도로 확인합니다. 신청 가능 여부와 다릅니다."],
      ["points", "가점·추첨", "어떻게 선정하나요?", "실제 선정 기준입니다. 첫 연결에서는 가점을 계산하지 않습니다."],
      ["review", "추가 확인 필요", "일부 조건만 확인", "중간 발표에서는 검증된 일반공급 조건과 통장·접수 후보만 안내하며 전체 자격을 확정하지 않습니다."],
    ],
    edges: [["input", "age"], ["input", "rank"], ["input", "area"], ["input", "points"], ["age", "review"], ["rank", "review"], ["area", "review"], ["points", "review"]],
  },
  system: {
    title: "마이청약 서버 안에서 정보가 움직이는 과정",
    desc: "각 상자를 누르면 우리 팀이 어떤 일을 구현하는지 볼 수 있습니다.",
    nodes: [
      ["external", "청약홈", "공식 공고 제공", "다른 기관의 서버에서 공고·집 종류·공급·일정을 가져옵니다."],
      ["collect", "공고 수집", "확인하고 저장", "가져온 정보를 정리하고 중복을 막습니다. 외부 장애로 기존 정보를 지우지 않습니다."],
      ["db", "정보 저장소", "공고·공급·일정", "정보를 일정한 규칙으로 저장하고 조회할 수 있게 합니다."],
      ["user", "사용자 화면", "공고 선택·답변 입력", "비회원도 공고를 선택하고 필요한 질문에 답할 수 있습니다."],
      ["api", "마이청약 서버", "요청 접수 및 처리", "공고 조회와 답변 저장, 자격 분석 기능을 연결합니다."],
      ["draft", "임시 답변", "최초 저장 후 7일", "같은 브라우저의 답변인지 확인하고 기한이 지나면 접근을 차단합니다."],
      ["result", "분석 결과", "조건·이유·공식 원문", "확인된 규칙만 적용하고 전체 결과는 추가 확인 필요로 안내합니다."],
    ],
    edges: [["external", "collect"], ["collect", "db"], ["user", "api"], ["db", "api"], ["api", "draft"], ["api", "result"]],
  },
};

const FIXED_ROWS = {
  supply: [
    { ids: ["notice"] },
    { arrow: "집 종류별로 구분" },
    { ids: ["model59", "model84"] },
    { arrow: "각 집 종류의 일반·특별 물량" },
    { ids: ["gen", "special"] },
    { arrow: "공급 방식과 순위에 맞는 날짜 확인" },
    { ids: ["schedule"] },
  ],
  eligibility: [
    { ids: ["input"] },
    { arrow: "각 조건을 따로 확인" },
    { ids: ["age", "rank", "area", "points"] },
    { arrow: "확인 결과를 모아 안내" },
    { ids: ["review"] },
  ],
  system: [
    { ids: ["external", "collect", "db"], chain: true },
    { arrow: "저장한 공고를 조회" },
    { ids: ["user", "api", "draft"], chain: true },
    { arrow: "서버에서 공고와 답변을 비교" },
    { ids: ["result"] },
  ],
};

function makeEl(tag, className = "", text = undefined) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildD3HousingPlan() {
  const treeData = {
    id: "root",
    children: [
      { id: "buy", children: [{ id: "private" }, { id: "public" }] },
      { id: "rent", children: [{ id: "rtypes" }] },
    ],
  };
  const root = globalThis.d3.hierarchy(treeData);
  globalThis.d3.tree().nodeSize([1, 1]).separation(() => 1)(root);
  const nodes = root.descendants();
  const lo = Math.min(...nodes.map((n) => n.x));
  const hi = Math.max(...nodes.map((n) => n.x));
  const scaleX = (n) => 1000 * (1 / 6 + ((n.x - lo) / (hi - lo)) * (2 / 3));
  return {
    nodes: nodes.map((n) => ({ id: n.data.id, x: scaleX(n), y: n.depth * 104 })),
    links: root.links().map((l) => ({
      from: l.source.data.id,
      to: l.target.data.id,
      x1: scaleX(l.source),
      y1: l.source.depth * 104 + 76,
      x2: scaleX(l.target),
      y2: l.target.depth * 104,
    })),
  };
}

function mountD3HousingTree(body, createNodeButton) {
  const plan = buildD3HousingPlan();
  const canvas = makeEl("div", "fixed-d3-tree");
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 1000 284");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");

  for (const link of plan.links) {
    const pathEl = document.createElementNS(ns, "path");
    const midY = (link.y1 + link.y2) / 2;
    pathEl.setAttribute("d", `M${link.x1} ${link.y1} V${midY} H${link.x2} V${link.y2}`);
    pathEl.setAttribute("vector-effect", "non-scaling-stroke");
    pathEl.dataset.from = link.from;
    pathEl.dataset.to = link.to;
    svg.append(pathEl);
  }
  canvas.append(svg);

  for (const n of plan.nodes) {
    const btn = createNodeButton(n.id);
    btn.style.left = `${n.x / 10}%`;
    btn.style.top = `${n.y}px`;
    canvas.append(btn);
  }
  body.append(canvas);
}

export function mountFixedDiagram(container, kind, glossaryIndex) {
  const graph = FIXED_LAYOUTS[kind];
  if (!graph) return;
  const section = makeEl("section", "fixed-diagram");
  section.setAttribute("aria-label", graph.title);
  const head = makeEl("div", "fixed-diagram-head");
  head.append(makeEl("h3", "", graph.title), makeEl("p", "", graph.desc));
  const body = makeEl("div", "fixed-diagram-body");
  const detail = makeEl("div", "fixed-diagram-detail");
  detail.setAttribute("aria-live", "polite");
  const titleEl = makeEl("strong");
  const paraEl = makeEl("p");
  detail.append(titleEl, paraEl);

  const buttons = new Map();
  const selectNode = (id) => {
    const found = graph.nodes.find((x) => x[0] === id);
    if (!found) return;
    const related = new Set(
      graph.edges
        .filter((e) => e[0] === id || e[1] === id)
        .flatMap((e) => [e[0], e[1]])
        .filter((x) => x !== id),
    );
    for (const [key, btn] of buttons.entries()) {
      btn.setAttribute("aria-pressed", String(key === id));
      btn.classList.toggle("is-related", related.has(key));
    }
    body.querySelectorAll("path[data-from]").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.from === id || p.dataset.to === id);
    });
    titleEl.textContent = found[1];
    paraEl.textContent = found[3];
    if (container.closest(".readable-document")) {
      applyReadableGlossary(detail, glossaryIndex);
    }
  };

  const createButton = (id) => {
    const found = graph.nodes.find((x) => x[0] === id);
    const btn = makeEl("button", "fixed-diagram-node");
    btn.type = "button";
    btn.dataset.fixedNode = id;
    btn.setAttribute("aria-pressed", "false");
    btn.append(makeEl("strong", "", found[1]), makeEl("small", "", found[2]));
    btn.addEventListener("click", () => selectNode(id));
    buttons.set(id, btn);
    return btn;
  };

  if (kind === "housing" && globalThis.d3?.tree) {
    mountD3HousingTree(body, createButton);
  } else {
    for (const rowSpec of FIXED_ROWS[kind] || []) {
      if (rowSpec.arrow) {
        const arrowDiv = makeEl("div", "fixed-diagram-arrow");
        const iconSpan = makeEl("span", "", "↓");
        iconSpan.setAttribute("aria-hidden", "true");
        arrowDiv.append(iconSpan, makeEl("small", "", rowSpec.arrow));
        body.append(arrowDiv);
      } else {
        const rowDiv = makeEl("div", rowSpec.chain ? "fixed-diagram-row chain" : "fixed-diagram-row");
        rowDiv.style.setProperty("--count", String(rowSpec.ids.length));
        rowSpec.ids.forEach((id, idx) => {
          if (idx > 0 && rowSpec.chain) {
            const chainArrow = makeEl("span", "fixed-chain-arrow", "→");
            chainArrow.setAttribute("aria-hidden", "true");
            rowDiv.append(chainArrow);
          }
          rowDiv.append(createButton(id));
        });
        body.append(rowDiv);
      }
    }
  }

  section.append(head, body, detail, makeEl("p", "fixed-diagram-hint", "상자를 누르면 아래에 자세한 설명이 나옵니다."));
  container.replaceChildren(section);
  selectNode(graph.nodes[0][0]);
}

function buildDiagramStageLayer(scroll, info, mode, onPick) {
  const img = scroll.querySelector(`img.diagram-${mode}`);
  if (!img || !info.variants?.[mode]) return null;
  const variant = info.variants[mode];
  const stage = makeEl("div", `diagram-stage diagram-stage-${mode}`);
  stage.style.setProperty("--diagram-width", `${img.getAttribute("width")}px`);
  img.replaceWith(stage);
  stage.append(img);

  const ns = "http://www.w3.org/2000/svg";
  const overlay = document.createElementNS(ns, "svg");
  overlay.setAttribute("viewBox", "0 0 1000 1000");
  overlay.setAttribute("preserveAspectRatio", "none");
  overlay.setAttribute("aria-hidden", "true");
  overlay.classList.add("diagram-edge-overlay");
  stage.append(overlay);

  const paths = (variant.edges || []).map((edge) => {
    const line = document.createElementNS(ns, "polyline");
    line.setAttribute("points", edge.points.map((p) => p.join(",")).join(" "));
    line.setAttribute("vector-effect", "non-scaling-stroke");
    overlay.append(line);
    return { edge, line };
  });

  const buttons = [];
  for (const rect of variant.rects || []) {
    const node = info.nodes.find((x) => x.id === rect.id);
    if (!node) continue;
    const btn = makeEl("button", "diagram-hit");
    btn.type = "button";
    btn.dataset.diagramNode = rect.id;
    btn.title = node.label;
    btn.setAttribute("aria-label", `${node.label} 설명`);
    const [x, y, w, h] = rect.box;
    Object.assign(btn.style, {
      left: `${x / 10}%`,
      top: `${y / 10}%`,
      width: `${w / 10}%`,
      height: `${h / 10}%`,
    });
    if (/[?？]\s*$/.test(node.label || "")) {
      btn.classList.add("is-decision");
      btn.append(makeDecisionShape(ns));
    }
    btn.addEventListener("click", () => onPick(rect.id));
    stage.append(btn);
    buttons.push(btn);
  }
  return { paths, buttons };
}

function makeDecisionShape(ns) {
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("diagram-hit-shape");
  const poly = document.createElementNS(ns, "polygon");
  poly.setAttribute("points", "50,1 99,50 50,99 1,50");
  poly.setAttribute("vector-effect", "non-scaling-stroke");
  svg.append(poly);
  return svg;
}

function collectRelatedDiagramIds(edges, current) {
  const related = new Set();
  if (!current) return related;
  for (const edge of edges || []) {
    const connected = edge.from === current || edge.to === current || edge.step === current;
    if (!connected) continue;
    if (edge.from !== current) related.add(edge.from);
    if (edge.to !== current) related.add(edge.to);
  }
  return related;
}

function updateDiagramLayers(layers, current, related) {
  for (const layer of layers) {
    for (const { edge, line } of layer.paths) {
      const active = Boolean(current) && (edge.from === current || edge.to === current || edge.step === current);
      line.classList.toggle("is-active", active);
    }
    for (const btn of layer.buttons) {
      const chosen = btn.dataset.diagramNode === current;
      btn.setAttribute("aria-pressed", String(chosen));
      btn.classList.toggle("is-related", !chosen && related.has(btn.dataset.diagramNode));
    }
  }
}

function mountSingleDiagramInteraction(host, info, scroll, glossaryIndex, initial = null, onSelect = () => {}) {
  const panel = makeEl("div", "diagram-inspector");
  const toolbar = makeEl("div", "diagram-inspector-toolbar");
  const select = makeEl("select", "diagram-select");
  select.setAttribute("aria-label", "다이어그램 구성 요소 선택");
  const resetOpt = makeEl("option", "", "전체 보기");
  resetOpt.value = "";
  select.append(resetOpt);
  for (const node of info.nodes) {
    const opt = makeEl("option", "", node.label);
    opt.value = node.id;
    select.append(opt);
  }
  toolbar.append(select);

  const prevBtn = makeEl("button", "btn sm", "이전");
  const nextBtn = makeEl("button", "btn sm", "다음");
  prevBtn.type = "button";
  nextBtn.type = "button";
  const sequence = info.nodes.filter((n) => n.kind === "message");
  if (sequence.length) {
    prevBtn.setAttribute("aria-label", "이전 동작");
    nextBtn.setAttribute("aria-label", "다음 동작");
    toolbar.append(prevBtn, nextBtn);
  }

  const detail = makeEl("div", "diagram-inspector-detail");
  detail.setAttribute("aria-live", "polite");
  panel.append(toolbar, detail);
  scroll.before(panel);

  let current = null;
  const layers = [];
  const show = (id) => {
    const node = info.nodes.find((x) => x.id === id);
    current = node?.id || null;
    select.value = current || "";
    const related = collectRelatedDiagramIds(info.variants.light.edges, current);
    updateDiagramLayers(layers, current, related);
    detail.replaceChildren();
    if (!node) {
      detail.append(makeEl("p", "muted", "그림 속 요소를 선택하면 역할과 연결 관계를 확인할 수 있습니다."));
    } else {
      detail.append(makeEl("strong", "diagram-detail-title", node.label), makeEl("p", "", node.description));
    }
    if (host.closest(".readable-document") || host.dataset.readableTerms === "true") {
      applyReadableGlossary(detail, glossaryIndex);
    }
    const seqIdx = sequence.findIndex((n) => n.id === current);
    prevBtn.disabled = seqIdx <= 0;
    nextBtn.disabled = seqIdx === sequence.length - 1;
    onSelect(current);
  };

  for (const mode of ["light", "dark"]) {
    const built = buildDiagramStageLayer(scroll, info, mode, show);
    if (built) layers.push(built);
  }

  select.addEventListener("change", () => show(select.value));
  prevBtn.addEventListener("click", () => {
    const idx = sequence.findIndex((n) => n.id === current);
    if (idx > 0) show(sequence[idx - 1].id);
  });
  nextBtn.addEventListener("click", () => {
    const idx = sequence.findIndex((n) => n.id === current);
    if (idx < sequence.length - 1) show(sequence[idx + 1].id);
  });
  show(initial);
  return { select: show, current: () => current };
}

export function bindSourceDiagrams(root, portalData, glossaryIndex) {
  root.querySelectorAll(".source-diagram").forEach((figure) => {
    const caption = figure.querySelector("figcaption");
    const scroll = figure.querySelector(".diagram-scroll");
    const info = portalData.diagramInteractions?.[figure.dataset.diagramId];
    if (!caption || !scroll || !info) return;

    const cleanClone = scroll.cloneNode(true);
    const controls = mountSingleDiagramInteraction(figure, info, scroll, glossaryIndex);
    const actions = makeEl("span", "diagram-caption-actions");
    const enlargeBtn = makeEl("button", "btn sm ghost diagram-enlarge", "크게 보기");
    enlargeBtn.type = "button";
    actions.append(enlargeBtn);
    caption.append(actions);

    if (figure.dataset.diagramId === "b790d3178e49e33d" && figure.closest(".readable-document")) {
      const toggle = makeEl("button", "btn sm ghost", "상세 구조 접기");
      toggle.type = "button";
      toggle.setAttribute("aria-expanded", "true");
      actions.prepend(toggle);
      toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        toggle.textContent = expanded ? "상세 구조 펼치기" : "상세 구조 접기";
        scroll.hidden = expanded;
        figure.querySelector(".diagram-inspector").hidden = expanded;
        enlargeBtn.hidden = expanded;
      });
    }

    enlargeBtn.addEventListener("click", () => {
      const dlg = makeEl("dialog", "diagram-dialog");
      dlg.dataset.diagramId = figure.dataset.diagramId;
      dlg.dataset.readableTerms = String(Boolean(figure.closest(".readable-document")));
      dlg.setAttribute("aria-label", info.title);
      const header = makeEl("div", "diagram-dialog-header");
      const closeBtn = makeEl("button", "btn sm", "닫기");
      closeBtn.type = "button";
      header.append(makeEl("strong", "", info.title), closeBtn);
      const bodyClone = cleanClone.cloneNode(true);
      dlg.append(header, bodyClone);
      document.body.append(dlg);
      mountSingleDiagramInteraction(dlg, info, bodyClone, glossaryIndex, controls.current(), (id) =>
        controls.select(id),
      );
      closeBtn.addEventListener("click", () => dlg.close());
      dlg.addEventListener(
        "close",
        () => {
          dlg.remove();
          enlargeBtn.focus({ preventScroll: true });
        },
        { once: true },
      );
      dlg.showModal();
      closeBtn.focus();
    });
  });
}

export function bindApiFlows(root) {
  root.querySelectorAll("[data-api-flow]").forEach((flowEl) => {
    const stepBtns = [...flowEl.querySelectorAll(".api-flow-step")];
    const detail = flowEl.querySelector(".api-flow-detail");
    const prev = flowEl.querySelector("[data-prev]");
    const next = flowEl.querySelector("[data-next]");
    if (!stepBtns.length || !detail) return;

    let current = 0;
    const setStep = (idx) => {
      current = Math.max(0, Math.min(stepBtns.length - 1, idx));
      stepBtns.forEach((b, i) => b.setAttribute("aria-pressed", String(i === current)));
      detail.textContent = stepBtns[current]?.dataset.desc || detail.textContent;
      if (prev) prev.disabled = current <= 0;
      if (next) next.disabled = current >= stepBtns.length - 1;
    };

    stepBtns.forEach((b, idx) => b.addEventListener("click", () => setStep(idx)));
    prev?.addEventListener("click", () => setStep(current - 1));
    next?.addEventListener("click", () => setStep(current + 1));
  });
}

const SKIP_GLOSSARY_SELECTOR =
  "a,button,pre,script,style,svg,summary,select,option,textarea,.heading-anchor,.diagram-hit,.term-btn,.code-block,.easy-exact,.glossary-popover";

export function applyReadableGlossary(container, glossaryIndex) {
  if (!container || !glossaryIndex?.pattern) return;
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let cur = walker.nextNode();
  while (cur) {
    const parent = cur.parentElement;
    if (parent && !parent.closest(SKIP_GLOSSARY_SELECTOR)) {
      textNodes.push(cur);
    }
    cur = walker.nextNode();
  }

  for (const node of textNodes) {
    const text = node.nodeValue || "";
    if (!text.trim()) continue;
    const el = node.parentElement;
    const cell = el?.closest("td");
    const isCode = Boolean(el?.closest("code,dt"));
    const isApi = Boolean(el?.closest(".api-study,.api-op"));
    const isSchemaCell = Boolean(cell && cell.cellIndex === 0 && el?.closest(".readable-document table"));
    const isStatusCell = Boolean(
      isApi &&
        cell?.cellIndex === 0 &&
        cell.closest("table")?.querySelector("th")?.textContent === "상태 코드",
    );

    const matches = findGlossaryMatches(text, glossaryIndex, {
      isCode,
      isSchemaCell,
      isStatusCell,
    });
    if (!matches.length) continue;

    const frag = document.createDocumentFragment();
    let offset = 0;
    for (const m of matches) {
      frag.append(document.createTextNode(text.slice(offset, m.i)));
      const btn = makeEl("button", "term-btn readable-term", m.term);
      btn.type = "button";
      btn.dataset.term = m.g.id;
      btn.setAttribute("aria-haspopup", "dialog");
      btn.setAttribute("aria-label", `${m.term} 용어 설명`);
      frag.append(btn);
      offset = m.end;
    }
    frag.append(document.createTextNode(text.slice(offset)));
    node.replaceWith(frag);
  }
}

export function bindCheongyakPrimerControls() {
  const byId = (id) => document.getElementById(id);
  const write = (id, text, kind) => {
    const el = byId(id);
    if (!el) return;
    el.textContent = text;
    if (kind) el.dataset.kind = kind;
  };

  const regionEl = byId("cg-region");
  const yearsEl = byId("cg-years");
  if (regionEl && yearsEl) {
    const updateResidence = () => {
      const res = evaluateHousingPrimerResidence(regionEl.value, yearsEl.value);
      write("cg-residence-result", res.eligible, res.eligibleKind);
      write("cg-priority-result", res.priority, res.priorityKind);
      write("cg-case-explanation", res.message);
    };
    regionEl.addEventListener("change", updateResidence);
    yearsEl.addEventListener("change", updateResidence);
    updateResidence();
  }

  const fundEls = ["cg-price", "cg-loan", "cg-deposit", "cg-rate"].map(byId);
  if (fundEls.every(Boolean)) {
    const updateFunds = () => {
      const [price, ratio, deposit, rate] = fundEls.map((x) => Number(x.value));
      const calc = calculateHousingFunds(price, ratio, deposit, rate);
      write("cg-price-label", calc.priceLabel);
      write("cg-loan-label", calc.loanRatioLabel);
      write("cg-deposit-label", calc.depositRatioLabel);
      write("cg-rate-label", calc.rateLabel);
      write("cg-loan-result", calc.loanResult);
      write("cg-own-result", calc.ownResult);
      write("cg-deposit-result", calc.depositResult);
      write("cg-add-result", calc.additionalOwnResult);
      write("cg-interest-result", calc.monthlyInterestResult);
      const loanBar = byId("cg-loan-bar");
      const ownBar = byId("cg-own-bar");
      if (loanBar && ownBar) {
        loanBar.style.width = `${calc.loanPercent}%`;
        ownBar.style.width = `${calc.ownPercent}%`;
        loanBar.textContent = calc.loanPercent >= 15 ? `대출 ${calc.loanPercent}%` : "";
        ownBar.textContent = `내 돈 ${calc.ownPercent}%`;
      }
    };
    fundEls.forEach((input) => input.addEventListener("input", updateFunds));
    updateFunds();
  }
}

export function mountVisualWidget(container, visualId, portalData) {
  if (visualId === "erd-explorer") {
    let selectedTable = "announcement";
    const paint = () => {
      container.innerHTML = renderErdWidgetHtml(portalData, selectedTable);
      container.querySelectorAll("[data-erd-table]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedTable = btn.dataset.erdTable;
          paint();
        });
      });
    };
    paint();
    return;
  }

  if (visualId === "api-sim") {
    const simState = {
      opId: "getAnnouncement",
      mode: "skeleton",
      input: {
        announcementId: "1024",
        region: "SEOUL",
        size: "20",
        origin: "http://localhost:8080",
        cookieState: "none",
        hasValidBody: true,
      },
    };
    const paint = () => {
      container.innerHTML = renderApiSimWidgetHtml(simState);
      container.querySelectorAll("[data-asim-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          simState.mode = btn.dataset.asimMode;
          paint();
        });
      });
      container.querySelector("#asim-op")?.addEventListener("change", (e) => {
        simState.opId = e.target.value;
        paint();
      });
      container.querySelector("#asim-ann-id")?.addEventListener("change", (e) => {
        simState.input.announcementId = e.target.value;
        paint();
      });
      container.querySelector("#asim-region")?.addEventListener("change", (e) => {
        simState.input.region = e.target.value;
        paint();
      });
      container.querySelector("#asim-size")?.addEventListener("change", (e) => {
        simState.input.size = e.target.value;
        paint();
      });
      container.querySelector("#asim-origin")?.addEventListener("change", (e) => {
        simState.input.origin = e.target.value;
        paint();
      });
      container.querySelector("#asim-cookie")?.addEventListener("change", (e) => {
        simState.input.cookieState = e.target.value;
        paint();
      });
      container.querySelector("#asim-body")?.addEventListener("change", (e) => {
        simState.input.hasValidBody = e.target.value === "valid";
        paint();
      });
    };
    paint();
    return;
  }

  if (visualId === "eligibility-sim") {
    let presetId = "seoulAtBoundary";
    let custom = null;
    const paint = () => {
      container.innerHTML = renderEligibilitySimWidgetHtml(presetId, custom);
      const readCurrent = () => ({
        sourceStatus: container.querySelector("#esim-status")?.value || "ACTIVE",
        housingClassification: "PRIVATE",
        fingerprintVerified: true,
        adult: "MET",
        sidoCode: container.querySelector("#esim-sido")?.value || "11",
        seoulSince: container.querySelector("#esim-since")?.value || "",
        depositWon: Number(container.querySelector("#esim-deposit")?.value || 3000000),
        overseasStay: container.querySelector("#esim-overseas")?.value || "NO",
      });
      container.querySelector("#esim-preset")?.addEventListener("change", (e) => {
        presetId = e.target.value;
        custom = null;
        paint();
      });
      for (const sel of ["#esim-status", "#esim-sido", "#esim-since", "#esim-deposit", "#esim-overseas"]) {
        container.querySelector(sel)?.addEventListener("change", () => {
          custom = readCurrent();
          paint();
        });
      }
    };
    paint();
    return;
  }

  if (visualId === "seq-player") {
    let scen = "s06";
    let step = 0;
    const paint = () => {
      container.innerHTML = renderSeqPlayerWidgetHtml(scen, step);
      container.querySelectorAll("[data-seq-scen]").forEach((btn) => {
        btn.addEventListener("click", () => {
          scen = btn.dataset.seqScen;
          step = 0;
          paint();
        });
      });
      container.querySelectorAll("[data-seq-step]").forEach((btn) => {
        btn.addEventListener("click", () => {
          step = Number.parseInt(btn.dataset.seqStep, 10) || 0;
          paint();
        });
      });
      container.querySelector("[data-seq-prev]")?.addEventListener("click", (e) => {
        step = Number.parseInt(e.currentTarget.dataset.seqPrev, 10) || 0;
        paint();
      });
      container.querySelector("[data-seq-next]")?.addEventListener("click", (e) => {
        step = Number.parseInt(e.currentTarget.dataset.seqNext, 10) || 0;
        paint();
      });
      container.querySelector("[data-seq-reset]")?.addEventListener("click", () => {
        step = 0;
        paint();
      });
    };
    paint();
    return;
  }

  if (visualId === "arch-diagram") {
    let scopeMode = "first";
    const paint = () => {
      container.innerHTML = renderArchWidgetHtml(scopeMode);
      container.querySelectorAll("[data-arch-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          scopeMode = btn.dataset.archMode;
          paint();
        });
      });
    };
    paint();
    return;
  }

  if (visualId === "doc-graph") {
    container.innerHTML = renderDocGraphWidgetHtml();
  }
}
