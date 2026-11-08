import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { labs } from "@/features/lab/catalog";
import { NPlusOneVisualizer } from "@/features/lab/n-plus-one";
import { ConcurrencyVisualizer } from "@/features/lab/concurrency";
import { MvcVisualizer } from "@/features/lab/mvc";
import { queryCode, lockCode, mvcCode } from "@/features/lab/code-samples";
import { PageIntro, Callout, Comparison, Evidence } from "@/components/ui";
import { CodeTabs } from "@/components/code";
import { photoEvidence } from "@/config/evidence";

export function generateStaticParams() {
  return labs.map((l) => ({ slug: l.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lab = labs.find((l) => l.slug === slug);
  return lab
    ? {
        title: lab.english,
        description: lab.description,
        alternates: { canonical: `/lab/${slug}` },
      }
    : {};
}
const descriptions = {
  "n-plus-one": {
    problem:
      "앨범 목록 조회는 한 번인데, 사진을 읽는 순간 추가 SQL이 이어집니다. 데이터가 늘어날수록 DB 왕복이 늘고 응답이 느려질 수 있습니다.",
    cause:
      "지연 로딩된 photos 컬렉션을 앨범마다 접근하기 때문입니다. 빈 영속성 컨텍스트에서 단일 컬렉션을 전부 읽는 모델은 루트 1회 + 앨범 수 N회로 표현됩니다.",
    inside:
      "각 번호는 하나의 앨범입니다. SQL이 실행될 때 사진을 읽은 앨범이 강조됩니다. Fetch Join은 한 번에, Batch Fetch는 10개씩 묶어 읽습니다.",
    leftTitle: "Fetch Join",
    left: "같이 쓸 데이터를 한 번에 읽습니다. 컬렉션 조인 행 증가, 여러 컬렉션 조인, 페이징 시 메모리 비용을 확인해야 합니다.",
    rightTitle: "Batch Fetch",
    right:
      "지연 로딩을 유지하며 IN 쿼리로 묶습니다. 쿼리가 남지만 페이징 조회와 조합할 수 있습니다. 배치 크기와 실제 데이터 분포를 함께 측정합니다.",
    consider:
      "Hibernate 버전, 영속성 컨텍스트 캐시, 컬렉션 매핑과 접근 패턴에 따라 실제 SQL은 달라집니다. 쿼리 수만이 아니라 반환 행 수·실행 계획·메모리·p95를 확인하세요.",
  },
  concurrency: {
    problem:
      "재고가 하나인데 여러 요청이 모두 성공했다고 응답할 수 있습니다. 사진 저장도 한도 검사와 실제 저장 사이에 다른 요청이 끼어들 수 있습니다.",
    cause:
      "두 트랜잭션이 같은 이전 값을 읽고, 각자 검사한 뒤 변경하기 때문입니다. @Transactional만으로 여러 트랜잭션의 검사와 쓰기가 자동 직렬화되지는 않습니다.",
    inside:
      "R은 읽기, U는 쓰기입니다. 모두 먼저 읽은 뒤 같은 절대값을 쓰는 순서와, 한 요청이 끝나야 다음 요청이 읽는 순서를 비교하세요. 비관적 락에서는 동일 행의 잠금 해제를 기다린 뒤 값을 다시 읽습니다.",
    leftTitle: "락 없음",
    left: "겹친 실행에서는 오래된 값으로 판단할 수 있습니다. 그러나 순차 실행이면 같은 문제가 나타나지 않습니다. 이 실험은 특정 lost update 시나리오입니다.",
    rightTitle: "비관적 락",
    right:
      "SELECT FOR UPDATE로 같은 행의 경쟁 작업을 직렬화합니다. 일반 SELECT를 모두 차단하는 것은 아닙니다. 대기·타임아웃·교착과 재시도 비용이 생깁니다.",
    consider:
      "READ COMMITTED 가정입니다. REPEATABLE READ/SERIALIZABLE은 스냅샷과 직렬화 실패가 다를 수 있습니다. 실제 사진 한도는 존재하는 사용자/앨범 행을 먼저 잠그고 같은 트랜잭션에서 개수를 세고 삽입해야 합니다. 모든 쓰기 경로가 이 규칙을 따라야 합니다.",
  },
  "spring-mvc": {
    problem:
      "Controller에 진입하지 못한 요청과 Service에서 실패한 요청을 같은 문제로 보면 조사 범위가 불필요하게 넓어집니다.",
    cause:
      "HTTP 요청은 여러 컴포넌트를 거칩니다. 경로 매칭, 인자 바인딩, 업무 규칙, 영속성 접근, JSON 직렬화는 서로 다른 단계에서 일어납니다.",
    inside:
      "각 노드를 누르면 역할과 그 단계의 요청 데이터 또는 Java 코드가 표시됩니다. Database 결과는 Repository → Service → Controller로 돌아오고, 반환값 처리기가 JSON 응답으로 변환합니다.",
    leftTitle: "Controller",
    left: "HTTP 입출력과 상태 코드, 입력 검증을 담당합니다. 업무 로직을 모두 넣으면 HTTP 변경과 도메인 변경이 섞입니다.",
    rightTitle: "Service · Repository",
    right:
      "Service는 업무 규칙과 트랜잭션 경계, Repository는 영속성 접근을 맡습니다. 계층은 변경 이유를 분리하기 위한 도구입니다.",
    consider:
      "Filter, Interceptor, Spring Security, 예외 처리, 비동기 요청과 ViewResolver는 이 개념도에서 생략했습니다. 모든 요청이 DB에 도달하지는 않습니다. 엔티티 반환 중 지연 로딩이 일어나지 않도록 DTO와 트랜잭션 경계도 확인하세요.",
  },
};
export default async function LabPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lab = labs.find((l) => l.slug === slug);
  if (!lab) notFound();
  const kind = lab.slug,
    d = descriptions[kind];
  return (
    <div className="wrap lab-detail">
      <Link className="breadcrumb" href="/lab">
        <ArrowLeft size={13} />
        Engineering Lab
      </Link>
      <PageIntro
        eyebrow={`LAB ${lab.number} / ${lab.category}`}
        title={lab.title}
      >
        <p>{lab.description}</p>
      </PageIntro>
      <section className="lab-section">
        <h2>
          <span className="mono">01</span>어떤 문제가 발생할까?
        </h2>
        <p>{d.problem}</p>
      </section>
      <section className="lab-section">
        <h2>
          <span className="mono">02</span>왜 이런 일이 생길까?
        </h2>
        <p>{d.cause}</p>
      </section>
      <section className="lab-section">
        <h2>
          <span className="mono">03</span>직접 실험해 보기
        </h2>
        <p>
          설정을 바꾸면 재생이 초기화됩니다. 자동 재생하거나 한 단계씩 실행해
          보세요.
        </p>
        {kind === "n-plus-one" ? (
          <NPlusOneVisualizer />
        ) : kind === "concurrency" ? (
          <ConcurrencyVisualizer />
        ) : (
          <MvcVisualizer />
        )}
      </section>
      <section className="lab-section">
        <h2>
          <span className="mono">04</span>내부에서는 무엇이 바뀔까?
        </h2>
        <p>{d.inside}</p>
      </section>
      <section className="lab-section">
        <h2>
          <span className="mono">05</span>선택과 트레이드오프
        </h2>
        <Comparison
          leftTitle={d.leftTitle}
          rightTitle={d.rightTitle}
          left={d.left}
          right={d.right}
        />
      </section>
      <section className="lab-section">
        <h2>
          <span className="mono">06</span>Spring Boot · Java 코드로 연결하기
        </h2>
        <p>
          원리를 설명하는 코드입니다. 실제 프로젝트 원본과 구분하며,
          엔티티·도메인 타입·import 일부는 생략했습니다.
        </p>
        <CodeTabs
          tabs={
            kind === "n-plus-one"
              ? queryCode
              : kind === "concurrency"
                ? lockCode
                : mvcCode
          }
        />
      </section>
      <section className="lab-section">
        <h2>
          <span className="mono">07</span>검증할 것과 실제 결과
        </h2>
        {kind === "n-plus-one" ? (
          <Evidence />
        ) : kind === "concurrency" ? (
          <>
            <div className="evidence">
              <div className="evidence-heading">
                <span className="badge verified">PROJECT EVIDENCE</span>
                <span className="small muted">
                  NEMO · 실제 동시 사진 저장 테스트
                </span>
              </div>
              <dl className="definition-list">
                <dt>입력 조건</dt>
                <dd>
                  한도 {photoEvidence.limit}장 · 기존 {photoEvidence.existing}장
                  · 동시 요청 {photoEvidence.requests}건
                </dd>
                <dt>적용 결과</dt>
                <dd>
                  최종 {photoEvidence.final}장 유지 · {photoEvidence.rejected}건
                  거부
                </dd>
                <dt>출처</dt>
                <dd>{photoEvidence.source}</dd>
                <dt>환경과 재현 조건</dt>
                <dd>{photoEvidence.environment}</dd>
              </dl>
              <p className="evidence-note">
                위 재고 카운터 시뮬레이션과 실제 사진 INSERT 사례는 서로 다른
                모델입니다. 실제 결과가 모든 실행 환경에서 동일하다고 보장하지
                않습니다.
              </p>
            </div>
          </>
        ) : (
          <Callout title="이 Lab은 성능 벤치마크가 아닙니다">
            MVC 개념 흐름을 설명합니다. Controller 매핑은 MockMvc로, Service
            트랜잭션과 Repository는 실제 DB를 사용한 통합 테스트로 분리해 검증할
            수 있습니다. 이 사이트는 Java 서버를 실행하지 않습니다.
          </Callout>
        )}
      </section>
      <section className="lab-section">
        <h2>
          <span className="mono">08</span>실무에서 고려할 점
        </h2>
        <p>{d.consider}</p>
        <div className="contact-links" style={{ marginTop: 24 }}>
          <Link className="text-link" href={`/blog/${lab.article}`}>
            설명과 근거를 글로 읽기 <ArrowUpRight size={14} />
          </Link>
          {kind !== "spring-mvc" && (
            <Link href="/projects/nemo" className="text-link">
              NEMO 사례 보기 <ArrowUpRight size={14} />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
