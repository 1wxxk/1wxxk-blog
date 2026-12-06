<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 문서 표시 원칙
- 예상 읽기 시간, 읽는 데 걸리는 분량(예: 약 10분, N분 읽기), 독서 소요 시간 및 관련 추정 배지·메타데이터를 작성하거나 표시하지 않는다. 실제 처리 시간, 도보 시간 등 서비스·기술상의 시간 정보는 유지한다.
- 문서 제목이나 도입부에 사전 지식 불필요, 설명용 사례, 직접 해 보는 예시, 독자 수준 안내 등 내용과 무관한 장식성 문구·배지를 넣지 않는다. 제목과 실제 주제 소개만 간결하게 제공한다. 가상 사례의 명시, 안전·정확성에 필요한 안내, 실제 조작법은 유지한다.

## 블로그 작성·수정·게시
- 글 작성 또는 수정 시 `docs/blog-writing-guidelines.md`를 먼저 읽고, README의 MDX·배포 규칙 및 기존 디자인을 따른다.
- 글의 목적에 맞는 구조와 실제 근거를 사용한다. HTML/React·SVG·Mermaid는 설명 대상에 맞게 선택하고 다이어그램 텍스트 원본은 본문·로딩·오류 상태에 노출하지 않는다.
- 검증 및 운영 반영 여부를 확인하고 미완료 사항을 구분한다.

## UI theme consistency
- 블로그·Learn·Lab·포털의 모든 인터랙티브 요소(다이어그램, 탭, 필터, 토글, 접기/펼치기, 체크박스 등)는 블로그의 라이트·다크 디자인 토큰을 공유한다. 선택 상태는 연한 강조 배경과 강조 테두리·글자색, 일반 호버는 중립 배경 또는 제목만 반전하는 방식으로 표현하고 카드 전체 반전은 피한다. 키보드 포커스·터치 조작·선택 상태·의미 있는 시각 구분을 보존하며 두 테마의 실제 화면을 검증한다.
- 드롭다운(select)은 닫힌 입력창뿐 아니라 펼친 목록과 선택·호버·포커스 상태까지 블로그 테마 토큰에 맞춘다. 지원 브라우저에서는 HTML select의 기본 접근성과 조작을 유지하는 CSS base-select 및 ::picker(select)를 우선 활용하고, 미지원 브라우저·강제 색상 모드에서는 기본 컨트롤로 대체한다. 열린 상태의 실제 렌더링 및 선택 동작을 검증한다.

## 페이지 이동 및 회귀 방지
- Next.js 내부 페이지 및 같은 페이지의 목차·해시 링크에는 `next/link`를 사용한다. 라우터의 방문 기록을 우회하는 직접 URL 변경이나 임의의 history 상태 덮어쓰기를 피한다. 포털은 독립 해시 라우터를 유지한다.
- 페이지 이동·목차·검색·탭·라우터 변경 시 실제 프로덕션 빌드에서 URL과 화면의 일치, 뒤로/앞으로 가기, 해시 직접 접근 및 목적지 스크롤, 목차 활성 상태, 모바일 동작을 검증한다. 재현된 오류는 Playwright 회귀 테스트로 남긴다.
- 푸시 전 관련 테스트를 실행하고 실패하면 원인을 해결한다. main 푸시 및 PR의 Blog quality CI 결과와 운영 배포를 구분하여 확인한다.

## 품질 검사
- main 푸시 전 `npm run lint:source`, 타입 검사, 단위 테스트, 정적 빌드, 전체 Playwright 브라우저 회귀 검사를 실행한다. 소스 lint의 검사 범위는 직접 관리하는 src/tests 및 추적된 스크립트이며 외부 번들을 무리하게 수정하지 않는다.
- 내부 링크·정적 리소스·목차 앵커·SEO 메타데이터·RSS·sitemap·robots·검색 인덱스·404·보안 정책을 실제 빌드에서 확인한다. 외부 링크 가용성과 운영 보안 헤더는 별도로 검증한다.
- CI는 main 푸시와 PR에서 기능/접근성/성능/보안 검사를 실행한다. Lighthouse 경고와 npm audit 실패를 숨기지 않으며 자동 강제 업그레이드를 하지 않는다. 운영 배포가 CI에 의해 차단되는지는 별도 배포 설정을 확인한다.

