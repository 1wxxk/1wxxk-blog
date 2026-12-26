import { Diagram, SBox, SLine, SText, Svg } from "./parts";

/** Stack variable str(x001) → String object(x001) with value=x002 → char[] array(x002). */
export function StringClass01() {
  const chars = [
    { id: "c0", ch: "h" },
    { id: "c1", ch: "e" },
    { id: "c2", ch: "l" },
    { id: "c3", ch: "l" },
    { id: "c4", ch: "o" },
  ];
  return (
    <Diagram note="x001, x002는 이해를 돕기 위한 가상의 참조값입니다.">
      <Svg width={720} height={384}>
        {/* Stack area */}
        <SBox x={20} y={14} w={184} h={354} r={14} tone="soft" />
        <SText x={112} y={48} anchor="middle" size={18} bold>
          스택 영역
        </SText>
        <SText x={112} y={114} anchor="middle" size={16} mono muted>
          str
        </SText>
        <SBox x={44} y={128} w={136} h={60} r={10} />
        <SText x={112} y={165} anchor="middle" size={20} bold mono>
          x001
        </SText>

        {/* Heap area */}
        <SBox x={236} y={14} w={464} h={354} r={14} tone="blue" />
        <SText x={468} y={48} anchor="middle" size={18} bold>
          힙 영역
        </SText>

        {/* String object */}
        <SBox x={294} y={76} w={362} h={134} r={12} tone="blue" />
        <SText x={475} y={110} anchor="middle" size={18} bold>
          String 객체 (x001)
        </SText>
        <SBox x={320} y={128} w={310} h={60} r={8} tone="soft" />
        <SText x={344} y={164} size={16} mono>
          value
        </SText>
        <SText x={604} y={164} anchor="end" size={18} bold mono tone="blue">
          x002
        </SText>

        {/* char[] array */}
        <SBox x={274} y={260} w={394} h={92} r={12} tone="green" />
        <SText x={471} y={288} anchor="middle" size={16} bold>
          char[] 배열 (x002)
        </SText>
        {chars.map((item, idx) => {
          const cx = 294 + idx * 72;
          return (
            <g key={item.id}>
              <SBox x={cx} y={300} w={62} h={40} r={6} tone="green" />
              <SText x={cx + 31} y={326} anchor="middle" size={18} bold mono>
                {item.ch}
              </SText>
            </g>
          );
        })}

        {/* Reference arrows */}
        <SLine d="M182 158 H288" head="open" bold />
        <SLine d="M558 190 V236 H471 V256" tone="blue" head="open" bold />
        <SText x={456} y={230} anchor="end" size={14} bold tone="blue">
          참조값
        </SText>
      </Svg>
    </Diagram>
  );
}
