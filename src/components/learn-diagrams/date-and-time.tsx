import { Fragment, type ReactNode } from "react";
import {
  Card,
  Diagram,
  Down,
  Fork,
  Grid,
  Lines,
  SBox,
  SCard,
  SLine,
  SText,
  Svg,
} from "./parts";

type DetailSection = {
  heading: string;
  body: string[];
  code?: string[];
};

type PlacedSection = DetailSection & {
  startY: number;
  codeStartY: number;
};

function placeSections(sections: DetailSection[]): PlacedSection[] {
  const placed: PlacedSection[] = [];
  let cursorY = 30;
  for (const sec of sections) {
    const startY = cursorY;
    cursorY += 24 + sec.body.length * 20;
    const codeStartY = cursorY + 4;
    if (sec.code?.length) {
      cursorY += 8 + sec.code.length * 20;
    }
    cursorY += 16;
    placed.push({ ...sec, startY, codeStartY });
  }
  return placed;
}

/** Shared layout for the four core java.time interface overview diagrams (07, 08, 10, 11). */
function InterfaceOverview({
  title,
  svgHeight,
  uml,
  sections,
  examples,
}: {
  title: string;
  svgHeight: number;
  uml: ReactNode;
  sections: DetailSection[];
  examples: string[];
}) {
  const placedSections = placeSections(sections);

  return (
    <Diagram title={title}>
      <Svg width={720} height={svgHeight}>
        {uml}
        <SLine d={`M384 12 V${svgHeight - 12}`} />
        {placedSections.map((sec) => (
          <g key={sec.heading}>
            <SText x={402} y={sec.startY} size={15} bold>
              {sec.heading}
            </SText>
            {sec.body.map((line, i) => (
              <SText
                key={`${sec.heading}-b-${i}`}
                x={402}
                y={sec.startY + 22 + i * 20}
                size={13.5}
                muted
              >
                {line}
              </SText>
            ))}
            {sec.code?.map((line, i) => (
              <SText
                key={`${sec.heading}-c-${i}`}
                x={402}
                y={sec.codeStartY + i * 20}
                size={12.5}
                mono
                muted
              >
                {line}
              </SText>
            ))}
          </g>
        ))}
      </Svg>
      <div className="ld-box">
        <Lines
          items={examples.map((ex) => (
            <code key={ex}>{ex}</code>
          ))}
        />
      </div>
    </Diagram>
  );
}

/** Shared layout for DateAndTime03 and DateAndTime04: two cards combined into one. */
function CombineCards({
  left,
  right,
  arrowLabel,
  combined,
}: {
  left: ReactNode;
  right: ReactNode;
  arrowLabel: string;
  combined: ReactNode;
}) {
  return (
    <Diagram>
      <Grid cols={2} keep>
        {left}
        {right}
      </Grid>
      <Down>{arrowLabel}</Down>
      {combined}
    </Diagram>
  );
}

/** Evolution of Java date/time APIs from java.util.Date to java.time. */
export function DateAndTime01() {
  const stages = [
    {
      era: "JDK 1.0 · 1996년",
      name: "java.util.Date",
      summary: "날짜와 시간 표현",
      detail: "문제: 시간대 처리 부족, 불편한 날짜 연산, 가변 객체",
      highlight: false,
    },
    {
      era: "JDK 1.1 · 1997년",
      name: "java.util.Calendar",
      summary: "날짜 연산과 시간대 처리 개선",
      detail: "문제: 사용법이 복잡하고 여전히 가변 객체",
      highlight: false,
    },
    {
      era: "외부 오픈소스 라이브러리",
      name: "Joda-Time",
      summary: "사용성, 불변성, 날짜 연산 개선",
      detail: "문제: 자바 표준 라이브러리가 아님",
      highlight: false,
    },
    {
      era: "Java 8 · 2014년",
      name: "java.time",
      summary: "Joda-Time의 장점을 반영한 자바 표준 API",
      detail: "불변 객체 · 직관적인 API · 시간대 처리 · 스레드 안전성",
      highlight: true,
    },
  ];

  return (
    <Diagram>
      {stages.map((stage, idx) => (
        <Fragment key={stage.name}>
          {idx > 0 && <Down />}
          <Card left tone={stage.highlight ? "green" : "plain"}>
            <div className="ld-muted">{stage.era}</div>
            <strong>{stage.name}</strong>
            <div>{stage.summary}</div>
            <div className={stage.highlight ? "ld-green" : "ld-muted"}>
              {stage.detail}
            </div>
          </Card>
        </Fragment>
      ))}
    </Diagram>
  );
}

