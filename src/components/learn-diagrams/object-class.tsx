import { Fragment } from "react";
import {
  Card,
  Diagram,
  Down,
  SBox,
  SCard,
  SLine,
  SText,
  Svg,
  type SvgTone,
} from "./parts";

type InstancePart = {
  label: string;
  methods: string[];
  tone?: SvgTone;
};

/** Reference variable box (e.g. x001) with its declaration label below. */
function VarBox({
  x,
  y,
  addr,
  label,
  w = 96,
}: {
  x: number;
  y: number;
  addr: string;
  label: string;
  w?: number;
}) {
  return (
    <g>
      <SBox x={x} y={y} w={w} h={44} r={6} tone="heavy" />
      <SText x={x + w / 2} y={y + 28} anchor="middle" size={17} bold mono>
        {addr}
      </SText>
      <SText x={x + w / 2} y={y + 68} anchor="middle" size={14} bold muted>
        {label}
      </SText>
    </g>
  );
}

/** Heap instance box with address header and stacked inheritance sections. */
function InstanceBox({
  x,
  y,
  w,
  innerW,
  addr,
  parts,
  partH = 60,
  gap = 10,
}: {
  x: number;
  y: number;
  w: number;
  innerW: number;
  addr: string;
  parts: InstancePart[];
  partH?: number;
  gap?: number;
}) {
  const pad = 14;
  const totalH = pad * 2 + parts.length * partH + (parts.length - 1) * gap;
  const labelX = x + pad + innerW + (w - pad - innerW) / 2;
  return (
    <g>
      <SText x={x + 4} y={y - 10} size={16} bold muted mono>
        {addr}
      </SText>
      <SBox x={x} y={y} w={w} h={totalH} r={8} tone="area" />
      {parts.map((part, idx) => {
        const py = y + pad + idx * (partH + gap);
        const startY = part.methods.length === 1 ? py + partH / 2 + 5 : py + 24;
        return (
          <g key={`${addr}-${part.label}`}>
            <SBox
              x={x + pad}
              y={py}
              w={innerW}
              h={partH}
              r={6}
              tone={part.tone ?? "soft"}
            />
            {part.methods.map((method, mi) => (
              <SText
                key={`${part.label}-${method}`}
                x={x + pad + innerW / 2}
                y={startY + mi * 22}
                anchor="middle"
                size={14}
                bold
                mono
              >
                {method}
              </SText>
            ))}
            <SText
              x={labelX}
              y={py + partH / 2 + 5}
              anchor="middle"
              size={15}
              bold
              muted
            >
              {part.label}
            </SText>
          </g>
        );
      })}
    </g>
  );
}

/** Object ← Parent (implicit) ← Child (explicit) inheritance hierarchy. */
export function ObjectClass01() {
  return (
    <Diagram note="Child는 Parent와 Object의 상속 가능한 메서드를 사용할 수 있습니다.">
      <Svg width={720} height={382}>
        <SCard
          x={190}
          y={14}
          w={340}
          h={94}
          tone="soft"
          lines={[
            { text: "Object", size: 20, bold: true },
            { text: "toString(), equals()", mono: true, size: 14 },
            { text: "getClass()", mono: true, size: 14 },
          ]}
          top={32}
          gap={24}
        />
        <SLine d="M360 154 V112" head="open" bold />
        <SText x={378} y={138} size={14} muted>
          묵시적 상속
        </SText>
        <SCard
          x={190}
          y={156}
          w={340}
          h={82}
          tone="blue"
          lines={[
            { text: "Parent", size: 20, bold: true },
            { text: "parentMethod()", mono: true, size: 14 },
          ]}
          top={34}
          gap={28}
        />
        <SLine d="M360 284 V242" head="open" bold />
        <SText x={378} y={268} size={14} muted>
          명시적 상속
        </SText>
        <SCard
          x={190}
          y={286}
          w={340}
          h={82}
          tone="green"
          lines={[
            { text: "Child", size: 20, bold: true },
            { text: "childMethod()", mono: true, size: 14 },
          ]}
          top={34}
          gap={28}
        />
      </Svg>
    </Diagram>
  );
}

