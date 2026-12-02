# 學 study — 개인 학습 사이트 (중국어 · 영어 · 면접)

Astro 정적 사이트. 공통 복습 엔진 1개(`src/core`) + 도메인 모듈 3개(`/zh`, `/en`, `/interview`).
설계와 로드맵은 `PLAN.md`, 작업 규칙은 `CLAUDE.md`.

## 실행

```sh
npm install --no-bin-links   # /mnt/j (Windows 드라이브) 는 심볼릭 링크를 못 만들어 --no-bin-links 필요
npm run dev                  # http://localhost:4321
npm run build && npm run preview
npm test                     # 단위 테스트 + content 정합성 (node --test, TS 직접 실행)
npm run check                # astro check 타입 검사
npm run check:ui             # 빌드 결과 화면 점검 (Playwright). 먼저 npm run build
npm run import:zh            # chinese-class/site/data.js → content/zh/*.json
```

## 구조

- `chinese-class/`에서 중국어 수업 원본과 작업 기록을 관리합니다. 공개 저장소에는 사이트 생성에 쓰는 `chinese-class/site/data.js`를 포함합니다. 수업 색인, 메일 도구, 원본 검사 코드, 수업 노트, 누적 자료와 이전 Git 이력은 로컬 작업 폴더에 보관합니다.
- `content/` 학습 콘텐츠. `zh/` 는 import 스크립트 산출물(단 `zh/cards.json` 은 손으로 관리), `en/` 과 `interview/questions/*.md` 는 손으로 편집.
- `src/core/` DOM 없는 엔진: `srs.ts`(SM-2 변형), `storage.ts`(localStorage v1 + 내보내기/병합 + 백업 알림), `progress.ts`(스트릭·히트맵), `search.ts`(성조 무시 검색), `audio.ts`(TTS·녹음), `convert.ts`(콘텐츠 → 카드), `notes.ts`(수업 노트의 번역/해설 분리).
- `src/modules/` 브라우저 섬: `review.ts` 플래시카드, `practice.ts` 면접 연습, `answers.ts` 답변 버전, `filter.ts` 목록 검색, `settings.ts`, `shadowing.ts`, `hub.ts`.
- `src/pages/` 라우트, `src/ui/` 공통 컴포넌트, `src/styles/tokens.css` 디자인 토큰(기존 중국어 사이트 승계, 다크 모드 포함).

## 중국어 수업 추가

2026-12-02에 중국어 작업을 이 프로젝트의 `chinese-class/`로 통합했습니다. 로컬 작업 지침 `chinese-class/README.md`에 수업 색인·과정 정보·중복 메일 처리·출석 기록 규칙이 있습니다. 다음 명령은 Language 루트에서 실행합니다.

1. `python3 chinese-class/tools/fetch_mail.py --list`로 새 메일을 확인하고 `--date YYYY-MM-DD`로 해당 날짜의 본문을 조회합니다. Gmail 앱 비밀번호는 `CHINESE_CLASS_GMAIL_PW`, `~/.config/chinese-class/gmail-app-password`, macOS 키체인 `chinese-class-gmail` 순서로 찾습니다. 연결된 Gmail 도구로 같은 라벨을 조회할 수도 있습니다.
2. 메일 회차로 중복을 확인한 뒤 `chinese-class/` 안의 `lessons/`, `cumulative/vocabulary.md`, `cumulative/grammar.md`, `README.md` 색인과 `site/data.js`를 함께 갱신합니다. 공식 출석일 미확인 회차는 `CAL.undated`에 기록합니다. 자세한 데이터 형식은 로컬 작업 폴더의 `chinese-class/site/README.md`를 따릅니다.
3. `node --check chinese-class/site/data.js`와 `node --test chinese-class/site/tests/*.test.cjs`로 원본 정합성을 확인합니다.
4. `npm run import:zh`를 실행하고 출력된 카드 앞면을 확인합니다. 수업 노트 `ko`는 번역과 해설을 함께 담고 있어 중국어 문장 수를 기준으로 앞면을 분리합니다. 보완할 카드는 `content/zh/cards.json`에 적습니다.
   - `{ "id": "sentence:<date>-<hash>", "tr": "ko의 앞부분 그대로, 번역이 끝나는 곳까지" }`로 번역 경계를 지정합니다.
   - `{ "id": "sentence:…", "front": "새 앞면" }`으로 문장 카드 앞면을 지정합니다.
   - `{ "id": "fix:<date>-<hash>", "front": "한국어 뜻" }`으로 교정 카드 앞면을 지정합니다.
5. `npm test`, `npm run check`, `npm run build`, `npm run check:ui`로 카드·타입·빌드·화면을 검증합니다.

## 진도 데이터

모든 복습 기록과 면접 답변은 **이 브라우저의 localStorage** (`lang.v1.*`) 에만 저장됩니다. 다른 기기로 옮기려면 설정 → JSON 내보내기 → 가져오기(병합). 면접 답변은 저장소나 콘텐츠 파일에 넣지 않습니다. 내보내지 않은 기록이 7일 넘게 쌓이면 홈에 백업 알림이 뜹니다.

## 확인 방법

`npm test`, `npm run check`, 그리고 `npm run build && npm run check:ui`. 화면 점검은 모든 페이지를 320/375/768/1024/1440px 로 열어 가로 넘침·콘솔 오류를 보고, 단어·교정·문장 카드(정답 → 평가, 키보드 Space/1~4), 수업 검색, 면접 답변 저장과 복습 카드 표시, 연습 모드 한 바퀴, 백업 알림 → 내보내기를 실제로 눌러 봅니다. `-- --shots <폴더>` 를 붙이면 주요 화면을 PNG 로 남깁니다. Chromium 이 없으면 `node node_modules/playwright-core/cli.js install chromium`. 마이크 녹음(연습 모드·쉐도잉)과 TTS 는 자동 점검에 없으니 바꿨다면 직접 확인합니다.

## 배포

Vercel, `main` 푸시 시 자동. 도메인 `study.kang88.io`. `vercel.json` 의 리다이렉트는 `chinese.study.kang88.io` 를 이 프로젝트에 추가 도메인으로 붙였을 때 그 호스트의 모든 경로를 `/zh/` 로 보냅니다.
