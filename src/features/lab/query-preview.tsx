"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export function QueryPreview() {
  const [count, setCount] = useState(12);
  return (
    <div className="featured-preview">
      <div className="preview-heading">
        <span className="mono">QUERY COUNT / 엔티티 {count}개</span>
        <span className="badge simulation">SIMULATION</span>
      </div>
      <div className="query-bars">
        <div className="query-bar-column">
          <div
            className="query-bar many"
            style={{ height: `${((count + 1) / 25) * 100}%` }}
          >
            <strong>{count + 1} queries</strong>
          </div>
          <span>Lazy Loading · 1 + N</span>
        </div>
        <div className="query-bar-column">
          <div className="query-bar" style={{ height: "5%" }}>
            <strong>1 query</strong>
          </div>
          <span>Fetch Join · 1</span>
        </div>
      </div>
      <div className="preview-controls">
        <label>
          엔티티 수
          <input
            type="range"
            min="1"
            max="24"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            aria-label="미리보기 엔티티 수"
          />
        </label>
        <Link
          href="/lab/n-plus-one"
          className="icon-button"
          aria-label="N+1 실험 열기"
        >
          <ArrowUpRight size={17} />
        </Link>
      </div>
      <p className="preview-caption">
        슬라이더를 움직여 보세요. 단일 컬렉션을 모두 읽는 단순화 모델입니다.
      </p>
    </div>
  );
}
