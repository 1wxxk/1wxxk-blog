import { Diagram, Grid, SBox, SCard, SLine, SText, Svg } from "./parts";

/** A reference variable box with its address and a caption below. */
function RefVar({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <SBox x={x} y={y} w={90} h={40} r={6} tone="heavy" />
      <SText x={x + 45} y={y + 26} anchor="middle" size={17} bold>
        x001
      </SText>
      <SText x={x + 45} y={y + 62} anchor="middle" bold muted>
        {label}
      </SText>
    </g>
  );
}

/** Instance x001 with a Parent part and (optionally) a Child part. */
function Instance({
  x,
  y,
  child = true,
}: {
  x: number;
  y: number;
  child?: boolean;
}) {
  return (
    <g>
      <SText x={x + 10} y={y - 10} size={17} bold>
        x001
      </SText>
      <SBox x={x} y={y} w={290} h={child ? 180 : 150} r={6} tone="area" />
      <SBox x={x + 14} y={y + 14} w={170} h={70} r={6} tone="soft" />
      <SText x={x + 26} y={y + 42} mono bold size={14}>
        + parentMethod()
      </SText>
      <SText x={x + 204} y={y + 56} size={16} bold muted>
        Parent
      </SText>
      {child && (
        <>
          <SBox x={x + 14} y={y + 96} w={170} h={70} r={6} tone="green" />
          <SText x={x + 26} y={y + 124} mono bold size={14}>
            + childMethod()
          </SText>
          <SText x={x + 210} y={y + 138} size={16} bold muted>
            Child
          </SText>
        </>
      )}
    </g>
  );
}

export function Polymorphism01() {
  return (
    <Diagram>
      <Svg width={720} height={262}>
        <SCard
          x={230}
          y={14}
          w={260}
          h={86}
          tone="blue"
          lines={[
            { text: "Parent", size: 20, bold: true, tone: "blue" },
            { text: "parentMethod()", mono: true },
          ]}
          top={38}
          gap={30}
        />
        <SLine d="M360 166 V102" head="open" bold />
        <SText x={378} y={140} muted>
          extends
        </SText>
        <SCard
          x={230}
          y={166}
          w={260}
          h={86}
          tone="green"
          lines={[
            { text: "Child", size: 20, bold: true, tone: "green" },
            { text: "childMethod()", mono: true },
          ]}
          top={38}
          gap={30}
        />
      </Svg>
    </Diagram>
  );
}

/** A Child instance can be seen as Parent; a Parent instance has no Child part. */
export function Polymorphism02() {
  return (
    <Diagram>
      <Grid cols={2}>
        <div className="ld-card ld-card-left">
          <div className="ld-card-head">
            <span>실제 생성된 Child 객체</span>
            <span className="ld-badge ld-badge-green">참조 가능</span>
          </div>
          <div className="ld-card-body">
            <div className="ld-region">
              <strong>Parent 영역</strong>
              <code>parentMethod()</code>
            </div>
            <div className="ld-region">
              <strong>Child 영역</strong>
              <code>childMethod()</code>
            </div>
          </div>
          <div className="ld-card-foot ld-left">
            Child 객체에는 Parent 부분이 있으므로{" "}
            <strong className="ld-green">
              Parent 타입으로 참조할 수 있습니다.
            </strong>
          </div>
        </div>
        <div className="ld-card ld-card-left">
          <div className="ld-card-head">
            <span>실제 생성된 Parent 객체</span>
            <span className="ld-badge ld-badge-red">참조 불가</span>
          </div>
          <div className="ld-card-body">
            <div className="ld-region">
              <strong>Parent 영역</strong>
              <code>parentMethod()</code>
            </div>
            <div className="ld-region ld-region-missing">
              <strong>× Child 영역 없음</strong>
              <code>childMethod()</code>가 존재하지 않음
            </div>
          </div>
          <div className="ld-card-foot ld-left">
            Parent 객체에는 Child 부분이 없으므로{" "}
            <strong className="ld-red">
              Child 타입으로 참조할 수 없습니다.
            </strong>
          </div>
        </div>
      </Grid>
    </Diagram>
  );
}

