import { Diagram, SBox, SCard, SLine, SText, Svg } from "./parts";

/** Driver x001 holds a K3Car reference x002 and drives it. */
export function PolymorphismAndDesign01() {
  return (
    <Diagram>
      <Svg width={720} height={282}>
        <SText x={360} y={24} anchor="middle" bold muted>
          힙 메모리
        </SText>
        <SBox x={30} y={40} w={300} h={230} r={12} tone="blue" />
        <SText x={50} y={68} tone="blue" mono size={14}>
          x001
        </SText>
        <SText x={180} y={104} anchor="middle" size={22} bold>
          Driver
        </SText>
        <SBox x={50} y={126} w={260} h={50} r={8} tone="soft" />
        <SText x={180} y={157} anchor="middle" mono size={15}>
          K3Car k3Car = x002
        </SText>
        <SText x={180} y={226} anchor="middle" mono>
          drive()
        </SText>
        <SLine d="M312 151 H406" tone="blue" bold head="open" />
        <SBox x={410} y={40} w={280} h={230} r={12} tone="green" />
        <SText x={430} y={68} tone="green" mono size={14}>
          x002
        </SText>
        <SText x={550} y={104} anchor="middle" size={22} bold>
          K3Car
        </SText>
        {["startEngine()", "pressAccelerator()", "offEngine()"].map((m, i) => (
          <SText key={m} x={550} y={156 + i * 36} anchor="middle" mono>
            {m}
          </SText>
        ))}
      </Svg>
      <div className="ld-console">
        <small>Console</small>
        자동차를 운전합니다.
        <br />
        K3Car.startEngine
        <br />
        K3Car.pressAccelerator
        <br />
        K3Car.offEngine
      </div>
    </Diagram>
  );
}

/** Without polymorphism every new car adds a field, a setter and a branch to Driver. */
export function PolymorphismAndDesign02() {
  const members = [
    { text: "K3Car k3Car" },
    { text: "Model3Car model3Car", added: true },
    { text: "setK3Car()" },
    { text: "setModel3Car()", added: true },
    { text: "drive() : if / else", added: true },
  ];
  return (
    <Diagram note="자동차가 추가될 때마다 Driver의 필드, setter, 분기 코드가 바뀝니다. 빨간색이 Model3Car 때문에 바뀐 부분입니다.">
      <Svg width={720} height={350}>
        <SBox x={30} y={30} w={310} h={290} r={12} tone="red" />
        <SText x={185} y={74} anchor="middle" size={22} bold>
          Driver
        </SText>
        {members.map((m, i) => (
          <SText
            key={m.text}
            x={60}
            y={124 + i * 40}
            mono
            size={15}
            tone={m.added ? "red" : undefined}
          >
            {m.text}
          </SText>
        ))}
        <SLine d="M340 175 H400 V65 H460" />
        <SLine d="M400 175 H460" />
        <SLine d="M400 175 V285 H460" tone="red" dashed />
        <SCard
          x={460}
          y={30}
          w={230}
          h={70}
          lines={[{ text: "K3Car", size: 18 }]}
          top={42}
        />
        <SCard
          x={460}
          y={140}
          w={230}
          h={70}
          lines={[{ text: "Model3Car", size: 18 }]}
          top={42}
        />
        <SCard
          x={460}
          y={250}
          w={230}
          h={70}
          tone="red"
          dashed
          lines={[{ text: "새로운 자동차", size: 18 }]}
          top={42}
        />
      </Svg>
    </Diagram>
  );
}

/** Class diagram: Driver depends on the Car interface; K3Car and Model3Car implement it. */
export function PolymorphismAndDesign03() {
  const methods = ["startEngine()", "pressAccelerator()", "offEngine()"];
  const impls = [
    { x: 30, name: "K3Car" },
    { x: 400, name: "Model3Car" },
  ];
  return (
    <Diagram note="Driver는 구체적인 자동차 클래스가 아니라 Car 인터페이스에 의존합니다.">
      <Svg width={720} height={404}>
        <SBox x={30} y={16} w={250} h={170} r={10} />
        <SText x={155} y={48} anchor="middle" size={19} bold>
          Driver
        </SText>
        <SLine d="M30 64 H280" />
        <SText x={50} y={92} mono size={14}>
          - Car car
        </SText>
        <SLine d="M30 108 H280" />
        <SText x={50} y={136} mono size={14}>
          + setCar()
        </SText>
        <SText x={50} y={164} mono size={14}>
          + drive()
        </SText>

        <SBox x={400} y={16} w={290} h={170} r={10} tone="blue" />
        <SText x={545} y={38} anchor="middle" size={13} tone="blue">
          «interface»
        </SText>
        <SText x={545} y={62} anchor="middle" size={19} bold>
          Car
        </SText>
        <SLine d="M400 78 H690" tone="blue" />
        {methods.map((m, i) => (
          <SText key={m} x={420} y={108 + i * 28} mono size={14}>
            {m}
          </SText>
        ))}
        <SLine d="M282 101 H396" tone="blue" bold head="open" />
        <SText x={339} y={90} anchor="middle" tone="blue">
          의존
        </SText>

        <SLine d="M155 270 V236 H545" tone="green" dashed bold />
        <SLine d="M545 270 V190" tone="green" dashed bold head="tri" />
        <SText x={350} y={226} anchor="middle" tone="green">
          implements
        </SText>
        {impls.map((c) => (
          <g key={c.name}>
            <SBox
              x={c.x}
              y={270}
              w={c.x === 30 ? 250 : 290}
              h={120}
              r={10}
              tone="green"
            />
            <SText
              x={c.x + (c.x === 30 ? 125 : 145)}
              y={298}
              anchor="middle"
              size={18}
              bold
            >
              {c.name}
            </SText>
            {methods.map((m, i) => (
              <SText key={m} x={c.x + 20} y={326 + i * 24} mono size={14}>
                {m}
              </SText>
            ))}
          </g>
        ))}
      </Svg>
    </Diagram>
  );
}

