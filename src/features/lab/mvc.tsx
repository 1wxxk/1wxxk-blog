"use client";
import { usePlayback } from "./use-playback";
import { Playback } from "./playback";

export type VisualStep = {
  title: string;
  description: string;
  data?: string;
  code?: string;
};
export const mvcSteps: VisualStep[] = [
  {
    title: "Client",
    description:
      "브라우저나 앱이 HTTP 요청을 보냅니다. 요청에는 경로, 메서드, 헤더 등이 포함됩니다.",
    data: "GET /api/albums/42",
  },
  {
    title: "DispatcherServlet",
    description:
      "요청을 받는 중앙 안내 데스크입니다. 직접 비즈니스 로직을 실행하지 않고 적절한 처리기로 연결합니다.",
    data: "HttpServletRequest → Spring MVC",
  },
  {
    title: "HandlerMapping",
    description:
      "URL과 HTTP 메서드를 보고 실행할 Controller 메서드를 찾습니다.",
    code: '@GetMapping("/api/albums/{id}")',
  },
  {
    title: "HandlerAdapter",
    description:
      "선택한 메서드를 실행할 수 있게 인자를 변환하고 바인딩합니다. @PathVariable의 42를 Long으로 변환하는 일도 여기에 포함됩니다.",
    code: "@PathVariable Long id // 42",
  },
  {
    title: "Controller",
    description:
      "HTTP 입출력의 경계입니다. 검증된 입력을 Service에 전달하고 결과 DTO를 반환합니다.",
    code: "return albumService.findById(id);",
  },
  {
    title: "Service",
    description:
      "조회 정책과 트랜잭션 경계를 다룹니다. 도메인 규칙에 따라 Repository를 호출하고 DTO로 변환합니다.",
    code: "@Transactional(readOnly = true)\npublic AlbumResponse findById(Long id) { ... }",
  },
  {
    title: "Repository",
    description:
      "영속성 접근을 추상화합니다. 이 예제에서는 Spring Data JPA가 엔티티 조회를 담당합니다.",
    code: "albumRepository.findById(id)\n    .orElseThrow(AlbumNotFoundException::new);",
  },
  {
    title: "Database",
    description:
      "SQL을 실행하고 저장된 행을 반환합니다. 이 결과는 Repository → Service → Controller로 돌아갑니다.",
    data: "SELECT id, title FROM album WHERE id = 42;",
  },
  {
    title: "Response",
    description:
      "Controller 반환값을 HandlerAdapter의 반환값 처리기와 HttpMessageConverter가 JSON으로 직렬화합니다. DispatcherServlet을 거쳐 HTTP 응답이 나갑니다.",
    data: '200 OK · { "id": 42, "title": "기록" }',
  },
];
export function StepVisualizer({
  steps = mvcSteps,
  title = "SPRING MVC / REQUEST TRACE",
}: {
  steps?: VisualStep[];
  title?: string;
}) {
  const playback = usePlayback(steps.length);
  const active = playback.cursor - 1;
  const step = steps[active];
  if (!steps.length)
    return <p className="empty-state">표시할 단계가 없습니다.</p>;
  return (
    <section className="lab-simulator" aria-label="단계별 요청 흐름">
      <div className="simulator-header">
        <h3>{title}</h3>
        <span className="badge simulation">CONCEPT MODEL</span>
      </div>
      <div className="simulator-body">
        <ol className="mvc-grid">
          {steps.map((s, i) => (
            <li key={i}>
              <button
                className={`mvc-node ${active === i ? "active" : ""}`}
                aria-current={active === i ? "step" : undefined}
                onClick={() => playback.select(i + 1)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </button>
            </li>
          ))}
        </ol>
        <div className="mvc-explanation" aria-live="polite">
          <h4>{step ? step.title : "요청이 출발할 준비가 되었습니다."}</h4>
          <p>
            {step
              ? step.description
              : "자동 재생, 다음 단계, 또는 위의 컴포넌트를 눌러 요청 흐름을 따라가세요."}
          </p>
          {step?.data && (
            <div className="request-data">
              <code>{step.data}</code>
            </div>
          )}
          {step?.code && (
            <pre
              className="architecture-fallback accent"
              style={{ marginTop: 14 }}
            >
              <code>{step.code}</code>
            </pre>
          )}
        </div>
        <Playback state={playback} total={steps.length} />
        <p className="sim-note">
          동기식 REST 요청의 대표 경로를 단순화했습니다. Servlet
          Filter·Interceptor·보안 필터·예외 처리·비동기 요청과 ViewResolver는
          생략했습니다. Database 이후에는 호출 스택을 거슬러 응답합니다.
        </p>
      </div>
    </section>
  );
}
export function MvcVisualizer() {
  return <StepVisualizer />;
}
