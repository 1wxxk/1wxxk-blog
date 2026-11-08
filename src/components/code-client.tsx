"use client";
import {
  Children,
  useId,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { Check, Copy } from "lucide-react";

export function CopyFrame({
  children,
  label = "code",
  source,
}: {
  children: ReactNode;
  label?: string;
  source?: string;
}) {
  const content = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        source ?? content.current?.querySelector("code")?.textContent ?? "",
      );
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }
  return (
    <div className="code-block">
      <div className="code-toolbar">
        <span>{label}</span>
        <button
          className="copy-button"
          onClick={copy}
          aria-label={`${label} 코드 복사`}
        >
          {status === "copied" ? <Check size={13} /> : <Copy size={13} />}
          <span aria-live="polite">
            {status === "copied"
              ? "복사됨"
              : status === "error"
                ? "복사 권한을 확인해 주세요"
                : "복사"}
          </span>
        </button>
      </div>
      <div ref={content}>{children}</div>
    </div>
  );
}
export function TabGroup({
  labels,
  children,
}: {
  labels: string[];
  children: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = Children.toArray(children);
  function keydown(e: KeyboardEvent, index: number) {
    const target =
      e.key === "ArrowRight"
        ? (index + 1) % labels.length
        : e.key === "ArrowLeft"
          ? (index - 1 + labels.length) % labels.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? labels.length - 1
              : -1;
    if (target < 0) return;
    e.preventDefault();
    setActive(target);
    buttons.current[target]?.focus();
  }
  return (
    <div className="code-tabs">
      <div className="tab-list" role="tablist" aria-label="코드 파일">
        {labels.map((label, i) => (
          <button
            key={`${label}-${i}`}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            id={`${id}-tab-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => keydown(e, i)}
          >
            {label}
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div
          className="tab-panel"
          id={`${id}-panel-${i}`}
          key={i}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          hidden={active !== i}
          tabIndex={0}
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
