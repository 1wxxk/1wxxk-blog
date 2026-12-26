import type { Track } from "../types";

export const springWebTrack: Track = {
  slug: "spring-web",
  stage: "02",
  title: "스프링 웹 개발",
  shortLabel: "Spring",
  description:
    "객체지향 설계 원칙과 HTTP 기반 위에서 스프링 컨테이너와 웹 MVC 흐름을 이해합니다.",
  labLink: {
    href: "/lab/spring-mvc",
    label: "Spring MVC 실험 먼저 보기",
  },
  series: [
    {
      slug: "spring-intro",
      trackSlug: "spring-web",
      topic: "Spring",
      title: "스프링 입문",
      description:
        "스프링 부트 프로젝트 구성부터 웹 MVC, 빈 등록, DB 접근과 AOP까지 전체 흐름을 훑습니다.",
      keywords: ["스프링 부트", "웹 기초", "스프링 빈", "AOP"],
      lessons: [],
    },
    {
      slug: "spring-core",
      trackSlug: "spring-web",
      topic: "Spring",
      title: "스프링 핵심 원리 · 기본",
      description:
        "객체지향 설계 원칙을 스프링 컨테이너, 싱글톤, 컴포넌트 스캔과 의존관계 자동 주입으로 구현합니다.",
      keywords: ["DI", "스프링 컨테이너", "싱글톤", "빈 생명주기"],
      lessons: [],
    },
    {
      slug: "http-web",
      trackSlug: "spring-web",
      topic: "HTTP",
      title: "HTTP 웹 기본 지식",
      description:
        "인터넷 네트워크와 URI, HTTP 메서드·상태코드, 일반 헤더와 캐시·조건부 요청을 정리합니다.",
      keywords: ["URI", "HTTP 메서드", "상태코드", "캐시 헤더"],
      lessons: [],
    },
    {
      slug: "spring-mvc-1",
      trackSlug: "spring-web",
      topic: "Spring MVC",
      title: "스프링 MVC 1",
      description:
        "서블릿과 프론트 컨트롤러 패턴에서 출발해 DispatcherServlet과 스프링 MVC 핵심 기능을 익힙니다.",
      keywords: ["서블릿", "DispatcherServlet", "핸들러 매핑", "기본 기능"],
      lessons: [],
    },
    {
      slug: "spring-mvc-2",
      trackSlug: "spring-web",
      topic: "Spring MVC",
      title: "스프링 MVC 2",
      description:
        "타임리프, 메시지·국제화, Bean Validation, 쿠키·세션과 필터·인터셉터, 예외 처리를 다룹니다.",
      keywords: ["타임리프", "Bean Validation", "쿠키·세션", "필터·인터셉터"],
      lessons: [],
    },
  ],
};
