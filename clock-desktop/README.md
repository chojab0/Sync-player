# 시계 데스크톱 (Windows)

`clock/` 의 웹 시계를 Electron 으로 감싼 Windows 앱입니다. **창을 닫아도 트레이에 남아 알람·타이머·스톱워치가 계속 울립니다.**

## 실행

```bash
cd clock-desktop
npm install
npm start          # 개발 실행 (Electron)
npm run dist       # Windows portable .exe 빌드 → dist/
```

빌드는 `.github/workflows/build-clock-exe.yml` 에서 자동으로 돌고(clock/** 또는 clock-desktop/** 푸시), 결과 exe 는 Releases 의 `clock-exe-latest` 에 올라갑니다.

## 구조

| 파일 | 역할 |
| --- | --- |
| `main.js` | 창·트레이·로컬 정적 서버 |
| `assets/tray-32.png` | 트레이 아이콘(흰 시계, 투명 배경) |
| `assets/icon.png` · `build/icon.ico` | 창·실행 파일 아이콘 |
| `../clock/` | 화면·소리(빌드 시 `resources/clock` 으로 복사되어 exe 안에 들어감) |

## 왜 로컬 서버로 띄우나

`file://` 로 열면 서비스워커 등록이 막히고, localStorage 출처가 `file://` 이 되어 알람 저장이 불안정합니다. `main.js` 가 `http://127.0.0.1:<고정 포트 47311>/` 로 `clock/` 을 정적으로 서빙해서 웹에서 쓰던 그대로(Web Audio·`<audio>` 범위 요청·서비스워커·localStorage) 동작합니다. 인터넷은 쓰지 않습니다.

포트를 고정한 이유: localStorage 와 서비스워커 캐시가 포트(출처) 단위로 저장되기 때문입니다. 포트가 바뀌면 저장된 알람이 사라집니다.

## 동작 세부

- `backgroundThrottling: false` — 창이 숨겨지거나 최소화돼도 `setInterval`·타이머가 느려지지 않음
- `close` → `preventDefault()` + `hide()` (트레이 상주), 진짜 종료는 `app.isQuitting` 일 때만
- 트레이: 클릭/더블클릭 → 창 복원, 우클릭 메뉴 → `시계 열기` / `종료`
- `autoplay-policy=no-user-gesture-required` — 알람 소리가 제스처 없이도 재생
- `powerSaveBlocker('prevent-app-suspension')` — 창이 숨겨진 상태에서도 절전으로 타이머가 멈추지 않게(화면 끄기는 허용)
- 단일 실행 — 두 번 실행하면 기존 창을 띄움
- 렌더러가 죽으면 자동으로 다시 로드
