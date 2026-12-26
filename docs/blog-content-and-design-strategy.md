# 1wxxk 콘텐츠·디자인 전략

## 목표와 범위

기존 미니멀 디자인, Pretendard, 녹색 기운의 다크 테마 및 홈 Hero 문구를 유지한다. Writing은 글 내용·URL을 유지하고, Learn은 읽는 순서가 있는 학습 경로, Lab은 조작 가능한 개념 모델, Projects는 근거 있는 문제 해결 사례로 구분한다. 이번 변경은 정보 구조와 표현 형식 중심이며 원문 학습 노트는 수정하지 않는다.

## 구현 방식과 우선순위

현재 정적 Next.js·MDX를 활용한다. 별도 CMS/DB나 외부 콘텐츠 실시간 동기화는 공개 범위 및 저작권 검토가 어려우므로 보류한다.

1. Learn 카탈로그: Java 기본 8개 순차 주제, Spring Boot/Database/CS 예정 경로; 준비 중 상태 및 공개된 학습 자료의 분리.
2. 상세: breadcrumb, 시리즈 목차, 모바일 접이식 목차, 본문 우측 TOC(본문에 제목이 있을 때), 이전·다음 및 관련 출판물 연결. 승인된 MDX가 없으면 원문 없이 준비 중 안내, 검색 수집 제외.
3. 전역 네비게이션·푸터: Explore, Topics, General. 실제 목적지 링크만 노출. 브랜드·소개·RSS·copyright 유지. 기존 URL과 검색·피드는 유지.
4. 홈: 대표 Lab → Writing → Learn → Projects. Hero 유지.
5. 공개 전 테스트·lint·typecheck·build와 화면 검사. 원문/미확인 자료는 자동 공개 금지.

## 학습 글 작성·검증 기준

- Notion Java 기본 DB에서 강의소개 외 8개 제목을 확인. Java 기본 시리즈 순서를 유지한다. 본문은 별도 검수 전 원문 보존; 강의 슬라이드·이미지·예제 코드의 무단 재게시 금지. 공개하려면 독립 작성/권리 확인 후 출처와 버전을 명시한다.
- JVM 명세상 런타임 영역과 HotSpot 구현을 구분한다. 참조값은 물리적 주소라고 단정하지 않으며 Java는 참조도 값으로 전달한다. final 참조는 재대입 제한이지 객체 불변성이 아니다. 컴파일 타임 상수와 static final을 구분한다. 캡슐화 예시는 생성자와 변경 메서드 양쪽에서 경계값을 검사한다(95+10, 0-10, 잘못된 초기값, overflow 고려).
- 예제는 Java 버전과 실행 명령, 기대 출력/실측 결과를 기록하고 직접 컴파일·실행한다. 본문을 개념 → 왜 → 실행 흐름 → 예제 → 퀴즈 → 실무 연결 순으로 구성한다. 원문과 독립 레퍼런스는 검수 후 공개 가능한 형태로만 연결한다.
- 기존 MDX Callout, CodeBlock/CodeTabs, Comparison, InteractiveDemo, StepVisualizer 및 Lab 컴포넌트를 우선 재사용한다. 실행 결과/퀴즈는 접근 가능한 HTML 컴포넌트로 확장하고, 시뮬레이션과 측정값을 명확히 구분한다.

## 참고 사례와 적용 원칙

