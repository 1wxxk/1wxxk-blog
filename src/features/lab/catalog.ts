export const labs = [
  {
    slug: "n-plus-one",
    number: "01",
    title: "하나의 조회가 N개의 쿼리가 될 때",
    english: "JPA N+1 Query Visualizer",
    category: "JPA · Performance",
    description:
      "엔티티 수를 바꾸고, 지연 로딩과 Fetch Join의 SQL 실행 흐름을 비교합니다.",
    concepts: ["Lazy Loading", "Fetch Join", "Batch Fetch"],
    article: "jpa-n-plus-one",
  },
  {
    slug: "concurrency",
    number: "02",
    title: "마지막 한 자리를 8명이 요청한다면",
    english: "Concurrency & Database Lock",
    category: "Database · Consistency",
    description:
      "같은 재고를 읽은 트랜잭션이 충돌하는 순간과 행 잠금의 동작을 따라갑니다.",
    concepts: ["Race Condition", "Row Lock", "Transaction"],
    article: "pessimistic-lock",
  },
  {
    slug: "spring-mvc",
    number: "03",
    title: "HTTP 요청 한 건의 긴 여정",
    english: "Spring MVC Request Lifecycle",
    category: "Spring Boot · Architecture",
    description:
      "DispatcherServlet부터 데이터베이스까지, 요청이 지나가는 각 계층을 살펴봅니다.",
    concepts: ["DispatcherServlet", "Controller", "Repository"],
    article: "spring-mvc-lifecycle",
  },
] as const;
