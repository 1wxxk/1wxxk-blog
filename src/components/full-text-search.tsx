"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

interface SearchHit {
  url: string;
  excerpt: string;
  meta: { title?: string; kind?: string };
}
interface PagefindModule {
  search: (query: string) => Promise<{
    results: { data: () => Promise<SearchHit> }[];
  }>;
}

let searchModule: Promise<PagefindModule> | undefined;
function loadIndex() {
  if (!searchModule) {
    // The search bundle is generated after the static export, not during Next compilation.
    const url = "/pagefind/pagefind.js";
    searchModule = (import(/* webpackIgnore: true */ url) as Promise<PagefindModule>)
      .catch((error) => { searchModule = undefined; throw error; });
  }
  return searchModule;
}

function plainExcerpt(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent || "";
}

function safePath(url: string) {
  try {
    const parsed = new URL(url, window.location.origin);
    if (parsed.origin !== window.location.origin) return null;
    if (!/^\/(blog|learn|projects)\//.test(parsed.pathname)) return null;
    return parsed.pathname.replace(/\.html$/, "") + parsed.hash;
  } catch { return null; }
}

export function FullTextSearch() {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<{ href: string; title: string; excerpt: string; kind: string }[]>([]);
  const [state, setState] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [total, setTotal] = useState(0);
  const [searched, setSearched] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    if (!q || state === "loading") return;
    setState("loading"); setSearched(q); setHits([]);
    try {
      const index = await loadIndex();
      const result = await index.search(q);
      const data = await Promise.all(result.results.slice(0,30).map(r=>r.data()));
      const filtered = data.flatMap(r=>{
        const href=safePath(r.url);
        return href ? [{href,title:r.meta.title||href,excerpt:plainExcerpt(r.excerpt),kind:r.meta.kind||"콘텐츠"}] : [];
      });
      setHits(filtered); setTotal(result.results.length); setState("success");
    } catch {setState("error");}
  }
  return <section className="full-text-search" aria-label="사이트 본문 검색">
    <form onSubmit={submit} className="full-search-form">
      <label htmlFor="full-search-query" className="sr-only">글·학습·프로젝트 본문 검색</label>
      <input id="full-search-query" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="예: 영속성 컨텍스트, 생성자, 트랜잭션" autoComplete="off" />
      <button type="submit" className="button primary" disabled={!query.trim()||state==="loading"}>검색</button>
    </form>
    <p className="small muted">제목뿐 아니라 공개된 글, 학습 자료와 프로젝트의 본문을 검색합니다.</p>
    <p role="status" className="results-label">
      {state==="loading"?"검색 중…":state==="success"?`“${searched}” 검색 결과 ${total}개${total>30?" (상위 30개 표시)":""}`:""}
    </p>
    {state==="error"&&<p role="alert" className="callout">검색 자료를 불러오지 못했습니다. 잠시 후 다시 시도하거나 기존 글 목록에서 검색해 주세요. <Link href="/blog">글 목록</Link></p>}
    {state==="success"&&!hits.length&&<p>검색 결과가 없습니다. 다른 단어로 검색해 보세요.</p>}
    <div className="full-search-results">
      {hits.map((r,i)=><article className="full-search-hit" key={r.href+"-"+i}>
        <span className="eyebrow">{r.kind}</span><h2><Link href={r.href}>{r.title}</Link></h2><p>{r.excerpt}</p>
      </article>)}
    </div>
  </section>;
}
