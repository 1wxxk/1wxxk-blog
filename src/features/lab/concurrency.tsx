"use client";
import { useId, useState } from "react";
import { stockSimulation, type StockEvent } from "./simulations";
import { usePlayback } from "./use-playback";
import { Playback } from "./playback";

type Mode = "none" | "pessimistic";
type Schedule = "overlap" | "serial";
const labels: Record<StockEvent["kind"], string> = {
  lock: "L",
  wait: "W",
  read: "R",
  write: "U",
  commit: "C",
  reject: "X",
  unlock: "↗",
};
const names: Record<StockEvent["kind"], string> = {
  lock: "잠금",
  wait: "대기",
  read: "읽기",
  write: "쓰기",
  commit: "커밋",
  reject: "거부",
  unlock: "해제",
};
export function ConcurrencyVisualizer({
  initialStock = 1,
  requests = 8,
}: {
  initialStock?: number;
  requests?: number;
}) {
  const safe = (n: number, min: number, max: number, fallback: number) =>
    Number.isFinite(n) ? Math.max(min, Math.min(max, Math.floor(n))) : fallback;
  const [stock, setStock] = useState(safe(initialStock, 0, 20, 1));
  const [count, setCount] = useState(safe(requests, 1, 12, 8));
  const [mode, setMode] = useState<Mode>("none");
  const [schedule, setSchedule] = useState<Schedule>("overlap");
  const id = useId();
  return (
    <section className="lab-simulator" aria-label="동시성 제어 시뮬레이터">
      <div className="simulator-header">
        <h3>CONCURRENCY EXPERIMENT</h3>
        <span className="badge simulation">SIMULATION</span>
      </div>
      <div className="simulator-controls">
        <div className="control-field">
          <label htmlFor={`${id}-stock`}>
            초기 재고 <output>{stock}</output>
          </label>
          <input
            type="range"
            id={`${id}-stock`}
            min="0"
            max="20"
            value={stock}
            onChange={(e) => setStock(Number(e.target.value))}
          />
        </div>
        <div className="control-field">
          <label htmlFor={`${id}-requests`}>
            동시 요청 <output>{count}건</output>
          </label>
          <input
            type="range"
            id={`${id}-requests`}
            min="1"
            max="12"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </div>
        <div className="control-field">
          <label htmlFor={`${id}-mode`}>락 전략</label>
          <select
            id={`${id}-mode`}
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            <option value="none">락 없음</option>
            <option value="pessimistic">비관적 락</option>
          </select>
        </div>
        <div className="control-field">
          <label htmlFor={`${id}-schedule`}>요청 실행 순서</label>
          <select
            id={`${id}-schedule`}
            value={schedule}
            onChange={(e) => setSchedule(e.target.value as Schedule)}
          >
            <option value="overlap">겹침 · 모두 먼저 읽기</option>
            <option value="serial">순차 · 한 요청씩 완료</option>
          </select>
        </div>
      </div>
      <StockRun
        key={`${stock}-${count}-${mode}-${schedule}`}
        stock={stock}
        requests={count}
        mode={mode}
        schedule={schedule}
      />
    </section>
  );
}
function StockRun({
  stock,
  requests,
  mode,
  schedule,
}: {
  stock: number;
  requests: number;
  mode: Mode;
  schedule: Schedule;
}) {
  const result = stockSimulation(stock, requests, mode, schedule);
  const playback = usePlayback(result.events.length);
  const current = result.events[playback.cursor - 1];
  return (
    <div className="simulator-body">
      <p className="small muted" style={{ marginBottom: 14 }}>
        선택한 실행 순서의 최종 결과 · 재생 중간값과 구분됩니다.
      </p>
      <div className="sim-stats">
        <div>
          <span>처리 성공 / 거부</span>
          <strong>
            {result.success}
            <small> / {result.rejected}</small>
          </strong>
        </div>
        <div>
          <span>재고 카운터 최종값</span>
          <strong>{result.finalStock}</strong>
        </div>
        <div>
          <span>재고 초과 승인</span>
          <strong className={result.oversold ? "danger" : ""}>
            {result.oversold}
            <small>건</small>
          </strong>
        </div>
      </div>
      <div
        className="timeline"
        role="region"
        tabIndex={0}
        aria-label="트랜잭션 실행 타임라인. 가로 스크롤로 전체 순서 확인"
      >
        <div
          className="timeline-inner"
          style={{ minWidth: Math.max(540, result.events.length * 27 + 70) }}
        >
          <div className="timeline-axis">
            {result.events.map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          {Array.from({ length: requests }, (_, i) => (
            <div className="tx-row" key={i}>
              <span className="tx-label">TX {i + 1}</span>
              <div className="tx-cells">
                {result.events.map((e, step) => (
                  <div
                    key={step}
                    className={`tx-cell ${e.tx === i + 1 ? e.kind : ""} ${step >= playback.cursor ? "future" : ""}`}
                    title={
                      e.tx === i + 1
                        ? `${step + 1}. ${names[e.kind]}: ${e.detail}`
                        : `${step + 1}. 다른 트랜잭션 실행`
                    }
                  >
                    {e.tx === i + 1 ? labels[e.kind] : ""}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="sim-note">
        L 잠금 · W 대기 · R 읽기 · U 쓰기 · C 커밋 · X 거부 · ↗ 잠금 해제.
        가로로 움직이면 모든 단계를 볼 수 있습니다.
      </p>
      <div className="event-detail" aria-live="polite">
        {current ? (
          <>
            <strong>
              TX {current.tx} · {names[current.kind]}
            </strong>{" "}
            — {current.detail}
            <br />
            <span className="mono">이 단계의 DB 재고: {current.stock}</span>
          </>
        ) : (
          "다음 단계를 누르면 각 요청이 재고를 읽고 쓰는 순서를 볼 수 있습니다."
        )}
      </div>
      <Playback state={playback} total={result.events.length} />
      <details className="event-log">
        <summary>전체 트랜잭션 로그 ({result.events.length}단계)</summary>
        <ol>
          {result.events.map((e, i) => (
            <li key={i} className={i === playback.cursor - 1 ? "accent" : ""}>
              <span className="mono">
                {String(i + 1).padStart(2, "0")} · TX {e.tx} · {names[e.kind]}
              </span>{" "}
              — {e.detail}
            </li>
          ))}
        </ol>
      </details>
      <p className="sim-note">
        READ COMMITTED를 가정한 결정적 교육 모델입니다. 락 없음은 SELECT 후
        애플리케이션이 계산한 절대값으로 UPDATE하는 경우의 lost update를
        보여줍니다. 실제 DB의 원자적 조건부 UPDATE, 낙관적 락, REPEATABLE
        READ/SERIALIZABLE에서는 대기·충돌·재시도 결과가 달라질 수 있습니다.
        잠금이 있는 경우 도착한 요청은 차례로 읽습니다.
      </p>
    </div>
  );
}