/** Overview of java.time split into points in time vs amounts of time. */
export function DateAndTime02() {
  const instants = [
    { name: "LocalDate", desc: "날짜" },
    { name: "LocalTime", desc: "시간" },
    { name: "LocalDateTime", desc: "날짜 + 시간" },
    { name: "ZonedDateTime", desc: "날짜 + 시간 + 시간대" },
    { name: "OffsetDateTime", desc: "날짜 + 시간 + 오프셋" },
    { name: "Instant", desc: "절대적인 시점" },
  ];
  const amounts = [
    { name: "Period", desc: "년, 월, 일" },
    { name: "Duration", desc: "초, 나노초 기반" },
  ];

  return (
    <Diagram>
      <Card title="java.time" />
      <Fork label="" />
      <Grid cols={2}>
        <Card title="특정 시점" left>
          <div className="ld-muted">언제인가?</div>
          {instants.map((item) => (
            <div key={item.name} className="ld-region">
              <strong>{item.name}</strong>
              <span className="ld-muted">{item.desc}</span>
            </div>
          ))}
        </Card>
        <Card title="시간의 간격" left>
          <div className="ld-muted">얼마 동안인가?</div>
          {amounts.map((item) => (
            <div key={item.name} className="ld-region">
              <strong>{item.name}</strong>
              <span className="ld-muted">{item.desc}</span>
            </div>
          ))}
        </Card>
      </Grid>
    </Diagram>
  );
}

/** LocalDate + LocalTime combined into LocalDateTime. */
export function DateAndTime03() {
  return (
    <CombineCards
      left={
        <Card title="LocalDate" foot="년 · 월 · 일">
          <div className="ld-cell ld-cell-big">
            <strong className="ld-blue">2026-12-07</strong>
          </div>
        </Card>
      }
      right={
        <Card title="LocalTime" foot="시 · 분 · 초">
          <div className="ld-cell ld-cell-big">
            <strong className="ld-green">16:30:00</strong>
          </div>
        </Card>
      }
      arrowLabel="두 객체를 결합"
      combined={
        <Card title="LocalDateTime" foot="날짜 + 시간 (타임존 없음)">
          <div className="ld-cell ld-cell-big">
            <strong>
              <span className="ld-blue">2026-12-07</span>T
              <span className="ld-green">16:30:00</span>
            </strong>
          </div>
        </Card>
      }
    />
  );
}

/** LocalDateTime + ZoneId combined into ZonedDateTime. */
export function DateAndTime04() {
  return (
    <CombineCards
      left={
        <Card
          title="LocalDateTime"
          sub="2026-12-07"
          foot="현지 시계의 날짜와 시간"
        >
          <div className="ld-cell ld-cell-big">
            <strong className="ld-blue">21:00</strong>
          </div>
        </Card>
      }
      right={
        <Card title="ZoneId" sub="UTC+09:00" foot="지역의 시간대 규칙">
          <div className="ld-cell ld-cell-big">
            <strong className="ld-amber">Asia/Seoul</strong>
          </div>
        </Card>
      }
      arrowLabel="결합"
      combined={
        <Card title="ZonedDateTime">
          <div className="ld-cell">
            <strong>
              <span className="ld-blue">2026-12-07T21:00</span>
              <span className="ld-green">+09:00</span>
              <span className="ld-amber">[Asia/Seoul]</span>
            </strong>
          </div>
        </Card>
      }
    />
  );
}

