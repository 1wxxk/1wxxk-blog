import { Fragment } from "react";
import {
  Card,
  Diagram,
  Down,
  Flow,
  Grid,
  Lines,
  SBox,
  SCard,
  SLine,
  SText,
  Svg,
  type SCardLine,
  type SvgTone,
} from "./parts";

type FlowStepItem = {
  title: string;
  sub?: string;
  tone?: SvgTone;
  badge?: string;
};

/** Shared 3-box propagation diagram (Main → Service → Client) used in 12 and 13. */
function PropagationDiagram({
  caught,
  summary,
}: {
  caught: boolean;
  summary: string;
}) {
  const tone: SvgTone = caught ? "green" : "red";
  return (
    <Diagram note="실선: 메서드 호출 · 빨간 점선: 예외 전파 · 초록 실선: 정상 반환">
      <Svg width={720} height={268}>
        <SCard
          x={24}
          y={114}
          w={176}
          h={76}
          tone={caught ? undefined : "red"}
          lines={[
            { text: "Main", size: 19, bold: true },
            {
              text: caught ? "정상 실행" : "예외 전달받음",
              size: 14,
              tone,
            },
          ]}
          top={34}
          gap={26}
        />
        <SCard
          x={272}
          y={114}
          w={176}
          h={76}
          tone={tone}
          lines={[
            { text: "Service", size: 19, bold: true },
            {
              text: caught ? "catch로 예외 처리" : "예외 처리하지 않음",
              size: 14,
              tone,
            },
          ]}
          top={34}
          gap={26}
        />
        <SCard
          x={520}
          y={114}
          w={176}
          h={76}
          tone="red"
          lines={[
            { text: "Client", size: 19, bold: true },
            { text: "throw", size: 14, mono: true, tone: "red" },
          ]}
          top={34}
          gap={26}
        />

        <SLine d="M200 152 H270" head="open" />
        <SText x={235} y={142} anchor="middle" size={13} bold>
          ① 호출
        </SText>
        <SLine d="M448 152 H518" head="open" />
        <SText x={483} y={142} anchor="middle" size={13} bold>
          ② 호출
        </SText>

        <SText x={608} y={62} anchor="middle" size={14} bold tone="red">
          ③ 예외 발생
        </SText>
        <SLine
          d="M578 112 Q484 26 390 112"
          tone="red"
          dashed
          bold
          head="open"
        />
        <SText x={484} y={40} anchor="middle" size={14} bold tone="red">
          ④ 예외 던짐
        </SText>

        {caught && (
          <SText x={360} y={76} anchor="middle" size={14} bold tone="green">
            ⑤ 예외 처리
          </SText>
        )}
        <SLine
          d="M330 112 Q236 26 142 112"
          tone={tone}
          dashed={!caught}
          bold
          head="open"
        />
        <SText x={236} y={40} anchor="middle" size={14} bold tone={tone}>
          {caught ? "⑥ 정상 반환" : "⑤ 예외 던짐"}
        </SText>

        <SBox x={24} y={214} w={672} h={40} r={8} tone={tone} />
        <SText x={360} y={239} anchor="middle" size={15} bold tone={tone}>
          {summary}
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Shared 3-tier network exception hierarchy (V3 checked / V4 unchecked) used in 20 and 26. */
function NetworkHierarchyDiagram({
  rootName,
  rootSub,
  parentName,
  parentSub,
  connectLines,
  sendLines,
  note,
}: {
  rootName: string;
  rootSub?: string;
  parentName: string;
  parentSub: string;
  connectLines: SCardLine[];
  sendLines: SCardLine[];
  note: string;
}) {
  const leafH = connectLines.length > 2 ? 114 : 84;
  return (
    <Diagram note={note}>
      <Svg width={720} height={224 + leafH + 14}>
        <SCard
          x={140}
          y={14}
          w={440}
          h={62}
          lines={
            rootSub
              ? [
                  { text: rootName, size: 19, bold: true },
                  { text: rootSub, size: 14, muted: true },
                ]
              : [{ text: rootName, size: 20, bold: true }]
          }
          top={rootSub ? 28 : 39}
          gap={22}
        />
        <SLine d="M360 112 V78" head="tri" />
        <SCard
          x={140}
          y={112}
          w={440}
          h={66}
          tone="blue"
          lines={[
            { text: parentName, size: 19, bold: true, tone: "blue" },
            { text: parentSub, size: 14, muted: true },
          ]}
          top={30}
          gap={23}
        />
        <SLine d="M188 224 V200 H532 V224" />
        <SLine d="M360 200 V180" head="tri" />
        <SCard
          x={36}
          y={224}
          w={304}
          h={leafH}
          tone="amber"
          lines={connectLines}
          top={32}
          gap={26}
        />
        <SCard
          x={380}
          y={224}
          w={304}
          h={leafH}
          tone="purple"
          lines={sendLines}
          top={32}
          gap={26}
        />
      </Svg>
    </Diagram>
  );
}

/** Shared multi-client propagation scenario (checked vs unchecked) used in 24 and 25. */
function LayeredPropagationDiagram({ checked }: { checked: boolean }) {
  const propTone: SvgTone = checked ? "red" : "green";
  const clients = [
    {
      y: 36,
      ex: "NetworkException",
      name: "NetworkClient",
      sub: "외부 API 및 네트워크 통신",
      callD: "M392 168 L494 78",
      propD: "M496 54 Q432 48 392 146",
    },
    {
      y: 148,
      ex: "DatabaseException",
      name: "DatabaseClient",
      sub: "DB 접근 및 데이터 처리",
      callD: "M392 185 H494",
      propD: "M496 164 Q444 140 394 166",
    },
    {
      y: 260,
      ex: "XxxException",
      name: "XxxClient",
      sub: "기타 외부 시스템 및 라이브러리",
      callD: "M392 202 L494 294",
      propD: "M496 312 Q416 322 356 226",
    },
  ];
  return (
    <Diagram
      note={
        checked
          ? "실선: 메서드 호출 · 빨간 점선: 체크 예외 전파 — Service가 처리할 수 없는 예외까지 모두 선언해야 합니다."
          : "실선: 메서드 호출 · 초록 점선: 언체크 예외 전파 — 중간 Service는 throws를 생략하고 최상위에서 공통 처리합니다."
      }
    >
      <Svg width={720} height={checked ? 352 : 432}>
        <SCard
          x={18}
          y={148}
          w={146}
          h={74}
          lines={[
            { text: "Main", size: 18, bold: true },
            { text: "프로그램 시작", size: 13, muted: true },
          ]}
          top={33}
          gap={24}
        />
        <SCard
          x={228}
          y={148}
          w={164}
          h={74}
          tone="blue"
          lines={[
            { text: "Service", size: 18, bold: true },
            { text: "비즈니스 로직", size: 13, muted: true },
          ]}
          top={33}
          gap={24}
        />
        <SLine d="M164 185 H226" head="open" />

        {clients.map((c) => (
          <g key={c.name}>
            <SText
              x={599}
              y={c.y - 12}
              anchor="middle"
              size={13}
              bold
              mono
              tone={propTone}
            >
              {c.ex}
            </SText>
            <SCard
              x={496}
              y={c.y}
              w={206}
              h={74}
              lines={[
                { text: c.name, size: 17, bold: true },
                { text: c.sub, size: 12, muted: true },
              ]}
              top={32}
              gap={24}
            />
            <SLine d={c.callD} head="open" />
            <SLine d={c.propD} tone={propTone} dashed head="open" />
          </g>
        ))}

        {checked ? (
          clients.map((c, idx) => (
            <SCard
              key={`badge-${c.ex}`}
              x={228}
              y={36 + idx * 32}
              w={164}
              h={26}
              r={6}
              tone="red"
              lines={[
                { text: c.ex, size: 12, bold: true, mono: true, tone: "red" },
              ]}
              top={17}
            />
          ))
        ) : (
          <g>
            <SText x={310} y={128} anchor="middle" size={13} bold tone="green">
              불필요한 throws 선언 생략
            </SText>
            <SLine
              d="M228 156 Q196 132 166 158"
              tone="green"
              dashed
              head="open"
            />
            <SLine d="M91 222 V262" tone="green" dashed head="open" />
            <SBox x={18} y={264} w={196} h={154} r={10} tone="green" />
            <SText x={116} y={290} anchor="middle" size={15} bold tone="green">
              공통 예외 처리
            </SText>
            <SText x={116} y={310} anchor="middle" size={12} muted>
              로그 기록 및 오류 안내
            </SText>
            {clients.map((c, idx) => (
              <SCard
                key={`common-${c.ex}`}
                x={32}
                y={324 + idx * 30}
                w={168}
                h={24}
                r={5}
                tone="green"
                lines={[{ text: c.ex, size: 11, mono: true, tone: "green" }]}
                top={16}
              />
            ))}
          </g>
        )}
      </Svg>
    </Diagram>
  );
}

/** Vertical stack of toned cards connected by ↓ arrows, used in 14, 21, 28, 29. */
function TonedStepList({
  steps,
  compact = false,
}: {
  steps: FlowStepItem[];
  compact?: boolean;
}) {
  const toneClass = (tone?: SvgTone) => {
    if (tone === "blue") return "ld-card-blue";
    if (tone === "amber") return "ld-card-amber";
    if (tone === "green") return "ld-card-green";
    if (tone === "teal") return "ld-card-accent";
    return "";
  };
  const textClass = (tone?: SvgTone) => {
    if (tone === "red") return "ld-red";
    if (tone === "green") return "ld-green";
    if (tone === "amber") return "ld-amber";
    if (tone === "blue") return "ld-blue";
    if (tone === "teal") return "ld-teal";
    return "";
  };
  return (
    <div className="ld-flow">
      {steps.map((step, i) => (
        <Fragment key={`${step.title}-${step.sub ?? i}`}>
          {i > 0 && <Down />}
          <div
            className={`ld-card ${toneClass(step.tone)}`}
            style={
              step.tone === "red"
                ? {
                    borderColor:
                      "color-mix(in srgb, var(--ld-red) 55%, var(--line))",
                    background:
                      "color-mix(in srgb, var(--ld-red) 7%, var(--surface))",
                  }
                : step.tone === "purple"
                  ? {
                      borderColor:
                        "color-mix(in srgb, var(--ld-purple) 55%, var(--line))",
                      background:
                        "color-mix(in srgb, var(--ld-purple) 7%, var(--surface))",
                    }
                  : undefined
            }
          >
            {step.badge ? (
              <div className="ld-card-head">
                <span className={textClass(step.tone)}>{step.title}</span>
                <span className="ld-badge">{step.badge}</span>
              </div>
            ) : (
              <div
                className={`ld-card-title ${textClass(step.tone)}`}
                style={compact ? { fontSize: 14 } : undefined}
              >
                {step.title}
              </div>
            )}
            {step.sub && (
              <div
                className="ld-card-sub"
                style={
                  step.badge ? { textAlign: "left", marginTop: 6 } : undefined
                }
              >
                {step.sub}
              </div>
            )}
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/** 01: 네트워크 프로그램 구성도 */
export function ExceptionHandling01() {
  const legend = [
    { key: "main", label: "Main", desc: "사용자 입력을 받아 전달" },
    {
      key: "service",
      label: "NetworkService",
      desc: "연결, 전송, 해제 순서 관리",
    },
    {
      key: "client",
      label: "NetworkClient",
      desc: "네트워크 통신 기능 제공",
    },
    { key: "server", label: "외부 서버", desc: "데이터를 전달받는 대상" },
  ];
  return (
    <Diagram title="네트워크 프로그램 구성도">
      <Svg width={720} height={322}>
        <SBox x={16} y={12} w={530} h={188} r={14} dashed />
        <SText x={32} y={36} size={13} muted bold>
          Java 애플리케이션
        </SText>

        <SCard
          x={32}
          y={96}
          w={130}
          h={76}
          lines={[
            { text: "Main", size: 17, bold: true },
            { text: "사용자 입력 처리", size: 12, muted: true },
          ]}
          top={34}
          gap={24}
        />
        <SCard
          x={216}
          y={96}
          w={150}
          h={76}
          tone="blue"
          lines={[
            { text: "NetworkService", size: 16, bold: true },
            { text: "통신 흐름 제어", size: 12, muted: true },
          ]}
          top={34}
          gap={24}
        />
        <SCard
          x={414}
          y={96}
          w={120}
          h={76}
          tone="teal"
          lines={[
            { text: "NetworkClient", size: 15, bold: true },
            { text: "실제 통신 담당", size: 12, muted: true },
          ]}
          top={34}
          gap={24}
        />
        <SCard
          x={598}
          y={96}
          w={108}
          h={76}
          tone="purple"
          lines={[
            { text: "외부 서버", size: 16, bold: true },
            { text: "연결 · 전송 · 해제", size: 11, muted: true },
          ]}
          top={34}
          gap={24}
        />
        <SCard
          x={32}
          y={248}
          w={130}
          h={58}
          lines={[{ text: "사용자 입력", size: 15, bold: true }]}
          top={36}
        />

        <SLine d="M97 248 V174" head="open" />
        <SText x={108} y={226} size={13} bold mono>
          data
        </SText>

        <SLine d="M162 134 H214" head="open" />
        <SText x={188} y={66} anchor="middle" size={12} mono tone="blue">
          sendMessage
        </SText>
        <SText x={188} y={84} anchor="middle" size={12} mono tone="blue">
          (data)
        </SText>

        <SLine d="M366 134 H412" head="open" />
        <SText x={389} y={50} anchor="middle" size={12} mono tone="teal">
          connect()
        </SText>
        <SText x={389} y={67} anchor="middle" size={12} mono tone="teal">
          send(data)
        </SText>
        <SText x={389} y={84} anchor="middle" size={12} mono tone="teal">
          disconnect()
        </SText>

        <SLine d="M534 134 H596" dashed head="open" />
        <SText x={572} y={124} anchor="middle" size={12} bold mono>
          data
        </SText>
      </Svg>
      <div className="ld-box" style={{ marginTop: 10 }}>
        <Lines
          items={legend.map((item) => (
            <span key={item.key}>
              <strong>{item.label}</strong> — {item.desc}
            </span>
          ))}
        />
      </div>
    </Diagram>
  );
}

/** 02: connect() → send() → disconnect() 요구사항 */
export function ExceptionHandling02() {
  return (
    <Diagram>
      <Svg width={720} height={96}>
        <SCard
          x={14}
          y={12}
          w={204}
          h={72}
          tone="green"
          lines={[
            {
              text: "connect()",
              size: 17,
              bold: true,
              mono: true,
              tone: "green",
            },
            { text: "연결", size: 14, muted: true },
          ]}
          top={32}
          gap={24}
        />
        <SLine d="M222 48 H254" head="open" />
        <SCard
          x={258}
          y={12}
          w={204}
          h={72}
          tone="green"
          lines={[
            { text: "send()", size: 17, bold: true, mono: true, tone: "green" },
            { text: "전송", size: 14, muted: true },
          ]}
          top={32}
          gap={24}
        />
        <SLine d="M466 48 H498" head="open" />
        <SCard
          x={502}
          y={12}
          w={204}
          h={72}
          tone="green"
          lines={[
            {
              text: "disconnect()",
              size: 17,
              bold: true,
              mono: true,
              tone: "green",
            },
            { text: "연결 해제", size: 14, muted: true },
          ]}
          top={32}
          gap={24}
        />
      </Svg>
      <Grid cols={2}>
        <Card left>
          <div className="ld-card-head">
            <span>연결 실패 시 데이터 전송 금지</span>
            <span className="ld-badge ld-badge-red">필수</span>
          </div>
          <p className="ld-note" style={{ marginTop: 6 }}>
            <code>connect()</code> 실패 시 <code>send()</code>를 호출하지
            않는다.
          </p>
        </Card>
        <Card left>
          <div className="ld-card-head">
            <span>연결 해제 보장</span>
            <span className="ld-badge ld-badge-green">필수</span>
          </div>
          <p className="ld-note" style={{ marginTop: 6 }}>
            연결 또는 전송에 실패하더라도 <code>disconnect()</code>를 반드시
            호출한다.
          </p>
        </Card>
      </Grid>
    </Diagram>
  );
}

/** 03: V0 시퀀스 다이어그램 */
export function ExceptionHandling03() {
  const calls = [
    { y: 142, call: "connect()", ret: "success" },
    { y: 204, call: 'send("hello")', ret: "success" },
    { y: 266, call: "disconnect()", ret: "void" },
  ];
  return (
    <Diagram note="실선: 메서드 호출 · 점선 화살표: 실행 반환">
      <Svg width={720} height={368}>
        <SCard
          x={48}
          y={12}
          w={140}
          h={46}
          tone="blue"
          lines={[{ text: "MainV0", size: 16, bold: true, tone: "blue" }]}
          top={30}
        />
        <SCard
          x={276}
          y={12}
          w={168}
          h={46}
          tone="purple"
          lines={[
            { text: "NetworkServiceV0", size: 15, bold: true, tone: "purple" },
          ]}
          top={30}
        />
        <SCard
          x={524}
          y={12}
          w={156}
          h={46}
          tone="green"
          lines={[
            { text: "NetworkClientV0", size: 15, bold: true, tone: "green" },
          ]}
          top={30}
        />

        {[118, 360, 602].map((cx) => (
          <SLine key={cx} d={`M${cx} 58 V356`} dashed />
        ))}

        <SBox x={110} y={76} w={16} h={264} r={4} tone="blue" />
        <SBox x={352} y={110} w={16} h={200} r={4} tone="purple" />

        <SText x={238} y={84} anchor="middle" size={13} bold>
          입력: &quot;hello&quot;
        </SText>
        <SText x={238} y={104} anchor="middle" size={13} bold mono>
          sendMessage(&quot;hello&quot;)
        </SText>
        <SLine d="M126 112 H350" tone="blue" head="open" />

        {calls.map((c) => (
          <g key={c.call}>
            <SBox x={594} y={c.y - 4} w={16} h={42} r={4} tone="green" />
            <SText x={480} y={c.y - 6} anchor="middle" size={14} bold mono>
              {c.call}
            </SText>
            <SLine d={`M368 ${c.y + 2} H592`} tone="green" head="open" />
            <SText
              x={480}
              y={c.y + 25}
              anchor="middle"
              size={13}
              mono
              tone="green"
            >
              {c.ret}
            </SText>
            <SLine d={`M592 ${c.y + 32} H370`} dashed head="open" />
          </g>
        ))}

        <SText x={238} y={300} anchor="middle" size={13} bold>
          작업 완료
        </SText>
        <SLine d="M350 308 H128" dashed head="open" />
        <SText x={238} y={334} anchor="middle" size={13} bold tone="blue">
          다시 사용자 입력 대기
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 04: V1_1 반환값 미검사 문제 */
export function ExceptionHandling04() {
  return (
    <Diagram>
      <div className="ld-flow">
        <Card title="connect()">
          <div className="ld-center ld-red">
            <code>&quot;connectError&quot;</code> 반환
          </div>
        </Card>
        <Down>
          <span className="ld-red">반환값 검사 없음</span>
        </Down>
        <Card title="send(data)">
          <div className="ld-center ld-red">연결 실패인데도 전송 시도</div>
        </Card>
      </div>
    </Diagram>
  );
}

/** 05: V1_2 입력별 실행 결과 */
export function ExceptionHandling05() {
  const cases = [
    {
      title: "hello — 정상 전송",
      badge: "정상",
      badgeClass: "ld-badge-green",
      lines: [
        "전송할 문자: hello",
        "http://example.com 서버 연결 성공",
        "http://example.com 서버에 데이터 전송: hello",
        "http://example.com 서버 연결 해제",
      ],
      note: "connect(), send(), disconnect() 모두 실행됩니다.",
    },
    {
      title: "error1 — 연결 실패",
      badge: "연결 오류",
      badgeClass: "ld-badge-red",
      lines: [
        "전송할 문자: error1",
        "http://example.com 서버 연결 실패",
        "[네트워크 오류 발생] 오류 코드: connectError",
      ],
      note: "첫 번째 return이 실행되어 send()와 disconnect()를 건너뜁니다.",
    },
    {
      title: "error2 — 전송 실패",
      badge: "전송 오류",
      badgeClass: "ld-badge-red",
      lines: [
        "전송할 문자: error2",
        "http://example.com 서버 연결 성공",
        "http://example.com 서버에 데이터 전송 실패: error2",
        "[네트워크 오류 발생] 오류 코드: sendError",
      ],
      note: "두 번째 return이 실행되어 disconnect()를 건너뜁니다.",
    },
    {
      title: "exit — 프로그램 종료",
      badge: "종료",
      badgeClass: "",
      lines: ["전송할 문자: exit", "프로그램을 정상 종료합니다."],
      note: "",
    },
  ];
  return (
    <Diagram>
      <Grid cols={2}>
        {cases.map((c) => (
          <Card key={c.title} left>
            <div className="ld-card-head">
              <span>{c.title}</span>
              {c.badgeClass && (
                <span className={`ld-badge ${c.badgeClass}`}>{c.badge}</span>
              )}
            </div>
            <div className="ld-console" style={{ marginTop: 8 }}>
              {c.lines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
            {c.note && <p className="ld-note">{c.note}</p>}
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}

/** 06: V1_2 입력별 메서드 실행 여부 표 */
export function ExceptionHandling06() {
  const rows: { method: string; states: ("성공" | "실패" | "미실행")[] }[] = [
    { method: "connect()", states: ["성공", "실패", "성공"] },
    { method: "send()", states: ["성공", "미실행", "실패"] },
    { method: "disconnect()", states: ["성공", "미실행", "미실행"] },
  ];
  const stateTone = (s: "성공" | "실패" | "미실행") => {
    if (s === "성공") return "ld-green";
    if (s === "실패") return "ld-red";
    return "ld-muted";
  };
  return (
    <Diagram note="error1과 error2에서는 중간 return 때문에 disconnect()가 호출되지 않습니다.">
      <Grid cols={4} keep>
        {["메서드", "hello", "error1", "error2"].map((head) => (
          <div key={head} className="ld-card-title">
            {head}
          </div>
        ))}
        {rows.map((row) => (
          <Fragment key={row.method}>
            <div className="ld-cell">
              <strong>
                <code>{row.method}</code>
              </strong>
            </div>
            {row.states.map((st, idx) => (
              <div key={`${row.method}-${idx}`} className="ld-cell">
                <strong className={stateTone(st)}>{st}</strong>
              </div>
            ))}
          </Fragment>
        ))}
      </Grid>
    </Diagram>
  );
}

/** 07: 반환 값 처리 vs 자바 예외 처리 비교 */
export function ExceptionHandling07() {
  const leftCode: { text: string; cls?: string }[] = [
    { text: "result = connect();", cls: "ld-green" },
    { text: "if (isError(result)) {", cls: "ld-red" },
    { text: "  log(result); disconnect(); return;", cls: "ld-red" },
    { text: "}", cls: "ld-red" },
    { text: "result = send(data);", cls: "ld-green" },
    { text: "if (isError(result)) {", cls: "ld-red" },
    { text: "  log(result); disconnect(); return;", cls: "ld-red" },
    { text: "}", cls: "ld-red" },
    { text: "disconnect();", cls: "ld-green" },
  ];
  const rightCode: { text: string; cls?: string }[] = [
    { text: "try {" },
    { text: "  connect();", cls: "ld-green" },
    { text: "  send(data);", cls: "ld-green" },
    { text: "} catch (Exception e) {" },
    { text: "  log(e);", cls: "ld-red" },
    { text: "} finally {" },
    { text: "  disconnect();", cls: "ld-amber" },
    { text: "}" },
  ];
  return (
    <Diagram note="초록: 정상 흐름 · 빨강: 오류 흐름 · 노랑: 자원 정리">
      <Grid cols={2}>
        <Card
          title="반환 값으로 처리"
          foot="정상 흐름과 오류 흐름이 섞여 있음"
          left
        >
          <div className="ld-box">
            <Lines
              items={leftCode.map((l, i) => (
                <code key={`l-${i}`} className={l.cls}>
                  {l.text}
                </code>
              ))}
            />
          </div>
        </Card>
        <Card
          title="자바 예외 처리"
          tone="green"
          foot="정상 실행 · 오류 처리 · 자원 정리 분리"
          left
        >
          <div className="ld-box">
            <Lines
              items={rightCode.map((l, i) => (
                <code key={`r-${i}`} className={l.cls}>
                  {l.text}
                </code>
              ))}
            />
          </div>
        </Card>
      </Grid>
    </Diagram>
  );
}

/** 08: 예외 객체 인스턴스 구조 */
export function ExceptionHandling08() {
  return (
    <Diagram note="Throwable에서 상속받은 정보와 기능">
      <div className="ld-narrow">
        <div className="ld-box ld-center">
          <code>throw new MyCheckedException(&quot;ex&quot;);</code>
        </div>
        <Down blue>인스턴스 생성 후 던짐</Down>
        <Card title="MyCheckedException 인스턴스" tone="blue" rule left>
          <Lines
            box
            items={[
              <code key="m">detailMessage = &quot;ex&quot;</code>,
              <code key="s">stackTrace = [...]</code>,
              <code key="c">cause = null</code>,
            ]}
          />
          <Lines
            box
            items={[
              <code key="gm">getMessage()</code>,
              <code key="ps">printStackTrace()</code>,
              <code key="gc">getCause()</code>,
            ]}
          />
        </Card>
      </div>
    </Diagram>
  );
}

/** 09: 자바 예외 계층도 */
export function ExceptionHandling09() {
  return (
    <Diagram note="주황: 체크 예외 · 초록: 런타임(언체크) 예외 · 빨강: Error · 화살표(△): 부모 클래스 상속">
      <Svg width={720} height={426}>
        <SCard
          x={280}
          y={12}
          w={160}
          h={44}
          lines={[{ text: "Object", size: 17, bold: true }]}
          top={29}
        />
        <SLine d="M360 80 V58" head="tri" />
        <SCard
          x={280}
          y={80}
          w={160}
          h={44}
          lines={[{ text: "Throwable", size: 17, bold: true }]}
          top={29}
        />

        {/* Checked exception group */}
        <SBox x={14} y={154} w={258} h={196} r={12} tone="amber" dashed />
        <SCard
          x={62}
          y={170}
          w={162}
          h={46}
          tone="amber"
          lines={[{ text: "Exception", size: 17, bold: true }]}
          top={30}
        />
        <SCard
          x={24}
          y={264}
          w={116}
          h={44}
          tone="amber"
          lines={[{ text: "SQLException", size: 13, bold: true }]}
          top={28}
        />
        <SCard
          x={148}
          y={264}
          w={112}
          h={44}
          tone="amber"
          lines={[{ text: "IOException", size: 13, bold: true }]}
          top={28}
        />
        <SText x={143} y={334} anchor="middle" size={14} bold tone="amber">
          체크 예외
        </SText>

        {/* Unchecked / RuntimeException group */}
        <SBox x={286} y={226} w={256} h={188} r={12} tone="green" dashed />
        <SCard
          x={326}
          y={242}
          w={176}
          h={46}
          tone="green"
          lines={[{ text: "RuntimeException", size: 16, bold: true }]}
          top={30}
        />
        <SCard
          x={296}
          y={324}
          w={114}
          h={52}
          tone="green"
          lines={[
            { text: "NullPointer", size: 12, bold: true },
            { text: "Exception", size: 12, bold: true },
          ]}
          top={23}
          gap={18}
        />
        <SCard
          x={420}
          y={324}
          w={114}
          h={52}
          tone="green"
          lines={[
            { text: "IllegalArgument", size: 12, bold: true },
            { text: "Exception", size: 12, bold: true },
          ]}
          top={23}
          gap={18}
        />
        <SText x={414} y={400} anchor="middle" size={13} bold tone="green">
          언체크 예외 · 런타임 예외
        </SText>

        {/* Error branch */}
        <SCard
          x={558}
          y={170}
          w={148}
          h={46}
          tone="red"
          lines={[{ text: "Error", size: 17, bold: true }]}
          top={30}
        />
        <SCard
          x={558}
          y={264}
          w={148}
          h={44}
          tone="red"
          lines={[{ text: "OutOfMemoryError", size: 13, bold: true }]}
          top={28}
        />
        <SText x={632} y={332} anchor="middle" size={13} bold tone="red">
          심각한 시스템 오류
        </SText>

        {/* Inheritance arrows */}
        <SLine d="M188 170 L312 126" head="tri" />
        <SLine d="M598 170 L408 126" head="tri" />
        <SLine d="M82 264 L126 218" head="tri" />
        <SLine d="M204 264 L162 218" head="tri" />
        <SLine d="M348 242 L226 198" head="tri" />
        <SLine d="M353 324 L394 290" head="tri" />
        <SLine d="M477 324 L434 290" head="tri" />
        <SLine d="M632 264 V218" head="tri" />
      </Svg>
    </Diagram>
  );
}

/** 10: Exception vs Error 비교 */
export function ExceptionHandling10() {
  return (
    <Diagram>
      <Grid cols={2}>
        <Card
          title="Exception"
          sub="파일을 찾을 수 없음"
          tone="amber"
          rule
          left
          foot={<span className="ld-green">복구 가능한 경우가 있음</span>}
        >
          <div className="ld-lines-bold">대응 방법</div>
          <Lines
            items={[
              "• 다른 파일 사용",
              "• 사용자에게 안내",
              "• 기본값으로 대체",
            ]}
          />
        </Card>
        <Card
          title="Error"
          sub="JVM 메모리 부족"
          rule
          left
          foot={<span className="ld-red">정상적인 복구가 어려움</span>}
        >
          <div className="ld-lines-bold">발생 가능한 문제</div>
          <Lines
            items={[
              "• 객체 생성 실패",
              "• 추가 작업 실패",
              "• 오류 처리 자체도 실패",
            ]}
          />
        </Card>
      </Grid>
    </Diagram>
  );
}

/** 11: 체크 예외 vs 언체크 예외 */
export function ExceptionHandling11() {
  return (
    <Diagram>
      <Grid cols={2}>
        <Card
          title="체크 예외"
          sub="Checked Exception"
          tone="amber"
          rule
          left
          foot={<code>예: IOException</code>}
        >
          <div className="ld-lines-bold ld-amber">컴파일러가 검사</div>
          <div>잡거나 던지도록 선언해야 컴파일됩니다.</div>
        </Card>
        <Card
          title="언체크 예외"
          sub="Unchecked Exception"
          tone="green"
          rule
          left
          foot={<code>예: NullPointerException</code>}
        >
          <div className="ld-lines-bold ld-green">컴파일러가 강제하지 않음</div>
          <div>명시적으로 처리하지 않아도 컴파일됩니다.</div>
        </Card>
      </Grid>
    </Diagram>
  );
}

/** 12: 예외를 처리하는 경우 */
export function ExceptionHandling12() {
  return (
    <PropagationDiagram
      caught
      summary="Service에서 예외 전파 중단 → Main 정상 실행"
    />
  );
}

/** 13: 예외를 던지는 경우 */
export function ExceptionHandling13() {
  return (
    <PropagationDiagram
      caught={false}
      summary="Service에서 처리하지 않음 → Main까지 예외 전파"
    />
  );
}

/** 14: 예외 객체가 메시지를 저장하는 구조 */
export function ExceptionHandling14() {
  return (
    <Diagram title="예외 객체가 메시지를 저장하는 구조">
      <TonedStepList
        steps={[
          { title: 'new MyCheckedException("ex")' },
          { title: 'super("ex")', sub: "부모 생성자로 전달" },
          {
            title: 'Throwable.detailMessage = "ex"',
            sub: "오류 메시지 보관",
          },
          { title: 'e.getMessage() → "ex"', tone: "green" },
        ]}
      />
    </Diagram>
  );
}

/** 15: throws vs throw 비교 */
export function ExceptionHandling15() {
  return (
    <Diagram>
      <div className="ld-box" style={{ marginBottom: 12 }}>
        <Lines
          items={[
            <code key="sig">
              public void call(){" "}
              <strong className="ld-blue">throws MyCheckedException</strong>{" "}
              {"{"}
            </code>,
            <code key="body" style={{ paddingLeft: 16 }}>
              <strong className="ld-red">
                throw new MyCheckedException(&quot;ex&quot;);
              </strong>
            </code>,
            <code key="end">{"}"}</code>,
          ]}
        />
      </div>
      <Grid cols={2}>
        <Card title="throws" tone="blue" left foot="메서드 선언부">
          <div>이 메서드 밖으로 해당 예외가 전달될 수 있다고 선언합니다.</div>
        </Card>
        <Card title="throw" left foot="메서드 내부">
          <div className="ld-red">
            실제로 예외 객체를 던지고 정상 실행 흐름을 중단합니다.
          </div>
        </Card>
      </Grid>
    </Diagram>
  );
}

/** 17: V2_1 입력별 예외 전파 결과 */
export function ExceptionHandling17() {
  const cols: {
    input: string;
    steps: { fn: string; state: string; cls: string }[];
    end: string;
    endCls: string;
  }[] = [
    {
      input: "hello",
      steps: [
        { fn: "connect()", state: "성공", cls: "ld-green" },
        { fn: "send()", state: "성공", cls: "ld-green" },
        { fn: "disconnect()", state: "성공", cls: "ld-green" },
      ],
      end: "다시 입력 받기",
      endCls: "ld-green",
    },
    {
      input: "error1",
      steps: [
        { fn: "connect()", state: "예외 발생", cls: "ld-red" },
        { fn: "send()", state: "실행 안 됨", cls: "ld-muted" },
        { fn: "disconnect()", state: "실행 안 됨", cls: "ld-muted" },
      ],
      end: "프로그램 종료",
      endCls: "ld-red",
    },
    {
      input: "error2",
      steps: [
        { fn: "connect()", state: "성공", cls: "ld-green" },
        { fn: "send()", state: "예외 발생", cls: "ld-red" },
        { fn: "disconnect()", state: "실행 안 됨", cls: "ld-muted" },
      ],
      end: "프로그램 종료",
      endCls: "ld-red",
    },
  ];
  return (
    <Diagram>
      <Grid cols={3}>
        {cols.map((col) => (
          <Card key={col.input} title={col.input} rule>
            <div className="ld-flow">
              {col.steps.map((st, idx) => (
                <Fragment key={`${col.input}-${st.fn}`}>
                  {idx > 0 && <Down />}
                  <div className="ld-cell">
                    <small>{st.fn}</small>
                    <strong className={st.cls}>{st.state}</strong>
                  </div>
                </Fragment>
              ))}
              <Down />
              <div className={`ld-center ld-lines-bold ${col.endCls}`}>
                {col.end}
              </div>
            </div>
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}

/** 18: V2_2 분리 전 vs V2_3 분리 후 */
export function ExceptionHandling18() {
  return (
    <Diagram>
      <Grid cols={2}>
        <Card title="V2_2 — 분리 전" foot="정상·예외 흐름이 뒤섞임" left>
          <div className="ld-lines">
            <div className="ld-cell">
              <small>try</small>
              <strong>
                <code>connect()</code>
              </strong>
            </div>
            <div className="ld-region ld-region-missing ld-center">
              <strong>catch — 오류 처리</strong>
            </div>
            <div className="ld-cell">
              <small>try</small>
              <strong>
                <code>send()</code>
              </strong>
            </div>
            <div className="ld-region ld-region-missing ld-center">
              <strong>catch — 오류 처리</strong>
            </div>
            <div className="ld-cell">
              <strong>
                <code>disconnect()</code>
              </strong>
            </div>
          </div>
        </Card>
        <Card title="V2_3 — 분리 후" foot="정상·예외 흐름이 명확히 분리됨" left>
          <Card title="try — 정상 흐름" tone="green">
            <Flow
              steps={[
                { title: <code>connect()</code> },
                { title: <code>send()</code> },
                { title: <code>disconnect()</code> },
              ]}
            />
          </Card>
          <Down />
          <div className="ld-region ld-region-missing ld-center">
            <strong>catch — 예외 흐름</strong>
            <div>오류 정보 출력</div>
          </div>
        </Card>
      </Grid>
    </Diagram>
  );
}

/** 19: V2_5 try-catch-finally 실행 흐름 */
export function ExceptionHandling19() {
  const branches = [
    { title: "정상 실행", action: "catch 생략", cls: "ld-green" },
    { title: "잡히는 예외", action: "catch 처리", cls: "ld-red" },
    { title: "못 잡는 예외", action: "예외 전파 예정", cls: "ld-amber" },
  ];
  return (
    <Diagram note="처리되지 않은 예외는 finally 실행을 마친 후 호출자에게 전파됩니다.">
      <div className="ld-flow">
        <Card title="try" sub="connect() → send()" />
        <Down />
        <Grid cols={3}>
          {branches.map((b) => (
            <div key={b.title} className="ld-flow">
              <div className="ld-cell">
                <strong className={b.cls}>{b.title}</strong>
              </div>
              <Down />
              <div className="ld-cell">
                <strong>{b.action}</strong>
              </div>
            </div>
          ))}
        </Grid>
        <Down />
        <Card title="finally" sub="세 가지 경우 모두 실행" tone="green">
          <div className="ld-center ld-lines-bold">
            <code>client.disconnect()</code>
          </div>
        </Card>
      </div>
    </Diagram>
  );
}

/** 20: V3 체크 예외 계층 구조 */
export function ExceptionHandling20() {
  return (
    <NetworkHierarchyDiagram
      rootName="Exception"
      rootSub="체크 예외의 기반 클래스"
      parentName="NetworkClientExceptionV3"
      parentSub="모든 네트워크 클라이언트 예외의 부모"
      connectLines={[
        { text: "ConnectExceptionV3", size: 17, bold: true, tone: "amber" },
        { text: "연결 실패", size: 13, muted: true },
        { text: "address · getAddress()", size: 13, mono: true },
      ]}
      sendLines={[
        { text: "SendExceptionV3", size: 17, bold: true, tone: "purple" },
        { text: "전송 실패", size: 13, muted: true },
        { text: "sendData · getSendData()", size: 13, mono: true },
      ]}
      note="두 자식 예외는 공통 부모를 상속받으면서 각각의 오류 상황에 필요한 정보와 기능을 가집니다."
    />
  );
}

/** 21: V3_2 예외 계층 활용 단계 */
export function ExceptionHandling21() {
  return (
    <Diagram>
      <TonedStepList
        steps={[
          { title: "발생한 예외", sub: "어떤 타입의 예외인가?" },
          {
            title: "1. ConnectExceptionV3",
            sub: "중요한 연결 오류이므로 서버 주소까지 확인합니다.",
            tone: "amber",
            badge: "개별 처리",
          },
          {
            title: "2. NetworkClientExceptionV3",
            sub: "그 밖의 네트워크 관련 예외는 하나로 묶어 처리합니다.",
            tone: "blue",
            badge: "공통 처리",
          },
          {
            title: "3. Exception",
            sub: "그 외 예외까지 처리하는 마지막 단계입니다.",
          },
        ]}
      />
    </Diagram>
  );
}

/** 23: catch 작성 순서 비교 (올바른 순서 vs 잘못된 순서) */
export function ExceptionHandling23() {
  const renderOrder = (items: string[], isError: boolean) => (
    <div className="ld-flow">
      {items.map((item, idx) => (
        <Fragment key={item}>
          {idx > 0 && (
            <Down>{isError && <span className="ld-red">도달 불가</span>}</Down>
          )}
          <div className="ld-cell">
            <strong>
              {idx + 1}. <code>{item}</code>
            </strong>
          </div>
        </Fragment>
      ))}
    </div>
  );
  return (
    <Diagram>
      <Grid cols={2}>
        <Card title="올바른 순서" tone="green" foot="자식 → 부모 순서" left>
          {renderOrder(
            ["ConnectExceptionV3", "NetworkClientExceptionV3", "Exception"],
            false,
          )}
        </Card>
        <Card title="잘못된 순서" foot="부모가 모든 자식을 먼저 잡음" left>
          {renderOrder(
            ["Exception", "ConnectExceptionV3", "NetworkClientExceptionV3"],
            true,
          )}
        </Card>
      </Grid>
    </Diagram>
  );
}

/** 24: 체크 예외 실무 시나리오 */
export function ExceptionHandling24() {
  return <LayeredPropagationDiagram checked />;
}

/** 25: 언체크 예외 실무 시나리오 */
export function ExceptionHandling25() {
  return <LayeredPropagationDiagram checked={false} />;
}

/** 26: V4 언체크 예외 계층 구조 */
export function ExceptionHandling26() {
  return (
    <NetworkHierarchyDiagram
      rootName="RuntimeException"
      parentName="NetworkClientExceptionV4"
      parentSub="공통 네트워크 예외"
      connectLines={[
        { text: "ConnectExceptionV4", size: 17, bold: true, tone: "amber" },
        { text: "String address", size: 14, mono: true },
      ]}
      sendLines={[
        { text: "SendExceptionV4", size: 17, bold: true, tone: "purple" },
        { text: "String sendData", size: 14, mono: true },
      ]}
      note="부모가 RuntimeException을 상속하므로 두 자식도 언체크 예외입니다."
    />
  );
}

/** 27: AutoCloseable 인터페이스와 자원별 정리 */
export function ExceptionHandling27() {
  const resources = [
    { name: "네트워크", action: "연결 해제" },
    { name: "파일", action: "파일 닫기" },
    { name: "DB 연결", action: "연결 반납" },
  ];
  return (
    <Diagram note="각 자원은 자신에게 필요한 정리 동작을 close()에 구현합니다.">
      <div className="ld-flow">
        <Card title="AutoCloseable" sub={<code>close()</code>} tone="blue" />
        <Down />
        <Grid cols={3}>
          {resources.map((r) => (
            <Card key={r.name} title={r.name} sub={r.action} />
          ))}
        </Grid>
      </div>
    </Diagram>
  );
}

/** 28: try-catch-finally vs try-with-resources 자원 정리 시점 비교 */
export function ExceptionHandling28() {
  return (
    <Diagram note="try-with-resources는 catch보다 먼저 자원을 정리합니다.">
      <Grid cols={2}>
        <Card title="try-catch-finally" rule>
          <TonedStepList
            compact
            steps={[
              { title: "try", sub: "작업 중 예외 발생", tone: "red" },
              { title: "catch", sub: "예외 처리", tone: "amber" },
              { title: "finally", sub: "직접 자원 해제", tone: "green" },
            ]}
          />
        </Card>
        <Card title="try-with-resources" rule>
          <TonedStepList
            compact
            steps={[
              {
                title: "try (resource)",
                sub: "작업 중 예외 발생",
                tone: "red",
              },
              { title: "close()", sub: "자동 자원 해제", tone: "green" },
              { title: "catch", sub: "예외 처리", tone: "amber" },
              { title: "finally", sub: "추가 정리 (선택)" },
            ]}
          />
        </Card>
      </Grid>
    </Diagram>
  );
}

/** 29: V0~V5 전체 개선 흐름 정리 */
export function ExceptionHandling29() {
  const stages: { ver: string; desc: string; tone?: SvgTone }[] = [
    { ver: "V0 ~ V1", desc: "반환 값 기반 오류 처리" },
    { ver: "V2", desc: "정상 흐름과 예외 흐름 분리 · 자원 정리", tone: "blue" },
    { ver: "V3", desc: "예외 계층화 및 다형성 활용", tone: "purple" },
    { ver: "V4", desc: "언체크 예외 및 공통 예외 처리", tone: "amber" },
    { ver: "V5", desc: "자원 해제 자동화", tone: "green" },
  ];
  return (
    <Diagram>
      <TonedStepList
        steps={stages.map((s) => ({
          title: `${s.ver} — ${s.desc}`,
          tone: s.tone,
        }))}
      />
    </Diagram>
  );
}
