# Language

개인 학습 사이트: 영어(`/en`) · 중국어(`/zh`) · 면접(`/interview`). 공통 복습 엔진 1개 + 도메인 모듈 3개. Astro 7 + TypeScript 정적 출력.

- 설계서: `PLAN.md` — 작업 전 반드시 읽을 것. 실행·구조·검증 방법은 `README.md`.
- 현재 상태 (2026-11-10): 프로토타입 + 홈/셸 리디자인(DESIGN.md) + 중국어 카드 품질 개선. 24페이지 빌드, 테스트 40개 통과, `npm run check` 0건, `npm run check:ui` 통과. Vercel 프로젝트 `language-kang88`(팀 kang88xxs-projects)에 `main` 자동 배포, https://study.kang88.io 연결 완료. `chinese.study.kang88.io` → `/zh` 리다이렉트는 아직 미적용(기존 프로젝트에 도메인이 남아 있고 도메인 연결은 별도 확인 필요).
- 결정 (2026-12-02 사용자 요청): 중국어 작업을 `chinese-class/`로 통합했다. 앞으로 수업 정리·누적 자료·메일 수집·사이트 반영을 이 프로젝트에서 진행한다. 중국어 원본은 `chinese-class/site/data.js`, 상세 작업 지침과 전체 색인은 `chinese-class/README.md`다. 외부 폴더에서 원본을 관리하던 2026-11-10 결정은 이번 통합 결정으로 대체했다.
- 중국어 수업 추가: `python3 chinese-class/tools/fetch_mail.py --list`와 `--date YYYY-MM-DD` 또는 연결된 Gmail 도구로 강사평 확인 → 회차별 중복 확인 → `chinese-class/lessons`, `cumulative`, README 색인, `site/data.js` 갱신 → 원본 테스트 → `npm run import:zh` → 새 카드 앞면 확인·필요한 `cards.json` 보완 → `npm test`, `npm run check`, `npm run build`, `npm run check:ui`. 세부 규칙과 인증 경로는 README를 따른다.
- 환경 주의: `/mnt/j` 는 Windows 드라이브라 심볼릭 링크 불가 → `npm install --no-bin-links`, 스크립트는 `node node_modules/astro/bin/astro.mjs` 로 호출. `playwright-core` 는 이 기기에 설치된 Chromium 빌드(1248)에 맞춰 1.64.1 로 고정.
- 원칙: 면접 답변 등 개인정보는 콘텐츠 파일·저장소에 넣지 않고 localStorage 에만 둔다. 복습 로직(`src/core`)은 DOM 의존 없이 `node --test` 로 검증한다. 카드 ID(`zh:<type>:<date>-<hash>`)는 진도의 키라 바꾸지 않는다. 화면 변경 후 `npm run build && npm run check:ui` 로 가로 넘침·콘솔 오류·핵심 흐름을 확인한다.
- 다음 할 일: PLAN.md §7 2단계(영어 입력 큐), 3단계 보강(면접 카테고리 확정), 실제 영어 콘텐츠 채우기, `chinese.study.kang88.io` 도메인 이전 시점 결정, 홈 화면 설치(PWA) 여부 결정(PLAN.md §8).

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. Route only to skills in the session's available-skills list; answer directly for quick questions or small scoped edits.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- QA/testing site behavior → invoke /qa
- Code review/diff check → invoke /review
- Ship/deploy/PR → invoke /ship

Do not suggest or auto-invoke other gstack skills: they run when the user types them, or when a running skill hands off to them (`gstack-config set proactive all` routes every skill).
