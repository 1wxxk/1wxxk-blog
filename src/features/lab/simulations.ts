export function boundedInteger(
  value: number,
  min: number,
  max: number,
): number {
  if (
    !Number.isFinite(value) ||
    !Number.isInteger(value) ||
    value < min ||
    value > max
  )
    throw new RangeError(`${min}~${max} 사이 정수를 입력하세요.`);
  return value;
}
export function querySimulation(
  count: number,
  strategy: "lazy" | "fetch" | "batch",
  batchSize = 10,
): { queries: { sql: string; entity?: number; label: string }[] } {
  boundedInteger(count, 0, 100);
  boundedInteger(batchSize, 1, 100);
  if (!["lazy", "fetch", "batch"].includes(strategy))
    throw new RangeError("지원하지 않는 조회 전략입니다.");
  if (strategy === "fetch")
    return {
      queries: [
        {
          sql: "select distinct a.*, p.* from album a left join photo p on p.album_id = a.id;",
          label: "앨범과 사진을 함께 조회",
        },
      ],
    };
  const queries: { sql: string; entity?: number; label: string }[] = [
    { sql: "select a.* from album a;", label: "앨범 목록 조회" },
  ];
  if (strategy === "lazy")
    for (let i = 1; i <= count; i++)
      queries.push({
        sql: `select p.* from photo p where p.album_id = ${i};`,
        entity: i,
        label: `앨범 ${i}의 photos 지연 로딩`,
      });
  if (strategy === "batch")
    for (let i = 1; i <= count; i += batchSize) {
      const ids = Array.from(
        { length: Math.min(batchSize, count - i + 1) },
        (_, offset) => i + offset,
      );
      queries.push({
        sql: `select p.* from photo p where p.album_id in (${ids.join(", ")});`,
        entity: i,
        label: `앨범 ${i}~${ids.at(-1)}를 묶어 로딩`,
      });
    }
  return { queries };
}
export type StockEvent = {
  tx: number;
  kind: "lock" | "wait" | "read" | "write" | "commit" | "reject" | "unlock";
  detail: string;
  stock: number;
};
export function stockSimulation(
  stock: number,
  requests: number,
  mode: "none" | "pessimistic",
  schedule: "overlap" | "serial",
): {
  success: number;
  rejected: number;
  finalStock: number;
  oversold: number;
  events: StockEvent[];
} {
  boundedInteger(stock, 0, 20);
  boundedInteger(requests, 1, 20);
  if (
    !["none", "pessimistic"].includes(mode) ||
    !["overlap", "serial"].includes(schedule)
  )
    throw new RangeError("지원하지 않는 실행 조건입니다.");
  let current = stock,
    success = 0,
    rejected = 0;
  const events: StockEvent[] = [];
  const emit = (tx: number, kind: StockEvent["kind"], detail: string) =>
    events.push({ tx, kind, detail, stock: current });
  const finish = (tx: number, read: number) => {
    if (read <= 0) {
      rejected++;
      emit(tx, "reject", "재고 없음 → 요청 거부 / 롤백");
      return;
    }
    current = read - 1;
    success++;
    emit(tx, "write", `읽어 둔 ${read} - 1 = ${current} 기록 (절대값 UPDATE)`);
    emit(tx, "commit", "예약 성공 · 트랜잭션 커밋");
  };
  if (mode === "none" && schedule === "overlap") {
    for (let tx = 1; tx <= requests; tx++)
      emit(tx, "read", `동일한 이전 재고 ${stock} 읽기`);
    for (let tx = 1; tx <= requests; tx++) finish(tx, stock);
  } else {
    for (let tx = 1; tx <= requests; tx++) {
      if (mode === "pessimistic") {
        emit(tx, "lock", "SELECT ... FOR UPDATE · 행 잠금 획득");
        if (tx === 1 && schedule === "overlap")
          for (let waiting = 2; waiting <= requests; waiting++)
            emit(waiting, "wait", "동일 행의 잠금 해제 대기");
      }
      emit(tx, "read", `현재 커밋된 재고 ${current} 읽기`);
      finish(tx, current);
      if (mode === "pessimistic")
        emit(tx, "unlock", "트랜잭션 종료 · 행 잠금 해제");
    }
  }
  return {
    success,
    rejected,
    finalStock: current,
    oversold: Math.max(0, success - stock),
    events,
  };
}
