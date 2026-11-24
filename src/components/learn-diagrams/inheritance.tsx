import {
  Card,
  Diagram,
  Down,
  Grid,
  Lines,
  SBox,
  SCard,
  SLine,
  SText,
  Svg,
  type SvgTone,
} from "./parts";

/** A UML-ish class box: name header, a rule, then left-aligned members. */
function ClassBox({
  x,
  y,
  w,
  name,
  members,
  tone,
  nameTone,
}: {
  x: number;
  y: number;
  w: number;
  name: string;
  members: { text: string; tone?: SvgTone }[];
  tone?: SvgTone;
  nameTone?: SvgTone;
}) {
  const h = 52 + members.length * 26;
  return (
    <g>
      <SBox x={x} y={y} w={w} h={h} r={8} tone={tone} />
      <SText
        x={x + w / 2}
        y={y + 27}
        anchor="middle"
        size={17}
        bold
        tone={nameTone}
      >
        {name}
      </SText>
      <SLine d={`M${x} ${y + 40} H${x + w}`} tone={tone} />
      {members.map((m, i) => (
        <SText
          key={m.text}
          x={x + 16}
          y={y + 64 + i * 26}
          mono
          tone={m.tone}
          bold={!!m.tone}
        >
          {m.text}
        </SText>
      ))}
    </g>
  );
}

export function Inheritance01() {
  return (
    <Diagram note="두 클래스가 똑같은 move()를 각자 따로 가지고 있습니다.">
      <Grid cols={2} keep>
        <Card title="ElectricCar" rule left>
          <Lines
            items={[
              <code key="m" className="ld-amber">
                + move()
              </code>,
              <code key="c">+ charge()</code>,
            ]}
          />
        </Card>
        <Card title="GasCar" rule left>
          <Lines
            items={[
              <code key="m" className="ld-amber">
                + move()
              </code>,
              <code key="f">+ fillUp()</code>,
            ]}
          />
        </Card>
      </Grid>
    </Diagram>
  );
}

/** Car on top, ElectricCar and GasCar below, joined by an extends triangle. */
export function Inheritance02() {
  return (
    <Diagram note="상속 관계의 화살표는 자식 클래스에서 부모 클래스를 향합니다.">
      <Svg width={720} height={318}>
        <SCard
          x={200}
          y={16}
          w={320}
          h={84}
          lines={[
            { text: "Car (부모 클래스)", size: 18, bold: true },
            { text: "move() — 자동차의 공통 기능", muted: true },
          ]}
          top={36}
        />
        <SLine d="M190 214 V166 H530 V214" />
        <SLine d="M360 166 V102" head="tri" />
        <SText x={200} y={196} size={13} muted>
          extends
        </SText>
        <SText x={540} y={196} size={13} muted>
          extends
        </SText>
        <SCard
          x={40}
          y={214}
          w={300}
          h={92}
          tone="blue"
          lines={[
            { text: "ElectricCar", size: 18, bold: true },
            { text: "move() 상속", muted: true },
            { text: "charge()", bold: true, mono: true },
          ]}
          top={30}
          gap={25}
        />
        <SCard
          x={380}
          y={214}
          w={300}
          h={92}
          tone="green"
          lines={[
            { text: "GasCar", size: 18, bold: true },
            { text: "move() 상속", muted: true },
            { text: "fillUp()", bold: true, mono: true },
          ]}
          top={30}
          gap={25}
        />
      </Svg>
    </Diagram>
  );
}

