export const projects = [
  {
    slug: "nemo",
    name: "NEMO",
    korean: "네컷모아",
    tagline: "흩어진 네컷사진을, 한곳에.",
    description:
      "QR 기반 네컷사진 관리 서비스. 사진을 저장하고 조회하는 과정의 성능과 정합성을 개선했습니다.",
    role: "백엔드 설계 및 개발",
    stack: ["Java 21", "Spring Boot", "JPA", "PostgreSQL", "AWS S3"],
    github: "",
    service: "",
    diagram:
      "flowchart TD\n C[Client] --> A[Spring Boot API]\n A --> J[JPA]\n J --> P[(PostgreSQL)]\n A --> S[(AWS S3)]\n A --> E[외부 QR API]",
    diagramNote:
      "제공된 기술 스택을 바탕으로 그린 개념도입니다. 실제 배포 구성과 네트워크 경계는 추후 보완합니다.",
    responsibilities: [
      "백엔드 도메인과 API 설계",
      "사진 조회의 N+1 최적화",
      "사진 저장 한도 동시성 제어",
      "외부 API 호출 최적화",
      "모니터링과 성능 테스트",
    ],
    problems: [
      {
        title: "조회는 한 번인데, SQL은 202번",
        cause:
          "사진 조회 중 연관 데이터에 접근하면서 반복 SQL이 발생하는 N+1 문제를 다뤘습니다.",
        solution:
          "조회 목적에 맞는 연관 데이터 로딩 전략을 적용하고 SQL 횟수와 응답시간을 비교했습니다. 정확한 매핑과 변경 코드는 원본 저장소 연결 후 보완합니다.",
        result:
          "SQL 202회 → 4회, 평균 98.91ms → 10.91ms, p95 114.20ms → 15.19ms.",
        tradeoff:
          "Fetch Join은 컬렉션 페이징과 중복 행 증가를 주의해야 합니다. 쿼리 수만 줄이는 것과 전체 비용을 줄이는 것은 다릅니다.",
        learning:
          "로그에서 원인을 찾고, 같은 조건에서 전후를 측정해야 최적화의 효과를 판단할 수 있습니다.",
        lab: "n-plus-one",
        article: "jpa-n-plus-one",
      },
      {
        title: "19장에서 동시에 8장을 저장한다면",
        cause:
          "각 요청이 같은 기존 사진 수를 읽으면 20장 제한 검사와 저장 사이에 경쟁이 생깁니다.",
        solution:
          "PostgreSQL 행 잠금으로 동일 사용자의 한도 검사와 사진 저장을 직렬화했습니다. 잠글 대상은 항상 존재하는 사용자 또는 앨범 행이어야 합니다.",
        result:
          "20장 한도·기존 19장·동시 8건 테스트에서 최종 20장 유지, 7건 거부.",
        tradeoff:
          "같은 사용자의 요청은 잠금을 기다립니다. 짧은 트랜잭션, 일관된 잠금 순서, 타임아웃과 재시도 정책이 필요합니다.",
        learning:
          "애플리케이션 검증만으로는 충분하지 않습니다. 정합성의 경계를 트랜잭션으로 묶어야 합니다.",
        lab: "concurrency",
        article: "pessimistic-lock",
      },
    ],
  },
  {
    slug: "aimong",
    name: "AImong",
    korean: "아이몽",
    tagline: "아이들이 AI를 이해하는 첫걸음.",
    description:
      "초등학생 대상 AI 리터러시 학습 서비스. 문제은행과 학습 미션을 중심으로 학습 도메인을 설계했습니다.",
    role: "팀 프로젝트 · PM 및 백엔드 개발",
    stack: ["Spring Boot", "Firebase"],
    github: "",
    service: "",
    diagram:
      "flowchart TD\n C[학습 Client] --> A[Spring Boot]\n A --> Q[문제은행 · 학습 미션]\n A -. 연동 경계 확인 예정 .-> F[Firebase]",
    diagramNote:
      "기술 스택과 도메인만 반영한 개념도입니다. Firebase의 세부 제품과 실제 데이터 흐름은 확인 후 업데이트합니다.",
    responsibilities: [
      "팀 프로젝트 진행 및 PM",
      "문제은행과 학습 미션 관리",
      "아동 개인정보를 고려한 도메인 설계",
    ],
    problems: [
      {
        title: "학습 기능과 개인정보의 경계를 설계하기",
        cause:
          "아동 대상 학습 서비스는 학습에 필요한 정보와 개인정보의 경계를 신중하게 정해야 합니다.",
        solution:
          "문제은행·학습 미션 관리와 아동 개인정보 관련 도메인 설계를 담당했습니다. 세부 동의·보관·삭제 정책은 원본 자료 확인 후 추가합니다.",
        result:
          "PM과 백엔드 역할로 팀 프로젝트에 참여했습니다. 사용량·학습 성과·성능 수치는 공개된 자료가 없어 기재하지 않았습니다.",
        tradeoff:
          "개인화 학습에 필요한 데이터의 범위와 정보 최소 수집 사이의 균형이 필요합니다. 이 문서는 법적 준수 여부를 증명하지 않습니다.",
        learning:
          "기능뿐 아니라 누가 어떤 정보에 접근하는지까지 도메인 경계에 포함해야 합니다.",
        lab: "spring-mvc",
        article: "spring-mvc-lifecycle",
      },
    ],
  },
] as const;
