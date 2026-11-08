import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { nemoMeasurements } from "@/config/evidence";
import { site } from "@/config/site";

export function Badge({
  children,
  tone = "",
}: {
  children: ReactNode;
  tone?: string;
}) {
  return <span className={`badge ${tone}`}>{children}</span>;
}
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="intro-copy">{children}</div>
    </div>
  );
}
export function SectionTitle({
  number,
  title,
  href,
  label = "모두 보기",
}: {
  number: string;
  title: string;
  href?: string;
  label?: string;
}) {
  return (
    <div className="section-title">
      <h2>
        <span className="mono section-number">{number}</span>
        {title}
      </h2>
      {href && (
        <Link href={href} className="text-link">
          {label}
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}
export function Callout({
  title = "기억할 점",
  children,
  type = "note",
}: {
  title?: string;
  children: ReactNode;
  type?: "note" | "warning" | "success";
}) {
  return (
    <aside className={`callout ${type}`}>
      <Info size={18} />
      <div>
        <strong>{title}</strong>
        <div>{children}</div>
      </div>
    </aside>
  );
}
export function MetricCard({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="metric-card">
      <span className="small muted">{label}</span>
      <strong>{value}</strong>
      {note && <span className="small muted">{note}</span>}
    </div>
  );
}
export function BeforeAfter({
  label,
  before,
  after,
  unit = "",
}: {
  label: string;
  before: string | number;
  after: string | number;
  unit?: string;
}) {
  return (
    <div className="before-after">
      <span className="small muted">{label}</span>
      <div>
        <span className="before mono">{before}</span>
        <ArrowRight size={18} />
        <strong className="mono">
          {after}
          <small>{unit}</small>
        </strong>
      </div>
    </div>
  );
}
export function Comparison({
  leftTitle,
  rightTitle,
  left,
  right,
}: {
  leftTitle: string;
  rightTitle: string;
  left: string;
  right: string;
}) {
  return (
    <div className="comparison">
      <div>
        <h3>{leftTitle}</h3>
        <p>{left}</p>
      </div>
      <div>
        <h3>{rightTitle}</h3>
        <p>{right}</p>
      </div>
    </div>
  );
}
export function Evidence({ compact = false }: { compact?: boolean }) {
  return (
    <section className="evidence">
      <div className="evidence-heading">
        <Badge tone="verified">PROJECT EVIDENCE</Badge>
        <span className="small muted">NEMO · 실제 프로젝트 측정값</span>
      </div>
      <div className="metrics-grid">
        {nemoMeasurements.map((m) => (
          <BeforeAfter
            key={m.id}
            label={m.label}
            before={m.before.toFixed(m.unit === "ms" ? 2 : 0)}
            after={m.after.toFixed(m.unit === "ms" ? 2 : 0)}
            unit={m.unit}
          />
        ))}
      </div>
      <p className="evidence-note">
        출처: 작성자가 제공한 NEMO 측정 결과. 시뮬레이션 값이 아닙니다.
        {!compact &&
          " 하드웨어·데이터 규모·반복 횟수·측정 도구·격리 수준·측정일과 원본 보고서는 추가 기록이 필요합니다. 다른 환경에서 같은 결과를 보장하지 않습니다."}
      </p>
      {!compact && (
        <details>
          <summary>측정 근거와 재현 조건</summary>
          <dl className="definition-list">
            <dt>출처</dt>
            <dd>{nemoMeasurements[0].source}</dd>
            <dt>환경 / 방법</dt>
            <dd>
              {nemoMeasurements[0].environment ||
                "미등록 · 원본 테스트 환경 확인 후 기재"}
            </dd>
            <dt>측정일 / 원본 링크</dt>
            <dd>
              {nemoMeasurements[0].measuredAt || "미등록"} ·{" "}
              {nemoMeasurements[0].sourceUrl ? (
                <a href={nemoMeasurements[0].sourceUrl}>보고서</a>
              ) : (
                "원본 보고서 미연결"
              )}
            </dd>
          </dl>
        </details>
      )}
    </section>
  );
}
export function ContactLinks() {
  const hasLink = !!(
    site.profile.github ||
    site.profile.email ||
    site.profile.resume
  );
  return (
    <div className="contact-links">
      {site.profile.github && (
        <a
          className="text-link"
          href={site.profile.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub <ArrowUpRight size={16} />
        </a>
      )}
      {site.profile.email && (
        <a className="text-link" href={`mailto:${site.profile.email}`}>
          이메일 <ArrowUpRight size={16} />
        </a>
      )}
      {site.profile.resume && (
        <a className="text-link" href={site.profile.resume}>
          이력서 <ArrowUpRight size={16} />
        </a>
      )}
      {!hasLink && (
        <span className="small muted">
          GitHub · 연락처는 프로필 설정 후 공개됩니다.
        </span>
      )}
    </div>
  );
}
export function JsonLd({ value }: { value: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(value).replace(/</g, "\\u003c"),
      }}
    />
  );
}