/** Conversion flow: LocalDateTime -> ZonedDateTime -> Instant. */
export function DateAndTime05() {
  const steps = [
    {
      label: "현지 달력과 시계의 값",
      type: "LocalDateTime",
      value: "2026-12-07T21:00",
      arrow: "atZone(Asia/Seoul)",
      blue: false,
    },
    {
      label: "시간대 정보 추가",
      type: "ZonedDateTime",
      value: "2026-12-07T21:00+09:00[Asia/Seoul]",
      arrow: "toInstant()",
      blue: false,
    },
    {
      label: "UTC 기준의 절대적인 시점",
      type: "Instant",
      value: "2026-12-07T12:00:00Z",
      arrow: null,
      blue: true,
    },
  ];

  return (
    <Diagram>
      {steps.map((step) => (
        <Fragment key={step.type}>
          <Card title={step.type} sub={step.label}>
            <div className="ld-cell">
              <strong className={step.blue ? "ld-blue" : undefined}>
                {step.value}
              </strong>
            </div>
          </Card>
          {step.arrow && <Down>{step.arrow}</Down>}
        </Fragment>
      ))}
    </Diagram>
  );
}

/** Timeline contrasting points in time (12:00, 15:00) with duration (3 hours). */
export function DateAndTime06() {
  return (
    <Diagram>
      <Svg width={720} height={292}>
        <SText x={110} y={40} anchor="middle" size={19} bold>
          시작 시점
        </SText>
        <SText x={610} y={40} anchor="middle" size={19} bold>
          종료 시점
        </SText>

        <SBox x={110} y={84} w={500} h={24} r={4} tone="green" />
        <SLine d="M56 96 H664" />
        <circle className="ld-m ld-m-open ld-m-blue" cx={110} cy={96} r={12} />
        <circle className="ld-m ld-m-open ld-m-blue" cx={610} cy={96} r={12} />

        <SText x={110} y={144} anchor="middle" size={18} bold>
          12:00
        </SText>
        <SText x={610} y={144} anchor="middle" size={18} bold>
          15:00
        </SText>

        <SLine d="M110 166 V188 H610 V166" tone="green" bold />
        <SText x={360} y={222} anchor="middle" size={19} bold tone="green">
          시간의 간격: 3시간
        </SText>

        <SText x={56} y={260} size={14} bold>
          특정 시점
        </SText>
        <SText x={56} y={280} size={13} muted>
          LocalDateTime, Instant 등
        </SText>

        <SText x={390} y={260} size={14} bold>
          시간의 간격
        </SText>
        <SText x={390} y={280} size={13} muted>
          Period, Duration
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 01. Point-in-time interfaces: TemporalAccessor -> Temporal -> implementations. */
export function DateAndTime07() {
  const impls = [
    { name: "LocalDateTime", x: 10 },
    { name: "ZonedDateTime", x: 132 },
    { name: "Instant", x: 254 },
  ];

  return (
    <InterfaceOverview
      title="01. 특정 시점의 시간 — 언제인가?"
      svgHeight={296}
      uml={
        <g>
          <SCard
            x={94}
            y={14}
            w={190}
            h={62}
            r={8}
            top={24}
            gap={24}
            lines={[
              { text: "«interface»", size: 12, muted: true },
              { text: "TemporalAccessor", size: 15, bold: true },
            ]}
          />
          <SLine d="M189 124 V78" head="tri" />
          <SText x={200} y={107} size={12} muted>
            extends
          </SText>

          <SCard
            x={94}
            y={124}
            w={190}
            h={62}
            r={8}
            top={24}
            gap={24}
            lines={[
              { text: "«interface»", size: 12, muted: true },
              { text: "Temporal", size: 15, bold: true },
            ]}
          />
          <SLine d="M66 236 V214 H310 V236" dashed />
          <SLine d="M189 236 V188" dashed head="tri" />
          <SText x={200} y={208} size={12} muted>
            implements
          </SText>

          {impls.map((impl) => (
            <SCard
              key={impl.name}
              x={impl.x}
              y={236}
              w={112}
              h={44}
              r={8}
              top={27}
              lines={[{ text: impl.name, size: 12.5, bold: true }]}
            />
          ))}
        </g>
      }
      sections={[
        {
          heading: "TemporalAccessor",
          body: ["날짜와 시간 정보를 조회하는 기본 인터페이스입니다."],
          code: ["get(), getLong()"],
        },
        {
          heading: "Temporal",
          body: [
            "조회 기능을 상속받고 날짜와 시간을 더하거나",
            "빼는 기능을 추가합니다.",
          ],
          code: ["plus(), minus(), with()"],
        },
        {
          heading: "구현 클래스",
          body: [
            "실제 날짜 및 시간 데이터를 관리합니다.",
            "LocalDate, LocalTime, OffsetDateTime 등 포함",
          ],
        },
      ]}
      examples={[
        "dt.get(ChronoField.YEAR); → 연도 조회",
        "dt.plusDays(3); → 3일 뒤의 새 객체 반환",
      ]}
    />
  );
}

/** 02. Amount-of-time interface: TemporalAmount -> Period, Duration. */
export function DateAndTime08() {
  const impls = [
    { name: "Period", x: 24 },
    { name: "Duration", x: 206 },
  ];

  return (
    <InterfaceOverview
      title="02. 시간의 간격 — 얼마만큼인가?"
      svgHeight={240}
      uml={
        <g>
          <SCard
            x={94}
            y={28}
            w={190}
            h={64}
            r={8}
            top={25}
            gap={24}
            lines={[
              { text: "«interface»", size: 12, muted: true },
              { text: "TemporalAmount", size: 15, bold: true },
            ]}
          />
          <SLine d="M98 164 V134 H280 V164" dashed />
          <SLine d="M189 134 V94" dashed head="tri" />
          <SText x={200} y={120} size={12} muted>
            implements
          </SText>

          {impls.map((impl) => (
            <SCard
              key={impl.name}
              x={impl.x}
              y={164}
              w={148}
              h={48}
              r={8}
              top={29}
              lines={[{ text: impl.name, size: 15, bold: true }]}
            />
          ))}
        </g>
      }
      sections={[
        {
          heading: "TemporalAmount",
          body: ["날짜와 시간에 더하거나 뺄 수 있는 시간의 양입니다."],
        },
        {
          heading: "Period",
          body: ["달력 기준 기간. 년·월·일을 관리합니다.", "예: 3개월 10일"],
        },
        {
          heading: "Duration",
          body: ["초와 나노초 기반의 시간 간격입니다.", "예: 2시간 30분"],
        },
      ]}
      examples={[
        "dt.plus(Period.ofDays(10)); → 10일 더하기",
        "dt.plus(Duration.ofHours(3)); → 3시간 더하기",
      ]}
    />
  );
}

/** ChronoField (components of a date/time) vs ChronoUnit (units for arithmetic). */
export function DateAndTime09() {
  const fields = [
    { value: "2026", label: "YEAR", col: 0, row: 0 },
    { value: "12", label: "MONTH_OF_YEAR", col: 1, row: 0 },
    { value: "07", label: "DAY_OF_MONTH", col: 2, row: 0 },
    { value: "16", label: "HOUR_OF_DAY", col: 0, row: 1 },
    { value: "30", label: "MINUTE_OF_HOUR", col: 1, row: 1 },
    { value: "45", label: "SECOND_OF_MINUTE", col: 2, row: 1 },
  ];
  const units = [
    "YEARS",
    "MONTHS",
    "WEEKS",
    "DAYS",
    "HOURS",
    "MINUTES",
    "SECONDS",
  ];

  return (
    <Diagram>
      <Svg width={720} height={316}>
        <SText x={16} y={24} size={14} muted>
          ChronoField — 날짜와 시간을 구성하는 항목
        </SText>
        {fields.map((f) => (
          <SCard
            key={f.label}
            x={16 + f.col * 234}
            y={40 + f.row * 86}
            w={220}
            h={74}
            r={10}
            top={34}
            gap={24}
            lines={[
              { text: f.value, size: 24, bold: true, tone: "blue" },
              { text: f.label, size: 12, mono: true, muted: true },
            ]}
          />
        ))}

        <SLine d="M16 224 H704" dashed />

        <SText x={16} y={252} size={14} muted>
          ChronoUnit — 날짜와 시간을 계산하는 단위
        </SText>
        {units.map((unit, i) => (
          <SCard
            key={unit}
            x={16 + i * 99}
            y={266}
            w={92}
            h={38}
            r={8}
            tone="green"
            top={24}
            lines={[{ text: unit, size: 12.5, bold: true, tone: "green" }]}
          />
        ))}
      </Svg>
    </Diagram>
  );
}

/** Two-box UML for an interface implemented by an enum (DateAndTime10, DateAndTime11). */
function EnumImplementsUml({
  iface,
  enumName,
}: {
  iface: string;
  enumName: string;
}) {
  return (
    <g>
      <SCard
        x={84}
        y={22}
        w={210}
        h={64}
        r={8}
        top={25}
        gap={24}
        lines={[
          { text: "«interface»", size: 12, muted: true },
          { text: iface, size: 15, bold: true },
        ]}
      />
      <SLine d="M189 144 V88" dashed head="tri" />
      <SText x={200} y={120} size={12} muted>
        implements
      </SText>
      <SCard
        x={84}
        y={144}
        w={210}
        h={64}
        r={8}
        top={25}
        gap={24}
        lines={[
          { text: "«enum»", size: 12, muted: true },
          { text: enumName, size: 15, bold: true },
        ]}
      />
    </g>
  );
}

/** 03. Unit interface: TemporalUnit <- ChronoUnit. */
export function DateAndTime10() {
  return (
    <InterfaceOverview
      title="03. 시간의 단위 — 어떤 단위로 계산할까?"
      svgHeight={224}
      uml={<EnumImplementsUml iface="TemporalUnit" enumName="ChronoUnit" />}
      sections={[
        {
          heading: "TemporalUnit",
          body: ["시간을 계산하거나 측정하는 단위의 공통 인터페이스입니다."],
        },
        {
          heading: "ChronoUnit",
          body: ["자주 사용하는 시간 단위를 정의한 열거형입니다."],
          code: ["YEARS · MONTHS · DAYS", "HOURS · MINUTES · SECONDS"],
        },
      ]}
      examples={[
        "dt.plus(3, ChronoUnit.HOURS); → 3시간 더하기",
        "ChronoUnit.DAYS.between(start, end); → 일 단위 차이",
      ]}
    />
  );
}

/** 04. Field interface: TemporalField <- ChronoField. */
export function DateAndTime11() {
  return (
    <InterfaceOverview
      title="04. 시간의 필드 — 어떤 항목을 다룰까?"
      svgHeight={224}
      uml={<EnumImplementsUml iface="TemporalField" enumName="ChronoField" />}
      sections={[
        {
          heading: "TemporalField",
          body: ["날짜와 시간을 구성하는 특정 항목의 공통 인터페이스입니다."],
        },
        {
          heading: "ChronoField",
          body: ["조회하거나 설정할 항목을 정의한 열거형입니다."],
          code: ["YEAR · MONTH_OF_YEAR", "DAY_OF_MONTH · HOUR_OF_DAY"],
        },
      ]}
      examples={[
        "dt.get(ChronoField.HOUR_OF_DAY); → 시 항목 조회",
        "dt.with(ChronoField.HOUR_OF_DAY, 3); → 3시로 설정",
      ]}
    />
  );
}

/** Parsing (String -> LocalDate) and Formatting (LocalDate -> String) with DateTimeFormatter. */
export function DateAndTime12() {
  return (
    <Diagram>
      <Svg width={720} height={338}>
        <SCard
          x={40}
          y={12}
          w={640}
          h={76}
          r={10}
          top={26}
          gap={32}
          lines={[
            { text: "String", size: 13, muted: true },
            { text: "2026년 12월 07일", size: 22, bold: true },
          ]}
        />

        <SLine d="M210 92 V170" tone="blue" bold head="open" />
        <SText x={228} y={128} size={16} bold tone="blue">
          Parsing
        </SText>
        <SText x={228} y={150} size={14} mono muted>
          parse()
        </SText>

        <SLine d="M510 172 V94" tone="green" bold head="open" />
        <SText x={492} y={128} anchor="end" size={16} bold tone="green">
          Formatting
        </SText>
        <SText x={492} y={150} anchor="end" size={14} mono muted>
          format()
        </SText>

        <SCard
          x={40}
          y={176}
          w={640}
          h={76}
          r={10}
          top={26}
          gap={32}
          lines={[
            { text: "LocalDate 객체", size: 13, muted: true },
            { text: "2026-12-07", size: 22, bold: true, mono: true },
          ]}
        />

        <SCard
          x={40}
          y={266}
          w={640}
          h={60}
          r={10}
          tone="soft"
          top={24}
          gap={24}
          lines={[
            { text: "변환 규칙: DateTimeFormatter", size: 13, muted: true },
            { text: "yyyy년 MM월 dd일", size: 15, bold: true, mono: true },
          ]}
        />
      </Svg>
    </Diagram>
  );
}
