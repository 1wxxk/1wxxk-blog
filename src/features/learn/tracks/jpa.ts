import type { Track } from "../types";

export const jpaTrack: Track = {
  slug: "jpa",
  stage: "05",
  title: "스프링 부트 + JPA",
  shortLabel: "JPA",
  description:
    "ORM과 영속성 컨텍스트, 실전 API 성능 최적화, 스프링 데이터 JPA와 Querydsl을 익힙니다.",
  labLink: {
    href: "/lab/n-plus-one",
    label: "JPA N+1 실험 먼저 보기",
  },
  series: [
    {
      slug: "jpa-app-1",
      trackSlug: "jpa",
      topic: "JPA",
      title: "JPA 활용 1",
      description:
        "회원·상품·주문 도메인 분석과 엔티티 설계, 비즈니스 로직과 웹 계층을 직접 구현합니다.",
      keywords: ["도메인 설계", "엔티티 구현", "웹 계층 개발"],
      lessons: [],
    },
    {
      slug: "jpa-basics",
      trackSlug: "jpa",
      topic: "JPA",
      title: "JPA 기본",
      description:
        "영속성 컨텍스트 내부 동작, 엔티티·연관관계 매핑, 프록시와 지연 로딩, JPQL을 이해합니다.",
      keywords: ["영속성 컨텍스트", "연관관계 매핑", "지연 로딩", "JPQL"],
      lessons: [],
    },
    {
      slug: "jpa-app-2",
      trackSlug: "jpa",
      topic: "JPA",
      title: "JPA 활용 2",
      description:
        "지연 로딩과 페치 조인, 컬렉션 조회 최적화, OSIV까지 실전 API 성능 튜닝을 다룹니다.",
      keywords: ["API 개발", "페치 조인", "컬렉션 최적화", "OSIV"],
      lessons: [],
    },
    {
      slug: "spring-data-jpa",
      trackSlug: "jpa",
      topic: "JPA",
      title: "스프링 데이터 JPA",
      description:
        "공통 리포지토리 인터페이스, 쿼리 메서드, 페이징과 벌크 연산, Auditing 확장 기능을 익힙니다.",
      keywords: ["공통 인터페이스", "쿼리 메서드", "페이징", "Auditing"],
      lessons: [],
    },
    {
      slug: "querydsl",
      trackSlug: "jpa",
      topic: "JPA",
      title: "Querydsl",
      description:
        "타입 안전한 동적 쿼리, 프로젝션과 BooleanBuilder, 스프링 데이터 JPA 연동 최적화를 다룹니다.",
      keywords: ["동적 쿼리", "프로젝션", "BooleanBuilder", "성능 최적화"],
      lessons: [],
    },
  ],
};
