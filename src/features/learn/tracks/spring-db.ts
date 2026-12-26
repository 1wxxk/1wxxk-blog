import type { Track } from "../types";

export const springDbTrack: Track = {
  slug: "spring-db",
  stage: "04",
  title: "스프링 데이터 접근",
  shortLabel: "Spring DB",
  description:
    "JDBC와 커넥션풀, 트랜잭션 추상화부터 JdbcTemplate·MyBatis·JPA 연동까지 연결합니다.",
  series: [
    {
      slug: "spring-db-1",
      trackSlug: "spring-db",
      topic: "Spring DB",
      title: "스프링 DB 1",
      description:
        "JDBC와 커넥션풀·DataSource, 스프링 트랜잭션 추상화와 데이터 접근 예외 변환 원리를 정리합니다.",
      keywords: ["JDBC", "커넥션풀", "트랜잭션 추상화", "예외 변환"],
      lessons: [],
    },
    {
      slug: "spring-db-2",
      trackSlug: "spring-db",
      topic: "Spring DB",
      title: "스프링 DB 2",
      description:
        "JdbcTemplate, MyBatis, JPA와 스프링 트랜잭션 전파·테스트 전략을 실전 예제로 비교합니다.",
      keywords: ["JdbcTemplate", "MyBatis", "트랜잭션 전파", "테스트"],
      lessons: [],
    },
  ],
};
