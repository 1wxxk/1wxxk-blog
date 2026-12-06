# 게시·SEO·CI/CD·배포 지침

글 발행 및 운영 반영, PR 검증·병합, CI/CD 설정을 다룬다. 작성·윤문은 [글쓰기 지침](blog-writing-guidelines.md), 화면 검증은 [디자인 지침](design-guidelines.md), 코드 품질은 [개발 지침](engineering-guidelines.md)을 함께 적용한다.

## 발행 범위와 절차

- 게시 요청이 있을 때에만 발행 절차를 시작한다. 아이디어 논의·인터뷰·초안 검토·지침 문서 작성은 게시 요청이 아니다. 외부 커뮤니티 게시도 별도 요청에 따른다.
- 기존 자료·중복 글 확인 → 콘텐츠 기획 → 필요한 인터뷰 → 기술 조사·검증 → 작성·시각화 → 한국어 다중 윤문 → SEO·개인정보·품질 검토 → 구현 → 테스트·빌드·실제 렌더링 → 변경 파일만 커밋·푸시 → PR 생성 → CI 확인 → 승인·브랜치 보호 정책에 따른 병합 → 배포 → 운영 페이지 검증 순으로 진행한다.
- 공통 CI/CD 규칙을 변경할 때는 기존 저장소와 재사용 워크플로의 실제 설정을 확인한다. CI 실패·충돌·테스트 오류는 원인을 해결하고 재검증한다. 검사 우회·강제 병합·브랜치 보호 해제는 금지한다.
- 게시 완료 보고에는 실제 URL, 변경 내용, 윤문 도구/대체 검토, 실행한 검사와 결과, 미해결 문제를 구분해 적는다.

## SEO·GEO·AEO 및 콘텐츠 유지 관리

- 검색 의도와 본문에 맞는 제목, 설명, 안정적인 URL, 카테고리·태그, H2/H3 계층, 이미지 대체 텍스트, 내부 링크, 정확한 출처를 작성한다. 키워드 남발·낚시 제목·콘텐츠 양산을 금지한다.
- 답변 가능한 핵심 질문과 설명을 앞에 두고 필요한 경우 정의·표·근거를 명확히 구성한다. 구조화 데이터는 실제 페이지 내용과 일치할 때만 적용한다.
- 기존 URL·관련 글·프로젝트·시리즈를 보존하고 중복 콘텐츠를 보강·통합한다. 오래된 정보·오류·깨진 링크를 수정한다.
- README의 공개 조건을 따른다. Writing의 draft 정책과 Learn의 reviewed/draft 조건을 우회하지 않는다. canonical·OG·RSS·sitemap·robots·검색 인덱스 및 실제 운영 응답을 검증한다.

## 게시 및 검증

- README의 MDX 메타데이터·카테고리·파일명·초안 정책을 따른다. 기존 URL과 관련 글 연결을 보존하고 필요한 경우 목록·목차·RSS·사이트맵·검색 인덱스를 확인한다.
- 게시 요청을 받으면 위 발행 절차를 적용하고 운영 URL과 최신 콘텐츠 반영을 확인한다.
- 검사 실패는 원인을 확인하고 수정 범위와 기존 오류를 구분한다. 새 오류, 민감 정보, 손상된 콘텐츠가 있으면 게시하지 않는다. 이미 존재하는 무관한 변경을 삭제하거나 포함하지 않는다. 배포가 확인되지 않으면 커밋·푸시 완료와 실제 운영 반영을 구분해 보고한다.

## CI/CD 보안
- 운영 및 개발 의존성의 High/Critical 취약점은 CI 실패로 처리한다. Moderate도 검토하고 무리한 다운그레이드·강제 업그레이드는 하지 않는다.
- Actions는 공식 릴리스의 전체 SHA, 외부 보안 도구는 고정 버전과 SHA-256 또는 이미지 digest로 검증한다. 체크아웃 자격 증명은 저장하지 않고 기본 토큰은 읽기 전용으로 유지한다.
- Gitleaks, actionlint, zizmor, 제한된 Semgrep 공식 규칙을 CI에서 실행한다. HTML 삽입 후보는 데이터 흐름을 검토하며 단순 패턴을 취약점으로 확정하지 않는다. 비밀값을 로그에 남기지 않는다.
- Dependabot 업데이트 PR은 검증 후 병합하고 주간 보안 검사와 ZAP 결과를 확인한다. ZAP은 소유한 공개 사이트의 시간 제한 passive baseline만 사용한다.
- Cloudflare 자동 배포가 CI에 의해 실제로 차단되는지 별도 확인한다. 인증 정보 없이 기존 자동 배포를 비활성화하지 않는다. CSP 변경은 iframe, 검색, 다이어그램, 테마 전환과 운영 헤더를 검증한다.

## SonarQube Cloud
- Public blog repository: SonarQube Cloud project `1wxxk_1wxxk-blog`, organization `hwkimv`. Use the GitHub Actions secret `SONAR_TOKEN`; never print, commit or reuse it in other services.
- Analyze main and trusted same-repository pull requests; enable PR analysis with repository variable `SONAR_PR_ENABLED=true` after the first successful main scan. Fork/Dependabot PRs continue to use existing secret-free required quality checks. Do not use pull_request_target to analyze untrusted code.
- Keep the official scan action SHA pinned and verify upstream updates. Import real V8 LCOV; full Sonar coverage includes source files not covered by unit tests, unlike the local loaded-module measurement. Wait for the Quality Gate; never lower the gate or exclude source merely to pass it.
- The Sonar workflow is separate from the existing required checks. Require its status for merging only after verifying a successful trusted PR run; Cloudflare deploys main independently. Do not claim a deployment gate without verifying it.

## PR 및 이슈 템플릿
- 모든 PR은 `.github/PULL_REQUEST_TEMPLATE.md`의 항목에 맞추고, 실제 변경 이유·영향 범위·검증 결과·미해결 문제를 기록한다. 해당 없는 검사는 N/A로 표시하고 실행하지 않은 검사를 체크하지 않는다.
- 오류 제보, 콘텐츠 수정, 기능 제안은 해당 Issue Form을 사용한다. 취약점은 `SECURITY.md`에 따라 비공개 신고한다. 외부 기여자는 `CONTRIBUTING.md`를 참고한다.
