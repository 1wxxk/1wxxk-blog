import { Fragment, type CSSProperties, type ReactNode } from "react";

type Tone = "plain" | "accent" | "blue" | "amber" | "green";

/** Outer wrapper: optional title above, optional caption below. */
export function Diagram({
  title,
  note,
  children,
}: {
  title?: ReactNode;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="ld">
      {title && <p className="ld-title">{title}</p>}
      {children}
      {note && <p className="ld-note">{note}</p>}
    </div>
  );
}

/** Equal-width columns. They stack on phones unless `keep` is set. */
export function Grid({
  cols = 2,
  keep = false,
  children,
}: {
  cols?: number;
  keep?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`ld-grid${keep ? " ld-keep" : ""}`}
      style={{ "--cols": cols } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function Card({
  title,
  sub,
  tone = "plain",
  rule = false,
  left = false,
  span = false,
  foot,
  children,
}: {
  title?: ReactNode;
  sub?: ReactNode;
  tone?: Tone;
  rule?: boolean;
  left?: boolean;
  span?: boolean;
  foot?: ReactNode;
  children?: ReactNode;
}) {
  const classes = [
    "ld-card",
    tone !== "plain" && `ld-card-${tone}`,
    rule && "ld-card-rule",
    left && "ld-card-left",
    span && "ld-span",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={classes}>
      {title && <div className="ld-card-title">{title}</div>}
      {sub && <div className="ld-card-sub">{sub}</div>}
      {children && <div className="ld-card-body">{children}</div>}
      {foot && <div className="ld-card-foot">{foot}</div>}
    </div>
  );
}

/** A small value box: optional label on top, bold value below. */
export function Cell({
  label,
  value,
  tone,
  big = false,
}: {
  label?: ReactNode;
  value: ReactNode;
  tone?: "blue" | "teal";
  big?: boolean;
}) {
  const classes = ["ld-cell", big && "ld-cell-big", tone && `ld-cell-${tone}`]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={classes}>
      {label && <small>{label}</small>}
      <strong>{value}</strong>
    </div>
  );
}

/** Left-aligned lines inside a soft box (field lists, code-ish text). */
export function Lines({
  items,
  bold = false,
  roomy = false,
  box = false,
}: {
  items: ReactNode[];
  bold?: boolean;
  roomy?: boolean;
  box?: boolean;
}) {
  const classes = [
    "ld-lines",
    bold && "ld-lines-bold",
    roomy && "ld-lines-roomy",
    box && "ld-box",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={classes}>
      {items.map((item, i) => (
        <div key={i}>{item}</div>
      ))}
    </div>
  );
}

export function Down({
  children,
  blue = false,
}: {
  children?: ReactNode;
  blue?: boolean;
}) {
  return (
    <div className={`ld-down${blue ? " ld-down-blue" : ""}`} aria-hidden="true">
      ↓{children && <> &nbsp; {children}</>}
    </div>
  );
}

/** Boxes joined by ↓ arrows. */
export function Flow({
  steps,
}: {
  steps: { title: ReactNode; sub?: ReactNode }[];
}) {
  return (
    <div className="ld-flow">
      {steps.map((step, i) => (
        <Fragment key={i}>
          {i > 0 && <Down />}
          <div className="ld-step">
            <div className="ld-step-title">{step.title}</div>
            {step.sub && <div className="ld-step-sub">{step.sub}</div>}
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/** One stem that forks into two arrows over a two-column grid. */
export function Fork({ label }: { label: ReactNode }) {
  return (
    <div className="ld-fork" aria-hidden="true">
      <span className="ld-fork-label">{label}</span>
      <i />
      <i />
    </div>
  );
}

/** Variable box → arrow → object box. */
export function RefPair({
  heading,
  name,
  address,
  object,
}: {
  heading?: ReactNode;
  name?: ReactNode;
  address: ReactNode;
  object: ReactNode;
}) {
  return (
    <div className="ld-ref">
      <div className="ld-ref-left">
        {heading && <div className="ld-ref-heading">{heading}</div>}
        <div className="ld-ref-var">
          {name && <span>{name}</span>}
          <strong>{address}</strong>
        </div>
      </div>
      <div className="ld-harrow" aria-hidden="true" />
      <div className="ld-ref-right">{object}</div>
    </div>
  );
}

/* ---------- Inline SVG primitives ---------- */

/** Semantic stroke colours for SVG lines, boxes and text. */
export type SvgTone = "blue" | "green" | "amber" | "red" | "purple" | "teal";
const lineTones = [
  "line",
  "blue",
  "green",
  "amber",
  "red",
  "purple",
  "teal",
] as const;

/** Shared arrow heads. Identical defs per SVG, so repeated ids are harmless. */
function SvgDefs() {
  return (
    <defs>
      {lineTones.map((tone) => (
        <Fragment key={tone}>
          {/* Filled arrow head: calls, references, "uses". */}
          <marker
            id={`ld-open-${tone}`}
            viewBox="0 0 12 12"
            refX="11"
            refY="6"
            markerWidth="13"
            markerHeight="13"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path
              className={`ld-m ld-m-open ld-m-${tone}`}
              d="M1 1.5 L11 6 L1 10.5 Z"
            />
          </marker>
          {/* Hollow UML triangle: extends / implements. */}
          <marker
            id={`ld-tri-${tone}`}
            viewBox="0 0 16 16"
            refX="14"
            refY="8"
            markerWidth="16"
            markerHeight="16"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path
              className={`ld-m ld-m-tri ld-m-${tone}`}
              d="M2 1.5 L14 8 L2 14.5 Z"
            />
          </marker>
        </Fragment>
      ))}
      <marker
        id="ld-head"
        viewBox="0 0 12 12"
        refX="10"
        refY="6"
        markerWidth="9"
        markerHeight="9"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path className="ld-s-head" d="M2 1.5 L10 6 L2 10.5" />
      </marker>
      <marker
        id="ld-head-teal"
        viewBox="0 0 12 12"
        refX="10"
        refY="6"
        markerWidth="16"
        markerHeight="16"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path className="ld-s-head ld-s-head-teal" d="M2 1.5 L10 6 L2 10.5" />
      </marker>
    </defs>
  );
}

export function Svg({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <div className="ld-scroll">
      <svg
        className="ld-svg"
        viewBox={`0 0 ${width} ${height}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <SvgDefs />
        {children}
      </svg>
    </div>
  );
}

export function SBox({
  x,
  y,
  w,
  h,
  r = 8,
  tone,
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  tone?: "soft" | "area" | "accent" | "heavy" | SvgTone;
  dashed?: boolean;
}) {
  return (
    <rect
      className={`ld-s-box${tone ? ` ld-s-box-${tone}` : ""}${dashed ? " ld-s-box-dashed" : ""}`}
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
    />
  );
}

export function SText({
  x,
  y,
  children,
  anchor = "start",
  size,
  bold = false,
  muted = false,
  teal = false,
  mono = false,
  tone,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  bold?: boolean;
  muted?: boolean;
  teal?: boolean;
  mono?: boolean;
  tone?: SvgTone;
}) {
  const classes = [
    bold && "ld-t-bold",
    muted && "ld-t-muted",
    teal && "ld-t-teal",
    mono && "ld-t-mono",
    tone && `ld-t-${tone}`,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className={classes || undefined}
      style={size ? { fontSize: size } : undefined}
    >
      {children}
    </text>
  );
}

export function SArrow({
  d,
  dotted = false,
  teal = false,
}: {
  d: string;
  dotted?: boolean;
  teal?: boolean;
}) {
  const classes = [
    "ld-s-arrow",
    dotted && "ld-s-arrow-dotted",
    teal && "ld-s-arrow-teal",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <path
      className={classes}
      d={d}
      markerEnd={teal ? "url(#ld-head-teal)" : "url(#ld-head)"}
    />
  );
}

/** Pictogram of a person, centred horizontally on x with feet at y + 40. */
export function SPerson({ x, y }: { x: number; y: number }) {
  return (
    <g className="ld-s-person" transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-34" r="9" />
      <path d="M-14 -22 H14 a4 4 0 0 1 4 4 V6 H-18 V-18 a4 4 0 0 1 4 -4 Z" />
      <path d="M-12 8 H-1 V40 H-12 Z M1 8 H12 V40 H1 Z" />
    </g>
  );
}

/** A connector path. `head` picks an open chevron or a hollow UML triangle. */
export function SLine({
  d,
  tone,
  dashed = false,
  bold = false,
  head = "none",
}: {
  d: string;
  tone?: SvgTone;
  dashed?: boolean;
  bold?: boolean;
  head?: "none" | "open" | "tri";
}) {
  const classes = [
    "ld-s-line",
    tone && `ld-s-line-${tone}`,
    dashed && "ld-s-line-dashed",
    bold && "ld-s-line-bold",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <path
      className={classes}
      d={d}
      markerEnd={
        head === "none" ? undefined : `url(#ld-${head}-${tone ?? "line"})`
      }
    />
  );
}

export type SCardLine = {
  text: ReactNode;
  size?: number;
  bold?: boolean;
  muted?: boolean;
  mono?: boolean;
  tone?: SvgTone;
};

/** A box with centred lines of text, placed `top` px down and `gap` px apart. */
export function SCard({
  x,
  y,
  w,
  h,
  r = 10,
  tone,
  dashed = false,
  top = 30,
  gap = 26,
  lines,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  tone?: "soft" | SvgTone;
  dashed?: boolean;
  top?: number;
  gap?: number;
  lines: SCardLine[];
}) {
  return (
    <g>
      <SBox x={x} y={y} w={w} h={h} r={r} tone={tone} dashed={dashed} />
      {lines.map((line, i) => (
        <SText
          key={i}
          x={x + w / 2}
          y={y + top + i * gap}
          anchor="middle"
          size={line.size}
          bold={line.bold}
          muted={line.muted}
          mono={line.mono}
          tone={line.tone}
        >
          {line.text}
        </SText>
      ))}
    </g>
  );
}
