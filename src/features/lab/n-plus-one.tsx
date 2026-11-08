"use client";
import { useId, useState } from "react";
import { ArrowRight, Database, Server } from "lucide-react";
import { querySimulation } from "./simulations";
import { usePlayback } from "./use-playback";
import { Playback } from "./playback";

type Strategy = "lazy" | "fetch" | "batch";
export function NPlusOneVisualizer({
  initialEntities = 12,
}: {
  initialEntities?: number;
}) {
  const [count, setCount] = useState(
    Math.max(
      0,
      Math.min(
        40,
        Math.floor(Number.isFinite(initialEntities) ? initialEntities : 12),
      ),
    ),
  );
  const [strategy, setStrategy] = useState<Strategy>("lazy");
  const id = useId();
  return (
    <section className="lab-simulator" aria-label="N+1 쿼리 시뮬레이터">
      <div className="simulator-header">
        <h3>JPA QUERY EXPERIMENT</h3>
        <span className="badge simulation">SIMULATION</span>
      </div>
      <div className="simulator-controls">
        <div className="control-field">
          <label htmlFor={`${id}-count`}>
            앨범 엔티티 수 <output>{count}개</output>
          </label>
          <input
            id={`${id}-count`}
            type="range"
            min="0"
            max="40"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </div>
        <div className="control-field">
          <label htmlFor={`${id}-strategy`}>조회 전략</label>
          <select
            id={`${id}-strategy`}
            value={strategy}
            onChange={(e) => setStrategy(e.target.value as Strategy)}
          >
            <option value="lazy">일반 조회 · Lazy Loading</option>
            <option value="fetch">Fetch Join</option>
            <option value="batch">Batch Fetch · 10개씩</option>
          </select>
        </div>
      </div>
      <QueryRun
        key={`${count}-${strategy}`}
        count={count}
        strategy={strategy}
      />
    </section>
  );
}
function QueryRun({ count, strategy }: { count: number; strategy: Strategy }) {
  const { queries } = querySimulation(count, strategy);
  const playback = usePlayback(queries.length);
  const loaded =
    playback.cursor === 0
      ? 0
      : strategy === "fetch"
        ? count
        : strategy === "batch"
          ? Math.min(count, (playback.cursor - 1) * 10)
          : Math.max(0, playback.cursor - 1);
  return (
    <div className="simulator-body">
      <div className="sim-stats">
        <div>
          <span>최종 SQL 실행 예상</span>
          <strong>
            {queries.length}
            <small> queries</small>
          </strong>
        </div>
        <div>
          <span>앨범 엔티티</span>
          <strong>{count}</strong>
        </div>
        <div>
          <span>현재 실행한 SQL</span>
          <strong>{playback.cursor}</strong>
        </div>
      </div>
      <div
        className="flow-track"
        aria-label="애플리케이션에서 데이터베이스로 쿼리 실행"
      >
        <div className={`flow-node ${playback.cursor ? "active" : ""}`}>
          <Server size={17} style={{ margin: "0 auto 5px" }} />
          Application
        </div>
        <ArrowRight size={20} />
        <div className={`flow-node ${playback.cursor ? "active" : ""}`}>
          JPA / Hibernate
        </div>
        <ArrowRight size={20} />
        <div className={`flow-node ${playback.cursor ? "active" : ""}`}>
          <Database size={17} style={{ margin: "0 auto 5px" }} />
          Database
        </div>
      </div>
      <div
        className="entity-grid"
        aria-label={`사진 로딩 완료 앨범 ${loaded}개 / ${count}개`}
      >
        {count ? (
          Array.from({ length: count }, (_, i) => (
            <span key={i} className={`entity-dot ${i < loaded ? "done" : ""}`}>
              {i + 1}
            </span>
          ))
        ) : (
          <span className="small muted">
            조회할 앨범이 없습니다. 루트 쿼리는 1회 실행됩니다.
          </span>
        )}
      </div>
      <div
        className="sql-panel"
        tabIndex={0}
        role="region"
        aria-label="순서별 SQL 로그"
      >
        {queries.map((q, i) => (
          <div
            key={i}
            className={`sql-line ${i >= playback.cursor ? "pending" : ""} ${i === playback.cursor - 1 ? "current" : ""}`}
            aria-current={i === playback.cursor - 1 ? "step" : undefined}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <code>{q.sql}</code>
              <div className="muted" style={{ fontSize: 10 }}>
                {q.label}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Playback state={playback} total={queries.length} />
      <div className="table-scroll">
        <table className="strategy-table">
          <caption className="sr-only">
            동일한 앨범 수에서 조회 전략 비교
          </caption>
          <thead>
            <tr>
              <th>전략</th>
              <th>SQL 수</th>
              <th>고려할 점</th>
            </tr>
          </thead>
          <tbody>
            {(["lazy", "fetch", "batch"] as const).map((s) => (
              <tr key={s} className={strategy === s ? "selected" : ""}>
                <td>
                  {s === "lazy"
                    ? "Lazy Loading"
                    : s === "fetch"
                      ? "Fetch Join"
                      : "Batch Fetch"}
                </td>
                <td className="mono">
                  {querySimulation(count, s).queries.length}
                </td>
                <td>
                  {s === "lazy"
                    ? "연관 컬렉션 접근마다 추가 조회"
                    : s === "fetch"
                      ? "컬렉션 페이징·중복 행 주의"
                      : "IN 크기와 데이터량 고려"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="sim-note">
        교육용 모델: 빈 영속성 컨텍스트에서 앨범당 하나의 photos 컬렉션을 모두
        접근합니다. 캐시·네트워크·DB 실행시간을 측정하지 않습니다. Fetch Join
        1회와 실제 프로젝트의 4회는 서로 다른 조회 범위입니다.
      </p>
    </div>
  );
}
