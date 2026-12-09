# 마이청약 개발·학습 포털 구조 및 자동 동기화 운영 가이드

`public/my-cheongyak` 포털은 `kt-techup-back1/my-cheongyak` 백엔드 저장소의 추적 파일(Git tree)에서 기계적으로 추출한 사실과, 의미 해석이 필요한 수동 해설 레이어를 분리하여 관리합니다. 향후 유지보수자나 AI 에이전트가 포털을 수정·동기화할 때 이 문서를 기준으로 작업합니다.

## 1. 디렉터리 및 책임 분리

| 경로                                                                                                           | 역할                                                                                                                                                                                                                                                | 갱신 주체                       |
| -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `scripts/portal/git-reader.mjs`                                                                                | 백엔드 저장소 특정 커밋(`origin/develop`)의 추적된 Git blob만 읽기 전용 배치 추출 (미추적 로컬 파일·미커밋 변경 원천 배제)                                                                                                                          | 파이프라인 코드                 |
| `scripts/portal/extract-java-facts.mjs`                                                                        | 프로덕션/테스트 Java 클래스, 생성자 주입 의존성, 메서드 상태(`implemented` / `stub-501`), `TODO(#이슈)`, `@Disabled`, `ArchitectureTest` 규칙 추출                                                                                                  | 기계 추출기                     |
| `scripts/portal/extract-db-api-facts.mjs`                                                                      | Flyway `V1`·`V2` SQL 테이블·제약·인덱스, JPA `@Entity` 미매핑 컬럼, OpenAPI 3.1(`7`개 vs `42`개), Gradle·Docker·JaCoCo 환경 수치 추출                                                                                                               | 기계 추출기                     |
| `scripts/portal/sanitize-and-verify.mjs`                                                                       | 공개(`public`) 모드 실명 비식별화, Notion 링크·내부 보드 ID·로컬 경로·예상 읽기 시간 배지 제거, 무결성 검증(`verifyPortalSafety`), 해설 신선도(`computeCuratedStaleness`) 계산                                                                      | 보안·정합성 게이트              |
| `scripts/portal/build-documents.mjs`                                                                           | 백엔드 추적 Markdown 24종 + OpenAPI YAML 2종을 온디맨드 청크로 변환하고 OpenAPI 스키마·파라미터 용어를 사전에 자동 보강                                                                                                                             | 문서 빌더                       |
| `scripts/portal/github-issues.mjs`                                                                             | GitHub 이슈·마일스톤·하위 이슈·PR(리뷰·검사 요약)을 `gh`로 읽어 `data/issues.json` 스냅샷을 만들고, 이슈 본문 양식(요약·완료 기준·선행 이슈·브랜치)을 파싱하며, 해설과 GitHub의 불일치를 점검. GitHub 로그인은 공개하지 않고 담당 역할명으로만 표시 | 이슈 동기화                     |
| `scripts/portal/curated/decisions.mjs`                                                                         | 설계 근거 기록(문제·결정·이유·대안·트레이드오프·재검토 조건). 각 항목에 `doc`(팀 문서·코드 근거)/`general`(일반론) 근거 표시를 붙이고, 연결 코드가 바뀌면 재검토 대상으로 표시                                                                      | 수동 해설 레이어                |
| `scripts/portal/curated/{tracks,walkthroughs}.mjs`                                                             | 담당 기능 트랙 해설(정답 코드 미포함), 7단계 대표 API 코드 추적, 공통 아키텍처 기둥, MVP 범위 비교표                                                                                                                                                | 수동 해설 레이어                |
| `scripts/portal/assets/curated-baseline-shas.json`                                                             | 수동 해설이 마지막으로 검토 완료된 시점의 백엔드 감시 파일(`watchedPaths`) Git blob SHA 기록                                                                                                                                                        | `--update-baseline`             |
| `public/my-cheongyak/app.js`, `modules/*.js`                                                                   | 외부 프레임워크 번들 없이 동작하는 ES 모듈 프런트엔드 (`router`, `state`, `search-glossary`, `simulators`, `views-*`, `visuals`, `dom-diagrams`)                                                                                                    | 프런트엔드 코드                 |
| `public/my-cheongyak/data.js`, `data/sync-meta.json`, `data/issues.json`, `data/docs/*.json`, `diagrams/*.svg` | 정적 배포용 생성 산출물 (초기 메타·사실 번들 + 문서별 지연 로딩 JSON + 라이트/다크 SVG 60종)                                                                                                                                                        | `npm run portal:sync` 자동 생성 |

