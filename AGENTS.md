<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# 1wxxk-blog 에이전트 공통 지침

이 파일은 모든 에이전트의 작업 진입점이다. 작업 전 Git 상태, README, 관련 하위 AGENTS.md 및 아래 역할별 문서를 확인한다. 작업에 해당하는 지침은 실행 전에 실제로 읽는다.

## 역할별 지침

| 역할 / 작업 | 필수 참조 문서 |
| --- | --- |
| 콘텐츠 기획·기술 조사·작성·한국어 윤문 | [docs/blog-writing-guidelines.md](docs/blog-writing-guidelines.md) |
| 디자인·다이어그램·인터랙션·UI/UX | [docs/design-guidelines.md](docs/design-guidelines.md) |
| 구현·테스트·품질·페이지 이동 | [docs/engineering-guidelines.md](docs/engineering-guidelines.md) |
| 게시·SEO·PR·CI/CD·보안·운영 배포 | [docs/publishing-guidelines.md](docs/publishing-guidelines.md) |
| 스킬·MCP·CLI 선택·설치·활용 | [docs/agent-tools.md](docs/agent-tools.md) |

- Learn, Lab, Projects 및 정보 구조 변경은 [콘텐츠·디자인 전략](docs/blog-content-and-design-strategy.md)도 참조한다. 과거 구현 기록을 현재 규칙으로 오인하지 않는다.
- 블로그 게시 요청은 다섯 역할의 지침을 함께 적용한다. 신규 글·주요 수정에는 한국어 윤문 및 교차 검토가 필수다.
- 코드·UI 변경은 개발·디자인 지침을 함께 적용하고, 푸시·PR·배포에는 게시 지침도 적용한다. 필요할 때 도구 지침을 참조한다.

## 공통 필수 원칙

- 실제 근거·검증을 우선한다. 확인하지 않은 수치·개인 경험·테스트 결과·운영 상태를 만들지 않는다.
- 예상 읽기 시간과 장식성 독자 안내를 표시하지 않는다. 다이어그램 텍스트 원본을 독자에게 노출하지 않는다.
- 기존 기술 스택, 디자인 토큰, 콘텐츠 URL, 사용자 변경사항 및 보안 정책을 보존한다. 관련 없는 변경·의존성 추가를 피한다.
- 위험한 작업과 신규 외부 도구 설치는 승인받는다. 민감 정보는 공개하거나 로그에 기록하지 않는다.
- 기존 CI/CD·브랜치 보호·품질 기준을 우회하거나 낮추지 않는다. 변경 범위에 맞는 실제 검증과 결과 보고를 수행한다.
- 단순 논의·초안·문서 지침 수정은 게시 요청으로 간주하지 않는다. 커밋·푸시·병합·배포는 요청 범위와 저장소 정책을 따른다.
