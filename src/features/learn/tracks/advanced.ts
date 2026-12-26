import type { Track } from "../types";

export const advancedTrack: Track = {
  slug: "advanced",
  stage: "06",
  title: "실무 심화",
  shortLabel: "심화",
  description:
    "핵심 로드맵 이후 동시성, DB 모델링·튜닝, 스프링 프록시·AOP와 스프링 부트 내부를 깊게 파고듭니다.",
  series: [
    {
      slug: "java-advanced-1-deep",
      trackSlug: "advanced",
      topic: "Java",
      title: "Java 고급 1 · 동시성 심화",
      description:
        "Lock·Condition, 생산자-소비자 문제, CAS와 동시성 컬렉션, Executor 스레드 풀을 다룹니다.",
      keywords: ["Lock·Condition", "생산자-소비자", "CAS", "Executor"],
      lessons: [],
    },
    {
      slug: "db-design-1",
      trackSlug: "advanced",
      topic: "Database",
      title: "DB 설계 1",
      description:
        "개념적·논리적 데이터 모델링, 키 설계와 관계 매핑, 정규화와 ERD 작성을 익힙니다.",
      keywords: ["개념·논리 모델링", "키 설계", "정규화", "ERD"],
      lessons: [],
    },
    {
      slug: "db-design-2",
      trackSlug: "advanced",
      topic: "Database",
      title: "DB 설계 2",
      description:
        "공통 코드, 계층 구조, 변경 이력, Soft Delete와 통계 테이블 등 실무 데이터 모델링 패턴을 다룹니다.",
      keywords: ["공통 코드", "계층 구조", "변경 이력", "실무 패턴"],
      lessons: [],
    },
    {
      slug: "db-performance",
      trackSlug: "advanced",
      topic: "Database",
      title: "DB 성능 최적화",
      description:
        "MySQL 아키텍처와 실행 계획(EXPLAIN·ANALYZE), B+Tree 인덱스 구조와 쿼리 튜닝을 익힙니다.",
      keywords: ["MySQL 아키텍처", "EXPLAIN·ANALYZE", "인덱스 튜닝"],
      lessons: [],
    },
    {
      slug: "spring-core-advanced",
      trackSlug: "advanced",
      topic: "Spring",
      title: "스프링 핵심 원리 · 고급",
      description:
        "ThreadLocal, 템플릿 메서드·프록시·데코레이터 패턴, 동적 프록시와 스프링 AOP 내부 원리를 다룹니다.",
      keywords: ["ThreadLocal", "템플릿 메서드", "프록시", "스프링 AOP"],
      lessons: [],
    },
    {
      slug: "spring-boot-internals",
      trackSlug: "advanced",
      topic: "Spring Boot",
      title: "스프링 부트 · 핵심 원리와 활용",
      description:
        "내장 톰캣과 서블릿 컨테이너, 자동 구성, 외부 설정과 프로필, Actuator와 모니터링을 다룹니다.",
      keywords: ["내장 톰캣", "자동 구성", "외부 설정", "Actuator"],
      lessons: [],
    },
  ],
};
