import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { labs } from "@/features/lab/catalog";
import { PageIntro, Callout } from "@/components/ui";
export const metadata: Metadata = {
  title: "Engineering Lab",
  description:
    "N+1, 동시성 제어, Spring MVC 요청 흐름을 직접 조작하며 이해하는 실험실.",
  alternates: { canonical: "/lab" },
};
export default function LabIndex() {
  return (
    <div className="wrap">
      <PageIntro
        eyebrow="ENGINEERING LAB / LEARN BY DOING"
        title="백엔드를, 눈으로 확인하기"
      >
        <p>
          설명만으로는 모호했던 동작을 직접 바꿔 보세요.
          <br />
          조건을 바꾸고, 실행 순서를 따라가고, 선택의 차이를 확인합니다.
        </p>
      </PageIntro>
      <div className="lab-list">
        {labs.map((l, i) => (
          <Link key={l.slug} href={`/lab/${l.slug}`} className="lab-card">
            <span className="lab-number">{l.number}</span>
            <div>
              <p className="eyebrow">{l.category}</p>
              <h2>{l.title}</h2>
              <p>{l.description}</p>
              <div className="tags">
                {l.concepts.map((c) => (
                  <span className="tag" key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div
              className={`lab-thumbnail ${i === 0 ? "bars" : i === 2 ? "stack" : ""}`}
              aria-hidden="true"
            >
              {i === 0 ? (
                <>
                  {[32, 48, 64, 80, 24].map((h, n) => (
                    <span key={n} style={{ height: h }} />
                  ))}
                </>
              ) : i === 1 ? (
                <>
                  <span className="thumbnail-node">TX 1</span>
                  <ArrowRight size={12} />
                  <span className="thumbnail-node">LOCK</span>
                </>
              ) : (
                <>
                  <span className="thumbnail-node">Controller</span>
                  <span className="thumbnail-node">Service</span>
                  <span className="thumbnail-node">Repository</span>
                </>
              )}
            </div>
          </Link>
        ))}
      </div>
      <Callout title="실험의 숫자와 프로젝트의 숫자는 다릅니다">
        Lab은 원리를 설명하는 브라우저 내 모델입니다. SQL이나 Spring 서버를
        실제로 실행하지 않습니다. 실제 프로젝트 측정 결과는 출처와 함께 별도로
        표시합니다.
      </Callout>
    </div>
  );
}
