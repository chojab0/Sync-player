# 📺 LG webOS TV 웹 리모컨

아이폰 **사파리**와 PC 웹브라우저에서 집 안의 **LG webOS TV**를 조종하는 로컬 웹 리모컨이에요.
외부 패키지 없이 **Node.js 내장 모듈만**으로 동작해서 `npm install` 없이 바로 실행돼요.

```
아이폰 사파리 / PC 브라우저  ──HTTP+WebSocket──▶  이 서버 (PC:8765)  ──SSAP(ws://TV:3000)──▶  LG webOS TV
```

브라우저는 보안 정책(Mixed Content) 때문에 `ws://TV_IP:3000`에 직접 붙을 수 없어서, PC가 가운데에서 신호를 이어 주는 방식이에요.

---

## 🚀 실행 방법 (Windows 11)

1. `lg-tv-remote.zip`을 풀어서 `tv` 폴더를 원하는 곳(예: `문서\lg-tv-remote`)에 둡니다.
2. **`start.bat`을 더블클릭**합니다.
   - Node.js가 없으면 `winget`으로 **Node.js LTS를 자동 설치**한 뒤 이어서 실행해요. (설치 후 자동으로 다시 인식)
   - 서버가 켜지면 PC 브라우저에서 `http://localhost:8765`가 자동으로 열려요.
   - 검은 콘솔 창에 접속 주소와 **QR 코드**가 나와요. 이 창은 리모컨을 쓰는 동안 켜 두세요. (끄려면 `Ctrl+C`)
3. **아이폰으로 접속하기** — PC와 아이폰이 **같은 Wi-Fi**에 있어야 해요.
   - 콘솔(또는 설정 시트)의 QR을 아이폰 **카메라**로 찍으면 사파리에서 바로 열려요.
   - 또는 사파리 주소창에 `http://<PC의 LAN IP>:8765` 입력 (예: `http://192.168.0.12:8765`).
   - 사파리 공유 버튼 → **홈 화면에 추가**를 해 두면 앱처럼 한 번에 열 수 있어요.
4. **TV 연결**
   - 설정(오른쪽 위 슬라이더 아이콘 또는 상태 버튼) → **같은 Wi-Fi에서 TV 찾기** → 목록에 뜬 LG TV를 누르거나,
   - **직접 입력**에 TV IP 주소(예: `192.168.0.25`)를 넣고 **연결하기**.
   - 처음 한 번은 TV 화면에 **연결 요청 팝업**이 떠요. TV 리모컨으로 **예/허용**을 누르면 끝!
   - 발급된 `client-key`는 `tv-config.json`에 저장돼서 다음부터는 팝업 없이 바로 연결돼요.

> 💡 PC에서 처음 서버를 켜면 **Windows 방화벽** 창이 뜰 수 있어요. 아이폰이 접속할 수 있게 **개인 네트워크**를 허용해 주세요.

### 수동 실행

```bat
node server.js            :: 서버만 실행 (브라우저 자동 열기 X)
node server.js --open     :: 서버 실행 + PC 브라우저 자동 열기
node server.js --port=8766
node server.js --no-auto  :: 저장된 TV 자동 연결 안 함
node test/smoke.js        :: Mock LG TV로 전체 기능 자동 테스트
```

---

## 🎮 기능

| 구분 | 기능 |
| --- | --- |
| 연결 | SSDP 자동 검색 (`urn:lge-com:service:webos-second-screen:1`), 수동 IP 입력, SSAP 페어링 + `client-key` 저장/자동 연결 |
| 전원 | **TV 끄기** (`ssap://system/turnOff`), **TV 켜기 — Wake-on-LAN** (연결 시 ARP에서 MAC 자동 감지, 설정에서 직접 입력 가능, 켜진 뒤 자동 재연결 재시도) |
| 소리·채널 | 볼륨 + / − / 음소거 토글 (음소거 상태 표시), 채널 ▲ / ▼ |
| 터치패드 | 매직리모컨처럼 스와이프=커서 이동, 탭=클릭, **두 손가락 세로 스와이프=스크롤**, **우측 스크롤 바** 드래그, PC에선 마우스 휠도 스크롤 |
| 방향키 | 원형 D-Pad (상·하·좌·우·확인) — 터치패드와 세그먼트로 전환 |
| 기본 버튼 | 뒤로, 홈, 재생/일시정지 (누를 때마다 PLAY↔PAUSE) |
| 키보드 | 폰 키보드로 친 글자가 TV 검색창에 **실시간으로** 입력 (한글 조합 지원), 엔터 보내기, 지우기 |
| 앱·입력 | TV에 설치된 앱 목록 불러와 한 번에 실행 (유튜브·넷플릭스·웹 브라우저 등), HDMI 등 외부 입력 전환 |
| 기타 | 토스트 메시지 API, PC 키보드 방향키/엔터/스페이스로 조작(리모컨 탭), 좌우 스와이프로 탭 전환, 콘솔·설정 시트 QR 코드 |

### 지원하는 SSAP 명령