/** Downcast: poly's x001 is copied into a Child variable, which can call childMethod(). */
export function Polymorphism04() {
  return (
    <Diagram>
      <Svg width={720} height={300}>
        <Instance x={420} y={50} />
        <RefVar x={80} y={16} label="Parent poly" />
        <RefVar x={80} y={208} label="Child child" />
        <SLine d="M78 36 C 0 70, 0 196, 76 226" head="open" tone="blue" bold />
        <SText x={56} y={128} bold tone="blue">
          1. 다운캐스팅
        </SText>
        <SText x={56} y={152} mono size={13}>
          Child child = (Child) poly
        </SText>
        <SLine
          d="M172 228 C 280 228, 330 204, 436 204"
          head="open"
          tone="green"
          bold
        />
        <SText x={300} y={256} bold tone="green">
          2. childMethod() 호출
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Temporary downcast: ((Child) poly).childMethod() without a new variable. */
export function Polymorphism06() {
  return (
    <Diagram>
      <Svg width={720} height={244}>
        <Instance x={420} y={48} />
        <RefVar x={40} y={60} label="Parent poly" />
        <SLine d="M132 70 C 230 22, 330 30, 434 82" head="open" dashed />
        <SText x={262} y={64} anchor="middle" muted>
          기존 참조
        </SText>
        <SLine
          d="M132 92 C 240 120, 320 170, 434 172"
          head="open"
          tone="green"
          bold
        />
        <SText x={30} y={180} bold tone="green">
          일시적 다운캐스팅
        </SText>
        <SText x={30} y={204} mono size={13}>
          ((Child) poly).childMethod()
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Parent ← Child ← Grandson with upcasting (implicit) and downcasting (explicit) directions. */
export function Polymorphism07() {
  const boxes = [
    { y: 20, name: "Parent", tone: "blue" as const },
    { y: 138, name: "Child", tone: "green" as const },
    { y: 256, name: "Grandson", tone: "purple" as const },
  ];
  return (
    <Diagram>
      <Svg width={720} height={340}>
        {boxes.map((b) => (
          <SCard
            key={b.name}
            x={260}
            y={b.y}
            w={200}
            h={64}
            tone={b.tone}
            lines={[{ text: b.name, size: 19, bold: true }]}
            top={39}
          />
        ))}
        <SLine d="M360 254 V206" head="open" />
        <SLine d="M360 136 V88" head="open" />
        <SLine d="M160 304 V32" head="open" tone="blue" bold />
        <SText x={142} y={168} anchor="end" size={18} bold tone="blue">
          업캐스팅
        </SText>
        <SText x={142} y={194} anchor="end" tone="blue">
          자동 변환
        </SText>
        <SLine d="M560 32 V304" head="open" tone="amber" bold />
        <SText x={578} y={168} size={18} bold tone="amber">
          다운캐스팅
        </SText>
        <SText x={578} y={194} tone="amber">
          명시적 변환
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Downcasting a real Parent instance: there is no Child part, so it fails at runtime. */
export function Polymorphism08() {
  return (
    <Diagram>
      <Svg width={720} height={306}>
        <RefVar x={120} y={16} label="Parent parent2" />
        <RefVar x={120} y={212} label="Child child2" />
        <SLine
          d="M118 36 C 40 70, 40 200, 116 230"
          head="open"
          tone="blue"
          bold
        />
        <SText x={74} y={132} bold tone="blue">
          다운캐스팅
        </SText>
        <SText x={74} y={156} mono size={13}>
          Child child2 = (Child) parent2
        </SText>
        <SLine d="M212 36 C 320 36, 360 120, 450 128" head="open" />

        <SText x={460} y={88} size={17} bold>
          x001
        </SText>
        <SBox x={450} y={98} w={256} h={150} r={6} tone="area" />
        <SBox x={464} y={112} w={160} h={56} r={6} tone="soft" />
        <SText x={476} y={146} mono bold size={14}>
          + parentMethod()
        </SText>
        <SText x={640} y={146} size={16} bold muted>
          Parent
        </SText>
        <SText x={590} y={202} anchor="middle" muted>
          Child 인스턴스 없음
        </SText>
        <SText x={590} y={228} anchor="middle" bold tone="red">
          런타임 오류
        </SText>
        <SText x={578} y={280} anchor="middle" size={18} bold tone="red">
          new Parent()
        </SText>

        <SLine d="M212 232 C 320 232, 380 216, 470 212" tone="red" bold />
        <SLine d="M462 202 L482 222 M482 202 L462 222" tone="red" bold />
      </Svg>
    </Diagram>
  );
}
