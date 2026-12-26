import type { Track } from "../types";

export const databaseTrack: Track = {
  slug: "database",
  stage: "03",
  title: "실전 데이터베이스",
  shortLabel: "Database",
  description:
    "SQL 기본기부터 조인, 서브쿼리, 인덱스와 트랜잭션까지 데이터베이스 핵심을 다집니다.",
  labLink: {
    href: "/lab/concurrency",
    label: "트랜잭션 동시성 실험 먼저 보기",
  },
  series: [
    {
      slug: "db-intro-sql",
      trackSlug: "database",
      topic: "Database",
      title: "데이터베이스 입문 (SQL)",
      description:
        "관계형 데이터베이스 기초와 SQL 데이터 관리, 조회·정렬, 가공, 집계와 그룹핑을 익힙니다.",
      keywords: ["SQL 기초", "조회·정렬", "데이터 가공", "집계·그룹핑"],
      lessons: [],
    },
    {
      slug: "db-basics",
      trackSlug: "database",
      topic: "Database",
      title: "데이터베이스 기본",
      description:
        "내부·외부 조인과 서브쿼리, 뷰, 인덱스 동작 원리와 트랜잭션 격리 수준을 다룹니다.",
      keywords: ["내부·외부 조인", "서브쿼리", "인덱스", "트랜잭션"],
      lessons: [],
    },
  ],
};
