import {
  Card,
  Diagram,
  Grid,
  SBox,
  SCard,
  SLine,
  SText,
  Svg,
  type SvgTone,
} from "./parts";

/** Small padlock icon indicating an immutable object. */
function LockIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className="ld-s-line ld-s-line-amber"
        d="M4 9 V6 A4 4 0 0 1 12 6 V9"
      />
      <SBox x={2} y={9} w={12} h={10} r={2} tone="amber" />
    </g>
  );
}

/** Member instance box with name field and inner address reference box. */
function MemberCard({
  x,
  y,
  varName,
  memberName,
  addr,
  tone,
}: {
  x: number;
  y: number;
  varName: string;
  memberName: string;
  addr: string;
  tone: SvgTone;
}) {
  return (
    <g>
      <SBox x={x} y={y} w={268} h={148} r={12} />
      <SText x={x + 134} y={y + 32} anchor="middle" size={18} bold>
        {varName}
      </SText>
      <SText x={x + 22} y={y + 68} size={15}>
        name = {memberName}
      </SText>
      <SBox x={x + 18} y={y + 84} w={232} h={46} r={8} tone={tone} />
      <SText x={x + 134} y={y + 112} anchor="middle" size={15} bold mono>
        address = {addr}
      </SText>
    </g>
  );
}

