import styles from "./agent-profile-visuals.module.css";

type Measurement = { label: string; value: number };

function formatChange(before: number, after: number) {
  const change = (after / before - 1) * 100;
  return `${change > 0 ? "+" : ""}${change.toFixed(1)}%`;
}

function ContextBars({
  kind,
  title,
  rows,
  caption,
}: {
  kind: string;
  title: string;
  rows: Measurement[];
  caption: string;
}) {
  const baseline = rows[0].value;
  const max = Math.max(...rows.map((row) => row.value));
  return (
    <figure className={styles.figure} data-context-visual={kind}>
      <div className={styles.panel}>
        <div className={styles.eyebrow}>{title}</div>
        {rows.map((row, index) => (
          <div className={styles.barRow} key={row.label}>
            <div className={styles.barLabel}>
              <span>{row.label}</span>
              <strong>{row.value.toFixed(1)}k · {index === 0 ? "기준" : formatChange(baseline, row.value)}</strong>
            </div>
            <div className={styles.track} aria-hidden="true">
              <div className={index === 0 ? styles.baseline : styles.bar} style={{ width: `${row.value / max * 100}%` }} />
            </div>
          </div>
        ))}
        <div className={styles.axis}><span>0</span><span>{max.toFixed(1)}k 토큰</span></div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ContextAblationChart() {
  return (
    <ContextBars kind="ablation" title="Claude Code · 홈 디렉터리 /context"
      rows={[
        { label: "기본 구성", value: 58.4 },
        { label: "Claude.ai MCP 제외", value: 36.2 },
        { label: "전체 MCP 제외", value: 34.8 },
        { label: "Claude.ai MCP + 스킬·플러그인 동기화 제한", value: 31.3 },
        { label: "Safe Mode", value: 18.3 },
      ]}
      caption="조건별 초기 컨텍스트 실측 비교. 각 막대는 0에서 시작하며, 감소율은 기본 구성 대비입니다. Safe Mode는 비교 기준일 뿐 실제 개발용 설정으로 채택하지 않았습니다." />
  );
}

export function ContextProgressChart() {
  return (
    <ContextBars kind="progress" title="Claude Code · DevStack 최적화 과정"
      rows={[
        { label: "최초 구성", value: 54.4 },
        { label: "개발용 MCP·동기화 제한", value: 28.6 },
        { label: "전역 지침 경량화", value: 23.9 },
        { label: "답변 원문 복원 후", value: 24.4 },
      ]}
      caption="같은 프로젝트에서 측정한 단계별 결과. 답변 원문 복원 비용은 약 0.5k 토큰이며, 최종 운영 정책 추가 이전 실측값입니다." />
  );
}

type Pair = { name: string; before: number; after: number; detail?: string };

function PairChart({
  kind, title, rows, unit, caption,
}: {
  kind: string;
  title: string;
  rows: Pair[];
  unit: string;
  caption: string;
}) {
  const max = Math.max(100, Math.ceil(Math.max(...rows.map((row) => row.after / row.before * 100)) / 10) * 10);
  return (
    <figure className={styles.figure} data-context-visual={kind}>
      <div className={styles.eyebrow}>{title}</div>
      {rows.map((row) => (
        <div className={styles.contextPair} key={row.name}>
          <div className={styles.contextPairHeading}>
            <strong>{row.name}</strong>
            <strong className={row.after > row.before ? styles.contextIncrease : styles.contextDecrease}>{formatChange(row.before, row.after)}</strong>
          </div>
          {row.detail && <div className={styles.contextDetail}>{row.detail}</div>}
          {([{ label: "미적용", value: row.before }, { label: "적용", value: row.after }]).map(({ label, value }, index) => (
            <div className={styles.contextBarRow} key={label}>
              <div className={styles.barLabel}>
                <span>{label}</span>
                <strong>{value.toLocaleString("en-US")}{unit} · {(value / row.before * 100).toFixed(1)}%</strong>
              </div>
              <div className={styles.track} aria-hidden="true">
                <div className={index === 0 ? styles.baseline : row.after > row.before ? styles.contextIncreaseBar : styles.bar} style={{ width: `${value / row.before * 100 / max * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      ))}
      <div className={styles.axis}><span>0%</span><span>각 에이전트 미적용 = 100% · 최대 {max}%</span></div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ContextSkillChart() {
  return (
    <PairChart kind="skills" title="스킬 목록 노출 수 · 전체 vs 프론트엔드"
      rows={[
        { name: "Codex", before: 265, after: 70, detail: "debug prompt-input 목록" },
        { name: "Antigravity", before: 292, after: 104, detail: "/skills 목록" },
      ]}
      unit="개"
      caption="각 에이전트의 미적용 목록을 100%로 환산했습니다. 스킬 개수 감소는 실제 요청의 토큰 절감률과 다릅니다." />
  );
}

export function ContextInputChart() {
  return (
    <PairChart kind="input" title="동일 UX 검토 과제 · 실제 CLI 입력 집계"
      rows={[
        { name: "Claude Code", before: 490760, after: 76674, detail: "일반 입력 + 캐시 생성·읽기, Claude.ai 제한 포함" },
        { name: "Codex", before: 36346, after: 33460, detail: "CLI input_tokens (캐시 입력 포함)" },
        { name: "Antigravity", before: 35439, after: 39253, detail: "CLI 보고 input_tokens" },
      ]}
      unit=" 토큰"
      caption="각 에이전트의 미적용 값을 100%로 환산한 상대 변화입니다. 입력 집계 방식과 캐시 상태가 다르고 조건당 1회 실험이므로 에이전트 간 절대 효율이나 비용 순위로 해석할 수 없습니다." />
  );
}