| 사례 | 가져올 장점 |
| --- | --- |
| [Josh W. Comeau](https://www.joshwcomeau.com/) | 본문 안에서 실험·개념 설명을 결합하고 하단 탐색을 구조화. 파도·색감 복제 금지. |
| [Sam Rose](https://samwho.dev/) | 작은 예시부터 점진적으로 만드는 백엔드 시각 설명 |
| [Bartosz Ciechanowski](https://ciechanow.ski/) | 직접 조작하면서 단계적으로 이해하는 글 |
| [Simon Willison](https://simonwillison.net/) | 짧은 TIL과 심층 글·도구의 분리 |
| [Julia Evans](https://jvns.ca/) | 쉽게 읽히는 문제 중심 설명, 카테고리 탐색 |
| [Vlad Mihalcea](https://vladmihalcea.com/) | Java/JPA/SQL의 코드와 검증 근거 |
| [향로](https://jojoldu.tistory.com/) | 실제 개발 경험과 작성자 관점 |
| [망나니개발자](https://mangkyu.tistory.com/) | 내부 동작을 파고드는 기술 글 |
| [토스](https://toss.tech/) | 문제 해결 중심 제목과 서사(이번 조회는 타임아웃) |
| [Baeldung](https://www.baeldung.com/) | 연관 주제와 체계적인 탐색 |

뉴스레터, 외부 이메일 폼, 정책 페이지, 회원별 학습 이력은 현재 보류한다. 연락처는 확인된 주소가 있을 때만 표시한다.

## 콘텐츠 파일과 공개 절차

- `content/learn-drafts/java-basics/*.md`: 8개 비공개 변환본. 원문 텍스트·코드는 보존하고 제목 계층과 읽기 형태를 정리했다. 그림 28개와 HTML 실습 9개를 내려받아 글 안에 직접 넣었다. 자료 원본은 유지하고 미리보기는 디자인 토큰을 적용한 별도 표시본을 사용한다. `.gitignore`로 저장소와 배포에서 제외한다. 원문 자체는 Notion에 남아 있다.
- `content/learn-drafts/java-basics/index.html`: 로컬 전용 블로그형 미리보기. `node content/learn-drafts/preview.mjs`로 다시 생성한다(기존 Mermaid 의존성의 Markdown 파서를 사용). 파일로 열면 좌측 시리즈·본문·우측 목차와 인라인 이미지, 별도 실행 경계의 실습을 확인할 수 있다.
- 검수 후 `content/learn/<series>/<lesson>.mdx`에 공개 가능한 본문을 등록하고 `draft: false`, `reviewed: true`를 명시한다. 둘 중 하나라도 빠지거나 본문이 비어 있으면 준비 중으로 처리한다. 기존 Writing과 RSS는 변경하지 않는다.
- `/learn`은 공개하되 준비 중 상세에는 noindex, 사이트맵 제외를 적용한다. 상세 URL에 접근해도 비공개 파일을 읽지 않는다.

## 구현 및 검증 기록 (2026-11-19)

- 구현: `src/features/learn/catalog.ts`, `src/lib/learn.ts`, `src/app/learn/page.tsx`, `src/app/learn/[series]/[slug]/page.tsx`. 홈 및 공통 헤더/푸터는 `src/app/page.tsx`, `src/components/shell.tsx`, `src/config/site.ts`, `src/app/globals.css`에서 기존 테마를 활용했다. `src/app/sitemap.ts`는 검수 완료 글만 포함한다.
- 비공개: `.gitignore`와 ESLint 제외 설정으로 학습 노트 및 다운로드된 원본/스타일 표시본을 격리했다. 28개 PNG 시그니처 검사 성공, 9개 원본 HTML/9개 스타일 HTML 및 8개 미리보기 생성 확인. 모든 그림/iframe의 실제 로컬 경로 확인, 9개 HTML의 스크립트와 데이터가 원본과 동일하고 구문 검사 통과. 첫 번째 미리보기의 데스크톱 DOM에서 이미지 6개 로딩, 실습 iframe, 좌우 목차 확인. 모바일 레이아웃에는 접이식 시리즈/본문 목차를 적용했으나 정확한 모바일 뷰포트 자동 검증은 완료하지 못했다.
- `tests/learn.test.ts`: 드래프트 공개 차단, 학습 순서, navigation 및 sitemap 등록. 신규 테스트의 기존 코드 실패 확인 후 전체 21개 테스트 통과. lint와 TypeScript 검사 통과.
- `scripts/smoke.mjs`: Learn 목록/상세/404를 추가했으며 로컬 정적 결과 기준 HTTP 검사 28개 통과. 준비 중 메타태그 `noindex, follow`, 사이트맵에서 상세 제외, 정적 결과에 Notion 원문 파일 참조 및 비공개 경로 없음 확인.
- 운영 빌드는 31개 정적 페이지를 생성했으나 Next.js 16.4.3의 알려진 취약점에 대한 보안 검사에서 2회 종료 코드 1을 반환했다. 재시도 후에도 동일. `npm audit --omit=dev`에 Next.js moderate 1건이 표시됐다. 빌드 검증이 완료되지 않아 커밋/푸시/배포를 보류했다. 별도 승인 후 보안 업데이트 및 전체 재검증이 필요하다.
- 다음 작업: 강의 자료/이미지/실습 재배포 권리 및 출처 확인, Java 예제의 명세 및 경계조건 검증, 실제 공개 원고 승인, 보안 업데이트, 운영 `NEXT_PUBLIC_SITE_URL=https://1wxxk.com` 빌드, Cloudflare Pages 운영 smoke. 실패 시 현재 운영 사이트와 기존 URL을 그대로 유지한다.

## 학습 콘텐츠 시각 스타일

- 코드: [One Dark Vivid 팔레트](https://github.com/one-dark/vscode-one-dark-theme/blob/main/generator/theme/colors.ts)를 Shiki의 One Dark 문법 색상 규칙과 결합한다. 밝은/어두운 페이지 모두 코드 영역은 `#282c34`; 주석은 어두운 배경에서 더 읽기 쉽도록 별도 밝기를 적용한다. Writing, Learn, MDX CodeBlock과 비공개 미리보기에서 같은 설정을 재사용한다.
- 코드 글꼴: 영문·숫자·기호는 JetBrains Mono 가변 웹폰트, 한글은 Unicode 범위로 제한한 Pretendard를 사용한다. 일반/이탤릭 웹폰트를 직접 제공해 방문자의 로컬 글꼴 설치 여부와 무관하다. 실습 코드도 같은 글꼴을 적용한다. 출처 및 라이선스: [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), `public/fonts/JetBrainsMono-OFL.txt`.
- `src/app/article-code.css`는 블로그 글과 비공개 미리보기의 문단·표·제목·목록 안 인라인 코드와 코드 블록의 글꼴을 공유한다. 인라인 코드 크기, 여백, 배경도 Writing 기준을 사용한다.
- 표: 페이지 테마의 배경·헤더·구분선, 교차 행 배경 및 모바일 가로 스크롤 적용. Notion의 원본 헤더 행은 의미 있는 테이블 헤더로 변환한다.
- 그림: 원본 PNG는 변경하지 않고 흰 배경/어두운 배경을 분류해 페이지의 밝은/어두운 테마에 맞는 표시 필터와 테두리를 적용한다. 그림 내부의 의미 있는 색상 구분과 글자는 보존한다.
- 실습: 그림과 동일한 테두리·모서리, 제목 바 및 전체 화면 링크를 사용한다. 독립 실습은 기존 어두운 학습 캔버스와 기능을 유지하면서 중성 배경·버튼·코드 토큰을 조정한다. 원본 HTML·JS 보존, 공개되지 않은 자료는 비공개로 유지.
- 공통 컴포넌트: Writing, Learn, 로컬 미리보기의 ON THIS PAGE는 `src/app/article-toc.css` 및 `src/lib/article-toc-runtime.mjs`를 공유한다. 글꼴·너비·들여쓰기·마우스 오버·활성 색상·스크롤 추적·목차 내 자동 스크롤을 동일하게 유지한다. 미리보기에서는 허용된 목차 스크립트의 정확한 해시만 CSP로 지정하고 원본 자료의 실행 제한은 유지한다.
- 전역 푸터: 블로그 전체 페이지와 Learn 비공개 목록/상세 미리보기는 `src/components/site-footer.mjs`, `src/app/site-footer.css`를 공통으로 사용한다. 미리보기 내부 링크는 로컬 공개 사이트(`PUBLIC_PREVIEW_URL`, 기본 3110)로 연결하되 외부 링크와 메뉴 내용, 호버·모바일 레이아웃은 그대로 유지한다.

## Java 기본 공개 결정 (2026-11-19)

- 사용자가 Java 원고 8개, 그림 및 HTML 실습 자료의 재배포 권한 확인과 공개를 명시적으로 승인했다. 원래 학습용 예제와 내용을 유지하고 별도 검수 안내 문구, 추가 주의사항 박스, 추가 출처 표기를 넣지 않는다. 기존 원본 실습에 포함된 설명 및 라이선스는 보존한다.
- `scripts/promote-java-lessons.mjs --confirmed-publication`로만 명시적 승격을 실행했다. `content/learn/java-basics/` 공개 MDX는 제목/표/그림/실습 표현 형식을 정리하고 비공개 Notion 주소와 검수 표시는 제거했다. 173개 코드 블록을 원본과 대조해 예제 내용이 보존됨을 확인했다(중첩 코드 펜스의 불필요한 시작 구분자만 정리).
- `public/learn-media/java-basics/`에 28개 그림 및 9개 스타일 실습을 등록하고 원본 표시본과 바이트 일치 확인. 실습은 sandbox 및 전용 경로 CSP로 격리했다. 미작성 과정은 기존 draft 정책을 유지한다.
- Next.js 16.4.5로 보안 패치를 적용하여 운영 의존성 `npm audit --omit=dev` 기준 취약점 0건, lint/typecheck/27개 테스트 및 31개 정적 페이지 생성 확인. Java 예제는 학습용 코드와 출력 예시로, 전체 snippets를 실행 가능한 독립 프로그램으로 검증했다고 주장하지 않는다.

## Learn 그림을 HTML/SVG로 전환 (2026-11-23)

- Java 기본 레슨의 PNG 그림 28장을 `src/components/learn-diagrams/`의 HTML/CSS 및 인라인 SVG 컴포넌트로 다시 그렸다. 카드형 19장은 HTML/CSS, 손그림 스타일 9장(접근제어자, 생성자 02, JVM 02·03·09·10, 기본형 06·07)은 SVG로 옮겼고, 색은 사이트 테마 변수를 따라 다크/라이트에서 자동으로 바뀐다. 글자는 선택·검색이 되고, 좁은 화면에서 SVG는 가로 스크롤된다.
- MDX는 `<LearnDiagram name="레슨/번호" alt="…" />`로 호출한다. 이름 목록은 `src/components/learn-diagrams/names.ts`가 단일 출처이며, `tests/learn-diagrams.test.ts`가 MDX의 모든 그림이 등록돼 있고 PNG가 남아 있지 않은지 검사한다. 기본형과 참조형 04·05는 원본 PNG가 바이트까지 같아서 한 컴포넌트를 함께 쓴다. 원본의 `static 메서드`/`인스턴스 메서드` 표(JVM 12)는 머리글과 체크 열이 어긋나 있어 열을 맞춰 다시 그렸다.
- `public/learn-media/java-basics/`의 PNG는 삭제했다. HTML 실습 9개는 그대로다. `scripts/promote-java-lessons.mjs`는 일회성 승격 스크립트라 PNG 기반 `<LearnDiagram src=… />`를 만들던 옛 방식이 남아 있으므로, 다시 실행하지 않는다.

## Learn 실습 iframe 정리 (2026-11-23)

- 하단 빈칸: iframe 높이를 700px로 고정해서 짧은 실습 아래가 비었다. 실습은 `sandbox="allow-scripts"`라 부모가 내용을 잴 수 없으므로, 각 실습 HTML 끝의 `data-learn-autoheight` 스크립트가 `<html>` 높이를 `postMessage`로 알리고 `LearnExerciseFrame`(`src/components/learn-exercise-frame.tsx`)이 그 높이로 프레임을 맞춘다. 작은 실습은 React 하이드레이션보다 먼저 로드돼 첫 메시지를 놓칠 수 있어서, 부모가 하이드레이션 후 `learn-exercise-request-height`를 보내면 실습이 다시 답한다. 높이는 body가 아니라 `<html>`로 잰다(자식 마진이 body 밖으로 병합돼 잘리는 것을 막는다). 메시지 검증은 `src/lib/exercise-height.ts`.
- 글꼴: sandbox 문서의 origin은 `null`이라 같은 사이트의 `PretendardVariable.woff2`도 CORS에 막혀 시스템 글꼴로 대체되고 있었다. `public/_headers`에서 이 폰트 파일에만 `Access-Control-Allow-Origin: *`를 준다. 개발 서버(`next dev`)는 `_headers`를 적용하지 않으므로, 확인은 정적 빌드(`out/`)를 `_headers`와 함께 서빙해서 해야 한다.
- 글자 크기: 9개 실습의 `data-blog-theme` 블록 끝에 `/*learn-typography*/`를 추가해 블로그 본문과 같은 16px / 줄간격 1.7 / 자간 -0.015em로 맞췄다. 가로 1300px 기준으로 그려진 생성자·MusicPlayer 실습은 모바일 규칙(블로그 크기와 비슷)이 1400px까지 적용되도록 `@media` 기준을 넓혔다. 높이가 `vh`로 정해지던 JVM 실습의 `.code`, `.heap .cells`는 프레임 높이가 되먹임되지 않도록 px로 고정했다.

## Java 기본 9~12강 공개 (2026-11-24)

- 사용자 요청("나머지 글들도 블로그에 올려줘")에 따라 Notion `자바 기본` DB의 남은 4편(9. 상속, 10. 다형성, 11. 다형성2, 12. 다형성과 설계)을 `inheritance`, `polymorphism`, `polymorphism-in-practice`(제목 "다형성 활용"), `polymorphism-and-design`으로 공개했다. 원문 문장과 코드는 유지하고, Notion 표는 GFM 표로, 정답 토글은 `<details className="learn-answer">`로 옮겼다. 컴파일되지 않는 원문 오타(`Caw` → `Cow`, `dogArr.sound()` → `dog.sound()`)와 맞춤법만 고쳤다. "강의소개" 페이지는 기존 결정대로 공개 대상에서 뺐다.
- 그림 23장은 PNG 없이 `src/components/learn-diagrams/{inheritance,polymorphism,polymorphism-in-practice,polymorphism-and-design}.tsx`로 다시 그렸다(비교 카드·힙/메서드 영역 2장은 HTML, 나머지는 SVG). 클래스 다이어그램용으로 `parts.tsx`에 `SLine`(채운 화살촉 / UML 빈 삼각형, 실선·점선), `SCard`, 톤(blue·green·amber·red·purple·teal) 박스와 글자를 추가했다. SVG는 나중에 그린 도형이 위를 덮으므로, 객체 상자 안으로 들어가는 화살표는 상자 뒤에 그린다.
- HTML 실습 6개는 앞선 9개와 같은 방식으로 `*-blog.html`을 만들었다: 원본 `<style>`/SVG의 무채색을 블로그 팔레트로 바꾸고(메서드 탐색 실습의 보라색 강조는 블로그 녹색 강조로), Pretendard·코드 글꼴, `/*learn-typography*/`, `data-learn-autoheight` 스크립트를 넣었다. 원본은 `content/learn-drafts/java-basics/assets/<레슨>/`(Git 제외)에 있다.
- 검증: 테스트 33개(레슨 12개·그림 51개·실습 15개 기대값), lint, typecheck, `NEXT_PUBLIC_SITE_URL=https://1wxxk.com` 정적 빌드, `out/` 대상 smoke 41개 통과. 다크/라이트에서 23장 모두 화면으로 확인했다. 앱 내장 브라우저는 iframe을 `ERR_BLOCKED_BY_CLIENT`로 막아서, 실습은 파일을 직접 열어 확인했다.

## Java 중급 1 (1~8강) 공개 (2026-12-26)

- 사용자 요청에 따라 Notion `자바 중급 1` DB의 8편(1. Object 클래스, 2. 불변 객체, 3. String 클래스, 4. 래퍼 클래스와 Class 클래스, 5. 열거형 (ENUM), 6. 날짜와 시간, 7. 중첩 클래스와 내부 클래스, 8. 예외 처리)을 `java-intermediate-1` 시리즈로 추가하고 `content/learn/java-intermediate-1/*.mdx`에 공개했다. `/learn` 토픽 칩은 시리즈 제목(`Java 기본`, `Java 중급 1`, `Spring Boot`, `Database`, `CS`)으로 구분해 앵커 충돌을 방지했다.
- 그림 94장은 PNG 없이 `src/components/learn-diagrams/{object-class,immutable-object,string-class,wrapper-and-class,enum,date-and-time,nested-and-inner-class,exception-handling}.tsx`로 구현해 사이트 라이트·다크 테마 토큰을 자동으로 따르도록 했다.
- HTML 실습 13개는 `public/learn-media/java-intermediate-1/<레슨>/*-blog.html`로 변환해 `data-blog-theme`, `data-learn-theme-palette`, `/*learn-typography*/`, `MessageChannel` 기반 `data-learn-autoheight` 프로토콜을 적용했다. 외부 폰트 링크는 제거하고 `../../java-basics/PretendardVariable.woff2`와 `public/_headers`의 `/learn-media/java-intermediate-1/*` 전용 CSP 규칙으로 격리했다.

## Learn 3계층 로드맵 개편 및 SVG 회귀 테스트 (2026-12-26)

- 앞으로 대규모 백엔드 학습 로드맵(6단계 · 26개 시리즈)을 수용할 수 있도록 카탈로그를 `Track → Series → Lesson` 3계층으로 재구성하고, `src/features/learn/tracks/{java,spring-web,database,spring-db,jpa,advanced}.json`으로 트랙별 분리 후 `catalog.ts`에서 조합하도록 변경했다.
- `/learn`은 6단계 트랙 점프 칩과 2열 시리즈 카드 그리드의 로드맵 허브로 개편하고, 각 공개 시리즈의 레슨 목차는 전용 페이지 `/learn/[series]`(`src/app/learn/[series]/page.tsx`)로 분리했다. 기존 레슨 URL(`/learn/java-basics/...`, `/learn/java-intermediate-1/...`)은 그대로 유지한다. 홈(`/`)의 학습 시리즈 섹션은 트랙 6개 카드로 요약 표시하고, 푸터 Topics 링크도 트랙 앵커(`/learn#java` 등)와 동기화했다.
- `tests/browser/learn-diagram-layout.spec.ts`에 Playwright 기반 SVG 기하학 충돌 검사(텍스트↔텍스트, 텍스트↔테두리, 텍스트↔화살표 경로, viewBox 이탈)를 추가해 앞으로 추가되는 모든 Learn 다이어그램의 겹침 회귀를 CI에서 자동 차단한다.
