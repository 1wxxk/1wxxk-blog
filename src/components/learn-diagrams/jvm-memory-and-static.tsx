import { Code2 } from "lucide-react";
import {
  Card,
  Diagram,
  Down,
  Grid,
  SArrow,
  SBox,
  SPerson,
  SText,
  Svg,
} from "./parts";

/** Centered soft box with a bold title and a plain line below. */
function Block({ title, line }: { title: string; line: string }) {
  return (
    <div className="ld-box ld-center">
      <strong>{title}</strong>
      <div>{line}</div>
    </div>
  );
}

export function JvmMemoryAndStatic01() {
  return (
    <Diagram title="자바 메모리 구조">
      <Grid cols={3}>
        <Card tone="blue" title="메서드 영역" foot="공통 정보">
          <div className="ld-box ld-center">
            <Code2
              className="ld-icon ld-blue"
              size={16}
              aria-hidden="true"
              style={{ marginRight: 0 }}
            />
            <div>클래스 정보</div>
            <div>메서드 코드</div>
            <div>static 변수</div>
          </div>
        </Card>
        <Card tone="amber" title="스택 영역" foot="실행 정보">
          {["method2()", "method1()", "main()"].map((frame) => (
            <div key={frame} className="ld-box ld-center">
              <strong>{frame}</strong>
            </div>
          ))}
        </Card>
        <Card tone="green" title="힙 영역" foot="실제 객체">
          <Block title="Data 객체" line="value = 10" />
          <Block title="Data 객체" line="value = 20" />
        </Card>
      </Grid>
    </Diagram>
  );
}

/** The real memory layout: method area, stack frames and a heap instance. */
export function JvmMemoryAndStatic02() {
  return (
    <Diagram>
      <Svg width={720} height={330}>
        <SText x={14} y={22} size={14} bold>
          자바 메모리 구조 - 실제
        </SText>

        <SBox x={14} y={40} w={210} h={240} r={3} tone="area" />
        {[
          { y: 54, lines: ["클래스 정보", "클래스, 메서드 등의 실행 코드"] },
          { y: 126, lines: ["static 영역", "static 변수 보관"] },
          { y: 198, lines: ["상수 풀", '"hello", 123'] },
        ].map((box) => (
          <g key={box.y}>
            <SBox x={30} y={box.y} w={178} h={62} r={14} tone="heavy" />
            <SText x={119} y={box.y + 26} anchor="middle" size={14}>
              {box.lines[0]}
            </SText>
            <SText x={119} y={box.y + 47} anchor="middle" size={14}>
              {box.lines[1]}
            </SText>
          </g>
        ))}
        <SText x={119} y={308} anchor="middle" bold muted>
          메서드 영역
        </SText>

        <SBox x={270} y={40} w={170} h={240} r={3} tone="area" />
        <SBox x={284} y={146} w={142} h={58} r={12} tone="heavy" />
        <SText x={355} y={171} anchor="middle" size={14}>
          method1() frame
        </SText>
        <SText x={355} y={192} anchor="middle" size={14}>
          data1=x001
        </SText>
        <SBox x={284} y={212} w={142} h={54} r={12} tone="heavy" />
        <SText x={355} y={236} anchor="middle" size={14}>
          main() frame
        </SText>
        <SText x={355} y={256} anchor="middle" size={14}>
          args[]
        </SText>
        <SText x={355} y={308} anchor="middle" bold muted>
          스택 영역
        </SText>

        <SBox x={490} y={40} w={206} h={240} r={3} tone="area" />
        <SText x={518} y={104} size={14}>
          x001
        </SText>
        <SBox x={518} y={114} w={130} h={64} r={12} tone="accent" />
        <SText x={583} y={152} anchor="middle" bold>
          value=10
        </SText>
        <SText x={583} y={200} anchor="middle" size={12} bold muted>
          Data 인스턴스
        </SText>
        <SText x={593} y={308} anchor="middle" bold muted>
          힙 영역
        </SText>

        <SArrow d="M428 172 C 470 168 478 110 510 102" />
      </Svg>
    </Diagram>
  );
}

