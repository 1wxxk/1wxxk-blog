import {
  Card,
  Diagram,
  Down,
  Flow,
  Lines,
  SBox,
  SCard,
  SLine,
  SText,
  Svg,
} from "./parts";

/** Wrapping primitive int 10 into a MyInteger object with data + methods. */
export function WrapperAndClass01() {
  return (
    <Diagram>
      <Svg width={720} height={310}>
        <SText x={136} y={78} anchor="middle" size={18} bold>
          기본형 int
        </SText>
        <SCard
          x={32}
          y={96}
          w={208}
          h={130}
          tone="soft"
          lines={[{ text: "10", size: 38, bold: true }]}
          top={76}
        />

        <SText x={302} y={142} anchor="middle" size={15} bold muted>
          감싸기
        </SText>
        <SLine d="M254 162 H350" head="open" bold />

        <SBox x={364} y={16} w={328} h={278} r={14} tone="blue" />
        <SText x={528} y={54} anchor="middle" size={20} bold>
          MyInteger 객체
        </SText>
        <SCard
          x={392}
          y={74}
          w={272}
          h={82}
          tone="blue"
          lines={[
            { text: "데이터", size: 14, muted: true },
            { text: "int value = 10", size: 18, bold: true, mono: true },
          ]}
          top={30}
          gap={32}
        />
        <SCard
          x={392}
          y={170}
          w={272}
          h={106}
          tone="green"
          lines={[
            { text: "기능", size: 14, muted: true },
            { text: "getValue()", size: 16, mono: true },
            { text: "compareTo()", size: 16, mono: true },
          ]}
          top={28}
          gap={28}
        />
      </Svg>
    </Diagram>
  );
}

/** Boxing (int → Integer via valueOf) and Unboxing (Integer → int via intValue). */
export function WrapperAndClass02() {
  return (
    <Diagram>
      <Svg width={720} height={268}>
        <SText x={126} y={76} anchor="middle" size={18} bold mono>
          int
        </SText>
        <SCard
          x={32}
          y={92}
          w={188}
          h={114}
          tone="soft"
          lines={[{ text: "10", size: 36, bold: true }]}
          top={68}
        />

        <SText x={346} y={58} anchor="middle" size={17} bold tone="blue">
          박싱
        </SText>
        <SText x={346} y={86} anchor="middle" size={15} mono>
          valueOf(10)
        </SText>
        <SLine d="M232 114 H456" tone="blue" head="open" bold />

        <SLine d="M460 184 H236" tone="green" head="open" bold />
        <SText x={346} y={216} anchor="middle" size={15} mono>
          intValue()
        </SText>
        <SText x={346} y={244} anchor="middle" size={17} bold tone="green">
          언박싱
        </SText>

        <SBox x={472} y={56} w={216} h={176} r={14} tone="blue" />
        <SText x={580} y={92} anchor="middle" size={19} bold>
          Integer
        </SText>
        <SCard
          x={504}
          y={110}
          w={152}
          h={96}
          tone="blue"
          lines={[{ text: "10", size: 36, bold: true }]}
          top={60}
        />
      </Svg>
    </Diagram>
  );
}

/** Compiler translates autoboxing/autounboxing into valueOf() and intValue(). */
export function WrapperAndClass04() {
  return (
    <Diagram>
      <Card title="개발자가 작성한 코드" left>
        <Lines
          box
          items={[
            <code key="a">Integer a = 10;</code>,
            <code key="b">int b = a;</code>,
          ]}
        />
      </Card>
      <Down>컴파일러가 자동 변환</Down>
      <Card title="컴파일 시 적용되는 동작" tone="blue" left>
        <Lines
          box
          items={[
            <code key="va">Integer a = Integer.valueOf(10);</code>,
            <code key="vb">int b = a.intValue();</code>,
          ]}
        />
      </Card>
      <Down />
      <Card title="JVM 실행" sub="박싱 및 언박싱 수행" />
    </Diagram>
  );
}

/** Member.class loads into both runtime Member instances (data) and Class metadata object. */
export function WrapperAndClass05() {
  return (
    <Diagram note="Member 객체는 실제 데이터를 가지고 있고, Class 객체는 Member라는 타입에 관한 정보를 제공합니다.">
      <Svg width={720} height={406}>
        <SCard
          x={186}
          y={14}
          w={348}
          h={98}
          tone="soft"
          lines={[
            { text: "Member.class", size: 20, bold: true, mono: true },
            { text: "컴파일된 클래스 파일", size: 15 },
            { text: "JVM이 로딩", size: 13, muted: true },
          ]}
          top={32}
          gap={26}
        />
        <SLine d="M360 112 V146" bold />
        <SLine d="M180 146 H540" bold />
        <SLine d="M180 146 V184" head="open" bold />
        <SLine d="M540 146 V184" head="open" bold />

        <SBox x={30} y={188} w={300} h={204} r={12} tone="green" />
        <SText x={180} y={222} anchor="middle" size={18} bold>
          Member 인스턴스
        </SText>
        <SText x={180} y={248} anchor="middle" size={14} muted>
          실제 데이터
        </SText>
        <SCard
          x={54}
          y={266}
          w={252}
          h={106}
          tone="soft"
          lines={[
            { text: 'name = "Kim"', mono: true, size: 15 },
            { text: "age = 27", mono: true, size: 15 },
          ]}
          top={44}
          gap={32}
        />

        <SBox x={390} y={188} w={300} h={204} r={12} tone="blue" />
        <SText x={540} y={222} anchor="middle" size={18} bold>
          Class 객체
        </SText>
        <SText x={540} y={248} anchor="middle" size={14} muted>
          클래스의 정보
        </SText>
        <SCard
          x={414}
          y={266}
          w={252}
          h={106}
          tone="soft"
          lines={[
            { text: "클래스명: Member", size: 13 },
            { text: "필드: name, age", size: 13 },
            { text: "메서드: hello()", size: 13 },
            { text: "부모: Object", size: 13 },
          ]}
          top={24}
          gap={22}
        />
      </Svg>
    </Diagram>
  );
}

/** Dynamic instantiation flow using Class.forName → getDeclaredConstructor → newInstance. */
export function WrapperAndClass06() {
  return (
    <Diagram>
      <Flow
        steps={[
          {
            title: <code>&quot;lang.clazz.Hello&quot;</code>,
            sub: "클래스 이름을 문자열로 전달",
          },
          {
            title: <code>Class.forName()</code>,
            sub: "클래스를 찾고 Class 객체 획득",
          },
          {
            title: <code>getDeclaredConstructor()</code>,
            sub: "기본 생성자 조회",
          },
          {
            title: <code>newInstance()</code>,
            sub: "생성자를 실행해서 인스턴스 생성",
          },
          {
            title: "Hello 객체",
            sub: "실제 객체 사용 가능",
          },
        ]}
      />
    </Diagram>
  );
}