/** child.toString() climbs from Child → Parent → Object inside the x001 instance. */
export function ObjectClass02() {
  return (
    <Diagram note="Child와 Parent에 toString()이 없으므로 부모 방향인 Object까지 올라가 메서드를 찾습니다.">
      <Svg width={720} height={270}>
        <VarBox x={28} y={176} addr="x001" label="Child child" />
        <InstanceBox
          x={376}
          y={32}
          w={316}
          innerW={196}
          addr="x001"
          parts={[
            { label: "Object", methods: ["toString()", "..."], tone: "blue" },
            { label: "Parent", methods: ["parentMethod()"] },
            { label: "Child", methods: ["childMethod()"] },
          ]}
        />
        <SLine d="M126 198 H386" head="open" bold />
        <SText x={254} y={224} anchor="middle" size={14} bold muted>
          toString() 호출
        </SText>
        <SLine
          d="M388 184 C 334 176, 334 150, 386 142"
          head="open"
          bold
          tone="blue"
        />
        <SLine
          d="M388 114 C 334 106, 334 80, 386 72"
          head="open"
          bold
          tone="blue"
        />
      </Svg>
    </Diagram>
  );
}

/** Unrelated Dog and Car classes both inherit from Object. */
export function ObjectClass03() {
  return (
    <Diagram note="Dog와 Car는 서로 관계가 없지만 Object라는 공통 타입으로 참조할 수 있습니다.">
      <Svg width={720} height={316}>
        <SCard
          x={210}
          y={14}
          w={300}
          h={82}
          tone="soft"
          lines={[
            { text: "Object", size: 20, bold: true },
            { text: "공통 부모", muted: true },
          ]}
          top={36}
          gap={26}
        />
        <SLine d="M190 162 V132 H530 V162" bold />
        <SLine d="M360 132 V100" head="open" bold />
        <SCard
          x={50}
          y={162}
          w={280}
          h={94}
          tone="blue"
          lines={[
            { text: "Dog", size: 20, bold: true },
            { text: "sound()", mono: true, size: 15 },
          ]}
          top={40}
          gap={28}
        />
        <SCard
          x={390}
          y={162}
          w={280}
          h={94}
          tone="teal"
          lines={[
            { text: "Car", size: 20, bold: true },
            { text: "move()", mono: true, size: 15 },
          ]}
          top={40}
          gap={28}
        />
        <SText x={190} y={292} anchor="middle" mono size={16}>
          Object dog
        </SText>
        <SText x={530} y={292} anchor="middle" mono size={16}>
          Object car
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Downcasting Object obj to Dog dog to invoke sound(). */
export function ObjectClass04() {
  return (
    <Diagram note="Object 타입 참조를 Dog 타입으로 다운캐스팅하면 Dog의 sound()를 호출할 수 있습니다.">
      <Svg width={720} height={240}>
        <VarBox x={64} y={20} addr="x001" label="Object obj" />
        <VarBox x={64} y={148} addr="x001" label="Dog dog" />
        <SLine
          d="M62 42 C 14 68, 14 134, 60 162"
          head="open"
          bold
          tone="blue"
        />
        <SText x={112} y={118} anchor="middle" size={14} bold tone="blue">
          다운캐스팅
        </SText>
        <InstanceBox
          x={386}
          y={44}
          w={304}
          innerW={186}
          addr="x001"
          parts={[
            { label: "Object", methods: ["toString()", "..."] },
            { label: "Dog", methods: ["sound()"], tone: "blue" },
          ]}
        />
        <SLine d="M162 170 H396" head="open" bold />
        <SText x={278} y={196} anchor="middle" size={14} bold muted>
          sound() 호출
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Object[] array holding Dog (x001), Car (x002), and Object (x003) references. */
export function ObjectClass05() {
  const cells = [
    { idx: "[0]", addr: "x001", x: 244 },
    { idx: "[1]", addr: "x002", x: 326 },
    { idx: "[2]", addr: "x003", x: 408 },
  ];
  return (
    <Diagram note="Object[] 배열은 Object를 상속하는 모든 타입의 객체 참조를 함께 담을 수 있습니다.">
      <Svg width={740} height={378}>
        <VarBox x={24} y={20} addr="x005" label="Object[] objects" />
        <SLine d="M122 42 H234" head="open" bold />
        <SText x={244} y={32} size={16} bold mono>
          x005
        </SText>
        {cells.map((cell) => (
          <g key={cell.idx}>
            <SBox x={cell.x} y={42} w={82} h={42} r={4} tone="soft" />
            <SText x={cell.x + 41} y={68} anchor="middle" size={15} bold mono>
              {cell.addr}
            </SText>
            <SText
              x={cell.x + 41}
              y={104}
              anchor="middle"
              size={13}
              bold
              muted
              mono
            >
              {cell.idx}
            </SText>
          </g>
        ))}

        <SLine d="M244 74 C 174 96, 134 136, 108 184" head="open" bold />
        <SLine d="M352 110 C 344 138, 344 160, 352 184" head="open" bold />
        <SLine d="M490 74 C 556 96, 594 136, 616 184" head="open" bold />

        <InstanceBox
          x={16}
          y={214}
          w={216}
          innerW={126}
          addr="x001"
          partH={54}
          parts={[
            { label: "Object", methods: ["toString()", "..."] },
            { label: "Dog", methods: ["sound()"], tone: "blue" },
          ]}
        />
        <InstanceBox
          x={262}
          y={214}
          w={216}
          innerW={126}
          addr="x002"
          partH={54}
          parts={[
            { label: "Object", methods: ["toString()", "..."] },
            { label: "Car", methods: ["move()"], tone: "teal" },
          ]}
        />
        <InstanceBox
          x={508}
          y={214}
          w={216}
          innerW={126}
          addr="x003"
          partH={54}
          parts={[{ label: "Object", methods: ["toString()", "..."] }]}
        />
      </Svg>
    </Diagram>
  );
}

/** Anatomy of Object.toString(): class name + @ + hex hashCode. */
export function ObjectClass06() {
  return (
    <Diagram>
      <Svg width={720} height={134}>
        <SBox x={144} y={20} w={228} h={52} r={10} tone="blue" />
        <SText x={258} y={52} anchor="middle" size={18} bold mono tone="blue">
          java.lang.Object
        </SText>
        <SText x={398} y={53} anchor="middle" size={20} bold>
          @
        </SText>
        <SBox x={424} y={20} w={150} h={52} r={10} tone="teal" />
        <SText x={499} y={52} anchor="middle" size={18} bold mono tone="teal">
          a09ee92
        </SText>
        <SText x={258} y={108} anchor="middle" size={14} muted>
          패키지를 포함한 클래스 이름
        </SText>
        <SText x={499} y={108} anchor="middle" size={14} muted>
          16진수 해시코드
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Call chain from System.out.println(dog) down to dog.toString(). */
export function ObjectClass07() {
  const steps: { text: string; mono?: boolean; tone?: "blue" }[] = [
    { text: "System.out.println(dog)", mono: true },
    { text: "println(Object x)", mono: true },
    { text: "String.valueOf(x)", mono: true },
    { text: "dog.toString()", mono: true, tone: "blue" },
    { text: "문자열 출력" },
  ];
  return (
    <Diagram>
      <div className="ld-flow">
        {steps.map((step, idx) => (
          <Fragment key={step.text}>
            {idx > 0 && <Down />}
            <Card
              tone={step.tone ?? "plain"}
              title={step.mono ? <code>{step.text}</code> : step.text}
            />
          </Fragment>
        ))}
      </div>
    </Diagram>
  );
}

/** Car inherits default Object.toString(), while Dog overrides toString(). */
export function ObjectClass08() {
  return (
    <Diagram note="Car는 기본 toString()을 그대로 사용하고, Dog는 toString()을 재정의(오버라이딩)했습니다.">
      <Svg width={720} height={312}>
        <SText x={360} y={26} anchor="middle" size={17} bold muted>
          Object
        </SText>
        <SCard
          x={240}
          y={38}
          w={240}
          h={78}
          tone="soft"
          lines={[
            { text: "toString()", mono: true, bold: true, size: 16 },
            { text: "...", mono: true, muted: true },
          ]}
          top={34}
          gap={26}
        />
        <SLine d="M210 192 L318 120" head="open" bold />
        <SLine d="M510 192 L402 120" head="open" bold />
        <SCard
          x={84}
          y={192}
          w={220}
          h={86}
          lines={[{ text: "carName", mono: true, bold: true, size: 16 }]}
          top={48}
        />
        <SText x={194} y={302} anchor="middle" size={17} bold muted>
          Car
        </SText>
        <SCard
          x={416}
          y={192}
          w={220}
          h={86}
          tone="green"
          lines={[
            { text: "dogName", mono: true, size: 15 },
            { text: "age", mono: true, size: 15 },
            {
              text: "toString()",
              mono: true,
              bold: true,
              size: 16,
              tone: "green",
            },
          ]}
          top={24}
          gap={24}
        />
        <SText x={526} y={302} anchor="middle" size={17} bold muted>
          Dog
        </SText>
      </Svg>
    </Diagram>
  );
}

/** BadObjectPrinter depends directly on every concrete class (violating OCP). */
export function ObjectClass10() {
  const classes: { name: string; x: number; added?: boolean }[] = [
    { name: "Car", x: 30 },
    { name: "Dog", x: 200 },
    { name: "Cat", x: 370, added: true },
    { name: "User", x: 540, added: true },
  ];
  return (
    <Diagram note="구체적인 클래스에 직접 의존하는 구조">
      <Svg width={720} height={310}>
        <SCard
          x={150}
          y={14}
          w={420}
          h={74}
          tone="red"
          lines={[{ text: "BadObjectPrinter", size: 20, bold: true }]}
          top={45}
        />
        <SLine d="M360 88 V130 H105 V178" head="open" bold />
        <SLine d="M275 130 V178" head="open" bold />
        <SLine d="M360 88 V130 H615 V178" tone="red" dashed head="open" bold />
        <SLine d="M445 130 V178" tone="red" dashed head="open" bold />
        {classes.map((item) => (
          <SCard
            key={item.name}
            x={item.x}
            y={180}
            w={150}
            h={72}
            tone={item.added ? "red" : undefined}
            dashed={item.added}
            lines={[{ text: item.name, size: 18, bold: true }]}
            top={43}
          />
        ))}
        <SText x={530} y={290} anchor="middle" size={15} bold tone="red">
          추가할 때마다 수정 필요
        </SText>
      </Svg>
    </Diagram>
  );
}

/** ObjectPrinter depends only on abstract Object, satisfying OCP. */
export function ObjectClass11() {
  const classes: { name: string; x: number; tone?: SvgTone }[] = [
    { name: "Car", x: 30 },
    { name: "Dog", x: 200 },
    { name: "Cat", x: 370, tone: "green" },
    { name: "User", x: 540, tone: "green" },
  ];
  return (
    <Diagram note="Cat이나 User가 추가되어도 ObjectPrinter는 수정할 필요가 없습니다.">
      <Svg width={720} height={378}>
        <SCard
          x={190}
          y={14}
          w={340}
          h={68}
          tone="green"
          lines={[{ text: "ObjectPrinter", size: 20, bold: true }]}
          top={42}
        />
        <SLine d="M360 82 V128" head="open" bold />
        <SCard
          x={210}
          y={132}
          w={300}
          h={82}
          tone="blue"
          lines={[
            { text: "Object", size: 20, bold: true },
            { text: "toString()", mono: true, size: 15 },
          ]}
          top={36}
          gap={28}
        />
        <SLine d="M105 292 V252 H360" bold />
        <SLine d="M275 292 V252" bold />
        <SLine d="M615 292 V252 H360" tone="green" bold />
        <SLine d="M445 292 V252" tone="green" bold />
        <SLine d="M360 252 V218" tone="green" head="open" bold />
        {classes.map((item) => (
          <SCard
            key={item.name}
            x={item.x}
            y={294}
            w={150}
            h={68}
            tone={item.tone}
            lines={[{ text: item.name, size: 18, bold: true }]}
            top={41}
          />
        ))}
      </Svg>
    </Diagram>
  );
}

/** IntelliJ Generate menu highlighting equals() and hashCode(). */
export function ObjectClass12() {
  const items: { label: string; shortcut?: string; active?: boolean }[] = [
    { label: "Constructor" },
    { label: "Getter" },
    { label: "Setter" },
    { label: "Getter and Setter" },
    { label: "equals() and hashCode()", active: true },
    { label: "toString()" },
    { label: "Override Methods...", shortcut: "Ctrl+O" },
    { label: "Test..." },
    { label: "Copyright" },
  ];
  return (
    <Diagram note="IntelliJ Generate 메뉴(⌘N / Alt+Insert)에서 equals() and hashCode()를 자동 생성할 수 있습니다.">
      <Svg width={720} height={366}>
        <SBox x={200} y={12} w={320} h={342} r={10} />
        <SBox x={200} y={12} w={320} h={42} r={10} tone="soft" />
        <SLine d="M200 54 H520" />
        <SText x={222} y={39} size={16} bold>
          Generate
        </SText>
        {items.map((item, idx) => {
          const rowY = 64 + idx * 31;
          return (
            <g key={item.label}>
              {item.active && (
                <SBox x={212} y={rowY} w={296} h={28} r={6} tone="blue" />
              )}
              <SText
                x={224}
                y={rowY + 19}
                size={14}
                bold={item.active}
                tone={item.active ? "blue" : undefined}
              >
                {item.label}
              </SText>
              {item.shortcut && (
                <SText x={496} y={rowY + 19} anchor="end" size={13} muted>
                  {item.shortcut}
                </SText>
              )}
            </g>
          );
        })}
      </Svg>
    </Diagram>
  );
}
