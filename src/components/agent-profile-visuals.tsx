import { ArrowDown, Check, Minus } from "lucide-react";
import styles from "./agent-profile-visuals.module.css";

const tools = [
  { name: "Superpowers", group: "공통" },
  { name: "Find Skills", group: "공통" },
  { name: "Spring Boot CRUD", group: "백엔드" },
  { name: "Docker Compose", group: "백엔드" },
  { name: "Competitor Profiling", group: "제품" },
  { name: "Customer Research", group: "제품" },
  { name: "Lean Canvas", group: "제품" },
] as const;

export function ProfileArchitecture() {
  return (
    <figure className={styles.figure} data-agent-visual="architecture">
      <div className={styles.columns}>
        {(["before", "after"] as const).map((mode) => (
          <div className={styles.panel} key={mode}>
            <div className={styles.eyebrow}>{mode === "before" ? "변경 전" : "변경 후"}</div>
            <div className={styles.node}>전역 설치 도구</div>
            <ArrowDown size={18} aria-hidden="true" className={styles.arrow} />
            <div className={mode === "after" ? styles.highlight : styles.node}>
              {mode === "after" ? "agent-profile · 프로젝트 / 세션 설정" : "공통 노출 범위"}
            </div>
            <ArrowDown size={18} aria-hidden="true" className={styles.arrow} />
            {["백엔드", "제품"].map((name) => (
              <div className={styles.session} key={name}>
                <strong>{name} 세션</strong>
                <div className={styles.chips}>
                  {["공통", "백엔드", "제품"].map((group) => (
                    <span key={group} className={mode === "after" && group !== "공통" && group !== name ? styles.offChip : styles.chip}>
                      {group}{mode === "after" && group !== "공통" && group !== name ? " 제한" : ""}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <figcaption>개념도 · 전역 설치는 그대로 두고 세션별 발견 범위를 제한합니다. 호스트마다 제한 방식은 다릅니다.</figcaption>
    </figure>
  );
}

const measurements = [
  { name: "all", skills: 360, tokens: 79819 },
  { name: "backend", skills: 266, tokens: 79121 },
  { name: "product", skills: 286, tokens: 75134 },
];

export function ProfileBenchmark() {
  return (
    <figure className={styles.figure} data-agent-visual="benchmark">
      <div className={styles.columns}>
        {([{ key: "skills", label: "스킬 수", unit: "개" }, { key: "tokens", label: "캐시 생성 입력 토큰", unit: "토큰" }] as const).map(({ key, label, unit }) => (
          <div className={styles.panel} key={key}>
            <div className={styles.eyebrow}>{label}</div>
            {measurements.map((m, i) => (
              <div key={m.name} className={styles.barRow}>
                <div className={styles.barLabel}><span>{m.name}</span><strong>{m[key].toLocaleString("en-US")} {unit}</strong></div>
                <div className={styles.track} aria-hidden="true"><div className={i === 0 ? styles.baseline : styles.bar} style={{ width: `${m[key] / measurements[0][key] * 100}%` }} /></div>
              </div>
            ))}
            <div className={styles.axis}><span>0</span><span>all = 100%</span></div>
          </div>
        ))}
      </div>
      <div className={styles.metrics}>
        <div><span>backend 스킬 감소</span><strong>26.1%</strong></div>
        <div><span>backend 캐시 생성 입력 감소</span><strong>0.87%</strong></div>
      </div>
      <figcaption>2026-12-02 Claude Code 원본 측정 JSON 기준. 두 그래프는 각각 0부터 시작하며 all을 기준으로 정규화했습니다.</figcaption>
    </figure>
  );
}

// Native radios provide keyboard navigation without an extra client bundle.
export function ProfilePlayground() {
  return (
    <figure className={styles.figure} data-agent-visual="playground">
      <fieldset className={styles.demo}>
        <legend>프로필을 선택해 스킬 노출 범위 비교</legend>
        <div className={styles.controls}>
          <input type="radio" id="agent-profile-backend" name="agent-profile-example" value="backend" defaultChecked />
          <label htmlFor="agent-profile-backend">Backend</label>
          <input type="radio" id="agent-profile-product" name="agent-profile-example" value="product" />
          <label htmlFor="agent-profile-product">Product</label>
          <input type="radio" id="agent-profile-all" name="agent-profile-example" value="all" />
          <label htmlFor="agent-profile-all">All</label>
          <div className={styles.toolList}>
            {tools.map((tool) => (
              <div className={styles.toolRow} data-group={tool.group} key={tool.name}>
                <div><strong>{tool.name}</strong><span className={styles.group}>{tool.group}</span></div>
                <span className={styles.activeState}><Check size={15} aria-hidden="true" /> 노출</span>
                <span className={styles.inactiveState}><Minus size={15} aria-hidden="true" /> 제한</span>
              </div>
            ))}
          </div>
        </div>
      </fieldset>
      <figcaption>Claude Code 당시 샘플 스킬의 노출 여부를 재현한 예시입니다. 실제 환경을 수정하거나 도구 실행 권한을 제어하지 않습니다.</figcaption>
    </figure>
  );
}
