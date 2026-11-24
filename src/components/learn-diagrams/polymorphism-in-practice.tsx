import { Diagram, SBox, SCard, SLine, SText, Svg } from "./parts";

/** Keyboard, mouse and USB stick all plug into one USB interface on the computer. */
export function PolymorphismInPractice01() {
  const keys = Array.from({ length: 16 }, (_, i) => ({
    x: 66 + (i % 8) * 14,
    y: 292 + Math.floor(i / 8) * 14,
  }));
  return (
    <Diagram note="컴퓨터는 장치의 내부 구조를 몰라도 USB 규격만 맞으면 연결해 사용할 수 있습니다.">
      <Svg width={720} height={412}>
        <SBox x={200} y={14} w={320} h={128} r={14} />
        <SCard
          x={230}
          y={30}
          w={260}
          h={58}
          tone="soft"
          lines={[{ text: "컴퓨터", size: 21, bold: true }]}
          top={37}
        />
        <SCard
          x={260}
          y={110}
          w={200}
          h={58}
          tone="blue"
          lines={[
            { text: "USB 인터페이스", size: 17, bold: true, tone: "blue" },
          ]}
          top={35}
        />
        <SLine d="M360 168 V212" tone="blue" bold />
        <SLine d="M120 256 V212 H600 V256" tone="blue" bold />
        <SLine d="M360 212 V256" tone="blue" bold />

        {[20, 260, 500].map((x) => (
          <SBox key={x} x={x} y={256} w={200} h={140} r={12} />
        ))}
        {/* keyboard */}
        <rect
          className="ld-s-icon"
          x={56}
          y={280}
          width={128}
          height={46}
          rx={6}
        />
        {keys.map((k) => (
          <rect
            key={`${k.x}-${k.y}`}
            className="ld-s-icon-fill"
            x={k.x}
            y={k.y}
            width={9}
            height={9}
            rx={2}
          />
        ))}
        {/* mouse */}
        <rect
          className="ld-s-icon"
          x={334}
          y={272}
          width={52}
          height={70}
          rx={26}
        />
        <path className="ld-s-icon" d="M360 272 V300 M334 300 H386" />
        {/* usb stick */}
        <rect
          className="ld-s-icon"
          x={560}
          y={284}
          width={66}
          height={42}
          rx={6}
        />
        <rect
          className="ld-s-icon-fill"
          x={626}
          y={294}
          width={18}
          height={22}
          rx={2}
        />

        <SText x={120} y={370} anchor="middle" size={16}>
          키보드
        </SText>
        <SText x={360} y={370} anchor="middle" size={16}>
          마우스
        </SText>
        <SText x={600} y={370} anchor="middle" size={16}>
          USB 메모리
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Diamond problem: AirplaneCar cannot tell which parent's move() to run. */
export function PolymorphismInPractice02() {
  return (
    <Diagram note="다이아몬드 문제: 두 부모가 같은 메서드를 가지고 있으면 어느 쪽을 실행할지 모호해집니다.">
      <Svg width={720} height={316}>
        <SCard
          x={40}
          y={14}
          w={260}
          h={92}
          lines={[
            { text: "Airplane", size: 20, bold: true },
            { text: "move() : 비행", muted: true },
          ]}
          top={40}
          gap={30}
        />
        <SCard
          x={420}
          y={14}
          w={260}
          h={92}
          lines={[
            { text: "Car", size: 20, bold: true },
            { text: "move() : 주행", muted: true },
          ]}
          top={40}
          gap={30}
        />
        <SLine d="M170 108 L358 206" tone="red" dashed bold />
        <SLine d="M550 108 L362 206" tone="red" dashed bold />
        <circle className="ld-s-badge" cx={360} cy={150} r={20} />
        <SText x={360} y={158} anchor="middle" size={22} bold tone="red">
          ?
        </SText>
        <SCard
          x={200}
          y={206}
          w={320}
          h={96}
          tone="red"
          lines={[
            { text: "AirplaneCar", size: 20, bold: true },
            { text: "어떤 move()를 실행?", tone: "red" },
          ]}
          top={40}
          gap={30}
        />
      </Svg>
    </Diagram>
  );
}

/** Two interfaces declare methodCommon(); Child provides the single implementation. */
export function PolymorphismInPractice03() {
  const parents = [
    { x: 30, name: "InterfaceA", own: "methodA()" },
    { x: 410, name: "InterfaceB", own: "methodB()" },
  ];
  return (
    <Diagram note="인터페이스에는 구현이 없으므로, 두 methodCommon()은 Child가 작성한 하나의 구현으로 실행됩니다.">
      <Svg width={720} height={330}>
        {parents.map((p) => (
          <SCard
            key={p.name}
            x={p.x}
            y={14}
            w={280}
            h={128}
            tone="blue"
            lines={[
              { text: "«interface»", size: 13, muted: true },
              { text: p.name, size: 19, bold: true },
              { text: p.own, mono: true, size: 14 },
              { text: "methodCommon()", mono: true, size: 14, tone: "blue" },
            ]}
            top={28}
            gap={27}
          />
        ))}
        <SLine d="M300 204 L174 146" tone="green" dashed head="tri" />
        <SLine d="M420 204 L546 146" tone="green" dashed head="tri" />
        <SText x={360} y={180} anchor="middle" size={13} tone="green">
          implements
        </SText>
        <SBox x={200} y={204} w={320} h={114} r={10} tone="green" />
        <SText x={360} y={236} anchor="middle" size={19} bold>
          Child
        </SText>
        <SText x={360} y={262} anchor="middle" mono size={14}>
          methodA() / methodB()
        </SText>
        <SBox x={232} y={274} w={256} h={32} r={6} tone="soft" />
        <SText x={360} y={295} anchor="middle" mono size={14} bold tone="green">
          methodCommon()
        </SText>
      </Svg>
    </Diagram>
  );
}

/** AbstractAnimal is extended by all three; only Bird and Chicken implement Fly. */
export function PolymorphismInPractice04() {
  const animals = [
    { x: 20, name: "Dog", fly: false },
    { x: 260, name: "Bird", fly: true },
    { x: 500, name: "Chicken", fly: true },
  ];
  return (
    <Diagram note="파란 실선은 상속(extends), 보라 점선은 구현(implements)입니다.">
      <Svg width={720} height={364}>
        <SCard
          x={30}
          y={14}
          w={320}
          h={112}
          tone="blue"
          lines={[
            { text: "«abstract»", size: 13, muted: true },
            { text: "AbstractAnimal", size: 19, bold: true },
            { text: "sound(), move()", mono: true, size: 14 },
          ]}
          top={30}
          gap={30}
        />
        <SCard
          x={450}
          y={14}
          w={240}
          h={112}
          tone="purple"
          lines={[
            { text: "«interface»", size: 13, muted: true },
            { text: "Fly", size: 19, bold: true },
            { text: "fly()", mono: true, size: 14, tone: "purple" },
          ]}
          top={30}
          gap={30}
        />
        <SLine d="M120 252 V188 H600 V252" tone="blue" bold />
        <SLine d="M360 252 V188" tone="blue" bold />
        <SLine d="M190 188 V130" tone="blue" bold head="tri" />
        <SLine d="M392 252 V218 H632 V252" tone="purple" dashed bold />
        <SLine d="M570 218 V130" tone="purple" dashed bold head="tri" />
        {animals.map((a) => (
          <SCard
            key={a.name}
            x={a.x}
            y={252}
            w={200}
            h={98}
            lines={[
              { text: a.name, size: 19, bold: true },
              { text: "sound()", mono: true, size: 14, tone: "blue" },
              ...(a.fly
                ? [
                    {
                      text: "fly()",
                      mono: true,
                      size: 14,
                      tone: "purple" as const,
                    },
                  ]
                : []),
            ]}
            top={32}
            gap={26}
          />
        ))}
      </Svg>
    </Diagram>
  );
}