/** Primitive assignment copies the actual value; changing b does not affect a. */
export function ImmutableObject01() {
  return (
    <Diagram
      title="기본형의 값 복사"
      note="각 변수가 독립적으로 값을 가지고 있습니다."
    >
      <Svg width={720} height={212}>
        <SCard
          x={44}
          y={24}
          w={230}
          h={124}
          tone="soft"
          lines={[
            { text: "int a", mono: true, size: 16, muted: true },
            { text: "10", size: 34, bold: true },
          ]}
          top={44}
          gap={50}
        />
        <SText x={159} y={184} anchor="middle" size={16} bold>
          기존 값 유지
        </SText>
        <SLine d="M286 86 H424" head="open" bold />
        <SText x={355} y={68} anchor="middle" size={15} bold muted>
          복사
        </SText>
        <SCard
          x={446}
          y={24}
          w={230}
          h={124}
          tone="green"
          lines={[
            { text: "int b", mono: true, size: 16, muted: true },
            { text: "20", size: 34, bold: true, tone: "green" },
          ]}
          top={44}
          gap={50}
        />
        <SText x={561} y={184} anchor="middle" size={16} bold tone="green">
          10 → 20
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Reference assignment copies the address x001; both variables point to one Address object. */
export function ImmutableObject02() {
  return (
    <Diagram
      title="참조형의 참조값 복사"
      note="변수는 2개지만 Address 객체는 1개"
    >
      <Svg width={720} height={272}>
        <SText x={144} y={32} anchor="middle" size={16} bold mono>
          Address a
        </SText>
        <SCard
          x={40}
          y={44}
          w={208}
          h={74}
          tone="soft"
          lines={[{ text: "x001", size: 22, bold: true, mono: true }]}
          top={45}
        />
        <SText x={144} y={168} anchor="middle" size={16} bold mono>
          Address b
        </SText>
        <SCard
          x={40}
          y={180}
          w={208}
          h={74}
          tone="soft"
          lines={[{ text: "x001", size: 22, bold: true, mono: true }]}
          top={45}
        />
        <SLine
          d="M250 81 C 340 81, 360 124, 434 128"
          tone="blue"
          head="open"
          bold
        />
        <SLine
          d="M250 217 C 340 217, 360 170, 434 166"
          tone="blue"
          head="open"
          bold
        />
        <SCard
          x={444}
          y={72}
          w={236}
          h={152}
          tone="blue"
          lines={[
            { text: "객체 x001", size: 17, bold: true },
            { text: "value", mono: true, size: 15, muted: true },
            { text: "부산", size: 30, bold: true, tone: "red" },
          ]}
          top={38}
          gap={40}
        />
      </Svg>
    </Diagram>
  );
}

/** Two MemberV1 objects share one mutable Address x001; mutating B affects A. */
export function ImmutableObject03() {
  return (
    <Diagram
      title="회원 객체는 2개, 주소 객체는 1개"
      note="회원 B만 이사했는데 회원 A까지 강제 이사당했습니다."
    >
      <Svg width={720} height={340}>
        <MemberCard
          x={28}
          y={14}
          varName="memberA"
          memberName="회원A"
          addr="x001"
          tone="blue"
        />
        <MemberCard
          x={28}
          y={180}
          varName="memberB"
          memberName="회원B"
          addr="x001"
          tone="blue"
        />
        <SLine
          d="M280 121 C 348 121, 362 152, 412 156"
          tone="blue"
          head="open"
          bold
        />
        <SLine
          d="M280 287 C 348 287, 362 212, 412 204"
          tone="blue"
          head="open"
          bold
        />
        <SCard
          x={422}
          y={104}
          w={270}
          h={154}
          tone="red"
          lines={[
            { text: "Address x001", size: 18, bold: true },
            { text: "value", mono: true, size: 15, muted: true },
            { text: "서울 → 부산", size: 26, bold: true, tone: "red" },
          ]}
          top={38}
          gap={42}
        />
      </Svg>
    </Diagram>
  );
}

/** ImmutableAddress card with padlock icon next to address. */
function ImmutableAddressCard({
  x,
  y,
  addr,
  city,
  tone,
}: {
  x: number;
  y: number;
  addr: string;
  city: string;
  tone: SvgTone;
}) {
  return (
    <g>
      <SBox x={x} y={y} w={278} h={148} r={12} tone={tone} />
      <SText x={x + 139} y={y + 34} anchor="middle" size={17} bold>
        ImmutableAddress
      </SText>
      <SText x={x + 124} y={y + 66} anchor="middle" size={16} mono muted>
        {addr}
      </SText>
      <LockIcon x={x + 156} y={y + 49} />
      <SText x={x + 139} y={y + 118} anchor="middle" size={28} bold>
        {city}
      </SText>
    </g>
  );
}

/** With ImmutableAddress, memberB receives a new x002 instance while memberA keeps x001. */
export function ImmutableObject04() {
  return (
    <Diagram
      title="기존 주소를 유지하고 새로운 주소 객체를 생성"
      note="회원 B의 주소 참조값만 변경됩니다."
    >
      <Svg width={720} height={340}>
        <MemberCard
          x={28}
          y={14}
          varName="memberA"
          memberName="회원A"
          addr="x001"
          tone="blue"
        />
        <MemberCard
          x={28}
          y={180}
          varName="memberB"
          memberName="회원B"
          addr="x002"
          tone="green"
        />
        <SLine d="M280 121 H404" tone="blue" head="open" bold />
        <SLine d="M280 287 H404" tone="green" head="open" bold />
        <ImmutableAddressCard
          x={414}
          y={14}
          addr="x001"
          city="서울"
          tone="blue"
        />
        <ImmutableAddressCard
          x={414}
          y={180}
          addr="x002"
          city="부산"
          tone="green"
        />
      </Svg>
    </Diagram>
  );
}

/** Ignoring the return value of obj1.add(20) leaves the new x002(30) object unreferenced (GC target). */
export function ImmutableObject05() {
  return (
    <Diagram note="반환값을 변수에 저장하지 않으면 새로 생성된 x002(30) 객체는 참조되지 않아 GC 대상이 됩니다.">
      <Svg width={720} height={316}>
        <SText x={150} y={28} anchor="middle" size={15} bold muted>
          참조 변수
        </SText>
        <SText x={544} y={28} anchor="middle" size={15} bold muted>
          불변 객체
        </SText>

        <SCard
          x={36}
          y={58}
          w={228}
          h={106}
          tone="soft"
          lines={[
            { text: "obj1", mono: true, size: 16, muted: true },
            { text: "x001", mono: true, size: 24, bold: true },
          ]}
          top={42}
          gap={38}
        />
        <SLine d="M266 111 H404" tone="blue" head="open" bold />

        <SBox x={414} y={48} w={260} h={124} r={12} tone="blue" />
        <SText x={530} y={84} anchor="middle" size={16} mono muted>
          x001
        </SText>
        <LockIcon x={562} y={67} />
        <SText x={544} y={142} anchor="middle" size={32} bold>
          10
        </SText>

        <SText x={150} y={232} anchor="middle" size={17} bold tone="red">
          참조하지 않음
        </SText>
        <SText x={150} y={260} anchor="middle" size={15} muted>
          GC 대상
        </SText>

        <SBox x={414} y={188} w={260} h={116} r={12} dashed />
        <SText x={530} y={222} anchor="middle" size={16} mono muted>
          x002
        </SText>
        <LockIcon x={562} y={205} />
        <SText x={544} y={276} anchor="middle" size={32} bold>
          30
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Three backend reasons for designing immutable classes: cache, multithreading, JPA value types. */
export function ImmutableObject06() {
  const reasons = [
    {
      title: "캐시 안정성",
      desc: "여러 요청이 캐시에 저장된 객체를 공유하더라도, 특정 요청이 객체의 내부 상태를 변경하는 문제를 막을 수 있습니다.",
      tone: "blue" as const,
    },
    {
      title: "멀티스레드 안전성",
      desc: "여러 스레드가 하나의 불변 객체에 동시에 접근하더라도 객체의 내부 값이 변경되지 않습니다. 따라서 공유 상태의 변경으로 인한 동시성 문제가 줄어듭니다.",
      tone: "green" as const,
    },
    {
      title: "JPA 값 타입",
      desc: "주소, 금액처럼 값 자체가 중요한 객체를 불변으로 설계하면 여러 엔티티가 값을 공유하면서 발생하는 사이드 이펙트를 방지할 수 있습니다.",
      tone: "amber" as const,
    },
  ];
  return (
    <Diagram>
      <Grid cols={1}>
        {reasons.map((item) => (
          <Card key={item.title} title={item.title} tone={item.tone} left>
            <div className="ld-muted">{item.desc}</div>
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}
