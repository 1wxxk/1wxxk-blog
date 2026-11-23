import {
  Card,
  Cell,
  Diagram,
  Lines,
  RefPair,
  SArrow,
  SBox,
  SText,
  Svg,
} from "./parts";

export function PrimitiveAndReference01() {
  return (
    <Diagram>
      <div className="ld-narrow">
        <p className="ld-title">기본형 변수</p>
        <Cell label="int age" value="15" big />
        <p className="ld-note">변수에 실제 숫자가 들어 있습니다.</p>
      </div>
    </Diagram>
  );
}

export function PrimitiveAndReference02() {
  return (
    <Diagram note="x001은 이해를 위해 교재에서 사용하는 가상의 참조값입니다.">
      <RefPair
        name="student1"
        address="x001"
        object={
          <Card
            tone="accent"
            rule
            left
            title={
              <>
                Student 객체
                <div className="ld-card-sub ld-teal">x001</div>
              </>
            }
          >
            <Lines roomy items={['name = "학생1"', "age = 15", "grade = 90"]} />
          </Card>
        }
      />
    </Diagram>
  );
}

/** Two variables holding the same reference to one Data object. */
export function PrimitiveAndReferenceShared() {
  return (
    <Diagram>
      <Svg width={720} height={400}>
        {[
          { y: 36, name: "dataA" },
          { y: 244, name: "dataB" },
        ].map((v) => (
          <g key={v.name}>
            <SBox x={24} y={v.y} w={220} h={104} r={14} tone="soft" />
            <SText x={134} y={v.y + 44} anchor="middle" size={20} bold>
              {v.name}
            </SText>
            <SText x={134} y={v.y + 80} anchor="middle" size={22} bold teal>
              x001
            </SText>
          </g>
        ))}
        <SBox x={470} y={130} w={230} h={130} r={14} tone="accent" />
        <SText x={585} y={176} anchor="middle" size={18} bold>
          Data 객체 (x001)
        </SText>
        <SText x={585} y={226} anchor="middle" size={22}>
          value = 10
        </SText>
        <SArrow
          teal
          d="M246 88 H 322 Q 344 88 344 110 V 148 Q 344 168 364 168 H 462"
        />
        <SArrow
          teal
          d="M246 296 H 322 Q 344 296 344 274 V 240 Q 344 222 364 222 H 462"
        />
        <SText x={360} y={376} anchor="middle" size={14} muted>
          변수는 2개이지만 실제 Data 객체는 1개입니다.
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Tracing createStudent(): call, instance creation, return. */
export function PrimitiveAndReference06() {
  const code = [
    "createStudent(String name, int age, int grade) {",
    "    Student student = new Student();",
    "    student.name = name;",
    "    student.age = age;",
    "    student.grade = grade;",
    "    return student;",
    "}",
  ];
  return (
    <Diagram>
      <Svg width={720} height={450}>
        <SText x={14} y={24} size={15} bold>
          createStudent() 메서드 호출 분석
        </SText>

        <SText x={14} y={118} size={14}>
          Student student1 = createStudent(&quot;학생1&quot;, 15, 90)
        </SText>
        <SArrow d="M150 100 C 190 40 300 36 366 70" />
        <SText x={262} y={44} size={14}>
          1. 메서드 호출
        </SText>

        <SBox x={370} y={62} w={340} h={176} r={3} />
        {code.map((line, i) => (
          <SText key={i} x={382} y={86 + i * 22} size={12.5}>
            {/* SVG collapses leading spaces, so indent with no-break spaces. */}
            {line.replace(/^ +/, (spaces) => " ".repeat(spaces.length))}
          </SText>
        ))}

        <SText x={540} y={268} size={13} bold>
          2. 인스턴스 생성, 초기값 설정
        </SText>
        <SBox x={582} y={282} w={76} h={40} r={3} tone="heavy" />
        <SText x={620} y={308} anchor="middle" bold>
          x001
        </SText>
        <SText x={620} y={342} anchor="middle" size={12} muted>
          Student <tspan className="ld-t-bold">student</tspan>
        </SText>
        <SArrow dotted d="M580 296 C 520 276 440 262 380 276" />

        <SText x={332} y={282} size={17} bold>
          x001
        </SText>
        <SBox x={332} y={292} w={124} h={118} r={3} tone="heavy" />
        <path className="ld-s-arrow" d="M332 330 H 456 M332 370 H 456" />
        <SText x={394} y={317} anchor="middle" size={12}>
          String name=&quot;학생1&quot;
        </SText>
        <SText x={394} y={356} anchor="middle" size={13}>
          int age=15
        </SText>
        <SText x={394} y={396} anchor="middle" size={13}>
          int grade=90
        </SText>
        <SText x={394} y={436} anchor="middle" size={14} bold muted>
          Student 인스턴스
        </SText>

        <SBox x={100} y={308} w={72} h={44} r={3} tone="heavy" />
        <SText x={136} y={336} anchor="middle" bold>
          x001
        </SText>
        <SText x={136} y={372} anchor="middle" size={12} muted>
          Student <tspan className="ld-t-bold">student1</tspan>
        </SText>
        <SArrow dotted d="M328 300 C 270 286 214 296 176 322" />
        <SText x={30} y={410} size={13}>
          3. 메서드 반환
        </SText>
        <SText x={30} y={430} size={13}>
          Student student1 = student(반환값)
        </SText>
      </Svg>
    </Diagram>
  );
}

/** BigData holds a reference to a Data instance next to its own count. */
export function PrimitiveAndReference07() {
  return (
    <Diagram>
      <Svg width={720} height={340}>
        <SBox x={14} y={60} w={120} h={66} r={3} tone="heavy" />
        <SText x={74} y={102} anchor="middle" size={18} bold>
          x001
        </SText>
        <SText x={74} y={150} anchor="middle" size={12} muted>
          BigData bigData
        </SText>
        <SArrow dotted d="M138 80 C 200 70 252 30 296 26" />

        <SText x={304} y={24} size={17} bold>
          x001
        </SText>
        <SBox x={300} y={34} w={176} h={236} r={3} />
        <SBox x={344} y={72} w={88} h={56} r={3} tone="heavy" />
        <SText x={388} y={107} anchor="middle" bold>
          x002
        </SText>
        <SText x={388} y={150} anchor="middle" size={14} muted>
          data
        </SText>
        <SBox x={344} y={176} w={88} h={56} r={3} tone="heavy" />
        <SText x={388} y={211} anchor="middle" bold>
          0
        </SText>
        <SText x={388} y={254} anchor="middle" size={14} muted>
          count
        </SText>
        <SText x={388} y={300} anchor="middle" size={14} bold muted>
          BigData 인스턴스
        </SText>
        <SArrow dotted d="M434 90 C 476 78 508 40 536 30" />

        <SText x={540} y={22} size={17} bold>
          x002
        </SText>
        <SBox x={532} y={34} w={152} h={140} r={3} />
        <SBox x={568} y={56} w={80} h={52} r={3} tone="heavy" />
        <SText x={608} y={89} anchor="middle" bold>
          0
        </SText>
        <SText x={608} y={134} anchor="middle" size={14} muted>
          value
        </SText>
        <SText x={608} y={210} anchor="middle" size={14} bold muted>
          Data 인스턴스
        </SText>
      </Svg>
    </Diagram>
  );
}
