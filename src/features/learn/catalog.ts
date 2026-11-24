export type Lesson = {
  slug: string;
  title: string;
  description: string;
  related?: { href: string; label: string }[];
};
export type Series = {
  slug: string;
  topic: string;
  title: string;
  description: string;
  lessons: Lesson[];
};

export const learnSeries: Series[] = [
  {
    slug: "java-basics",
    topic: "Java",
    title: "Java 기본",
    description:
      "클래스와 객체에서 시작해 상속과 다형성, 역할과 구현을 나누는 설계까지 순서대로 이해합니다.",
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
    slug: "spring-boot",
    topic: "Spring Boot",
    title: "Spring Boot",
    description: "DI, MVC, 웹 요청과 트랜잭션을 연결하는 학습 경로.",
    lessons: [],
  },
  {
    slug: "database",
    topic: "Database",
    title: "Database",
    description: "SQL, 인덱스, 트랜잭션과 데이터 정합성.",
    lessons: [],
  },
  {
    slug: "cs",
    topic: "CS",
    title: "Computer Science",
    description: "운영체제, 네트워크, 자료구조의 백엔드 기초.",
    lessons: [],
  },
];

export function lessonHref(series: Series, lesson: Lesson) {
  return `/learn/${series.slug}/${lesson.slug}`;
}
