# 기여 가이드

오류 제보, 기술 설명 수정, 기능 개선을 환영합니다. 글의 근거와 재현 방법을 우선하고, 불필요한 대규모 변경은 피합니다.

## 변경 절차

1. 기존 이슈를 확인하고, 큰 변경은 먼저 논의합니다.
2. main을 기준으로 작업 브랜치를 만들거나 Fork합니다.
3. Node.js 24와 npm을 사용하여 `npm ci`를 실행합니다.
4. 변경 목적에 맞게 수정하고 필요한 테스트를 추가합니다.
5. 아래 검사 중 해당 항목을 실행하고 실제 결과를 PR에 기록합니다.
6. PR 템플릿을 작성합니다. 필수 CI 및 리뷰 확인 후 병합합니다.

## 품질 검사

```sh
npm run check
npm run quality:code
npm run quality:security
npm run quality:security:all
```

브라우저 테스트 실행에 Chromium이 필요하다면 `npx playwright install chromium`을 실행합니다. 프로덕션 기준 빌드 확인 시 `NEXT_PUBLIC_SITE_URL=https://1wxxk.com` 환경 변수를 설정합니다. 외부 Fork에서 원본 main의 Git 참조를 사용할 수 있도록 구성하고, 포맷 검사의 기준 브랜치를 확인합니다.

- 기술 글은 [블로그 작성 지침](docs/blog-writing-guidelines.md)을 따릅니다.
- UI 변경은 기존 테마·반응형·접근성을 유지합니다.
- 미실행 검사를 통과로 보고하지 않습니다. 기존 품질 기준선을 무단으로 완화하지 않습니다.
- 보안 문제는 [보안 정책](SECURITY.md)에 따라 비공개로 신고합니다.
- 외부 PR의 CI는 승인 후 실행될 수 있습니다. CI 인증정보는 요청하거나 공유하지 않습니다.