/** Two Data instances calling the one method stored in the method area. */
export function JvmMemoryAndStatic03() {
  return (
    <Diagram>
      <Svg width={720} height={316}>
        <SBox x={14} y={30} w={232} h={228} r={3} tone="area" />
        <SBox x={28} y={46} w={204} h={122} r={14} tone="heavy" />
        <SText x={44} y={76} size={14}>
          class Data {"{"}
        </SText>
        <SText x={60} y={100} size={14}>
          method() {"{"}
        </SText>
        <SText x={60} y={140} size={14}>
          {"}"}
        </SText>
        <SText x={44} y={160} size={14}>
          {"}"}
        </SText>
        <SText x={130} y={290} anchor="middle" bold muted>
          메서드 영역
        </SText>

        <SBox x={338} y={30} w={164} h={228} r={3} tone="area" />
        {[
          { y: 66, ref: "x001", value: "value=10" },
          { y: 168, ref: "x002", value: "value=20" },
        ].map((item) => (
          <g key={item.ref}>
            <SText x={358} y={item.y - 6} size={14}>
              {item.ref}
            </SText>
            <SBox x={358} y={item.y} w={120} h={50} r={12} tone="accent" />
            <SText x={418} y={item.y + 31} anchor="middle" bold>
              {item.value}
            </SText>
            <SText x={418} y={item.y + 70} anchor="middle" size={12} bold muted>
              Data 인스턴스
            </SText>
          </g>
        ))}
        <SText x={420} y={290} anchor="middle" bold muted>
          힙 영역
        </SText>

        <SArrow d="M356 86 C 314 86 282 70 236 68" />
        <SText x={290} y={24} anchor="middle" size={12.5} bold>
          메서드 영역
        </SText>
        <SText x={290} y={41} anchor="middle" size={12.5} bold>
          method() 호출
        </SText>
        <SArrow d="M356 192 C 304 192 272 122 236 112" />
        <SText x={290} y={236} anchor="middle" size={12.5} bold>
          메서드 영역
        </SText>
        <SText x={290} y={253} anchor="middle" size={12.5} bold>
          method() 호출
        </SText>

        <SText x={706} y={96} anchor="end" size={14}>
          x001.method() 호출
        </SText>
        <SArrow d="M560 91 C 534 91 506 91 482 91" />
        <SText x={706} y={198} anchor="end" size={14}>
          x002.method() 호출
        </SText>
        <SArrow d="M560 193 C 534 193 506 193 482 193" />
      </Svg>
    </Diagram>
  );
}

