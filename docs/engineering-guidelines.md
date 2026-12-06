# 개발·테스트·코드 품질 지침

블로그 코드·설정·MDX 컴포넌트·포털·테스트·스크립트의 구현 및 변경에 적용한다.

- 작업 전 Git 상태, 관련 README·설계 문서·기존 구현과 실제 설치 버전을 확인한다. Next.js 변경은 루트 AGENTS.md의 자동 생성 규칙을 우선 따른다.
- 기존 Next.js App Router, TypeScript, React, Tailwind CSS, 정적 빌드 및 MDX 구조를 존중한다. 요청 밖 리팩터링, 불필요한 추상화·의존성을 피한다.
- 문제는 재현과 원인 분석부터 진행한다. 재현 가능한 회귀 테스트를 추가하고 수정 후 테스트·빌드·실제 동작으로 검증한다.
- 사용자의 미커밋 변경은 보존한다. 삭제·덮어쓰기·대규모 수정은 범위와 복구 가능성을 확인하며 위험한 변경은 사전 승인받는다.
- 검증된 저장소 MDX만 컴파일하고 외부/방문자 입력을 실행하지 않는다. 비밀값은 클라이언트 번들·로그·저장소에 노출하지 않는다. 인증·인가·입력 검증·최소 권한을 적용한다.

## 페이지 이동 및 회귀 방지
- Next.js 내부 페이지 및 같은 페이지의 목차·해시 링크에는 `next/link`를 사용한다. 라우터의 방문 기록을 우회하는 직접 URL 변경이나 임의의 history 상태 덮어쓰기를 피한다. 포털은 독립 해시 라우터를 유지한다.
- 페이지 이동·목차·검색·탭·라우터 변경 시 실제 프로덕션 빌드에서 URL과 화면의 일치, 뒤로/앞으로 가기, 해시 직접 접근 및 목적지 스크롤, 목차 활성 상태, 모바일 동작을 검증한다. 재현된 오류는 Playwright 회귀 테스트로 남긴다.
- 푸시 전 관련 테스트를 실행하고 실패하면 원인을 해결한다. main 푸시 및 PR의 Blog quality CI 결과와 운영 배포를 구분하여 확인한다.

## 품질 검사
- main 푸시 전 `npm run lint:source`, 타입 검사, 단위 테스트, 정적 빌드, 전체 Playwright 브라우저 회귀 검사를 실행한다. 소스 lint의 검사 범위는 직접 관리하는 src/tests 및 추적된 스크립트이며 외부 번들을 무리하게 수정하지 않는다.
- 내부 링크·정적 리소스·목차 앵커·SEO 메타데이터·RSS·sitemap·robots·검색 인덱스·404·보안 정책을 실제 빌드에서 확인한다. 외부 링크 가용성과 운영 보안 헤더는 별도로 검증한다.
- CI는 main 푸시와 PR에서 기능/접근성/성능/보안 검사를 실행한다. Lighthouse 경고와 npm audit 실패를 숨기지 않으며 자동 강제 업그레이드를 하지 않는다. 운영 배포가 CI에 의해 차단되는지는 별도 배포 설정을 확인한다.

## Code quality
- Run npm run quality:code in addition to the existing check and security checks before opening a PR. CI's required verify job runs these checks.
- Node V8 coverage thresholds are line 80%, branch 91%, function 93% for src modules actually loaded by unit tests, not whole-project coverage. Playwright separately covers browser behavior.
- SonarJS selected maintainability rules and Knip use quality-baseline.json to reject new findings. Do not update the baseline just to hide a regression. Review each new finding, remove resolved baseline entries when appropriate, and document justified exceptions.
- jscpd detects duplicates of at least 8 lines and 80 tokens in src and portal app.js. Prettier checks changed code/config files, not all legacy files or generated content. Preserve existing MDX and portal assets.
- SonarJS is not a SonarQube server or full quality gate. Full SonarQube integration requires a separately authorized project and CI credential.

SonarQube Cloud와 CI/CD 보안·PR 절차는 [게시·배포 지침](publishing-guidelines.md)을 따른다.