- `ssap://system/turnOff`, `ssap://system.launcher/launch`, `ssap://system.toast/createToast`
- `ssap://audio/volumeUp`, `ssap://audio/volumeDown`, `ssap://audio/setMute`, `ssap://audio/getVolume`
- `ssap://tv/channelUp`, `ssap://tv/channelDown`, `ssap://tv/getExternalInputList`, `ssap://tv/switchInput`
- `ssap://com.webos.service.networkinput/getPointerInputSocket` → 포인터 소켓으로 `button`(UP/DOWN/LEFT/RIGHT/ENTER/BACK/HOME/MENU/EXIT/PLAY/PAUSE/STOP/REWIND/FASTFORWARD 등), `move`, `click`, `scroll`
- `ssap://com.webos.applicationManager/listLaunchPoints`
- `ssap://com.webos.service.ime/insertText`, `sendEnterKey`, `deleteCharacters`

---

## ⚠️ 주의사항 · 문제 해결

**기본 조건**
- PC · TV · 아이폰이 **같은 Wi-Fi(같은 공유기)**에 있어야 해요. PC가 유선, 아이폰이 Wi-Fi여도 같은 공유기면 OK.
- 공유기의 **AP 격리(클라이언트 간 통신 차단)** 가 켜져 있으면 서로 못 찾을 수 있어요.
- 리모컨 서버에는 따로 비밀번호가 없어요. **믿을 수 있는 집 Wi-Fi에서만** 쓰고, 공용 Wi-Fi에서는 켜 두지 마세요.
- `tv-config.json`에는 TV 페어링 키가 들어 있어요. 남에게 공유하지 마세요. (`.gitignore`에 등록되어 있음)

**처음 페어링이 안 될 때**
- TV 화면에 뜬 팝업을 **TV 리모컨**으로 허용해야 해요. 웹 리모컨으로는 못 누릅니다.
- 팝업이 안 보이면 TV와 PC가 같은 네트워크인지, IP가 맞는지 확인한 뒤 설정에서 **다시 연결**.

**TV 켜기(WOL)가 안 될 때**
- TV의 **모바일 TV 켜기 / TV 켜기 설정**을 켜 두세요. (모델·펌웨어에 따라 `설정 → 연결 → 모바일 TV 켜기`, `설정 → 일반 → TV 켜기 설정`, `LG Connect Apps` 등의 이름)
- TV가 완전히 뽑혀 있으면 당연히 안 되고, 대기전력(네트워크 대기) 상태여야 해요.
- 설정 시트에서 MAC 주소가 `아직 몰라요`로 나오면 TV 네트워크 설정 화면에서 MAC 주소를 확인해 직접 입력하세요. (예: `AA:BB:CC:DD:EE:FF`)
- TV가 켜진 뒤 자동으로 다시 연결하도록 서버가 약 30초간 재시도해요.

**아이폰에서 주소가 안 열릴 때**
- `localhost`는 아이폰에서 열리지 않아요. 반드시 콘솔에 나온 `http://192.168.x.x:8765` 처럼 **PC의 LAN IP** 주소를 쓰세요.
- 콘솔 QR이 깨져 보이면 Windows Terminal에서 실행하거나, PC 브라우저의 설정 시트에 있는 QR을 쓰면 돼요.
- PC의 IP가 바뀌면(공유기 재부팅 등) 콘솔에 새 주소가 나와요.

**포트가 이미 사용 중이라고 나올 때**
- `node server.js --port=8766` 으로 실행하세요. (아이폰 주소도 `:8766`으로)

**TV를 껐다 켰는데 리모컨이 바로 안 붙을 때**
- 배너의 **다시 연결**을 누르거나, 전원 버튼 → **TV 켜기(WOL)** 를 누르면 서버가 자동으로 재연결을 시도해요.

---

## 🗂 폴더 구조

```
tv/
├─ server.js          HTTP 정적 서버 + WebSocket 서버/클라이언트(RFC 6455) + SSAP + SSDP + WOL (의존성 0)
├─ lib/qr.js          작은 QR 코드 인코더 (SVG · 터미널 출력용, 의존성 0)
├─ public/
│  ├─ index.html      리모컨 UI
│  ├─ style.css       다크 글래스 스타일
│  ├─ app.js          UI 로직 (터치패드 제스처, 키보드 동기화, 앱·입력, 설정 시트)
│  └─ icon.svg        앱 아이콘
├─ test/smoke.js      Mock LG TV + 실제 서버 자동 테스트 (64개 체크)
├─ start.bat          Windows용 실행 파일 (Node.js 없으면 winget 자동 설치)
├─ package.json       npm start / npm test
└─ tv-config.json     (실행 시 자동 생성, git 제외) IP · client-key · MAC 저장
```

### 환경 변수 / 옵션

| 이름 | 설명 |
| --- | --- |
| `--port=8765` 또는 `PORT` | 웹 서버 포트 |
| `--open` | 서버 시작 후 기본 브라우저로 `http://localhost:PORT` 열기 |
| `--no-auto` | 저장된 TV 자동 연결 안 함 |
| `TV_REMOTE_CONFIG` | 설정 파일 경로 변경 (기본: `tv/tv-config.json`) |
| `TV_REMOTE_TV_PORT` | TV SSAP 포트 변경 (기본: 3000) |
