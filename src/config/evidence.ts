export type Measurement = {
  id: string;
  label: string;
  before: number;
  after: number;
  unit: string;
  source: string;
  sourceUrl?: string;
  environment?: string;
  methodology?: string;
  measuredAt?: string;
};
export const nemoMeasurements: Measurement[] = [
  {
    id: "queries",
    label: "SQL 실행 횟수",
    before: 202,
    after: 4,
    unit: "회",
    source: "NEMO 프로젝트 · 작성자 제공 측정 결과",
  },
  {
    id: "average",
    label: "평균 응답시간",
    before: 98.91,
    after: 10.91,
    unit: "ms",
    source: "NEMO 프로젝트 · 작성자 제공 측정 결과",
  },
  {
    id: "p95",
    label: "p95 응답시간",
    before: 114.2,
    after: 15.19,
    unit: "ms",
    source: "NEMO 프로젝트 · 작성자 제공 측정 결과",
  },
];
export const photoEvidence = {
  limit: 20,
  existing: 19,
  requests: 8,
  final: 20,
  rejected: 7,
  source: "NEMO 프로젝트 · 작성자 제공 동시 저장 테스트 결과",
  environment:
    "PostgreSQL 행 잠금. DB 버전·격리 수준·테스트 코드·실행 환경은 추가 기록 예정.",
};