## 2. 로컬 동기화 및 검증 명령

```powershell
# 1. 최신 백엔드 origin/develop 기준으로 데이터 추출 및 디스크 반영
# (기본적으로 인접 ../my-cheongyak 또는 ../kt-techup-project/my-cheongyak 저장소를 자동 탐색)
npm run portal:sync

# 특정 백엔드 경로 또는 커밋/모드를 지정할 때
node scripts/portal/sync-portal.mjs --backend-repo <경로> --ref origin/develop --mode public

# 2. 생성된 디스크 산출물의 민감정보·실명·Notion·원본 Mermaid·OpenAPI 용어 누락 검증
npm run portal:verify

# 3. 감시 중인 백엔드 소스 변경으로 staleEntries(needsReview)가 표시됐을 때,
#    scripts/portal/curated/*.mjs 해설을 검토·반영한 뒤 기준 blob SHA 갱신
node scripts/portal/sync-portal.mjs --update-baseline
```

### 팀 내부 모드(`--mode team`) 주의점

- 공개 블로그 저장소(`1wxxk/1wxxk-blog`)에는 반드시 기본값인 `--mode public` 산출물만 커밋·배포합니다.
- `--mode public`에서는 백엔드 코드·문서·SVG 내부의 팀원 실명이 담당 역할명(`공고 조회 담당`, `공고 수집 담당` 등)으로 치환되며, `verifyPortalBundleMemory` 및 `portal:verify`가 실명·내부 Notion URL·DB 자격 증명 URI·로컬 절대 경로·예상 읽기 시간 문구가 1건이라도 남으면 즉시 실패(exit 1)시켜 오염된 빌드를 차단합니다.

## 3. GitHub Actions 최소 권한 자동 동기화

`.github/workflows/portal-sync.yml`은 팀 공용 백엔드 저장소(`kt-techup-back1/my-cheongyak`)에 개인 블로그 저장소의 쓰기 토큰을 저장하지 않는 최소 권한 구조로 동작합니다.

1. **트리거**:
   - `schedule` (`0, 6, 12, 18시 19분 UTC` 주기 실행): `git ls-remote`로 백엔드 `refs/heads/develop` HEAD SHA와 현재 `public/my-cheongyak/data/sync-meta.json`의 `backendCommit`을 먼저 대조합니다. 변경이 없으면 Node 설치나 클론 없이 수 초 내에 즉시 종료합니다.
   - `workflow_dispatch`: GitHub Actions 탭에서 `backend_ref`, `force`, `dry_run`을 지정해 즉시 수동 동기화할 수 있습니다.
   - `repository_dispatch` (`my-cheongyak-sync`): 향후 최소 권한 외부 웹훅 연결 시 재사용할 수 있는 이벤트 진입점입니다.
2. **실패 시 기존 정상 버전 보호 (Fail-Closed)**:
   - `portal:sync` → `portal:verify` → `lint:source` → `typecheck` → `npm test` → `npm run build`를 모두 통과한 경우에만 `chore/portal-sync-<shortSha>` 브랜치와 PR을 생성·갱신합니다.
   - 추출 오류, 민감정보 검출, 테스트·빌드 실패가 발생하면 브랜치 푸시 전에 작업이 중단되어 `main`과 Cloudflare Pages 운영 사이트는 기존 정상 버전을 그대로 유지합니다.