export function JvmMemoryAndStatic08() {
  return (
    <Diagram>
      <Grid cols={3} keep>
        {["A", "B", "C"].map((id) => (
          <Card key={id} title={`Data1 ${id}`}>
            <div className="ld-box ld-center">count = 1</div>
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}

/** One Counter instance and three Data2 instances, all on the heap. */
export function JvmMemoryAndStatic09() {
  const instances = [
    { x: 60, ref: "x001", value: 'name="A"' },
    { x: 285, ref: "x002", value: 'name="B"' },
    { x: 510, ref: "x003", value: 'name="C"' },
  ];
  return (
    <Diagram>
      <Svg width={720} height={420}>
        <SBox x={20} y={14} w={680} h={340} r={3} tone="area" />
        <SText x={292} y={62} size={18} bold>
          x005
        </SText>
        <SBox x={290} y={72} w={140} h={68} r={14} tone="accent" />
        <SText x={360} y={113} anchor="middle" bold size={16}>
          count=3
        </SText>
        <SText x={360} y={166} anchor="middle" bold muted>
          Counter 인스턴스
        </SText>
        {instances.map((item) => (
          <g key={item.ref}>
            <SText x={item.x - 2} y={218} size={18} bold>
              {item.ref}
            </SText>
            <SBox x={item.x} y={228} w={150} h={68} r={14} tone="accent" />
            <SText x={item.x + 75} y={268} anchor="middle" bold size={16}>
              {item.value}
            </SText>
            <SText x={item.x + 75} y={322} anchor="middle" bold muted>
              Data2 인스턴스
            </SText>
          </g>
        ))}
        <SText x={360} y={394} anchor="middle" size={17} bold muted>
          힙 영역
        </SText>
      </Svg>
    </Diagram>
  );
}

/** Creating an instance and bumping the shared static counter. */
export function JvmMemoryAndStatic10() {
  const instances = [
    { x: 412, ref: "x001", value: 'name="A"' },
    { x: 512, ref: "x002", value: 'name="B"' },
    { x: 612, ref: "x003", value: 'name="C"' },
  ];
  return (
    <Diagram>
      <Svg width={720} height={330}>
        <g transform="translate(0 30)">
          <SBox x={14} y={40} w={236} h={190} r={3} tone="area" />
          <SBox x={28} y={58} w={208} h={96} r={14} tone="heavy" />
          <SText x={44} y={88} size={14}>
            class Data3 {"{"}
          </SText>
          <SText x={60} y={112} size={13}>
            static int count = 2 -&gt; 3
          </SText>
          <SText x={44} y={140} size={14}>
            {"}"}
          </SText>
          <SText x={132} y={184} anchor="middle" size={13} bold muted>
            static 영역
          </SText>
          <SText x={132} y={262} anchor="middle" bold muted>
            메서드 영역
          </SText>

          <SBox x={400} y={40} w={310} h={190} r={3} tone="area" />
          {instances.map((item) => (
            <g key={item.ref}>
              <SText x={item.x} y={112} size={15} bold>
                {item.ref}
              </SText>
              <SBox x={item.x} y={120} w={90} h={50} r={12} tone="accent" />
              <SText x={item.x + 45} y={150} anchor="middle" bold size={14}>
                {item.value}
              </SText>
              <SText
                x={item.x + 45}
                y={190}
                anchor="middle"
                size={12}
                bold
                muted
              >
                Data3 인스턴스
              </SText>
            </g>
          ))}
          <SText x={555} y={262} anchor="middle" bold muted>
            힙 영역
          </SText>

          <SPerson x={272} y={130} />
          <SText x={298} y={170} size={13} bold>
            인스턴스 생성
          </SText>
          <SArrow d="M292 118 C 360 40 540 34 628 116" />
          <SArrow d="M684 118 C 690 10 400 0 240 74" />
          <SText x={420} y={6} size={14} bold>
            count++
          </SText>
        </g>
      </Svg>
    </Diagram>
  );
}

export function JvmMemoryAndStatic11() {
  return (
    <Diagram title="Data3 객체를 세 개 생성한 상태">
      <Card
        tone="blue"
        left
        title={
          <div className="ld-card-head">
            <span>메서드 영역 · Data3 클래스</span>
            <span>공유</span>
          </div>
        }
      >
        <div className="ld-box ld-center">
          <div style={{ fontSize: 30, fontWeight: 650, lineHeight: 1.4 }}>
            count = 3
          </div>
          <div className="ld-muted">static 변수는 하나</div>
        </div>
      </Card>
      <Down>세 객체 모두 같은 count 사용</Down>
      <Grid cols={3}>
        {["A", "B", "C"].map((id, i) => (
          <Card key={id} tone="green" left title={`힙 · 객체 ${i + 1}`}>
            <div className="ld-box ld-center">{`name = "${id}"`}</div>
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}

const access: [string, boolean, boolean][] = [
  ["static 변수", true, true],
  ["static 메서드", true, true],
  ["인스턴스 변수", false, true],
  ["인스턴스 메서드", false, true],
];

export function JvmMemoryAndStatic12() {
  return (
    <Diagram
      title="메서드 접근 가능 범위"
      note="같은 클래스 내부에서 별도의 객체 참조 없이 직접 접근하는 경우입니다."
    >
      <div
        className="ld-matrix"
        role="table"
        aria-label="메서드 접근 가능 범위"
      >
        <div role="columnheader" />
        <div role="columnheader">static 메서드</div>
        <div role="columnheader">인스턴스 메서드</div>
        {access.map(([target, fromStatic, fromInstance]) => (
          <div key={target} style={{ display: "contents" }} role="row">
            <div role="rowheader">{target}</div>
            {[fromStatic, fromInstance].map((ok, i) => (
              <div key={i} role="cell" className="ld-matrix-mark">
                <span
                  className={ok ? "ld-yes" : "ld-no"}
                  aria-label={ok ? "접근 가능" : "접근 불가"}
                >
                  {ok ? "✓" : "✕"}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Diagram>
  );
}