/** One reference x001 pointing at a single instance that holds a Car part and an ElectricCar part. */
export function Inheritance03() {
  return (
    <Diagram>
      <Svg width={720} height={236}>
        <SBox x={60} y={112} w={100} h={44} r={6} tone="heavy" />
        <SText x={110} y={140} anchor="middle" size={18} bold>
          x001
        </SText>
        <SText x={110} y={182} anchor="middle" bold>
          <tspan className="ld-t-blue">ElectricCar</tspan> electricCar
        </SText>

        <SText x={420} y={30} size={18} bold>
          x001
        </SText>
        <SBox x={410} y={40} w={296} h={184} r={6} tone="area" />
        <SBox x={426} y={56} w={160} h={74} r={6} tone="soft" />
        <SText x={440} y={84} mono bold>
          + move()
        </SText>
        <SText x={604} y={100} size={17} bold muted>
          Car
        </SText>
        <SBox x={426} y={138} w={160} h={74} r={6} tone="blue" />
        <SText x={440} y={166} mono bold>
          + charge()
        </SText>
        <SText x={598} y={182} size={17} bold muted>
          ElectricCar
        </SText>
        {/* Drawn after the boxes so the instance fill cannot hide the arrow head. */}
        <SLine d="M162 134 C 260 134, 320 160, 422 160" head="open" bold />
        <SText x={290} y={122} anchor="middle" bold>
          <tspan className="ld-t-blue">ElectricCar</tspan> 타입의 참조
        </SText>
      </Svg>
    </Diagram>
  );
}

export function Inheritance04() {
  return (
    <Diagram note="개념도: 두 객체가 메서드 영역에 있는 같은 메서드 코드를 함께 사용합니다.">
      <Card title="힙 영역 (Heap)" rule>
        <Grid cols={2} keep>
          <Card title="ElectricCar 객체" sub="x001 · car1" />
          <Card title="ElectricCar 객체" sub="x002 · car2" />
        </Grid>
      </Card>
      <Down blue>메서드 코드는 객체마다 복사되지 않습니다</Down>
      <Card title="메서드 영역 (Method Area)" tone="accent">
        <div className="ld-cell">
          <strong>
            <code>Car.move()</code> 코드 1개
          </strong>
        </div>
      </Card>
    </Diagram>
  );
}

/** openDoor() is added once to Car, and HydrogenCar only adds fillHydrogen(). */
export function Inheritance06() {
  const children = [
    { x: 20, name: "ElectricCar", member: "+ charge()" },
    { x: 265, name: "GasCar", member: "+ fillUp()" },
    { x: 510, name: "HydrogenCar", member: "+ fillHydrogen()", isNew: true },
  ];
  return (
    <Diagram note="초록색은 이번에 새로 추가한 부분입니다. openDoor()는 Car에 한 번만 작성합니다.">
      <Svg width={720} height={350}>
        <ClassBox
          x={250}
          y={20}
          w={220}
          name="Car"
          members={[
            { text: "+ move()" },
            { text: "+ openDoor()", tone: "green" },
          ]}
        />
        {children.map((c, i) => (
          <g key={c.name}>
            <SLine d={`M${c.x + 95} 262 L${310 + i * 50} 126`} head="tri" />
            <ClassBox
              x={c.x}
              y={262}
              w={190}
              name={c.name}
              nameTone={c.isNew ? "green" : undefined}
              tone={c.isNew ? "green" : undefined}
              members={[
                { text: c.member, tone: c.isNew ? "green" : undefined },
              ]}
            />
          </g>
        ))}
      </Svg>
    </Diagram>
  );
}

/** ElectricCar overrides move(); GasCar keeps the parent's move(). */
export function Inheritance07() {
  return (
    <Diagram note="ElectricCar는 move()를 다시 정의(오버라이딩)했고, GasCar는 Car의 move()를 그대로 사용합니다.">
      <Svg width={720} height={344}>
        <ClassBox
          x={250}
          y={20}
          w={220}
          name="Car"
          members={[
            { text: "+ move()", tone: "amber" },
            { text: "+ openDoor()" },
          ]}
        />
        <SLine d="M195 236 L318 126" head="tri" />
        <SLine d="M525 236 L402 126" head="tri" />
        <ClassBox
          x={90}
          y={236}
          w={210}
          name="ElectricCar"
          tone="amber"
          members={[
            { text: "+ move()", tone: "amber" },
            { text: "+ charge()" },
          ]}
        />
        <ClassBox
          x={420}
          y={236}
          w={210}
          name="GasCar"
          members={[{ text: "+ fillUp()" }]}
        />
      </Svg>
    </Diagram>
  );
}