3. **PR 검증 및 병합 절차**:
   - 저장소 설정 Settings → Actions → General의 "Allow GitHub Actions to create and approve pull requests"가 켜져 있어야 PR 생성 단계가 동작합니다. 꺼져 있으면 브랜치만 푸시되고 PR 생성에서 실패합니다.
   - 기본 `GITHUB_TOKEN`으로 생성된 PR에는 GitHub의 재귀 실행 방지 정책상 `pull_request` CI가 돌지 않습니다. 대신 동기화 워크플로가 `workflow_dispatch`(이 정책의 예외)로 `quality.yml`과 `sonar.yml`을 동기화 브랜치에서 직접 실행합니다. 결과는 같은 커밋에 붙으므로 필수 검사 4종(`verify`, `dependency-security`, `source-security`, `sonar-analysis`)으로 인정됩니다. `sonar.yml`은 이를 위해 `chore/portal-sync-*` 브랜치의 수동 실행도 분석합니다. 건너뛴 필수 잡은 통과로 간주되므로 이 조건을 빼면 안 됩니다.
   - **조건부 자동 병합**: 수동 해설 재검토 대상(`staleness[].needsReview`)이 0건이면 `gh pr merge --auto --squash`를 걸어, 필수 검사가 모두 통과한 경우에만 병합되고 Cloudflare Pages로 배포됩니다. 재검토 대상이 있으면 자동 병합을 끄고 PR 댓글로 보류 사유를 남기므로, 해설을 확인·갱신(`npm run portal:sync -- --update-baseline` 등)한 뒤 직접 병합합니다.
   - 검사가 실패하거나 main이 앞서 나가 브랜치가 최신이 아니면 병합되지 않습니다. main의 `sync-meta.json`이 아직 이전 커밋을 가리키므로, 다음 주기 실행이 최신 main 기준으로 브랜치를 다시 만들어 갱신합니다.
   - `GITHUB_TOKEN`으로 병합한 커밋은 main의 `push` 워크플로를 다시 실행하지 않습니다. 같은 트리를 동기화 브랜치에서 이미 검증했기 때문이며, Cloudflare Pages 배포는 GitHub 연동으로 정상 진행됩니다. main 기준 Sonar 분석은 다음 일반 커밋 때 갱신됩니다.
   - 공개 모드 `portal:verify`는 팀원 실명 외에 전화번호(`personal-phone`)와 이메일(`personal-email`, `example.*`·GitHub noreply 제외)도 차단합니다. 걸리면 동기화가 중단되므로 백엔드 문서에서 해당 정보를 제거하거나 비식별화 규칙을 보강합니다.

## 4. 품질 게이트 체크리스트

포털 코드를 수정한 뒤 PR을 열기 전에는 항상 아래 명령을 모두 통과해야 합니다.

```powershell
npm run portal:verify
npm run lint:source
npm run typecheck
npm run quality:code
npm run build
npm run test:e2e
```

- `sonar-project.properties`, `eslint.quality.config.mjs`, `scripts/check-code-quality.mjs`, `scripts/test-coverage.mjs`, `scripts/security-ci.sh`, `knip.json`, `package.json`(`quality:duplicates`)에는 `public/my-cheongyak/modules`가 모두 포함되어 있습니다. 새 모듈 파일을 추가할 때 품질·보안 검사 대상에서 제외하지 않습니다.
- 담당 기능 가이드(`scripts/portal/curated/tracks.mjs`)를 갱신할 때는 팀원이 직접 구현해야 하는 이슈(`#61`~`#71`)의 완성 정답 코드를 작성하지 않고, 개념·계약·검증 기준만 안내하는 원칙을 유지합니다.

## 5. 문서 HTML 신뢰 경계와 DOMPurify