## CI/CD 보안
- 운영 및 개발 의존성의 High/Critical 취약점은 CI 실패로 처리한다. Moderate도 검토하고 무리한 다운그레이드·강제 업그레이드는 하지 않는다.
- Actions는 공식 릴리스의 전체 SHA, 외부 보안 도구는 고정 버전과 SHA-256 또는 이미지 digest로 검증한다. 체크아웃 자격 증명은 저장하지 않고 기본 토큰은 읽기 전용으로 유지한다.
- Gitleaks, actionlint, zizmor, 제한된 Semgrep 공식 규칙을 CI에서 실행한다. HTML 삽입 후보는 데이터 흐름을 검토하며 단순 패턴을 취약점으로 확정하지 않는다. 비밀값을 로그에 남기지 않는다.
- Dependabot 업데이트 PR은 검증 후 병합하고 주간 보안 검사와 ZAP 결과를 확인한다. ZAP은 소유한 공개 사이트의 시간 제한 passive baseline만 사용한다.
- Cloudflare 자동 배포가 CI에 의해 실제로 차단되는지 별도 확인한다. 인증 정보 없이 기존 자동 배포를 비활성화하지 않는다. CSP 변경은 iframe, 검색, 다이어그램, 테마 전환과 운영 헤더를 검증한다.

## Code quality
- Run npm run quality:code in addition to the existing check and security checks before opening a PR. CI's required verify job runs these checks.
- Node V8 coverage thresholds are line 80%, branch 91%, function 93% for src modules actually loaded by unit tests, not whole-project coverage. Playwright separately covers browser behavior.
- SonarJS selected maintainability rules and Knip use quality-baseline.json to reject new findings. Do not update the baseline just to hide a regression. Review each new finding, remove resolved baseline entries when appropriate, and document justified exceptions.
- jscpd detects duplicates of at least 8 lines and 80 tokens in src and portal app.js. Prettier checks changed code/config files, not all legacy files or generated content. Preserve existing MDX and portal assets.
- SonarJS is not a SonarQube server or full quality gate. Full SonarQube integration requires a separately authorized project and CI credential.

### SonarQube Cloud
- Public blog repository: SonarQube Cloud project `1wxxk_1wxxk-blog`, organization `hwkimv`. Use the GitHub Actions secret `SONAR_TOKEN`; never print, commit or reuse it in other services.
- Analyze main and trusted same-repository pull requests; enable PR analysis with repository variable `SONAR_PR_ENABLED=true` after the first successful main scan. Fork/Dependabot PRs continue to use existing secret-free required quality checks. Do not use pull_request_target to analyze untrusted code.
- Keep the official scan action SHA pinned and verify upstream updates. Import real V8 LCOV; full Sonar coverage includes source files not covered by unit tests, unlike the local loaded-module measurement. Wait for the Quality Gate; never lower the gate or exclude source merely to pass it.
- The Sonar workflow is separate from the existing required checks. Require its status for merging only after verifying a successful trusted PR run; Cloudflare deploys main independently. Do not claim a deployment gate without verifying it.

## PR 및 이슈 템플릿
- 모든 PR은 `.github/PULL_REQUEST_TEMPLATE.md`의 항목에 맞추고, 실제 변경 이유·영향 범위·검증 결과·미해결 문제를 기록한다. 해당 없는 검사는 N/A로 표시하고 실행하지 않은 검사를 체크하지 않는다.
- 오류 제보, 콘텐츠 수정, 기능 제안은 해당 Issue Form을 사용한다. 취약점은 `SECURITY.md`에 따라 비공개 신고한다. 외부 기여자는 `CONTRIBUTING.md`를 참고한다.
