"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { ArchitectureDiagram } from "./architecture-diagram";

const ProjectFlow = dynamic(() => import("./project-flow"), {
  ssr: false,
  loading: () => <p className="small muted" role="status">인터랙티브 구조도를 준비하는 중입니다.</p>,
});

export function ArchitectureExplorer({slug, chart, caption, description}: {
  slug: string; chart: string; caption?: string; description?: string;
}) {
  const [mode, setMode] = useState<"static"|"flow">("static");
  return <div className="architecture-explorer">
    <div className="architecture-mode" role="group" aria-label="아키텍처 표시 방식">
      <button type="button" className="button" aria-pressed={mode==="static"} onClick={()=>setMode("static")}>기본 구조도</button>
      <button type="button" className="button" aria-pressed={mode==="flow"} onClick={()=>setMode("flow")}>인터랙티브 구조도</button>
    </div>
    {mode==="static" ? <ArchitectureDiagram chart={chart} caption={caption} description={description}/> :
      <ProjectFlow key={slug} slug={slug}/>}
  </div>;
}