/** new ClassC(): calls climb ClassC → ClassB → ClassA, bodies run ClassA → ClassB → ClassC. */
export function Inheritance08() {
  const classes = [
    { y: 40, name: "ClassA", members: ["+ ClassA()"] },
    {
      y: 172,
      name: "ClassB",
      members: ["+ ClassB(int a)", "+ ClassB(int a, int b)"],
    },
    { y: 330, name: "ClassC", members: ["+ ClassC()"] },
  ];
  const runs = [
    { y: 70, label: "4. ClassA() 실행" },
    { y: 214, label: "5. ClassB(int a, int b) 실행" },
    { y: 360, label: "6. ClassC() 실행" },
  ];
  return (
    <Diagram note="호출은 ClassC → ClassB → ClassA 순서로 올라가고, 생성자 본문은 ClassA → ClassB → ClassC 순서로 실행됩니다.">
      <Svg width={720} height={404}>
        {classes.map((c) => {
          const h = 22 + c.members.length * 26;
          return (
            <g key={c.name}>
              <SText x={262} y={c.y - 10} bold muted>
                {c.name}
              </SText>
              <SBox x={258} y={c.y} w={200} h={h} r={6} />
              {c.members.map((m, i) => (
                <SText
                  key={m}
                  x={272}
                  y={c.y + 30 + i * 26}
                  mono
                  bold
                  size={14}
                >
                  {m}
                </SText>
              ))}
            </g>
          );
        })}
        <SLine d="M358 328 V250" head="open" bold tone="blue" />
        <SLine d="M358 170 V92" head="open" bold tone="blue" />

        <SText x={20} y={366} bold tone="blue">
          1. ClassC() 호출
        </SText>
        <SLine
          d="M150 360 C 190 360, 210 352, 254 352"
          head="open"
          tone="blue"
        />
        <SText x={20} y={290} bold tone="blue">
          2. super(10, 20)
        </SText>
        <SText x={20} y={312} size={13} muted>
          → ClassB(int a, int b) 호출
        </SText>
        <SText x={20} y={128} bold tone="blue">
          3. super()
        </SText>
        <SText x={20} y={150} size={13} muted>
          → ClassA() 호출
        </SText>

        {runs.map((r) => (
          <g key={r.label}>
            <SLine d={`M508 ${r.y - 5} H464`} head="open" tone="teal" />
            <SText x={514} y={r.y} bold size={14} teal>
              {r.label}
            </SText>
          </g>
        ))}
      </Svg>
    </Diagram>
  );
}

/** Item parent with Book, Album and Movie children. */
export function Inheritance09() {
  const children = [
    { x: 20, name: "Book", fields: "author, isbn" },
    { x: 260, name: "Album", fields: "artist" },
    { x: 500, name: "Movie", fields: "director, actor" },
  ];
  return (
    <Diagram>
      <Svg width={720} height={296}>
        <SCard
          x={240}
          y={16}
          w={240}
          h={102}
          lines={[
            { text: "Item", size: 19, bold: true },
            { text: "name, price" },
            { text: "getPrice(), print()", muted: true, mono: true, size: 14 },
          ]}
          top={34}
        />
        <SLine d="M120 206 V164 H600 V206" />
        <SLine d="M360 206 V164" />
        <SLine d="M360 164 V120" head="tri" />
        {children.map((c) => (
          <SCard
            key={c.name}
            x={c.x}
            y={206}
            w={200}
            h={78}
            tone="blue"
            lines={[
              { text: c.name, size: 18, bold: true },
              { text: c.fields, muted: true },
            ]}
            top={32}
          />
        ))}
      </Svg>
    </Diagram>
  );
}
