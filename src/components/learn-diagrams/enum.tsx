import {
  Card,
  Cell,
  Diagram,
  Grid,
  SBox,
  SCard,
  SLine,
  SText,
  Svg,
} from "./parts";

/** String accepts any text, whereas only BASIC, GOLD, and DIAMOND are valid grades. */
export function Enum01() {
  const allowed = [
    { label: "BASIC", y: 142 },
    { label: "GOLD", y: 220 },
    { label: "DIAMOND", y: 298 },
  ];
  const invalid = [
    { label: "VIP", y: 82 },
    { label: "gold", y: 162 },
    { label: "DIAMONDD", y: 242 },
    { label: "아무 문자열", y: 322 },
  ];

  return (
    <Diagram note="String 자체에는 회원 등급에 관한 규칙이 없습니다.">
      <Svg width={720} height={422}>
        <SBox x={16} y={14} w={688} h={394} r={16} />
        <SText x={44} y={54} size={20} bold>
          String이 허용하는 범위
        </SText>

        <SBox x={44} y={82} w={324} h={304} r={14} tone="green" dashed />
        <SText x={206} y={118} anchor="middle" size={16} bold tone="green">
          실제 허용하고 싶은 값
        </SText>
        {allowed.map((item) => (
          <SCard
            key={item.label}
            x={72}
            y={item.y}
            w={268}
            h={62}
            r={10}
            tone="green"
            top={38}
            lines={[{ text: item.label, size: 18, bold: true }]}
          />
        ))}

        {invalid.map((item) => (
          <SCard
            key={item.label}
            x={408}
            y={item.y}
            w={268}
            h={62}
            r={10}
            tone="red"
            top={38}
            lines={[{ text: item.label, size: 17, bold: true, tone: "red" }]}
          />
        ))}
      </Svg>
    </Diagram>
  );
}

/** Static constants BASIC, GOLD, and DIAMOND each point to a distinct ClassGrade instance. */
export function Enum02() {
  const entries = [
    { name: "BASIC", ref: "x001", y: 82 },
    { name: "GOLD", ref: "x002", y: 182 },
    { name: "DIAMOND", ref: "x003", y: 282 },
  ];

  return (
    <Diagram note="클래스가 초기화될 때 서로 다른 ClassGrade 객체 3개가 생성됩니다. x001 등은 이해를 위한 가상의 참조값입니다.">
      <Svg width={720} height={404}>
        <SBox x={24} y={16} w={276} h={372} r={14} />
        <SText x={162} y={54} anchor="middle" size={18} bold>
          static 변수
        </SText>

        <SBox x={420} y={16} w={276} h={372} r={14} />
        <SText x={558} y={54} anchor="middle" size={18} bold>
          힙 영역
        </SText>

        {entries.map((entry) => (
          <g key={entry.name}>
            <SCard
              x={48}
              y={entry.y}
              w={228}
              h={82}
              r={10}
              tone="soft"
              top={34}
              gap={28}
              lines={[
                { text: entry.name, size: 18, bold: true },
                { text: entry.ref, mono: true, size: 15, muted: true },
              ]}
            />
            <SLine d={`M276 ${entry.y + 41} H440`} head="open" />
            <SCard
              x={444}
              y={entry.y}
              w={228}
              h={82}
              r={10}
              tone="blue"
              top={34}
              gap={28}
              lines={[
                {
                  text: entry.ref,
                  mono: true,
                  size: 16,
                  bold: true,
                  tone: "blue",
                },
                { text: "ClassGrade 객체", size: 16, bold: true },
              ]}
            />
          </g>
        ))}
      </Svg>
    </Diagram>
  );
}

/** Each ClassGrade instance holds its own discountPercent field value. */
export function Enum04() {
  const grades = [
    { name: "BASIC", rate: "10%" },
    { name: "GOLD", rate: "20%" },
    { name: "DIAMOND", rate: "30%" },
  ];

  return (
    <Diagram note="같은 클래스에서 생성되었지만 각 객체가 서로 다른 할인율을 가지고 있습니다.">
      <Grid cols={3}>
        {grades.map((grade) => (
          <Card key={grade.name} title={grade.name} sub="ClassGrade 객체">
            <Cell label="discountPercent" value={grade.rate} big />
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}

/** Before vs After OOP refactoring: moving discount calculation into Grade itself. */
export function Enum05() {
  return (
    <Diagram title="객체지향 리팩토링 전후 비교">
      <Svg width={720} height={496}>
        <SText x={20} y={24} size={14} muted>
          Before — 외부에서 데이터를 가져와 계산
        </SText>

        <SBox x={24} y={44} w={316} h={172} r={12} />
        <SText x={182} y={80} anchor="middle" size={19} bold>
          DiscountService
        </SText>
        <SCard
          x={44}
          y={96}
          w={276}
          h={44}
          r={8}
          tone="soft"
          top={28}
          lines={[{ text: "등급의 할인율 조회", size: 15, bold: true }]}
        />
        <SCard
          x={44}
          y={152}
          w={276}
          h={44}
          r={8}
          tone="red"
          top={28}
          lines={[{ text: "가격 × 할인율 계산", size: 15, bold: true }]}
        />

        <SCard
          x={464}
          y={66}
          w={232}
          h={128}
          r={12}
          top={48}
          gap={44}
          lines={[
            { text: "Grade.GOLD", size: 18, bold: true },
            { text: "20%", size: 20 },
          ]}
        />

        <SLine d="M342 106 H460" head="open" />
        <SLine d="M462 156 H344" tone="red" head="open" />
        <SText x={402} y={145} anchor="middle" size={16} bold tone="red">
          20
        </SText>

        <SLine d="M20 242 H700" dashed />

        <SText x={20} y={274} size={14} muted>
          After — 객체가 자신의 데이터를 이용해 직접 계산
        </SText>

        <SCard
          x={24}
          y={322}
          w={224}
          h={128}
          r={12}
          top={48}
          gap={40}
          lines={[
            { text: "호출하는 쪽", size: 18, bold: true },
            { text: "discount(10000)", mono: true, size: 15 },
          ]}
        />

        <SBox x={412} y={294} w={284} h={184} r={12} tone="green" />
        <SText x={554} y={330} anchor="middle" size={18} bold>
          Grade.GOLD
        </SText>
        <SCard
          x={434}
          y={346}
          w={240}
          h={44}
          r={8}
          tone="green"
          top={28}
          lines={[{ text: "할인율 = 20%", size: 15, bold: true }]}
        />
        <SCard
          x={434}
          y={402}
          w={240}
          h={58}
          r={8}
          tone="green"
          top={24}
          gap={22}
          lines={[
            { text: "discount(price)", mono: true, size: 14, bold: true },
            { text: "10000 × 20 / 100", size: 14 },
          ]}
        />

        <SLine d="M250 364 H408" head="open" />
        <SText x={330} y={352} anchor="middle" size={15} bold>
          10000
        </SText>
        <SLine d="M410 416 H252" tone="green" head="open" />
        <SText x={330} y={404} anchor="middle" size={15} bold tone="green">
          2000
        </SText>
      </Svg>
    </Diagram>
  );
}
