import { Card, Diagram, Flow, Grid, SArrow, SBox, SText, Svg } from "./parts";

export function Constructors01() {
  return (
    <Diagram>
      <Grid cols={2} keep>
        <Card left>
          <div className="ld-muted">왼쪽</div>
          <div>
            <code style={{ fontSize: "1.3em" }}>this.name</code>
          </div>
          <div>객체 자신의 멤버 변수</div>
        </Card>
        <Card left>
          <div className="ld-muted">오른쪽</div>
          <div>
            <code style={{ fontSize: "1.3em" }}>name</code>
          </div>
          <div>메서드의 매개변수</div>
        </Card>
      </Grid>
    </Diagram>
  );
}

/** Member instance: initMember() call, then the three field assignments. */
export function Constructors02() {
  const fields = [
    { y: 100, text: 'name="user"', label: "this.name" },
    { y: 148, text: "age=15", label: "this.age" },
    { y: 196, text: "grade=90", label: "this.grade" },
  ];
  return (
    <Diagram>
      <Svg width={720} height={440}>
        <SText x={30} y={26} size={14}>
          <tspan className="ld-t-bold">1:</tspan>{" "}
          member.initMember(&quot;user&quot;, 15, 90)
        </SText>

        <SBox x={30} y={74} w={84} h={50} />
        <SText x={72} y={106} anchor="middle" size={18} bold>
          x001
        </SText>
        <SText x={72} y={146} anchor="middle" size={12} muted>
          Member member1
        </SText>
        <SArrow dotted d="M116 92 C 200 92 262 66 330 62" />

        <SText x={346} y={68} size={18} bold>
          x001
        </SText>
        <SBox x={330} y={80} w={380} h={300} r={4} tone="area" />

        {fields.map((field) => (
          <g key={field.label}>
            <SBox x={360} y={field.y} w={144} h={36} r={4} tone="heavy" />
            <SText x={432} y={field.y + 24} anchor="middle" bold>
              {field.text}
            </SText>
            <SText x={540} y={field.y + 24} size={16}>
              {field.label}
            </SText>
            <SArrow
              dotted
              d={`M540 244 C 538 ${field.y + 60} 524 ${field.y + 18} 508 ${field.y + 18}`}
            />
          </g>
        ))}
        <SText x={650} y={170} bold muted>
          3
        </SText>

        <SBox x={356} y={244} w={332} h={124} r={4} tone="heavy" />
        <SText x={370} y={268} bold>
          initMember(...) {"{"}
        </SText>
        <SText x={388} y={292} bold size={14}>
          this.name = name;{" "}
          <tspan className="ld-t-muted">&quot;user&quot;</tspan>
        </SText>
        <SText x={388} y={314} bold size={14}>
          this.age = age; <tspan className="ld-t-muted">15</tspan>
        </SText>
        <SText x={388} y={336} bold size={14}>
          this.grade = grade; <tspan className="ld-t-muted">90</tspan>
        </SText>
        <SText x={370} y={358} bold>
          {"}"}
        </SText>

        <SArrow dotted d="M344 78 C 296 140 292 262 354 304" />
        <SText x={276} y={214} bold muted>
          2
        </SText>

        <SText x={520} y={412} anchor="middle" bold muted>
          Member 인스턴스
        </SText>
      </Svg>
    </Diagram>
  );
}

export function Constructors04() {
  return (
    <Diagram>
      <Flow
        steps={[
          {
            title: <code>new MemberConstruct(&quot;user2&quot;, 16)</code>,
            sub: "인수 2개인 생성자 선택",
          },
          {
            title: <code>this(name, age, 50)</code>,
            sub: "인수 3개인 다른 생성자 호출",
          },
          {
            title: (
              <>
                <code>this.name</code>, <code>this.age</code>,{" "}
                <code>this.grade</code>
              </>
            ),
            sub: "객체의 필드 초기화 완료",
          },
        ]}
      />
    </Diagram>
  );
}
