import { Diagram, SArrow, SBox, SPerson, SText, Svg } from "./parts";

/** Curved arrow from the user to the left edge of a method box. */
function userToMethod(fromX: number, fromY: number, toX: number, toY: number) {
  return `M${fromX} ${fromY} C ${fromX + 90} ${fromY}, ${toX - 90} ${toY}, ${toX} ${toY}`;
}

export function AccessModifiers01() {
  const members = [
    { y: 48, label: "volume=0", bold: true },
    { y: 112, label: "volumeUp()" },
    { y: 176, label: "volumeDown()" },
    { y: 240, label: "showVolume()" },
  ];
  return (
    <Diagram>
      <Svg width={720} height={350}>
        <SText x={14} y={22} size={14} bold>
          volume 필드
        </SText>
        <SBox x={400} y={34} w={300} h={270} r={3} tone="area" />
        {members.map((m) => (
          <g key={m.label}>
            <SBox x={336} y={m.y} w={148} h={46} r={3} tone="heavy" />
            <SText x={410} y={m.y + 29} anchor="middle" bold={m.bold}>
              {m.label}
            </SText>
            <SArrow d={userToMethod(124, 160, 332, m.y + 23)} />
          </g>
        ))}
        <SPerson x={92} y={150} />
        <SText x={92} y={236} anchor="middle" size={17} bold muted>
          Speaker 사용자
        </SText>
        <SText x={550} y={334} anchor="middle" size={20} bold muted>
          Speaker
        </SText>
      </Svg>
    </Diagram>
  );
}

export function AccessModifiers02() {
  // `landing` spreads the three arrows along the left edge of the volume box.
  const methods = [
    { y: 36, label: "volumeUp()", landing: 134 },
    { y: 118, label: "volumeDown()", landing: 150 },
    { y: 200, label: "showVolume()", landing: 166 },
  ];
  return (
    <Diagram>
      <Svg width={720} height={320}>
        <SText x={14} y={22} size={14} bold>
          volume 필드 - private 변경 후
        </SText>
        <SBox x={400} y={32} w={300} h={236} r={3} tone="area" />
        {methods.map((m) => (
          <g key={m.label}>
            <SBox x={336} y={m.y} w={148} h={46} r={3} tone="heavy" />
            <SText x={410} y={m.y + 29} anchor="middle" bold>
              {m.label}
            </SText>
            <SArrow d={userToMethod(124, 150, 332, m.y + 23)} />
            <SArrow
              d={`M486 ${m.y + 23} C 520 ${m.y + 23}, 530 ${m.landing}, 566 ${m.landing}`}
            />
          </g>
        ))}
        <SPerson x={92} y={140} />
        <SText x={92} y={226} anchor="middle" size={17} bold muted>
          Speaker 사용자
        </SText>
        <SText x={630} y={112} anchor="middle" size={14} bold muted>
          private
        </SText>
        <SBox x={568} y={122} w={124} h={56} r={3} tone="heavy" />
        <SText x={630} y={156} anchor="middle" bold size={17}>
          volume=0
        </SText>
        <SText x={550} y={304} anchor="middle" size={20} bold muted>
          Speaker
        </SText>
      </Svg>
    </Diagram>
  );
}