/** Strategy pattern: Driver (context) → Car (strategy) ← concrete cars. */
export function PolymorphismAndDesign05() {
  return (
    <Diagram>
      <Svg width={720} height={334}>
        <SCard
          x={230}
          y={14}
          w={260}
          h={76}
          lines={[
            { text: "Driver", size: 20, bold: true },
            { text: "Context", muted: true },
          ]}
          top={36}
        />
        <SLine d="M360 90 V122" bold />
        <SCard
          x={230}
          y={122}
          w={260}
          h={78}
          tone="blue"
          lines={[
            { text: "Car", size: 20, bold: true },
            { text: "Strategy", tone: "blue" },
          ]}
          top={36}
        />
        <SLine d="M360 200 V230" tone="green" dashed bold />
        <SLine d="M120 262 V230 H600 V262" tone="green" dashed bold />
        <SLine d="M360 230 V262" tone="green" dashed bold />
        {[
          { x: 20, name: "K3Car" },
          { x: 260, name: "Model3Car" },
          { x: 500, name: "NewCar" },
        ].map((c) => (
          <SCard
            key={c.name}
            x={c.x}
            y={262}
            w={200}
            h={62}
            tone="green"
            lines={[
              { text: c.name, size: 18, bold: true },
              { text: "구체적인 전략", size: 14, tone: "green" },
            ]}
            top={26}
            gap={24}
          />
        ))}
      </Svg>
    </Diagram>
  );
}

/** Refactored payment: PayService asks PayStore for a Pay and calls pay(). */
export function PolymorphismAndDesign06() {
  return (
    <Diagram note="파랑: 핵심 로직과 역할 · 주황: 구현체 선택 · 초록: 구현체">
      <Svg width={720} height={396}>
        <SCard
          x={250}
          y={10}
          w={220}
          h={50}
          lines={[{ text: "PayMain1", size: 18, bold: true }]}
          top={32}
        />
        <SLine d="M360 60 V74 H160 V88" head="open" />
        <SCard
          x={30}
          y={90}
          w={260}
          h={80}
          tone="blue"
          lines={[
            { text: "PayService", size: 19, bold: true },
            { text: "processPay()", mono: true, size: 14 },
          ]}
          top={32}
          gap={28}
        />
        <SCard
          x={430}
          y={90}
          w={260}
          h={80}
          tone="amber"
          lines={[
            { text: "PayStore", size: 19, bold: true },
            { text: "findPay()", mono: true, size: 14 },
          ]}
          top={32}
          gap={28}
        />
        <SLine d="M292 130 H426" tone="amber" bold head="open" />
        <SText x={359} y={120} anchor="middle" size={14} tone="amber">
          사용
        </SText>
        <SBox x={230} y={200} w={260} h={84} r={10} tone="blue" />
        <SText x={360} y={222} anchor="middle" size={13} tone="blue">
          «interface»
        </SText>
        <SText x={360} y={246} anchor="middle" size={19} bold>
          Pay
        </SText>
        <SText x={360} y={272} anchor="middle" mono size={14}>
          pay(int amount)
        </SText>
        <SLine d="M160 170 V242 H226" tone="blue" bold head="open" />
        <SLine d="M560 170 V242 H494" tone="amber" dashed bold head="open" />
        <SLine d="M120 324 V306 H600 V324" tone="green" dashed bold />
        <SLine d="M360 324 V306" tone="green" dashed bold />
        <SLine d="M360 306 V288" tone="green" dashed bold head="tri" />
        {[
          { x: 20, name: "KakaoPay" },
          { x: 260, name: "NaverPay" },
          { x: 500, name: "DefaultPay" },
        ].map((c) => (
          <SCard
            key={c.name}
            x={c.x}
            y={324}
            w={200}
            h={62}
            tone="green"
            lines={[
              { text: c.name, size: 17, bold: true },
              { text: "pay()", mono: true, size: 14 },
            ]}
            top={26}
            gap={24}
          />
        ))}
      </Svg>
    </Diagram>
  );
}
