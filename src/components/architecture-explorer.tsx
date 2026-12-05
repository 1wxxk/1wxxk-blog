"use client";
import { useState } from "react";
import { ArchitectureDiagram } from "./architecture-diagram";
import ProjectFlow from "./project-flow";

export function ArchitectureExplorer({slug, chart, caption, description}: {
  slug: string; chart: string; caption?: string; description?: string;
}) {
  const [show,setShow]=useState(false);
  return <div className="architecture-explorer">
    <ProjectFlow key={slug} slug={slug}/>
    <details className="architecture-source" onToggle={e=>setShow(e.currentTarget.open)}><summary>정확한 연결 구조 보기 (Mermaid)</summary>
      {show&&<ArchitectureDiagram chart={chart} caption={caption} description={description}/>}
    </details>
  </div>;
}
