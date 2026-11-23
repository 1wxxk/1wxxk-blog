import {
  Card,
  Cell,
  Diagram,
  Down,
  Flow,
  Fork,
  Grid,
  Lines,
  RefPair,
} from "./parts";

const students = [
  { name: "학생1", age: 15, grade: 90 },
  { name: "학생2", age: 16, grade: 80 },
];

export function ClassesAndData01() {
  const columns = [
    { title: "names", values: students.map((s) => s.name) },
    { title: "ages", values: students.map((s) => s.age) },
    { title: "grades", values: students.map((s) => s.grade) },
  ];
  return (
    <Diagram
      title="학생 데이터를 배열로 관리하는 구조"
      note="같은 인덱스끼리 하나의 학생 정보를 구성합니다."
    >
      <Grid cols={3} keep>
        {columns.map((column) => (
          <Card key={column.title} title={column.title}>
            {column.values.map((value, index) => (
              <Cell key={index} label={`[${index}]`} value={value} />
            ))}
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}

export function ClassesAndData02() {
  return (
    <Diagram
      title="클래스로 묶었을 때"
      note="이제 학생 하나를 하나의 데이터 묶음으로 관리할 수 있습니다."
    >
      <Grid cols={2}>
        {students.map((s) => (
          <Card key={s.name} title={s.name} rule left>
            <Lines
              roomy
              items={[
                `name = "${s.name}"`,
                `age = ${s.age}`,
                `grade = ${s.grade}`,
              ]}
            />
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}

export function ClassesAndData03() {
  return (
    <Diagram>
      <Card title="Student 클래스 (설계도)" sub="name / age / grade" />
      <Fork label="new Student()" />
      <Grid cols={2} keep>
        {students.map((s, i) => (
          <Card key={s.name} title={`student${i + 1} 객체`} rule left>
            <Lines
              roomy
              items={[
                `name = "${s.name}"`,
                `age = ${s.age}`,
                `grade = ${s.grade}`,
              ]}
            />
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}

export function ClassesAndData04() {
  return (
    <Diagram note="x001은 설명을 위한 가상의 참조값입니다. 실제 메모리 주소를 나타낸 것은 아닙니다.">
      <RefPair
        heading="student1 변수"
        address="x001"
        object={
          <Card title="Student 객체" tone="accent">
            <Cell value={'name = "학생1"'} />
            <Cell value="age = 15" />
            <Cell value="grade = 90" />
          </Card>
        }
      />
    </Diagram>
  );
}

export function ClassesAndData05() {
  return (
    <Diagram>
      <Flow
        steps={[
          {
            title: 'student1.name = "학생1"',
            sub: "객체의 필드에 값 대입 요청",
          },
          { title: "student1에 저장된 참조값 확인", sub: "x001" },
          { title: "x001이 가리키는 객체에 접근" },
          { title: "객체의 name 필드 변경", sub: 'name = "학생1"' },
        ]}
      />
    </Diagram>
  );
}

export function ClassesAndData06() {
  return (
    <Diagram
      title="Student 객체 배열의 구조"
      note="배열은 참조값을 저장하고, 각 참조값은 별도의 Student 객체를 가리킵니다. x001과 x002는 설명을 위한 가상의 참조값입니다."
    >
      <Grid cols={2} keep>
        <Card title="students 배열" span>
          <Grid cols={2} keep>
            <Cell label="인덱스 [0]" value="x001" tone="blue" />
            <Cell label="인덱스 [1]" value="x002" tone="blue" />
          </Grid>
        </Card>
        <Down blue />
        <Down blue />
        {students.map((s, i) => (
          <Card key={s.name} title={`Student 객체 ${i + 1}`} rule left>
            <Lines
              roomy
              items={[
                `name = "${s.name}"`,
                `age = ${s.age}`,
                `grade = ${s.grade}`,
              ]}
            />
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}
