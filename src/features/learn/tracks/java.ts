import type { Track } from "../types";

export const javaTrack: Track = {
  slug: "java",
  stage: "01",
  title: "실전 자바",
  shortLabel: "Java",
  description:
    "언어 기본기와 객체지향, 컬렉션, 동시성, IO·네트워크, 람다·스트림까지 자바 핵심 원리를 익힙니다.",
  series: [
    {
      slug: "java-basics",
      trackSlug: "java",
      topic: "Java",
      title: "Java 기본",
      description:
        "클래스와 객체에서 시작해 상속과 다형성, 역할과 구현을 나누는 설계까지 순서대로 이해합니다.",
      keywords: ["클래스·객체", "생성자·캡슐화", "상속", "다형성·설계"],
      lessons: [
        {
          slug: "classes-and-data",
          title: "클래스와 데이터",
          description:
            "관련된 데이터를 하나의 타입으로 묶고 객체를 사용하는 이유.",
        },
        {
          slug: "primitive-and-reference",
          title: "기본형과 참조형",
          description: "값 복사와 객체 참조, 메서드에 값을 전달하는 방식.",
        },
        {
          slug: "object-oriented-programming",
          title: "객체 지향 프로그래밍",
          description: "상태와 행동을 함께 다루며 객체의 책임을 설계하는 방법.",
          related: [
            { href: "/projects/nemo", label: "NEMO의 백엔드 도메인 설계" },
            {
              href: "/blog/spring-mvc-lifecycle",
              label: "Spring MVC 요청의 책임 분리",
            },
            { href: "/lab/spring-mvc", label: "Spring MVC 흐름 실험" },
          ],
        },
        {
          slug: "constructors",
          title: "생성자",
          description: "객체가 유효한 초기 상태로 만들어지도록 하는 방법.",
        },
        {
          slug: "packages",
          title: "패키지",
          description: "클래스를 구성하는 이름 공간과 import.",
        },
        {
          slug: "access-modifiers",
          title: "접근제어자",
          description: "외부 접근을 제어하고 객체의 불변 조건을 지키는 방법.",
        },
        {
          slug: "jvm-memory-and-static",
          title: "자바 메모리 구조와 static",
          description: "메서드 호출, 객체, 클래스에 연결된 상태의 관계.",
        },
        {
          slug: "final",
          title: "final",
          description: "한 번만 할당하는 변수와 참조, 불변 객체의 구분.",
        },
        {
          slug: "inheritance",
          title: "상속",
          description:
            "공통 기능을 부모로 묶고 오버라이딩과 super로 확장하는 방법.",
        },
        {
          slug: "polymorphism",
          title: "다형성",
          description: "다형적 참조, 캐스팅, instanceof와 오버라이딩의 우선권.",
        },
        {
          slug: "polymorphism-in-practice",
          title: "다형성 활용",
          description:
            "추상 클래스와 인터페이스로 서로 다른 객체를 하나의 타입으로 다루기.",
        },
        {
          slug: "polymorphism-and-design",
          title: "다형성과 설계",
          description: "역할과 구현의 분리, OCP 원칙과 전략 패턴.",
        },
      ],
    },
    {
      slug: "java-intermediate-1",
      trackSlug: "java",
      topic: "Java",
      title: "Java 중급 1",
      description:
        "Object와 불변 객체, String, 래퍼·열거형, 날짜와 시간, 중첩 클래스, 예외 처리까지 자바 핵심 라이브러리의 동작 원리를 이해합니다.",
      keywords: ["Object·불변 객체", "String·Enum", "날짜·시간", "예외 처리"],
      lessons: [
        {
          slug: "object-class",
          title: "Object 클래스",
          description:
            "모든 클래스의 최상위 부모 Object, 다형성과 toString()·equals()의 동작.",
        },
        {
          slug: "immutable-object",
          title: "불변 객체",
          description:
            "공유 참조의 사이드 이펙트를 막고 값을 안전하게 다루는 불변 설계.",
        },
        {
          slug: "string-class",
          title: "String 클래스",
          description:
            "문자열 풀, 불변성, 주요 메서드와 StringBuilder·메서드 체이닝.",
        },
        {
          slug: "wrapper-and-class",
          title: "래퍼 클래스와 Class 클래스",
          description:
            "기본형의 한계를 보완하는 래퍼 클래스, 박싱·캐싱과 Class·System·Math.",
        },
        {
          slug: "enum",
          title: "열거형 (ENUM)",
          description:
            "타입 안전 열거형 패턴에서 자바 Enum의 구조, 메서드와 리팩토링까지.",
        },
        {
          slug: "date-and-time",
          title: "날짜와 시간",
          description:
            "LocalDateTime, ZonedDateTime, Instant, Duration·Period와 파싱·포맷팅.",
        },
        {
          slug: "nested-and-inner-class",
          title: "중첩 클래스와 내부 클래스",
          description:
            "정적 중첩·내부·지역·익명 클래스와 지역 변수 캡처의 동작 원리.",
        },
        {
          slug: "exception-handling",
          title: "예외 처리",
          description:
            "예외 계층, 체크·언체크 예외, 예외 전파와 try-with-resources 실무 활용.",
        },
      ],
    },
    {
      slug: "java-intermediate-2",
      trackSlug: "java",
      topic: "Java",
      title: "Java 중급 2",
      description:
        "제네릭과 컬렉션 프레임워크(List, Set, Map, 해시, 순회·정렬).",
      keywords: ["제네릭", "ArrayList·LinkedList", "HashSet·Map", "정렬·순회"],
      lessons: [],
    },
    {
      slug: "java-advanced-1",
      trackSlug: "java",
      topic: "Java",
      title: "Java 고급 1 · 동시성 기초",
      description:
        "프로세스와 스레드 생명주기, 메모리 가시성, synchronized 기초 동기화.",
      keywords: ["스레드", "생명주기", "메모리 가시성", "synchronized"],
      lessons: [],
    },
    {
      slug: "java-advanced-2",
      trackSlug: "java",
      topic: "Java",
      title: "Java 고급 2",
      description:
        "문자 인코딩, I/O 스트림, 네트워크 소켓, HTTP 서버 구현, 리플렉션과 애노테이션.",
      keywords: ["I/O", "네트워크", "HTTP 서버", "리플렉션"],
      lessons: [],
    },
    {
      slug: "java-advanced-3",
      trackSlug: "java",
      topic: "Java",
      title: "Java 고급 3",
      description:
        "람다, 함수형 인터페이스, 메서드 참조, 스트림 API와 Optional.",
      keywords: ["람다", "스트림 API", "Optional", "함수형"],
      lessons: [],
    },
  ],
};
