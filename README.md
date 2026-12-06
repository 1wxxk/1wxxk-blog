# Backend Engineering Lab

개념을 읽고, 실험으로 확인하고, 실제 프로젝트의 근거까지 따라가는 개인 기술 블로그입니다. 별도 DB나 로그인 없이 실행됩니다.

## 실행

Node.js 20.9 이상이 필요합니다. 이 프로젝트는 Node.js 24에서 검증했습니다.

```bash
npm ci
npm run dev
```

[로컬 사이트](http://127.0.0.1:3100)를 엽니다. 개발 서버는 포트 3100을 사용합니다.

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run check`는 lint → 타입 검사 → 테스트 → 프로덕션 빌드를 순서대로 실행합니다. 정적 빌드 결과는 `out/`에 생성됩니다. 새로 복제한 프로젝트에서 `.next/types`가 없더라도 `typecheck`는 실행할 수 있습니다. CI에서는 빌드의 Next.js 타입 검사도 함께 사용합니다.

## 구조

```text
content/posts/                  Git으로 관리하는 MDX 글
public/fonts/                   Pretendard 1.3.9 + SIL OFL 라이선스
src/app/                        App Router 페이지·SEO·피드
src/components/                 레이아웃, 글, 코드, 다이어그램 공통 UI
src/config/site.ts              이름·소개·GitHub·연락처·관심 기술
src/config/projects.ts          프로젝트 설명·링크·개념 아키텍처
src/config/evidence.ts          실제 측정 수치·환경·방법·출처
src/features/blog/              검색·카테고리·태그 필터
src/features/lab/               Lab 카탈로그·순수 계산·재생 UI
src/lib/                        콘텐츠 파싱·MDX 정책·SEO 유틸리티
tests/                          시뮬레이션·콘텐츠·MDX 회귀 테스트
scripts/smoke.mjs               실행 중 서버의 페이지/SEO 응답 검사
```

사이트는 Next.js App Router, TypeScript, React, Tailwind CSS 4를 사용합니다. 글은 `next-mdx-remote`로 서버에서 렌더링하고 Shiki로 하이라이트합니다. 테마는 탭별 `sessionStorage`와 기본값 `localStorage`, 아이콘은 Lucide, 개념 아키텍처는 Mermaid입니다. 필요한 UI만 직접 구현했으며 shadcn/ui 전체 패키지는 추가하지 않았습니다. 본문 폭은 최대 744px, 줄 간격은 1.75입니다.

홈, Lab, 프로젝트, About과 글 상세는 빌드 시 생성됩니다. `/blog`의 공유 가능한 `?tag=`와 필터는 브라우저에서 처리합니다. 새 글은 다음 빌드/배포 때 상세·목록·RSS·sitemap에 자동 반영됩니다. 개발 중에는 페이지 새로고침으로 확인할 수 있습니다.

## 처음 공개하기 전에

1. `src/config/site.ts`에서 표시 이름, GitHub, 이메일을 입력합니다. 빈 링크는 클릭 불가능한 가짜 버튼으로 만들지 않습니다.
2. `src/config/projects.ts`에서 프로젝트 저장소와 서비스 주소를 입력합니다. 아직 모르는 링크는 빈 문자열로 두세요.
3. `.env.example`을 `.env.local`로 복사하고 `NEXT_PUBLIC_SITE_URL`을 최종 HTTPS 원점으로 바꿉니다. 경로나 쿼리는 넣지 않습니다.
4. `src/config/evidence.ts`에 측정 환경, 방법, 측정일, 보고서 URL을 추가합니다.
5. 초기 샘플 글의 사실과 Java 예제를 검토하고 공개할 내용만 남깁니다.

URL 미설정 시 기본값은 `http://localhost:3100`입니다. 이때 robots와 metadata는 검색 수집을 차단합니다. 실제 도메인을 설정하고 **재빌드**해야 canonical·OG·RSS·sitemap과 수집 정책이 바뀝니다. Vercel 미리보기의 검색 노출은 Vercel의 preview 보호/검색 차단 설정도 함께 확인하세요.

현재 OG 이미지는 Next.js ImageResponse로 로컬 생성하며 외부 이미지 서버가 필요 없습니다. 글에 이미지를 넣으려면 `public/images/`에 저장한 뒤 아래 `ContentImage`를 사용합니다. 서버/클라이언트로 전달되는 환경변수와 렌더 결과에 비밀값을 넣지 마세요.

## Learn 학습 시리즈

`/learn`은 순서가 있는 학습 경로입니다. `src/features/learn/catalog.ts`에서 시리즈와 순서를 관리하고, 검수한 학습 원고만 `content/learn/<series>/<lesson>.mdx`에 작성합니다. `draft: false`와 `reviewed: true`를 모두 명시하고 본문이 있어야 공개됩니다. 나머지는 준비 중이며 사이트맵에서 제외됩니다. Writing 글과 기존 RSS는 별도로 유지됩니다.

개인 작업용 `content/learn-drafts/`는 git 및 정적 배포에서 제외합니다. 외부 원문과 실습 자료는 저작권·출처·정확성 검토를 마친 뒤 공개용 파일로 옮깁니다. 세부 방향은 [콘텐츠·디자인 전략](docs/blog-content-and-design-strategy.md)을 참고하세요.

## 새 Writing 글 작성

Writing의 문체, 근거, 시각화 선택 및 게시 검증은 [블로그 작성·시각화·게시 지침](docs/blog-writing-guidelines.md)을 따릅니다. 다이어그램 텍스트 원본은 독자에게 노출하지 않습니다.

`content/posts/my-new-article.mdx`를 만듭니다. 파일명은 영문 소문자·숫자·하이픈만 사용합니다. 파일명이 URL이 됩니다.

```mdx
---
title: "비관적 락은 어떻게 동작할까?"
description: "한도 검사와 저장 사이의 경쟁을 살펴봅니다."
date: "2026-11-02"
category: "Database"
tags: [PostgreSQL, Transaction]
project: nemo
lab: concurrency
sample: false
draft: false
---

먼저 문제를 짧게 설명합니다.

## 직접 실험해 보기

<ConcurrencyVisualizer initialStock={1} requests={8} />

## 선택의 한계

<Callout title="격리 수준을 확인하세요" type="warning">
READ COMMITTED와 REPEATABLE READ의 결과가 같지는 않습니다.
</Callout>
```

필수 필드: `title`, `description`, 따옴표로 감싼 `date`, `category`, `tags` 배열. 날짜나 카테고리가 틀리면 파일명을 포함한 오류로 빌드를 중단합니다. `draft: true`는 목록·상세·피드·사이트맵에서 제외됩니다. 같은 날짜는 파일명 순서로 안정적으로 정렬됩니다.

카테고리: Java, Spring Boot, Database, Architecture, Performance, Infrastructure, AI Engineering, Troubleshooting.

`##`와 `###`가 자동 목차에 포함됩니다. 제목 중복 시 `-1`이 붙습니다. 본문 코드 안의 `##`는 목차로 인식하지 않습니다. 본문에서는 H1을 생략하고 메타데이터의 title을 제목으로 사용하세요. 글 내부 링크는 `[관련 내용](#자동-생성된-제목-id)` 형태입니다.

MDX는 **저장소의 검토된 파일만** 읽습니다. 방문자가 입력하거나 외부에서 가져온 MDX를 컴파일하지 마세요. 컴포넌트 숫자·배열·코드 문자열 속성을 위해 표현식을 허용하며, 위험한 전역 접근 차단은 보조 장치일 뿐 보안 격리 장치가 아닙니다. 콘텐츠 수정 권한은 코드 수정 권한처럼 다뤄야 합니다. PR 검토와 보호 브랜치를 권장합니다.

## MDX 공통 컴포넌트

각 글에 import를 추가할 필요가 없습니다. `src/components/mdx.tsx`에서 등록합니다.

| 컴포넌트 | 주요 속성 / 사용 목적 |
| --- | --- |
| `Callout` | `title`, `type="note\|warning\|success"`, 본문 children |
| `CodeBlock` | `code`, `language="java"`, `title` · Shiki/복사 |
| `CodeTabs` | `tabs={[{label, code, language}]}` 또는 `labels` + CodeBlock children |
| `ArchitectureDiagram` | `chart` Mermaid 문자열, `caption`, `description` 대체 설명 |
| `Comparison` | `leftTitle`, `rightTitle`, `left`, `right` |
| `MetricCard` | `label`, `value`, `note` · 측정 출처를 note에 명시 |
| `InteractiveDemo` | `title`, 실험 컴포넌트 children |
| `StepVisualizer` | `steps={[{title, description, data?, code?}]}`, `title` |
| `BeforeAfter` | `label`, `before`, `after`, `unit` |
| `RelatedArticles` | `slugs={["jpa-n-plus-one"]}` · 지정 글 연결 |
| `NPlusOneVisualizer` | `initialEntities={12}` |
| `ConcurrencyVisualizer` | `initialStock={1}`, `requests={8}` |
| `MvcVisualizer` | 기본 Spring MVC 9단계 |
| `ContentImage` | 로컬 `src`, 필수 `alt`, `width`, `height` · Next Image |

일반 Markdown 코드 펜스도 하이라이트·복사 버튼이 자동 적용됩니다. CodeTabs는 좌우 화살표·Home·End 키로 조작할 수 있습니다. 코드 복사는 HTTPS 또는 localhost의 클립보드 권한을 사용합니다. 권한이 없으면 명확한 실패 문구를 보여줍니다.

```mdx
<CodeTabs labels={["Controller", "Service"]}>
  <CodeBlock language="java" code={'return service.find(id);'} />
  <CodeBlock language="java" code={'return repository.findById(id);'} />
</CodeTabs>

<ArchitectureDiagram
  chart={'flowchart TD\n Client --> API\n API --> Database'}
  description="Client가 API를 호출하고 API가 Database에 접근합니다."
  caption="설명을 위한 개념 구조"
/>

<ContentImage src="/images/query-plan.png" alt="앨범 조회 실행 계획" width={1200} height={630} />
```

## Lab 추가

1. `src/features/lab/catalog.ts`에 slug·제목·관련 글을 추가합니다.
2. 순수 함수를 `src/features/lab/`에 만들고 `tests/`에 입력·경계·정합성 테스트를 먼저 만듭니다.
3. 클라이언트 UI를 별도 컴포넌트로 작성합니다. 재생 상태는 `usePlayback`을 재사용합니다.
4. `src/app/lab/[slug]/page.tsx`에 8개 섹션의 설명과 실험을 연결합니다.
5. MDX에서 쓸 경우 `src/components/mdx.tsx`에 등록합니다. sitemap은 카탈로그에서 자동 생성됩니다.

설정 변경 시 `key`로 실행 컴포넌트를 다시 만들어 이전 타이머·로그가 섞이지 않게 했습니다. 자동 재생은 사용자가 시작하며 650ms 간격입니다. 모션 축소 설정에서는 장식 전환을 사용하지 않습니다. 각 실험에는 일시정지·단계 실행·초기화가 있습니다.

### 모델의 범위

- **N+1**: 빈 영속성 컨텍스트, 앨범별 단일 사진 컬렉션 전체 접근. 일반 조회 `1+N`, Fetch Join `1`, Batch Fetch `1+ceil(N/10)`입니다. 캐시·네트워크·SQL 실행시간은 계산하지 않습니다. 실제 NEMO의 SQL 4회와 모델의 Fetch Join 1회는 범위가 다릅니다.
- **동시성**: READ COMMITTED 아래에서 SELECT 후 절대값 UPDATE하는 교육용 재고 모델입니다. 겹침은 모두 먼저 읽도록 선택한 실행 순서이고, 순차는 한 요청씩 완료합니다. “성공 8건인데 카운터 0”은 승인 내역과 재고 카운터의 불일치를 나타냅니다. DB의 실제 예약 테이블이나 S3 저장을 실행하지 않습니다.
- **행 잠금**: 동일 행 잠금을 얻은 뒤 읽기·변경·커밋을 수행합니다. 실제 DB의 대기 시간, 공정성, 타임아웃, 교착, 재시도는 생략합니다. 원자 UPDATE·낙관적 락·더 높은 격리 수준은 다른 결과를 만들 수 있습니다.
- **사진 한도 실제 사례**: 기존 19장·한도 20장·동시 8건, 잠금 적용 후 최종 20장·7건 거부는 별도의 작성자 제공 결과입니다. 재고 덮어쓰기 모델과 사진 INSERT 모델을 동일시하지 않습니다.
- **MVC**: 동기식 REST 요청의 개념도입니다. 필터·인터셉터·보안·예외·비동기·뷰 렌더링은 생략했습니다. 실제 Java 서버나 통합 테스트를 실행한 결과가 아닙니다.

## 측정 근거 관리

`src/config/evidence.ts`의 `Measurement`는 전후 수치뿐 아니라 `source`, `sourceUrl`, `environment`, `methodology`, `measuredAt`을 갖습니다. 현재 수치는 사용자 제공이며 원본 보고서와 전체 재현 환경은 미등록입니다. 측정일을 글 작성일로 추정하지 마세요.

성능 수치 외에 사용량·가동률·서비스 공개 URL·경력을 임의로 추가하지 않았습니다. 프로젝트 다이어그램도 실제 배포도를 가장하지 않고 “개념도”로 표시합니다.

## GitHub와 Cloudflare Pages 배포

1. GitHub 저장소에 프로젝트를 올립니다. `.env.local`, `.next`, `out`, `node_modules`는 제외하고 `package-lock.json`은 포함합니다.
2. Cloudflare Workers & Pages에서 Pages 프로젝트를 만들고 GitHub 저장소를 연결합니다.
3. 빌드 명령은 `npm run build`, 출력 디렉터리는 `out`, Node.js 버전은 24로 설정합니다.
4. 운영 환경의 `NEXT_PUBLIC_SITE_URL`을 `https://1wxxk.com`으로 설정하고 배포합니다. 이 값은 공개되며 비밀값을 넣으면 안 됩니다.
5. `pages.dev`에서 확인한 뒤 사용자 지정 도메인을 연결합니다. 검색엔진에 공개할 준비가 될 때 운영 URL을 적용하고 재배포합니다.
6. 배포 후 태그 링크, 글, 실험실, `/robots.txt`, `/sitemap.xml`, `/rss.xml`, OG 이미지와 보안 헤더를 확인합니다.

Cloudflare Pages의 `public/_headers`가 보안 응답 헤더를 설정합니다. 이미지는 정적 배포에서 원본으로 제공됩니다.

## 향후 Spring Boot 연결

현재 실험 계산은 `simulations.ts`의 순수 함수입니다. UI는 결과의 이벤트 목록을 렌더링합니다. 실제 API를 붙일 때는 같은 이벤트/결과 형태를 반환하는 어댑터를 추가하면 설명 UI를 재사용할 수 있습니다.

외부 API 주소와 비밀값은 서버 전용 환경변수로 두고 Next.js Route Handler가 서버 측에서 호출하게 구성하세요. `NEXT_PUBLIC_*`에는 비밀값을 넣지 않습니다. 실행 비용 제한, 타임아웃, 입력 검증, 요청 횟수 제한과 오류 응답을 구현한 뒤 공개해야 합니다.

Prometheus/Grafana/Actuator 원본 주소나 관리자 토큰을 브라우저에 전달하지 않습니다. 별도 인증된 서버 경로에서 읽기 전용 집계를 제한적으로 제공하는 방식으로 확장합니다. API, 사용자별 기록, 운영 대시보드는 현재 P2 확장 항목입니다.

## 검증과 참고

검증 상세는 `QA.md`를 참조하세요. 실행 중인 프로덕션 서버의 응답은 `npm run smoke`로 다시 확인할 수 있습니다.

디자인은 [yeolyi.com](https://yeolyi.com/), [성열의 컴퓨터공학](https://cs.yeolyi.com/), [디자인 시스템](https://design.yeolyi.com/)의 읽기 폭·절제된 구분선·조작과 설명의 연결을 참고했습니다. 콘텐츠와 레이아웃은 독립적으로 작성했습니다.

- [Next.js MDX 가이드](https://nextjs.org/docs/app/guides/mdx)
- [PostgreSQL 행 잠금](https://www.postgresql.org/docs/current/explicit-locking.html)
- [PostgreSQL 격리 수준](https://www.postgresql.org/docs/current/transaction-iso.html)
- [Spring DispatcherServlet](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet.html)
- [Pretendard](https://github.com/orioncactus/pretendard) · 포함된 폰트의 라이선스는 `public/fonts/OFL.txt`
