"use client";
import { useEffect, useId, useState } from "react";
import { useTheme } from "./tab-theme";

export function ArchitectureDiagram({
  chart,
  caption = "시스템 개념도",
  description,
}: {
  chart: string;
  caption?: string;
  description?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { resolvedTheme } = useTheme();
  const [result, setResult] = useState<{ html: string; error: boolean }>({
    html: "",
    error: false,
  });
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: resolvedTheme === "dark" ? "dark" : "neutral",
          fontFamily: "Pretendard, sans-serif",
          flowchart: { htmlLabels: false, curve: "linear" },
        });
        const { svg } = await mermaid.render(`diagram${id}`, chart);
        if (!cancelled) setResult({ html: svg, error: false });
      } catch {
        if (!cancelled) setResult({ html: "", error: true });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, id, resolvedTheme]);
  return (
    <figure className="architecture" tabIndex={0} aria-label={caption}>
      <div role="img" aria-label={description || caption}>
        {result.html ? (
          <div
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: result.html }}
          />
        ) : (
          <div className="architecture-fallback" role="status">
            {result.error
              ? "다이어그램을 표시하지 못했습니다."
              : "다이어그램을 불러오는 중입니다."}
            {description && <p>{description}</p>}
          </div>
        )}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
