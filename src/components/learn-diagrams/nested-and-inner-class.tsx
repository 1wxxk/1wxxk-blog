import type { ReactNode } from "react";
import {
  Card,
  Diagram,
  Grid,
  Lines,
  SBox,
  SCard,
  SLine,
  SText,
  Svg,
  type SvgTone,
} from "./parts";

/** Compact legend row or column using theme-aware tone dots. */
function Legend({
  items,
  x = 20,
  y,
  vertical = false,
  gap = 22,
  colWidth = 180,
}: {
  items: { tone: SvgTone; label: string }[];
  x?: number;
  y: number;
  vertical?: boolean;
  gap?: number;
  colWidth?: number;
}) {
  return (
    <g>
      {items.map((item, i) => {
        const ix = vertical ? x : x + i * colWidth;
        const iy = vertical ? y + i * gap : y;
        return (
          <g key={item.label}>
            <SBox x={ix} y={iy - 10} w={10} h={10} r={5} tone={item.tone} />
            <SText x={ix + 16} y={iy} size={13} tone={item.tone}>
              {item.label}
            </SText>
          </g>
        );
      })}
    </g>
  );
}

/** Titled container box with optional right-aligned badge (e.g. x001). */
function Panel({
  x,
  y,
  w,
  h,
  title,
  tone,
  dashed = false,
  titleTone,
  titleMono = false,
  right,
  rightTone,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  tone?: "soft" | SvgTone;
  dashed?: boolean;
  titleTone?: SvgTone;
  titleMono?: boolean;
  right?: string;
  rightTone?: SvgTone;
  children?: ReactNode;
}) {
  return (
    <g>
      <SBox x={x} y={y} w={w} h={h} r={10} tone={tone} dashed={dashed} />
      <SText
        x={x + 18}
        y={y + 28}
        size={15}
        bold
        mono={titleMono}
        tone={titleTone}
      >
        {title}
      </SText>
      {right && (
        <SText
          x={x + w - 18}
          y={y + 28}
          anchor="end"
          size={14}
          mono
          bold
          tone={rightTone}
        >
          {right}
        </SText>
      )}
      {children}
    </g>
  );
}

/** Stacked left-aligned text lines inside SVG. */
function TextStack({
  x,
  y,
  gap = 24,
  lines,
}: {
  x: number;
  y: number;
  gap?: number;
  lines: {
    text: string;
    size?: number;
    bold?: boolean;
    muted?: boolean;
    mono?: boolean;
    tone?: SvgTone;
  }[];
}) {
  return (
    <g>
      {lines.map((line, i) => (
        <SText
          key={`${line.text}-${i}`}
          x={x}
          y={y + i * gap}
          size={line.size ?? 14}
          bold={line.bold}
          muted={line.muted}
          mono={line.mono}
          tone={line.tone}
        >
          {line.text}
        </SText>
      ))}
    </g>
  );
}