백엔드 Markdown은 팀 저장소에서 작성되지만 이 블로그 도메인에서 HTML로 렌더링됩니다. 운영 CSP가 `script-src 'unsafe-inline'`을 허용하므로, 다음 세 단계를 모두 유지합니다.

1. **빌드** (`build-documents.mjs`): 텍스트는 이스케이프하고, 링크는 http(s)·mailto·상대 경로만 허용합니다(`javascript:` 등은 텍스트로만 출력).
2. **검증** (`portal:verify`의 `script-capable-markup`): 산출물에 `javascript:` href, `script`/`iframe`/`object`/`embed`, `on*` 속성이 있으면 동기화를 중단합니다.
3. **브라우저** (`app.js`의 `sanitizeChunkHtml`): 지연 로딩한 문서 청크를 DOMPurify로 정화한 뒤 렌더링합니다.

DOMPurify는 `package.json`에 정확한 버전으로 고정하고, 번들러가 없는 포털에는 `public/my-cheongyak/vendor/purify.es.js` 사본과 `index.html`의 import map으로 제공합니다. 사본은 모든 정적 호스트에서 JavaScript MIME으로 제공되도록 `.js` 확장자를 씁니다.

- Dependabot이 `dompurify`를 올리면 `npm run portal:vendor`로 사본을 갱신해 같은 PR에 커밋합니다. 사본이 `node_modules`와 다르면 `tests/portal-modules.test.ts`가 실패합니다.
- 브라우저 회귀 테스트가 실제 동기화 문서 전체를 DOMPurify에 통과시켜 정상 콘텐츠가 깎이지 않는지, 변조된 청크가 비활성화되는지 확인합니다. 새 문서 형식 때문에 이 테스트가 실패하면 정화 설정을 넓히기 전에 빌드 단계 출력부터 검토합니다.

## GitHub 이슈·PR 스냅샷과 업무 지도

- 포털의 `#/issues`(업무 지도·이슈 작업대)와 홈의 "내 담당" 패널은 `data/issues.json`을 읽습니다. 브라우저는 GitHub API를 호출하지 않습니다(CSP `connect-src 'self'` 유지). 따라서 표시되는 상태는 **마지막 동기화 시점의 스냅샷**이며 실시간이 아닙니다. 화면 곳곳에 동기화 시각과 이 안내가 표시됩니다.
- 동기화 워크플로는 6시간마다 백엔드 커밋뿐 아니라 이슈 스냅샷 해시(`issuesDigest`, 갱신 시각 제외)도 비교합니다. 이슈·PR 상태만 바뀌어도 동기화 PR이 만들어지고, 재검토 대상이 없으면 자동 병합됩니다. 즉시 반영하려면 `workflow_dispatch`의 `force`를 사용합니다.
- 이슈 조회가 실패해도 코드·문서 동기화는 계속됩니다(`--skip-issues`로 의도적으로 끌 수도 있음). 이 경우 기존 `issues.json`이 유지되고 화면은 기존 스냅샷 시각을 표시합니다.
- `issues.json`의 `consistency`는 해설(`tracks.mjs`)과 GitHub의 불일치(담당 충돌, 해설에 없는 이슈, 닫힌 이슈에 남은 TODO 등)를 알려 줍니다. 포털의 이슈·PR 정보는 GitHub가 기준이므로 불일치가 나오면 해설을 고치고, 고치기 전까지는 GitHub 정보를 우선합니다.
- 이슈 본문 양식(`### 요약`, `### 완료 기준`, `### 먼저 끝나야 하는 이슈`, 브랜치·PR 제목 예시)이 바뀌면 `parseIssueBody`(`tests/portal-issues.test.ts`)를 함께 수정합니다.
- 설계 근거(`decisions.mjs`)의 `basis: "general"` 항목은 팀 문서에 없는 일반론입니다. 팀이 합의한 사항이 아니므로 팀 합의가 생기면 `doc`으로 바꾸고 근거 문서를 연결합니다.