/** 01: Separate Car & Engine vs nested private Engine inside Car. */
export function NestedAndInnerClass01() {
  return (
    <Diagram>
      <Svg width={720} height={260}>
        <SText x={16} y={24} size={16} bold>
          기존 구조
        </SText>
        <SBox x={16} y={36} w={332} h={184} r={10} />
        <SText x={34} y={62} size={13} muted mono>
          package
        </SText>
        <SCard
          x={34}
          y={76}
          w={296}
          h={56}
          tone="soft"
          top={34}
          lines={[{ text: "Car", size: 18, bold: true, mono: true }]}
        />
        <SCard
          x={34}
          y={146}
          w={296}
          h={56}
          tone="soft"
          top={34}
          lines={[{ text: "Engine", size: 18, bold: true, mono: true }]}
        />
        <SText x={16} y={244} size={14} muted>
          두 클래스가 외부에 노출됨
        </SText>

        <SText x={372} y={24} size={16} bold>
          중첩 클래스 적용
        </SText>
        <SBox x={372} y={36} w={332} h={184} r={10} />
        <SText x={390} y={62} size={13} muted mono>
          package
        </SText>
        <Panel
          x={390}
          y={74}
          w={296}
          h={130}
          title="Car"
          titleMono
          tone="amber"
        >
          <SCard
            x={408}
            y={114}
            w={260}
            h={74}
            tone="amber"
            dashed
            top={30}
            gap={26}
            lines={[
              { text: "private", size: 13, muted: true, mono: true },
              { text: "Engine", size: 18, bold: true, mono: true },
            ]}
          />
        </Panel>
        <SText x={372} y={244} size={14} muted>
          외부에는 Car만 공개
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 02: Classification tree of nested classes (static vs non-static inner). */
export function NestedAndInnerClass02() {
  const innerTypes = [
    { x: 244, title: "내부 클래스", eng: "Inner Class", loc: "클래스 내부" },
    { x: 396, title: "지역 클래스", eng: "Local Class", loc: "코드 블록 내부" },
    {
      x: 548,
      title: "익명 클래스",
      eng: "Anonymous Class",
      loc: "이름 없이 생성",
    },
  ];
  return (
    <Diagram>
      <Svg width={720} height={388}>
        <SCard
          x={230}
          y={12}
          w={260}
          h={68}
          tone="soft"
          top={30}
          gap={24}
          lines={[
            { text: "중첩 클래스", size: 18, bold: true },
            { text: "Nested Class", size: 13, muted: true },
          ]}
        />
        <SLine d="M360 80 V104" />
        <SLine d="M115 130 V104 H467 V130" />

        <SBox x={16} y={130} w={198} h={244} r={12} tone="amber" />
        <SText x={115} y={158} anchor="middle" size={13} mono tone="amber">
          static
        </SText>
        <SText x={115} y={184} anchor="middle" size={17} bold>
          정적 계열
        </SText>
        <SText x={115} y={206} anchor="middle" size={13} muted>
          Static
        </SText>
        <SCard
          x={30}
          y={222}
          w={170}
          h={94}
          tone="soft"
          top={28}
          gap={24}
          lines={[
            { text: "정적 중첩 클래스", size: 15, bold: true },
            { text: "Static Nested Class", size: 12, muted: true },
            { text: "클래스 내부", size: 13 },
          ]}
        />
        <SLine d="M30 332 H200" />
        <SText x={115} y={358} anchor="middle" size={13} muted>
          바깥 인스턴스와 독립
        </SText>

        <SBox x={230} y={130} w={474} h={244} r={12} tone="green" />
        <SText x={467} y={158} anchor="middle" size={13} mono tone="green">
          non-static
        </SText>
        <SText x={467} y={184} anchor="middle" size={17} bold>
          내부 클래스 계열
        </SText>
        <SText x={467} y={206} anchor="middle" size={13} muted>
          Inner Classes
        </SText>
        {innerTypes.map((item) => (
          <SCard
            key={item.title}
            x={item.x}
            y={222}
            w={142}
            h={94}
            tone="soft"
            top={28}
            gap={24}
            lines={[
              { text: item.title, size: 15, bold: true },
              { text: item.eng, size: 12, muted: true },
              { text: item.loc, size: 13 },
            ]}
          />
        ))}
        <SLine d="M244 332 H690" />
        <SText x={467} y={358} anchor="middle" size={13} muted>
          바깥 인스턴스와 연결 가능
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 03: Metaphor comparing Nested (box inside box) vs Inner (heart inside body). */
export function NestedAndInnerClass03() {
  return (
    <Diagram>
      <Svg width={720} height={348}>
        <SBox x={16} y={12} w={332} h={324} r={12} />
        <TextStack
          x={36}
          y={44}
          gap={22}
          lines={[
            { text: "Nested · 중첩", size: 18, bold: true },
            { text: "위치상 안에 있는 관계", size: 13, muted: true },
          ]}
        />
        <SBox x={56} y={88} w={252} h={154} r={12} tone="amber" />
        <SText x={182} y={116} anchor="middle" size={15} bold>
          큰 상자
        </SText>
        <SBox x={116} y={132} w={132} h={92} r={8} tone="amber" />
        <SLine d="M116 154 H248" tone="amber" />
        <SLine d="M182 132 V154" tone="amber" />
        <SText x={182} y={194} anchor="middle" size={15} bold>
          작은 상자
        </SText>
        <TextStack
          x={36}
          y={282}
          gap={24}
          lines={[
            { text: "안에 있지만 독립적입니다.", size: 15, bold: true },
            {
              text: "작은 상자를 꺼내도 그 자체로 존재할 수 있습니다.",
              size: 12,
              muted: true,
            },
          ]}
        />

        <SBox x={372} y={12} w={332} h={324} r={12} />
        <TextStack
          x={392}
          y={44}
          gap={22}
          lines={[
            { text: "Inner · 내부", size: 18, bold: true },
            { text: "특정 대상을 구성하는 관계", size: 13, muted: true },
          ]}
        />
        <circle className="ld-s-box ld-s-box-blue" cx={538} cy={104} r={20} />
        <path
          className="ld-s-box ld-s-box-blue"
          d="M506 130 H570 L592 184 L574 192 L562 158 V244 H544 V196 H532 V244 H514 V158 L502 192 L484 184 Z"
        />
        <path
          className="ld-s-box ld-s-box-red"
          d="M538 176 C538 176 520 164 520 153 C520 146 526 142 532 145 C535 147 537 150 538 152 C539 150 541 147 544 145 C550 142 556 146 556 153 C556 164 538 176 538 176 Z"
        />
        <SLine d="M558 158 H606" tone="red" bold />
        <SText x={614} y={163} size={15} bold>
          심장
        </SText>
        <TextStack
          x={392}
          y={282}
          gap={24}
          lines={[
            { text: "안에 있으면서 소속됩니다.", size: 15, bold: true },
            {
              text: "심장은 특정 사람의 몸을 구성하는 요소입니다.",
              size: 12,
              muted: true,
            },
          ]}
        />
      </Svg>
    </Diagram>
  );
}

/** 04: Package view comparing separate Engine.java vs Engine inside Car.java. */
export function NestedAndInnerClass04() {
  return (
    <Diagram note="Car에서만 사용하는 Engine을 Car 내부에 배치합니다.">
      <Grid cols={2} keep>
        <Card title="nested.inner.ex1" left>
          <div className="ld-box">
            <code>CarMain.java</code>
          </div>
          <div className="ld-box">
            <code>Car.java</code>
          </div>
          <div className="ld-box">
            <code>Engine.java</code>
          </div>
        </Card>
        <Card title="nested.inner.ex2" left>
          <div className="ld-box">
            <code>CarMain.java</code>
          </div>
          <div className="ld-box">
            <div>
              <code>Car.java</code>
            </div>
            <div className="ld-green">
              <code>│ class Engine</code>
            </div>
          </div>
        </Card>
      </Grid>
    </Diagram>
  );
}

/** 05: Memory structure of static nested class NestedOuter and Nested. */
export function NestedAndInnerClass05() {
  return (
    <Diagram>
      <Svg width={720} height={464}>
        <SBox x={16} y={12} w={688} h={118} r={10} />
        <SText x={34} y={38} size={14} muted>
          클래스에 소속된 데이터
        </SText>
        <SText x={516} y={38} anchor="middle" size={16} bold>
          NestedOuter 클래스
        </SText>
        <SCard
          x={350}
          y={50}
          w={332}
          h={66}
          tone="green"
          top={28}
          gap={26}
          lines={[
            { text: "static outClassValue", size: 14, mono: true },
            { text: "3", size: 20, bold: true },
          ]}
        />

        <SBox x={16} y={150} w={688} h={300} r={10} dashed />
        <SText x={34} y={176} size={14} muted>
          힙 영역 · 독립적인 객체
        </SText>

        <SBox x={28} y={194} w={254} h={238} r={10} />
        <SText x={155} y={224} anchor="middle" size={17} bold>
          NestedOuter 객체
        </SText>
        <SText x={155} y={246} anchor="middle" size={13} muted mono>
          outer · x001
        </SText>
        <SCard
          x={44}
          y={266}
          w={222}
          h={74}
          tone="red"
          top={30}
          gap={28}
          lines={[
            { text: "outInstanceValue", size: 14, mono: true },
            { text: "2", size: 20, bold: true },
          ]}
        />
        <SText x={155} y={396} anchor="middle" size={13} muted>
          생성하지 않아도 됨
        </SText>

        <SBox x={378} y={194} w={314} h={238} r={10} tone="green" />
        <SText x={535} y={224} anchor="middle" size={17} bold>
          Nested 객체
        </SText>
        <SText x={535} y={246} anchor="middle" size={13} muted mono>
          nested · x002
        </SText>
        <SCard
          x={422}
          y={266}
          w={226}
          h={66}
          tone="blue"
          top={40}
          lines={[{ text: "print()", size: 20, bold: true, mono: true }]}
        />
        <SCard
          x={396}
          y={366}
          w={278}
          h={50}
          tone="green"
          top={31}
          lines={[{ text: "nestedInstanceValue = 1", size: 14, mono: true }]}
        />

        {/* Upward arrow placed cleanly to the right of Nested 객체 title */}
        <SLine d="M614 266 V118" tone="green" bold head="open" />
        <SText x={624} y={144} size={12} bold tone="green">
          ✓ static 접근 가능
        </SText>

        {/* Downward arrow to own instance field */}
        <SLine d="M535 332 V364" tone="green" bold head="open" />
        <SText x={546} y={354} size={12} bold tone="green">
          ✓ 접근 가능
        </SText>

        {/* Blocked access to outer instance field */}
        <SLine d="M266 300 H420" tone="red" dashed bold />
        <circle className="ld-s-badge" cx={330} cy={300} r={14} />
        <SText x={330} y={306} anchor="middle" size={15} bold tone="red">
          ✕
        </SText>
        <SText x={330} y={338} anchor="middle" size={12} bold tone="red">
          직접 접근 불가
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 06: Execution flow of nested.nested.ex1 (NetworkMain -> Network -> NetworkMessage). */
export function NestedAndInnerClass06() {
  return (
    <Diagram>
      <Svg width={720} height={414}>
        <SBox x={16} y={12} w={688} h={390} r={10} dashed />
        <SText x={34} y={38} size={14} muted>
          nested.nested.ex1 패키지
        </SText>

        <SCard
          x={36}
          y={54}
          w={292}
          h={74}
          tone="soft"
          top={30}
          gap={26}
          lines={[
            { text: "NetworkMain", size: 18, bold: true },
            { text: 'network.sendMessage("hello java")', size: 13, mono: true },
          ]}
        />
        <SLine d="M182 128 V178" tone="amber" bold head="open" />
        <SText x={196} y={158} size={14} muted>
          ① 메시지 전달 요청
        </SText>

        <SCard
          x={36}
          y={180}
          w={292}
          h={136}
          tone="soft"
          top={38}
          gap={30}
          lines={[
            { text: "Network", size: 19, bold: true },
            { text: "public class", size: 13, muted: true, mono: true },
            { text: "sendMessage(text)", size: 15, mono: true },
          ]}
        />

        <SLine d="M328 248 H392" tone="amber" bold head="open" />
        <SText x={360} y={236} anchor="middle" size={13} muted>
          ② 생성
        </SText>

        <SCard
          x={394}
          y={180}
          w={290}
          h={136}
          tone="soft"
          top={32}
          gap={27}
          lines={[
            { text: "NetworkMessage", size: 19, bold: true },
            { text: "public class", size: 13, muted: true, mono: true },
            { text: 'content = "hello java"', size: 14, mono: true },
            { text: "print()", size: 15, mono: true },
          ]}
        />

        <SLine d="M539 316 V344" tone="amber" bold head="open" />
        <SCard
          x={394}
          y={346}
          w={290}
          h={42}
          tone="soft"
          top={26}
          lines={[{ text: "③ hello java 출력", size: 14, bold: true }]}
        />
      </Svg>
    </Diagram>
  );
}

/** 07: Confusion for an external developer opening nested.nested.ex1. */
export function NestedAndInnerClass07() {
  return (
    <Diagram>
      <Card title="nested.nested.ex1" left>
        <Grid cols={2} keep>
          <Card left>
            <div className="ld-muted">
              <code>public class</code>
            </div>
            <strong>
              <code>Network.java</code>
            </strong>
          </Card>
          <Card left>
            <div className="ld-muted">
              <code>public class</code>
            </div>
            <strong>
              <code>NetworkMessage.java</code>
            </strong>
          </Card>
        </Grid>
      </Card>
      <div className="ld-down" aria-hidden="true">
        ↑
      </div>
      <Card title="처음 사용하는 개발자" left>
        <Lines
          items={[
            "• 두 클래스를 모두 생성해야 하나?",
            "• NetworkMessage를 만들어서 Network에 전달해야 하나?",
            "• NetworkMessage를 다른 곳에서도 사용하는 건가?",
          ]}
        />
      </Card>
    </Diagram>
  );
}

/** 08: Refactoring NetworkMessage into private static nested class (Before vs After). */
export function NestedAndInnerClass08() {
  return (
    <Diagram>
      <Svg width={720} height={510}>
        <SText x={176} y={24} anchor="middle" size={17} bold>
          Before
        </SText>
        <SText x={544} y={24} anchor="middle" size={17} bold>
          After
        </SText>

        {/* Left: Before */}
        <SCard
          x={20}
          y={38}
          w={312}
          h={58}
          tone="soft"
          top={25}
          gap={22}
          lines={[
            { text: "외부 개발자 / Main", size: 15, bold: true },
            { text: "두 클래스가 모두 노출됨", size: 13, muted: true },
          ]}
        />
        <SLine d="M176 96 V152" tone="amber" bold />
        <SText x={188} y={120} size={13} muted>
          호출
        </SText>

        <SBox x={16} y={130} w={320} h={290} r={10} dashed />
        <SText x={30} y={152} size={12} muted>
          ex1 패키지
        </SText>
        <SCard
          x={34}
          y={162}
          w={284}
          h={76}
          tone="soft"
          top={32}
          gap={26}
          lines={[
            { text: "Network", size: 18, bold: true },
            { text: "public sendMessage()", size: 13, mono: true },
          ]}
        />
        <SLine d="M176 238 V288" tone="amber" bold />
        <SText x={188} y={268} size={13} muted>
          내부 사용
        </SText>
        <SCard
          x={34}
          y={290}
          w={284}
          h={112}
          tone="soft"
          top={32}
          gap={26}
          lines={[
            { text: "NetworkMessage", size: 18, bold: true },
            { text: "public class", size: 13, muted: true, mono: true },
            { text: "content / print()", size: 13, mono: true },
          ]}
        />

        <SText x={360} y={278} anchor="middle" size={20} muted>
          →
        </SText>

        {/* Right: After */}
        <SCard
          x={388}
          y={38}
          w={312}
          h={58}
          tone="soft"
          top={25}
          gap={22}
          lines={[
            { text: "외부 개발자 / Main", size: 15, bold: true },
            { text: "Network만 사용하면 됨", size: 13, muted: true },
          ]}
        />
        <SLine d="M544 96 V160" tone="amber" bold />
        <SText x={556} y={120} size={13} muted>
          호출
        </SText>

        <SBox x={384} y={130} w={320} h={290} r={10} dashed />
        <SText x={398} y={152} size={12} muted>
          ex2 패키지
        </SText>
        <SBox x={402} y={162} w={284} h={244} r={10} tone="amber" />
        <SText x={544} y={194} anchor="middle" size={18} bold>
          Network
        </SText>
        <SText x={544} y={218} anchor="middle" size={13} mono>
          public sendMessage()
        </SText>
        <SLine d="M544 228 V270" tone="amber" bold head="open" />
        <SText x={556} y={254} size={13} muted>
          내부 사용
        </SText>
        <SCard
          x={420}
          y={274}
          w={248}
          h={116}
          tone="green"
          top={28}
          gap={28}
          lines={[
            {
              text: "private static class",
              size: 12,
              mono: true,
              tone: "green",
            },
            { text: "NetworkMessage", size: 17, bold: true },
            { text: "content / print()", size: 13, mono: true },
          ]}
        />

        {/* Bottom summaries */}
        <SBox x={16} y={436} w={320} h={62} r={8} tone="soft" />
        <TextStack
          x={32}
          y={460}
          gap={22}
          lines={[
            { text: "Before", size: 14, bold: true },
            {
              text: "NetworkMessage가 별도 클래스로 노출됩니다.",
              size: 13,
              muted: true,
            },
          ]}
        />
        <SBox x={384} y={436} w={320} h={62} r={8} tone="soft" />
        <TextStack
          x={400}
          y={460}
          gap={22}
          lines={[
            { text: "After", size: 14, bold: true },
            {
              text: "NetworkMessage가 내부 구현으로 숨겨집니다.",
              size: 13,
              muted: true,
            },
          ]}
        />
      </Svg>
    </Diagram>
  );
}

/** 09: Instantiation comparison — Static Nested Class vs Inner Class. */
export function NestedAndInnerClass09() {
  return (
    <Diagram>
      <Svg width={720} height={470}>
        <SText x={176} y={22} anchor="middle" size={15} bold>
          정적 중첩 클래스
        </SText>
        <SText x={544} y={22} anchor="middle" size={15} bold>
          내부 클래스
        </SText>

        {/* Left: Static nested */}
        <SBox x={24} y={36} w={304} h={96} r={10} />
        <SText x={176} y={64} anchor="middle" size={16} bold>
          NestedOuter 클래스
        </SText>
        <SCard
          x={48}
          y={78}
          w={256}
          h={40}
          tone="soft"
          top={26}
          lines={[{ text: "static class Nested", size: 14, mono: true }]}
        />
        <SLine d="M176 132 V176" />
        <SCard
          x={44}
          y={178}
          w={264}
          h={68}
          tone="soft"
          top={28}
          gap={24}
          lines={[
            { text: "new NestedOuter", size: 14, mono: true, bold: true },
            { text: ".Nested()", size: 14, mono: true, bold: true },
          ]}
        />
        <SLine d="M176 246 V300" head="open" />
        <SCard
          x={24}
          y={302}
          w={304}
          h={128}
          tone="green"
          top={36}
          gap={30}
          lines={[
            { text: "Nested 인스턴스", size: 17, bold: true, tone: "green" },
            { text: "x001", size: 16, bold: true, mono: true },
            { text: "독립적으로 생성", size: 13, muted: true },
          ]}
        />
        <SText x={176} y={454} anchor="middle" size={13} muted>
          객체 1개 생성
        </SText>

        {/* Right: Inner class */}
        <SBox x={392} y={36} w={304} h={96} r={10} />
        <SText x={544} y={64} anchor="middle" size={16} bold>
          InnerOuter 클래스
        </SText>
        <SCard
          x={416}
          y={78}
          w={256}
          h={40}
          tone="soft"
          top={26}
          lines={[{ text: "class Inner", size: 14, mono: true }]}
        />
        <SLine d="M544 132 V174" tone="blue" bold head="open" />
        <SText x={556} y={158} size={13} muted>
          ① new
        </SText>

        <SBox x={392} y={178} w={304} h={252} r={10} tone="blue" />
        <SText x={544} y={208} anchor="middle" size={17} bold tone="blue">
          InnerOuter 인스턴스
        </SText>
        <SText x={544} y={234} anchor="middle" size={15} bold mono>
          x001 (outer)
        </SText>
        <SLine d="M506 244 V300" tone="blue" bold head="open" />
        <SText x={518} y={276} size={12} mono>
          ② outer.new Inner()
        </SText>
        <SCard
          x={416}
          y={304}
          w={256}
          h={108}
          tone="green"
          top={30}
          gap={26}
          lines={[
            { text: "Inner 인스턴스", size: 16, bold: true, tone: "green" },
            { text: "x002", size: 15, bold: true, mono: true },
            { text: "x001에 소속", size: 13, muted: true },
          ]}
        />
        <SText x={544} y={454} anchor="middle" size={13} muted>
          객체 2개 생성
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 10: Conceptual diagram of Inner instance nested inside Outer instance. */
export function NestedAndInnerClass10() {
  return (
    <Diagram>
      <Svg width={720} height={428}>
        <SBox x={20} y={12} w={680} h={78} r={10} />
        <SText x={38} y={36} size={13} muted>
          정적 멤버 · InnerOuter 클래스
        </SText>
        <SText x={360} y={68} anchor="middle" size={17} bold mono tone="purple">
          outClassValue = 3
        </SText>

        <Panel
          x={20}
          y={114}
          w={638}
          h={302}
          title="InnerOuter 인스턴스"
          titleTone="blue"
          right="x001"
          rightTone="blue"
          tone="blue"
        >
          <SCard
            x={148}
            y={160}
            w={442}
            h={52}
            tone="blue"
            top={32}
            lines={[
              {
                text: "outInstanceValue = 2",
                size: 16,
                bold: true,
                mono: true,
              },
            ]}
          />
          <Panel
            x={182}
            y={242}
            w={426}
            h={152}
            title="Inner 인스턴스"
            titleTone="green"
            right="x002"
            rightTone="green"
            tone="green"
          >
            <SText x={395} y={302} anchor="middle" size={15} bold mono>
              innerInstanceValue = 1
            </SText>
            <SCard
              x={306}
              y={332}
              w={178}
              h={46}
              tone="soft"
              top={29}
              lines={[{ text: "print()", size: 16, bold: true, mono: true }]}
            />
            <SLine d="M395 332 V312" tone="green" bold head="open" />
          </Panel>
        </Panel>

        {/* Blue path from print() to outInstanceValue */}
        <SLine d="M306 355 H96 V186 H146" tone="blue" bold head="open" />
        <SText x={106} y={232} size={13} bold tone="blue">
          바깥 멤버 접근
        </SText>

        {/* Purple dashed path from print() to outClassValue outside x001 label */}
        <SLine
          d="M484 355 H684 V62 H564"
          tone="purple"
          dashed
          bold
          head="open"
        />
      </Svg>
    </Diagram>
  );
}

/** 11: Actual heap memory layout — Inner holds a reference to Outer (x001). */
export function NestedAndInnerClass11() {
  return (
    <Diagram>
      <Svg width={720} height={476}>
        <SBox x={20} y={12} w={680} h={98} r={10} />
        <SText x={38} y={36} size={13} muted>
          정적 영역 · InnerOuter 클래스
        </SText>
        <SCard
          x={116}
          y={46}
          w={488}
          h={48}
          tone="purple"
          top={30}
          lines={[
            { text: "outClassValue = 3", size: 16, bold: true, mono: true },
          ]}
        />

        <SBox x={20} y={126} w={680} h={338} r={10} />
        <SText x={38} y={150} size={13} muted>
          힙 영역
        </SText>

        <Panel
          x={52}
          y={166}
          w={576}
          h={112}
          title="InnerOuter 인스턴스"
          right="x001"
          rightTone="blue"
          tone="blue"
        >
          <SCard
            x={110}
            y={212}
            w={460}
            h={48}
            tone="blue"
            top={30}
            lines={[
              {
                text: "outInstanceValue = 2",
                size: 16,
                bold: true,
                mono: true,
              },
            ]}
          />
        </Panel>

        <Panel
          x={52}
          y={308}
          w={576}
          h={140}
          title="Inner 인스턴스"
          right="x002"
          rightTone="green"
        >
          <SCard
            x={76}
            y={348}
            w={336}
            h={40}
            tone="green"
            top={25}
            lines={[{ text: "innerInstanceValue = 1", size: 14, mono: true }]}
          />
          <SCard
            x={76}
            y={396}
            w={336}
            h={38}
            tone="blue"
            top={24}
            lines={[
              {
                text: "바깥 인스턴스 참조 = x001",
                size: 14,
                tone: "blue",
              },
            ]}
          />
          <SCard
            x={472}
            y={348}
            w={134}
            h={40}
            tone="soft"
            top={26}
            lines={[{ text: "print()", size: 15, bold: true, mono: true }]}
          />
        </Panel>

        {/* Arrows from print() */}
        <SLine d="M472 368 H414" tone="green" bold head="open" />
        <SLine d="M539 348 V294 H340 V262" tone="blue" bold head="open" />
        <SLine d="M606 368 H670 V70 H606" tone="purple" bold head="open" />
      </Svg>
    </Diagram>
  );
}

/** 12: Car (Model Y, chargeLevel 100) and Engine responsibility diagram. */
export function NestedAndInnerClass12() {
  return (
    <Diagram>
      <Svg width={720} height={296}>
        <SBox x={16} y={12} w={688} h={272} r={12} />
        <SText x={40} y={48} size={19} bold>
          Car · 자동차
        </SText>

        {/* Car silhouette */}
        <path
          className="ld-s-line ld-s-line-amber ld-s-line-bold"
          d="M96 196 H56 V142 L84 102 L144 68 H344 L404 102 L432 142 V196 H386 M148 196 H334"
        />
        <SBox x={96} y={170} w={52} h={52} r={26} tone="amber" />
        <SBox x={334} y={170} w={52} h={52} r={26} tone="amber" />
        <SText x={244} y={126} anchor="middle" size={20} bold>
          Model Y
        </SText>
        <SText x={244} y={154} anchor="middle" size={15} muted>
          충전량 100
        </SText>

        <SCard
          x={470}
          y={76}
          w={204}
          h={146}
          tone="green"
          top={38}
          gap={34}
          lines={[
            { text: "Engine", size: 20, bold: true, tone: "green" },
            { text: "충전량 확인", size: 15 },
            { text: "엔진 구동", size: 15 },
          ]}
        />

        <SText x={360} y={262} anchor="middle" size={15} muted>
          Engine은 Car에서만 사용하는 기능입니다.
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 13: Car & Engine refactoring Before (getters) vs After (inner class direct access). */
export function NestedAndInnerClass13() {
  return (
    <Diagram>
      <Svg width={720} height={476}>
        <SText x={176} y={24} anchor="middle" size={16} bold>
          Before
        </SText>
        <SText x={544} y={24} anchor="middle" size={16} bold>
          After
        </SText>

        {/* Left: Before */}
        <SBox x={20} y={38} w={312} h={222} r={10} />
        <SText x={176} y={70} anchor="middle" size={19} bold>
          Car
        </SText>
        <SText x={176} y={98} anchor="middle" size={14} mono>
          private model
        </SText>
        <SText x={176} y={122} anchor="middle" size={14} mono>
          private chargeLevel
        </SText>
        <SText x={176} y={150} anchor="middle" size={15} bold mono>
          public start()
        </SText>
        <SCard
          x={38}
          y={168}
          w={276}
          h={74}
          tone="red"
          top={30}
          gap={26}
          lines={[
            { text: "public getModel()", size: 14, mono: true, tone: "red" },
            {
              text: "public getChargeLevel()",
              size: 14,
              mono: true,
              tone: "red",
            },
          ]}
        />
        <SLine d="M176 318 V262" tone="red" bold head="open" />
        <SText x={190} y={294} size={14} tone="red">
          getter
        </SText>
        <SCard
          x={20}
          y={320}
          w={312}
          h={114}
          top={32}
          gap={28}
          lines={[
            { text: "Engine", size: 18, bold: true },
            { text: "private Car car", size: 14, mono: true },
            { text: "start()", size: 15, mono: true },
          ]}
        />
        <SText x={176} y={460} anchor="middle" size={13} muted>
          별도 클래스 + 불필요한 getter
        </SText>

        {/* Right: After */}
        <SBox x={388} y={38} w={312} h={396} r={10} tone="amber" />
        <SText x={544} y={70} anchor="middle" size={19} bold>
          Car
        </SText>
        <SText x={544} y={98} anchor="middle" size={14} mono>
          private model
        </SText>
        <SText x={544} y={122} anchor="middle" size={14} mono>
          private chargeLevel
        </SText>
        <SCard
          x={408}
          y={146}
          w={272}
          h={48}
          tone="amber"
          top={30}
          lines={[{ text: "public start()", size: 15, bold: true, mono: true }]}
        />
        <SText x={544} y={224} anchor="middle" size={14} bold tone="green">
          직접 접근 가능
        </SText>
        <SCard
          x={430}
          y={246}
          w={248}
          h={162}
          tone="green"
          top={38}
          gap={34}
          lines={[
            { text: "private class", size: 14, mono: true, tone: "green" },
            { text: "Engine", size: 19, bold: true },
            { text: "start()", size: 15, mono: true },
          ]}
        />
        <SLine d="M430 328 H402 V116 H444" tone="green" bold head="open" />
        <SText x={544} y={460} anchor="middle" size={13} muted>
          내부 클래스 + 필요한 기능만 공개
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 14: Variable shadowing scope lookup (go() -> Inner -> ShadowingMain). */
export function NestedAndInnerClass14() {
  return (
    <Diagram note="현재 위치에서 가까운 범위부터 바깥쪽으로 탐색합니다. 변수의 선언 범위를 표현한 그림입니다.">
      <Svg width={720} height={338}>
        <Panel
          x={16}
          y={12}
          w={688}
          h={314}
          title="③ 바깥 클래스 · ShadowingMain"
          titleTone="blue"
          tone="blue"
        >
          <SText x={34} y={68} size={15} mono bold>
            value = 1
          </SText>
          <Panel
            x={56}
            y={86}
            w={608}
            h={220}
            title="② 내부 클래스 · Inner"
            titleTone="green"
            tone="green"
          >
            <SText x={74} y={142} size={15} mono bold>
              value = 2
            </SText>
            <Panel
              x={96}
              y={160}
              w={528}
              h={126}
              title="① 메서드 · go()"
              titleTone="purple"
              tone="purple"
            >
              <SText x={114} y={214} size={15} mono bold>
                value = 3
              </SText>
              <SCard
                x={124}
                y={228}
                w={472}
                h={42}
                tone="soft"
                top={26}
                lines={[
                  {
                    text: "println(value) → 3",
                    size: 15,
                    bold: true,
                    mono: true,
                  },
                ]}
              />
            </Panel>
          </Panel>
        </Panel>
      </Svg>
    </Diagram>
  );
}

/** 15: Declaration position comparison — Inner class vs Local class. */
export function NestedAndInnerClass15() {
  return (
    <Diagram note="객체의 메모리 구조가 아닌 클래스의 선언 위치를 나타낸 그림입니다.">
      <Svg width={720} height={400}>
        <SText x={176} y={22} anchor="middle" size={15} bold>
          내부 클래스
        </SText>
        <SText x={544} y={22} anchor="middle" size={15} bold>
          지역 클래스
        </SText>

        <Panel
          x={20}
          y={36}
          w={312}
          h={324}
          title="class Outer"
          titleTone="blue"
          titleMono
          tone="blue"
        >
          <SCard
            x={42}
            y={82}
            w={268}
            h={102}
            tone="soft"
            top={40}
            gap={28}
            lines={[
              { text: "process()", size: 16, bold: true, mono: true },
              { text: "지역 변수", size: 14, muted: true },
            ]}
          />
          <SCard
            x={42}
            y={202}
            w={268}
            h={136}
            tone="green"
            top={36}
            gap={32}
            lines={[
              {
                text: "class Inner",
                size: 17,
                bold: true,
                mono: true,
                tone: "green",
              },
              { text: "멤버 변수", size: 14 },
              { text: "print()", size: 15, mono: true },
            ]}
          />
        </Panel>
        <SText x={176} y={384} anchor="middle" size={13} muted>
          클래스 내부에 선언
        </SText>

        <Panel
          x={388}
          y={36}
          w={312}
          h={324}
          title="class Outer"
          titleTone="blue"
          titleMono
          tone="blue"
        >
          <Panel
            x={410}
            y={82}
            w={268}
            h={256}
            title="process()"
            titleTone="purple"
            titleMono
            tone="purple"
          >
            <SText x={428} y={136} size={14} muted>
              지역 변수
            </SText>
            <SCard
              x={430}
              y={156}
              w={228}
              h={162}
              tone="green"
              top={42}
              gap={34}
              lines={[
                {
                  text: "class Local",
                  size: 17,
                  bold: true,
                  mono: true,
                  tone: "green",
                },
                { text: "멤버 변수", size: 14 },
                { text: "print()", size: 15, mono: true },
              ]}
            />
          </Panel>
        </Panel>
        <SText x={544} y={384} anchor="middle" size={13} muted>
          메서드 내부에 선언
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 16: LocalOuterV1 variable access scope from LocalPrinter.printData(). */
export function NestedAndInnerClass16() {
  return (
    <Diagram>
      <Svg width={720} height={470}>
        <Panel
          x={16}
          y={12}
          w={688}
          h={376}
          title="LocalOuterV1 클래스"
          titleTone="blue"
          tone="blue"
        >
          <SCard
            x={44}
            y={54}
            w={442}
            h={44}
            tone="blue"
            top={28}
            lines={[
              { text: "outInstanceVar = 3", size: 15, bold: true, mono: true },
            ]}
          />
          <Panel
            x={44}
            y={112}
            w={632}
            h={258}
            title="process(int paramVar)"
            titleTone="purple"
            titleMono
            tone="purple"
          >
            <SCard
              x={72}
              y={152}
              w={398}
              h={40}
              tone="purple"
              top={25}
              lines={[
                { text: "paramVar = 2", size: 15, bold: true, mono: true },
              ]}
            />
            <SCard
              x={72}
              y={202}
              w={398}
              h={40}
              tone="purple"
              top={25}
              lines={[
                { text: "localVar = 1", size: 15, bold: true, mono: true },
              ]}
            />
            <Panel
              x={72}
              y={256}
              w={576}
              h={96}
              title="class LocalPrinter"
              titleTone="green"
              titleMono
              tone="green"
            >
              <SCard
                x={92}
                y={298}
                w={234}
                h={40}
                tone="green"
                top={25}
                lines={[
                  { text: "value = 0", size: 15, bold: true, mono: true },
                ]}
              />
              <SCard
                x={418}
                y={298}
                w={206}
                h={40}
                tone="soft"
                top={25}
                lines={[
                  { text: "printData()", size: 15, bold: true, mono: true },
                ]}
              />
            </Panel>
          </Panel>
        </Panel>

        <SLine d="M418 318 H328" tone="green" bold head="open" />
        <SLine d="M490 298 V222 H472" tone="purple" bold head="open" />
        <SLine d="M540 298 V172 H472" tone="purple" bold head="open" />
        <SLine d="M590 298 V76 H488" tone="blue" bold head="open" />

        <Legend
          y={414}
          vertical
          items={[
            { tone: "green", label: "자신의 인스턴스 변수 접근" },
            { tone: "purple", label: "지역 변수 및 매개변수 접근" },
            { tone: "blue", label: "바깥 인스턴스 변수 접근" },
          ]}
        />
      </Svg>
    </Diagram>
  );
}

/** 17: Memory regions (Method Area, Stack Area, Heap Area) for variable kinds. */
export function NestedAndInnerClass17() {
  return (
    <Diagram>
      <Svg width={720} height={392}>
        <SBox x={16} y={12} w={212} h={294} r={10} tone="purple" />
        <SText x={122} y={42} anchor="middle" size={16} bold tone="purple">
          메서드 영역
        </SText>
        <SCard
          x={32}
          y={76}
          w={180}
          h={112}
          tone="purple"
          top={30}
          gap={28}
          lines={[
            { text: "Data 클래스", size: 14, bold: true, tone: "purple" },
            { text: "static count = 0", size: 14, bold: true, mono: true },
            { text: "클래스 변수", size: 13, muted: true },
          ]}
        />

        <SBox x={254} y={12} w={212} h={294} r={10} tone="blue" />
        <SText x={360} y={42} anchor="middle" size={16} bold tone="blue">
          스택 영역
        </SText>
        <SCard
          x={270}
          y={76}
          w={180}
          h={112}
          tone="blue"
          top={30}
          gap={28}
          lines={[
            {
              text: "method1() frame",
              size: 14,
              bold: true,
              mono: true,
              tone: "blue",
            },
            { text: "data1 = x001", size: 14, bold: true, mono: true },
            { text: "지역 참조 변수", size: 13, muted: true },
          ]}
        />
        <SCard
          x={270}
          y={202}
          w={180}
          h={86}
          tone="soft"
          top={32}
          gap={28}
          lines={[
            { text: "main() frame", size: 14, bold: true, mono: true },
            { text: "args[]", size: 14, mono: true },
          ]}
        />

        <SBox x={492} y={12} w={212} h={294} r={10} tone="green" />
        <SText x={598} y={42} anchor="middle" size={16} bold tone="green">
          힙 영역
        </SText>
        <SCard
          x={508}
          y={76}
          w={180}
          h={112}
          tone="green"
          top={30}
          gap={28}
          lines={[
            {
              text: "Data · x001",
              size: 14,
              bold: true,
              mono: true,
              tone: "green",
            },
            { text: "value = 10", size: 14, bold: true, mono: true },
            { text: "인스턴스 변수", size: 13, muted: true },
          ]}
        />

        <SLine d="M450 132 H506" tone="blue" bold head="open" />

        <Legend
          y={334}
          vertical
          items={[
            { tone: "purple", label: "클래스 변수 — 클래스에 소속" },
            { tone: "blue", label: "지역 변수 — 메서드의 실행 프레임에 소속" },
            { tone: "green", label: "인스턴스 변수 — 객체에 소속" },
          ]}
        />
      </Svg>
    </Diagram>
  );
}

/** 18: Variable lifetime timeline across class, instance, and local variables. */
export function NestedAndInnerClass18() {
  const ticks = [
    { x: 180, top: "프로그램", bottom: "시작" },
    { x: 300, top: "method1()", bottom: "실행" },
    { x: 420, top: "method1()", bottom: "종료" },
    { x: 540, top: "GC", bottom: "회수" },
    { x: 660, top: "프로그램", bottom: "종료" },
  ];
  const rows = [
    {
      y: 88,
      name: "클래스 변수",
      varName: "count",
      w: 360,
      tone: "purple" as const,
      label: "클래스 초기화 ~ 종료",
    },
    {
      y: 152,
      name: "인스턴스 변수",
      varName: "value",
      w: 240,
      tone: "green" as const,
      label: "객체 생성 ~ GC",
    },
    {
      y: 216,
      name: "지역 변수",
      varName: "data1",
      w: 120,
      tone: "blue" as const,
      label: "메서드 실행",
    },
  ];
  return (
    <Diagram>
      <Svg width={720} height={316}>
        {ticks.map((t) => (
          <g key={`${t.top}-${t.bottom}`}>
            <SText x={t.x} y={24} anchor="middle" size={13} bold>
              {t.top}
            </SText>
            <SText x={t.x} y={44} anchor="middle" size={13} muted>
              {t.bottom}
            </SText>
            <SLine d={`M${t.x} 56 V268`} dashed />
          </g>
        ))}

        {rows.map((r) => (
          <g key={r.name}>
            <SText x={16} y={r.y + 18} size={14} bold>
              {r.name}
            </SText>
            <SText x={16} y={r.y + 38} size={13} muted mono>
              {r.varName}
            </SText>
            <SCard
              x={300}
              y={r.y}
              w={r.w}
              h={42}
              r={6}
              tone={r.tone}
              top={26}
              lines={[{ text: r.label, size: 13, bold: true, tone: r.tone }]}
            />
          </g>
        ))}

        <SLine d="M180 284 H676" head="open" />
        <SText x={428} y={306} anchor="middle" size={13} muted>
          시간의 흐름 →
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 22: Synchronization overhead if stack localVar and heap captured copy could both change. */
export function NestedAndInnerClass22() {
  return (
    <Diagram>
      <Svg width={720} height={306}>
        <SBox x={16} y={12} w={244} h={218} r={10} />
        <SText x={138} y={40} anchor="middle" size={16} bold>
          스택 영역
        </SText>
        <SCard
          x={34}
          y={56}
          w={208}
          h={154}
          tone="purple"
          top={38}
          gap={38}
          lines={[
            {
              text: "process()",
              size: 17,
              bold: true,
              mono: true,
              tone: "purple",
            },
            { text: "localVar = 10", size: 16, bold: true, mono: true },
            { text: "원본", size: 14, muted: true },
          ]}
        />

        <SBox x={460} y={12} w={244} h={218} r={10} />
        <SText x={582} y={40} anchor="middle" size={16} bold>
          힙 영역
        </SText>
        <SCard
          x={478}
          y={56}
          w={208}
          h={154}
          tone="green"
          top={38}
          gap={38}
          lines={[
            {
              text: "LocalPrinter",
              size: 17,
              bold: true,
              mono: true,
              tone: "green",
            },
            { text: "localVar = 10", size: 16, bold: true, mono: true },
            { text: "복사본", size: 14, muted: true },
          ]}
        />

        <SLine d="M244 114 H474" tone="purple" bold head="open" />
        <SText x={360} y={102} anchor="middle" size={13} bold>
          원본 변경 전파
        </SText>

        <SLine d="M476 168 H246" tone="purple" bold head="open" />
        <SText x={360} y={156} anchor="middle" size={13} bold>
          복사본 변경 전파
        </SText>

        <SCard
          x={16}
          y={246}
          w={688}
          h={48}
          tone="red"
          top={29}
          lines={[
            {
              text: "값이 변경될 때마다 동기화 처리가 필요함",
              size: 15,
              bold: true,
              tone: "red",
            },
          ]}
        />
      </Svg>
    </Diagram>
  );
}

/** 23: Problem-solution chain explaining variable capture and effectively final. */
export function NestedAndInnerClass23() {
  const steps = [
    {
      y: 12,
      tone: "red" as const,
      title: "문제 ① 생명 주기 차이",
      desc: "지역 변수는 사라지지만 인스턴스는 살아 있음",
    },
    {
      y: 120,
      tone: "purple" as const,
      title: "해결 ① 지역 변수 캡처",
      desc: "인스턴스에 필요한 값을 복사해서 보관",
    },
    {
      y: 228,
      tone: "red" as const,
      title: "문제 ② 동기화 문제",
      desc: "값을 변경하면 원본과 복사본이 달라짐",
    },
    {
      y: 336,
      tone: "green" as const,
      title: "해결 ② final 또는 effectively final",
      desc: "캡처하는 지역 변수의 재대입을 금지",
    },
  ];
  return (
    <Diagram>
      <Svg width={720} height={422}>
        {steps.map((s, i) => (
          <g key={s.title}>
            {i > 0 && (
              <SLine d={`M360 ${s.y - 34} V${s.y - 2}`} bold head="open" />
            )}
            <SCard
              x={40}
              y={s.y}
              w={640}
              h={74}
              tone={s.tone}
              top={30}
              gap={28}
              lines={[
                { text: s.title, size: 17, bold: true, tone: s.tone },
                { text: s.desc, size: 14 },
              ]}
            />
          </g>
        ))}
      </Svg>
    </Diagram>
  );
}

/** 24: Combining local class declaration and instantiation into an anonymous class. */
export function NestedAndInnerClass24() {
  return (
    <Diagram>
      <Svg width={720} height={390}>
        <Panel x={16} y={12} w={688} h={164} title="기존 지역 클래스">
          <SBox x={34} y={50} w={652} h={52} r={8} tone="purple" />
          <TextStack
            x={50}
            y={70}
            gap={22}
            lines={[
              { text: "① 클래스 선언", size: 12, tone: "purple" },
              {
                text: "class LocalPrinter implements Printer { ... }",
                size: 14,
                mono: true,
                bold: true,
              },
            ]}
          />
          <SBox x={34} y={112} w={652} h={52} r={8} tone="blue" />
          <TextStack
            x={50}
            y={132}
            gap={22}
            lines={[
              { text: "② 인스턴스 생성", size: 12, tone: "blue" },
              {
                text: "Printer printer = new LocalPrinter();",
                size: 14,
                mono: true,
                bold: true,
              },
            ]}
          />
        </Panel>

        <SLine d="M360 176 V226" tone="blue" bold head="open" />
        <SText x={376} y={206} size={14} bold tone="blue">
          선언 + 생성 통합
        </SText>

        <Panel
          x={16}
          y={230}
          w={688}
          h={126}
          title="익명 클래스"
          titleTone="green"
          tone="green"
        >
          <SBox x={34} y={268} w={652} h={74} r={8} tone="green" />
          <SText x={50} y={292} size={14} mono bold>
            {"Printer printer = "}
            <tspan className="ld-t-blue">new Printer()</tspan>
            <tspan className="ld-t-purple">{" {"}</tspan>
          </SText>
          <SText x={74} y={314} size={14} mono tone="purple">
            {"// 클래스 본문"}
          </SText>
          <SText x={50} y={334} size={14} mono bold tone="purple">
            {"};"}
          </SText>
        </Panel>

        <Legend
          y={378}
          colWidth={160}
          items={[
            { tone: "purple", label: "클래스 선언 및 구현" },
            { tone: "blue", label: "인스턴스 생성" },
            { tone: "green", label: "선언과 생성 통합" },
          ]}
        />
      </Svg>
    </Diagram>
  );
}

/** 25: Syntax anatomy of an anonymous class expression. */
export function NestedAndInnerClass25() {
  return (
    <Diagram>
      <Svg width={720} height={304}>
        <SBox x={16} y={12} w={688} h={280} r={12} />

        <SText x={94} y={40} anchor="middle" size={14} bold tone="blue">
          참조 변수 타입
        </SText>
        <SLine d="M94 50 V110" tone="blue" />

        <SText x={312} y={40} anchor="middle" size={14} bold tone="green">
          인스턴스 생성
        </SText>
        <SLine d="M312 50 V110" tone="green" />

        <SText x={492} y={40} anchor="middle" size={14} bold tone="purple">
          구현할 인터페이스
        </SText>
        <SLine d="M492 50 V72 H408 V110" tone="purple" />

        <SBox x={32} y={96} w={656} h={182} r={8} tone="soft" />
        <SText x={52} y={134} size={16} mono bold>
          <tspan className="ld-t-blue">Printer</tspan>
          {"  printer =  "}
          <tspan className="ld-t-green">new</tspan>
          {"  "}
          <tspan className="ld-t-purple">Printer() {"{"}</tspan>
        </SText>
        <TextStack
          x={82}
          y={168}
          gap={24}
          lines={[
            { text: "@Override", size: 15, mono: true, muted: true },
            { text: "public void print() {", size: 15, mono: true, bold: true },
            { text: "    // 구현 코드", size: 15, mono: true, muted: true },
            { text: "}", size: 15, mono: true, bold: true },
          ]}
        />
        <SText x={52} y={266} size={16} mono bold>
          {"};"}
        </SText>

        <SLine d="M518 142 H534 V264 H518" tone="purple" bold />
        <SText x={604} y={196} anchor="middle" size={14} bold tone="purple">
          익명 클래스
        </SText>
        <SText x={604} y={218} anchor="middle" size={14} bold tone="purple">
          본문
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 26: Reusable local class (1 class, N instances) vs one-off anonymous classes ($1, $2). */
export function NestedAndInnerClass26() {
  const localInstances = [
    { x: 34, name: "printer1", addr: "x001" },
    { x: 138, name: "printer2", addr: "x002" },
    { x: 242, name: "printer3", addr: "x003" },
  ];
  const anonPairs = [
    { x: 388, cls: "Outer$1", name: "printer1", addr: "x001" },
    { x: 544, cls: "Outer$2", name: "printer2", addr: "x002" },
  ];
  return (
    <Diagram>
      <Svg width={720} height={328}>
        <SBox x={16} y={12} w={334} h={304} r={10} />
        <SText x={183} y={40} anchor="middle" size={16} bold>
          지역 클래스
        </SText>
        <SCard
          x={34}
          y={56}
          w={298}
          h={58}
          tone="purple"
          top={25}
          gap={22}
          lines={[
            {
              text: "LocalPrinter",
              size: 15,
              bold: true,
              mono: true,
              tone: "purple",
            },
            { text: "클래스 1개", size: 13, muted: true },
          ]}
        />
        <SLine d="M183 114 V184" tone="blue" bold head="open" />
        <SLine d="M79 184 V146 H287 V184" tone="blue" bold head="open" />
        <SLine d="M79 146 V184" tone="blue" bold head="open" />
        {localInstances.map((inst) => (
          <SCard
            key={inst.name}
            x={inst.x}
            y={186}
            w={90}
            h={74}
            tone="green"
            top={30}
            gap={26}
            lines={[
              { text: inst.name, size: 14, mono: true, tone: "green" },
              { text: inst.addr, size: 14, mono: true, muted: true },
            ]}
          />
        ))}
        <SText x={183} y={294} anchor="middle" size={13} muted>
          같은 클래스로 여러 번 생성
        </SText>

        <SBox x={370} y={12} w={334} h={304} r={10} />
        <SText x={537} y={40} anchor="middle" size={16} bold>
          익명 클래스
        </SText>
        {anonPairs.map((pair) => (
          <g key={pair.cls}>
            <SCard
              x={pair.x}
              y={56}
              w={142}
              h={58}
              tone="purple"
              top={25}
              gap={22}
              lines={[
                {
                  text: pair.cls,
                  size: 15,
                  bold: true,
                  mono: true,
                  tone: "purple",
                },
                { text: "익명 클래스", size: 13, muted: true },
              ]}
            />
            <SLine
              d={`M${pair.x + 71} 114 V184`}
              tone="blue"
              bold
              head="open"
            />
            <SCard
              x={pair.x}
              y={186}
              w={142}
              h={74}
              tone="green"
              top={30}
              gap={26}
              lines={[
                { text: pair.name, size: 14, mono: true, tone: "green" },
                { text: pair.addr, size: 14, mono: true, muted: true },
              ]}
            />
          </g>
        ))}
        <SText x={537} y={294} anchor="middle" size={13} muted>
          서로 다른 익명 클래스 선언
        </SText>
      </Svg>
    </Diagram>
  );
}

/** 27: Separating unchanging parts from changing parts in helloJava() and helloSpring(). */
export function NestedAndInnerClass27() {
  const methods = [
    { x: 16, name: "helloJava()", varying: "Hello Java" },
    { x: 370, name: "helloSpring()", varying: "Hello Spring" },
  ];
  return (
    <Diagram>
      <Svg width={720} height={286}>
        {methods.map((m) => (
          <g key={m.name}>
            <SBox x={m.x} y={12} w={334} h={228} r={10} />
            <SText x={m.x + 167} y={42} anchor="middle" size={16} bold mono>
              {m.name}
            </SText>
            <SCard
              x={m.x + 18}
              y={60}
              w={298}
              h={46}
              tone="blue"
              top={29}
              lines={[
                { text: "프로그램 시작", size: 15, bold: true, tone: "blue" },
              ]}
            />
            <SCard
              x={m.x + 18}
              y={118}
              w={298}
              h={46}
              tone="purple"
              top={29}
              lines={[
                { text: m.varying, size: 15, bold: true, tone: "purple" },
              ]}
            />
            <SCard
              x={m.x + 18}
              y={176}
              w={298}
              h={46}
              tone="blue"
              top={29}
              lines={[
                { text: "프로그램 종료", size: 15, bold: true, tone: "blue" },
              ]}
            />
          </g>
        ))}

        <Legend
          y={268}
          colWidth={354}
          items={[
            { tone: "blue", label: "변하지 않는 부분" },
            { tone: "purple", label: "변하는 부분" },
          ]}
        />
      </Svg>
    </Diagram>
  );
}

/** 29: Structural comparison of Ex1RefMainV1 (static nested) vs Ex1RefMainV2 (local class). */
export function NestedAndInnerClass29() {
  return (
    <Diagram>
      <Svg width={720} height={352}>
        {/* Left: V1 */}
        <SBox x={16} y={12} w={334} h={328} r={10} tone="blue" />
        <SText x={183} y={40} anchor="middle" size={16} bold mono tone="blue">
          Ex1RefMainV1
        </SText>
        <SCard
          x={34}
          y={54}
          w={298}
          h={42}
          tone="soft"
          top={26}
          lines={[
            {
              text: "hello(Process process)",
              size: 14,
              bold: true,
              mono: true,
            },
          ]}
        />
        <SCard
          x={34}
          y={110}
          w={298}
          h={76}
          tone="green"
          top={30}
          gap={28}
          lines={[
            {
              text: "static class Dice",
              size: 15,
              bold: true,
              mono: true,
              tone: "green",
            },
            { text: "run() { ... }", size: 14, mono: true },
          ]}
        />
        <Panel
          x={34}
          y={200}
          w={298}
          h={124}
          title="main()"
          titleTone="purple"
          titleMono
          tone="purple"
        >
          <TextStack
            x={52}
            y={264}
            gap={30}
            lines={[
              {
                text: "Process dice = new Dice();",
                size: 13,
                mono: true,
                bold: true,
              },
              { text: "hello(dice);", size: 13, mono: true, bold: true },
            ]}
          />
        </Panel>

        {/* Right: V2 */}
        <SBox x={370} y={12} w={334} h={328} r={10} tone="blue" />
        <SText x={537} y={40} anchor="middle" size={16} bold mono tone="blue">
          Ex1RefMainV2
        </SText>
        <SCard
          x={388}
          y={54}
          w={298}
          h={42}
          tone="soft"
          top={26}
          lines={[
            {
              text: "hello(Process process)",
              size: 14,
              bold: true,
              mono: true,
            },
          ]}
        />
        <Panel
          x={388}
          y={110}
          w={298}
          h={214}
          title="main()"
          titleTone="purple"
          titleMono
          tone="purple"
        >
          <SCard
            x={406}
            y={152}
            w={262}
            h={74}
            tone="green"
            top={30}
            gap={26}
            lines={[
              {
                text: "class Dice",
                size: 15,
                bold: true,
                mono: true,
                tone: "green",
              },
              { text: "run() { ... }", size: 14, mono: true },
            ]}
          />
          <TextStack
            x={406}
            y={264}
            gap={30}
            lines={[
              {
                text: "Process dice = new Dice();",
                size: 13,
                mono: true,
                bold: true,
              },
              { text: "hello(dice);", size: 13, mono: true, bold: true },
            ]}
          />
        </Panel>
      </Svg>
    </Diagram>
  );
}

/** 31: Removing boilerplate from anonymous class to lambda expression. */
export function NestedAndInnerClass31() {
  return (
    <Diagram>
      <Svg width={720} height={396}>
        <Panel x={16} y={12} w={688} h={184} title="익명 클래스">
          <SBox x={34} y={48} w={652} h={72} r={8} tone="red" dashed />
          <TextStack
            x={50}
            y={70}
            gap={20}
            lines={[
              {
                text: "hello(new Process() {",
                size: 13,
                mono: true,
                tone: "red",
              },
              { text: "    @Override", size: 13, mono: true, tone: "red" },
              {
                text: "    public void run() {",
                size: 13,
                mono: true,
                tone: "red",
              },
            ]}
          />
          <SCard
            x={54}
            y={128}
            w={612}
            h={36}
            tone="green"
            top={23}
            lines={[
              {
                text: "실제로 전달하고 싶은 코드 조각",
                size: 14,
                bold: true,
                tone: "green",
              },
            ]}
          />
          <SText x={46} y={184} size={13} mono bold tone="red">
            {"}});"}
          </SText>
        </Panel>

        <SLine d="M360 196 V244" tone="green" bold head="open" />
        <SText x={376} y={224} size={14} bold tone="green">
          불필요한 선언 생략
        </SText>

        <Panel
          x={16}
          y={248}
          w={688}
          h={136}
          title="람다 표현식"
          titleTone="green"
          tone="green"
        >
          <SText x={44} y={298} size={14} mono bold>
            {"hello(() -> {"}
          </SText>
          <SCard
            x={54}
            y={308}
            w={612}
            h={36}
            tone="green"
            top={23}
            lines={[
              {
                text: "실제로 전달하고 싶은 코드 조각",
                size: 14,
                bold: true,
                tone: "green",
              },
            ]}
          />
          <SText x={44} y={368} size={14} mono bold>
            {"});"}
          </SText>
        </Panel>
      </Svg>
    </Diagram>
  );
}

/** 33: Summary of where all four nested/inner classes are declared. */
export function NestedAndInnerClass33() {
  return (
    <Diagram>
      <Svg width={720} height={428}>
        <Panel
          x={16}
          y={12}
          w={688}
          h={404}
          title="class Outer"
          titleTone="blue"
          titleMono
          tone="blue"
        >
          <SBox x={36} y={54} w={648} h={64} r={8} tone="blue" />
          <TextStack
            x={54}
            y={80}
            gap={24}
            lines={[
              {
                text: "static class Nested { ... }",
                size: 15,
                mono: true,
                bold: true,
              },
              { text: "정적 중첩 클래스", size: 13, tone: "blue" },
            ]}
          />

          <SBox x={36} y={130} w={648} h={64} r={8} tone="green" />
          <TextStack
            x={54}
            y={156}
            gap={24}
            lines={[
              { text: "class Inner { ... }", size: 15, mono: true, bold: true },
              { text: "내부 클래스", size: 13, tone: "green" },
            ]}
          />

          <Panel
            x={36}
            y={208}
            w={648}
            h={192}
            title="void method()"
            titleTone="purple"
            titleMono
            tone="purple"
          >
            <SBox x={56} y={248} w={608} h={62} r={8} tone="purple" />
            <TextStack
              x={74}
              y={274}
              gap={24}
              lines={[
                {
                  text: "class Local { ... }",
                  size: 15,
                  mono: true,
                  bold: true,
                },
                { text: "지역 클래스", size: 13, tone: "purple" },
              ]}
            />

            <SBox x={56} y={322} w={608} h={62} r={8} tone="amber" />
            <TextStack
              x={74}
              y={348}
              gap={24}
              lines={[
                {
                  text: "Printer p = new Printer() { ... };",
                  size: 15,
                  mono: true,
                  bold: true,
                },
                { text: "익명 클래스", size: 13, tone: "amber" },
              ]}
            />
          </Panel>
        </Panel>
      </Svg>
    </Diagram>
  );
}

/** 34: Decision tree for choosing between top-level, static nested, inner, local, anonymous, and lambda. */
export function NestedAndInnerClass34() {
  const outcomes = [
    {
      x: 16,
      lines: [
        { text: "익명 클래스", size: 15, bold: true, tone: "green" as const },
      ],
    },
    {
      x: 188,
      lines: [
        { text: "지역 클래스", size: 15, bold: true, tone: "green" as const },
      ],
    },
    {
      x: 376,
      lines: [
        { text: "내부 클래스", size: 15, bold: true, tone: "green" as const },
      ],
    },
    {
      x: 548,
      lines: [
        { text: "정적 중첩", size: 15, bold: true, tone: "green" as const },
        { text: "클래스", size: 15, bold: true, tone: "green" as const },
      ],
    },
  ];
  return (
    <Diagram>
      <Svg width={720} height={536}>
        <SCard
          x={156}
          y={12}
          w={408}
          h={62}
          tone="soft"
          top={26}
          gap={22}
          lines={[
            { text: "특정 클래스 또는 블록에", size: 14, bold: true },
            { text: "사용 범위를 제한할 이유가 있는가?", size: 14, bold: true },
          ]}
        />

        {/* NO -> 일반 클래스 */}
        <SLine d="M564 43 H641 V92" head="open" />
        <SText x={604} y={34} anchor="middle" size={13} bold tone="red">
          NO
        </SText>
        <SCard
          x={578}
          y={94}
          w={126}
          h={52}
          tone="soft"
          top={31}
          lines={[{ text: "일반 클래스", size: 15, bold: true }]}
        />

        {/* YES -> 특정 블록에서만 사용하는가? */}
        <SLine d="M360 74 V122" head="open" />
        <SText x={374} y={102} size={13} bold tone="green">
          YES
        </SText>
        <SCard
          x={156}
          y={124}
          w={408}
          h={56}
          tone="soft"
          top={33}
          lines={[
            { text: "특정 블록에서만 사용하는가?", size: 14, bold: true },
          ]}
        />

        {/* Fork to 2 sub-questions */}
        <SLine d="M360 180 V212" />
        <SLine d="M180 212 H540" />
        <SLine d="M180 212 V242" head="open" />
        <SLine d="M540 212 V242" head="open" />
        <SText x={200} y={204} size={13} bold tone="green">
          YES
        </SText>
        <SText x={520} y={204} anchor="end" size={13} bold tone="red">
          NO
        </SText>

        <SCard
          x={16}
          y={244}
          w={328}
          h={70}
          tone="soft"
          top={30}
          gap={24}
          lines={[
            { text: "이름 없이 상위 타입을", size: 14, bold: true },
            { text: "구현하고 바로 생성할 것인가?", size: 14, bold: true },
          ]}
        />
        <SCard
          x={376}
          y={244}
          w={328}
          h={70}
          tone="soft"
          top={30}
          gap={24}
          lines={[
            { text: "바깥 인스턴스와", size: 14, bold: true },
            { text: "연결되어야 하는가?", size: 14, bold: true },
          ]}
        />

        {/* Fork to 4 leaf outcomes */}
        {[180, 540].map((cx) => (
          <g key={cx}>
            <SLine d={`M${cx} 314 V346`} />
            <SLine d={`M${cx - 86} 346 H${cx + 86}`} />
            <SLine d={`M${cx - 86} 346 V376`} head="open" />
            <SLine d={`M${cx + 86} 346 V376`} head="open" />
            <SText x={cx - 66} y={338} size={13} bold tone="green">
              YES
            </SText>
            <SText x={cx + 66} y={338} anchor="end" size={13} bold tone="red">
              NO
            </SText>
          </g>
        ))}

        {outcomes.map((o) => (
          <SCard
            key={o.x}
            x={o.x}
            y={378}
            w={156}
            h={64}
            tone="green"
            top={o.lines.length === 1 ? 37 : 27}
            gap={22}
            lines={o.lines}
          />
        ))}

        {/* Dashed suggestion from 익명 클래스 to lambda */}
        <SLine d="M94 442 V494 H222" dashed />
        <SCard
          x={224}
          y={466}
          w={272}
          h={58}
          tone="purple"
          top={25}
          gap={22}
          lines={[
            {
              text: "함수형 인터페이스라면",
              size: 14,
              bold: true,
              tone: "purple",
            },
            { text: "람다도 고려", size: 14, bold: true, tone: "purple" },
          ]}
        />
      </Svg>
    </Diagram>
  );
}
