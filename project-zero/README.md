# PROJECT ZERO — Web 3D Tactical FPS (Prototype 0.7.2)

> **v0.7.2 — 로비 OST를 실제 프로듀서 곡 `Aim To Head — STEALTH`로 교체 + 기계음 TTS 아나운서 음성 기본 OFF**
> - **로비 OST 교체 (`audio/bgm_lobby.mp3`)**: 자체 합성 68.6초 루프를 **Aim To Head — `STEALTH`** (Dark Cyberpunk / EBM / Industrial Type Beat · https://www.youtube.com/watch?v=FxjMwR71RAU · Aim To Head Official)로 교체했습니다. 영상 설명의 무료 Google Drive MP3(320 kbps·44.1 kHz, 9.7 MB) 원본에서 0.80~115.55초(인트로 → 드롭 1 → 브레이크 → 드롭 2 끝, 약 100 BPM)를 잘라 **114.75초 · 48 kHz 스테레오 · 128 kbps MP3 · 1,837,548 bytes**로 인코딩했습니다. 앞 0.6초 페이드 인 · 끝 0.8초 페이드 아웃, 선형 `loudnorm`으로 **−15.3 LUFS(디코딩 후 MP3) · True Peak −3.0 dBFS · 샘플 피크 −3.53 dBFS · 클리핑 0**. 사용 조건(비영리 사용 + YouTube 채널 링크 크레딧)에 따라 `CREDITS.md`·`README.md`에 출처를 표기했습니다.
> - **아나운서 TTS 음성 기본 OFF**: 기계음 티가 나던 TTS 아나운서(`audio/announcer/*.mp3`)는 **기본으로 재생하지 않습니다** (`js/config.js` `ANNOUNCER_DEFAULT_ENABLED = false`, `AudioEngine.announcerEnabled`). **화면 자막(`라운드 시작`, `전투 시작`, `30초 남았습니다`, `폭탄 설치됨`, `미쳐 날뛰고 있습니다!`, `공격팀 승리` 등)과 모든 UI·게임 SFX는 그대로** 동작합니다 — 음성이 꺼져 있으면 같은 우선순위 큐·쿨다운·자막 유지 시간(`hold` 1.8~2.4초)으로 자막만 표시합니다.
> - **설정 모달에 `아나운서 음성` 토글 추가**(기본 꺼짐 · `꺼짐 · 자막만 표시`): 켜면 그때 `audio/announcer/*.mp3` 10개를 불러와 재생합니다. `audio/announcer/*.mp3` 파일 슬롯과 대본 `ANNOUNCER_SCRIPT.md`는 나중에 동준(`@seodongjun4`)님이 직접 녹음한 실제 음성 파일로 **이름 그대로 1:1 교체**할 수 있도록 보존했습니다.
> - 표기: `PROTOTYPE 0.7.2` · `KOR / P0.7.2` · `style.css?v=0.7.2` · `main.js?v=0.7.2` (모듈 임포트 `config.js?v=0.7.2` · `audio.js?v=0.7.2` · `weapons.js?v=0.7.2`).

> **v0.7.1 긴급 핫픽스 — 인트로 "우웅—" 재합성 + iOS Safari 상단 잘림 수정 + 미니맵 겹침 제거**
> - **"우웅" 소리 재합성 (`audio/sfx_intro_sub.mp3`, 2.50s · 48 kHz 모노 · 192 kbps)**: 기존 34~55 Hz 순수 서브(20-60 Hz 99.1%)는 아이폰·노트북 내장 스피커가 물리적으로 재생하지 못해 무음처럼 들렸습니다. 이번엔 **D 마이너 파워코드(D1 36.7 / D2 73.4 / A2 110.0 / D3 146.8 + F3 174.6·D4 294·A4 440)** 기반의 **분명한 음정**의 시네마틱 베이스 드롭으로 재합성 — 디튠 아날로그 쏘우/트라이앵글 레이어 + 따뜻한 로우패스 필터 스윕(1100→190 Hz), 시작 +2.0 세미톤에서 1.35s에 걸쳐 D까지 내려꽂히는 글라이드, 소프트 포화(tanh), 아주 얇은 어택 노이즈. FFT 에너지 비중 **20-60 Hz 33.3% / 60-120 Hz 28.1% / 120-250 Hz 28.9% / 250-600 Hz 7.8%**(60-250 Hz = 57.0%) · 피크 −1.74 dBFS · RMS −9.5 dBFS · 클리핑 0 · 끝 40ms 피크 0.000.
> - **재생 타이밍 보장**: iOS Safari의 `suspended` AudioContext에서도 `playIntroBoom()`이 요청을 대기(`boomPending`)했다가 `audio.unlock()`/`audio.resume()`이 끝나는 즉시 반드시 재생합니다. 인트로 중 첫 터치·클릭·키 입력(스킵 포함)과 로비의 `시작` 탭(로딩 진입) 모두에서 재생되며, `AudioEngine.playSfx()`도 suspended 상태면 `resume()` 후 소스를 시작합니다.
> - **"위에가 잘렸어" iOS Safari 상단 띠 수정**: iOS 26 Safari(Dynamic Island iPhone 가로)가 브라우저 바/visual viewport 때문에 고정(fixed) 레이아웃을 아래로 밀어 62 px `#0F1923` 빈 띠가 생기던 문제. ① `#app`을 visual viewport rect(`offsetLeft/offsetTop/width/height`)에 맞춰 고정하는 `syncViewportShell()`(+프레임 가드 `viewportShellStale()`), ② `env(safe-area-inset-*)`를 새 프로브로 재측정해 `--safe-t/r/b/l`에 쓰는 `syncSafeAreaVars()`(회전 후 캐시 고착 방지), ③ 아이폰 Safari 가로에서 브라우저 바가 아직 화면을 먹고 있으면(`vvH + vvTop < 화면 짧은 변 − 24px`) 페이지를 잠깐 스크롤 가능하게 하고 `↑ 밀면 전체 화면` 필을 띄워 한 번 쓸어올리면 바가 접히며 전체 화면으로 재고정되는 `SafariChromeAssist`. `#hud`·`.screen`·`.modal`·`.toast`를 `position:absolute`로 바꿔 고정된 `#app` 안에서 함께 따라가게 했습니다.
> - **미니맵 ↔ `발사 보조` 겹침 제거**: 터치 가로에서 미니맵을 `top: 62px + safe-t`, 크기 `clamp(54px, 16vh, 80px)`로 살짝 올리고 줄여, 하단 safe-area 21px가 있는 iPhone 16 Pro Max 가로(높이 378·390·440)에서 `발사 보조` 버튼과의 겹침 면적이 **0 px²**입니다.
> - 표기: `PROTOTYPE 0.7.1` · `KOR / P0.7.1` · `style.css?v=0.7.1` · `main.js?v=0.7.1` (모듈 임포트 `weapons.js?v=0.7.1`).

> **v0.7.0 — GLB 총기 6종 · 정중앙 V자 방패 로비 · 담백한 입장 애니메이션 · 12세 등급 안내 · 인트로 서브베이스 붐 · 전용 로딩 아이콘**
> - **진짜 3D GLB 총기 6종**: Quaternius CC0 `.glb` 7개(`models/glb/` — vandal / phantom + phantom_silencer / operator / classic / sheriff / knife)를 로컬 벤더 `vendor/GLTFLoader.js`(three r160 예제, MIT · `vendor/BufferGeometryUtils.js` 동봉, CDN 0)로 비동기 로드. 원본 프레임(X 정면·Y 위·Z 오른쪽)을 바운딩 박스 기준으로 정규화해 총구가 정확히 `-Z`(카메라 정면)를 향하도록 회전·스케일(실측 길이 0.86 / 0.86+소음기 / 1.10 / 0.25 / 0.31 / 0.40 m), 그립 앵커를 저작점에 배치합니다. Phantom은 `assaultrifle2-1` 총구에 `silencer-long`을 동축(root `z=-0.869`, 라이플 대비 연장 +0.28 m, 총열 끝 0.08 raw 겹침, 스케일 0.60)으로 장착합니다. 머티리얼은 `#1B222B~#2A3440` 다크 거메탈 / 슬라이드·총열 새틴 스틸 / 그립·스톡 무광 블랙 2톤 PBR(과한 광택 없음, 스코프 렌즈는 어두운 글래스). 머즐 플래시·포인트라이트·탄피 배출 좌표는 `gunMeta`의 GLB 총구·약실 좌표에서 생성하며, ADS 조준선은 `sightY`로 시점을 정렬합니다(Operator는 스코프 시 뷰모델 숨김+2.5× 오버레이 유지, Phantom ADS 노란 육각 홀로 유지). GLB 로드 실패 시에만 기존 OBJ 경로로 폴백합니다.
> - **발로란트식 정중앙 V자 5칸 세로 방패 로비**: 배열 `[04] [02] [01 ch_jab] [03] [05]`, 정중앙 1번이 가장 크고 앞(`scale 1.0 · z5`), 안쪽 02/03 `0.88 · z4`, 바깥 04/05 `0.76 · z3`로 V 깊이감을 주고 빈 슬롯은 `+` 버튼 + 하단 셰브런. 배너 그룹 바로 위 정중앙 `1 / 5`, 바로 아래 코랄/레드 `시작` CTA. 좌측은 컴팩트 모드 레일(사격장/일반전/커스텀 1v1), 우측 `친구` 탭은 기본 닫힘(PC 호버 시 38px peek — 패널 본문을 숨겨 세로 `친구` 글자가 잘리지 않음, 클릭/탭으로 열기).
> - **깔끔한 로비 정리**: 로비에서 홍보·설명성 문구를 모두 제거했습니다 — 하단 조작 안내/터치 안내 줄, 거대한 `PROJECT ZERO` 타이틀·`BUY 0:00` 칩·모드 설명·모드 상태 배지·선택 모드 요약·푸터 삭제(조작키는 일시정지 메뉴에만 유지, 모달 안내 문구도 간결화).
> - **담백한 로비 입장 연출(≈0.45s)**: 큰 셔터 막대/슬릿 와이프(`.lobby-wipe`) 삭제. 3D 카메라가 살짝 당겨진 위치에서 0.55s ease-out으로 안착 + 방패가 **정중앙 → 02/03 → 04/05** 순(0.03/0.11/0.19s, 0.24s `translateY+scale+opacity`)으로 착착 안착 + 상단 2px 레드 헤어라인이 좌→우로 0.46s 스윕(x0.22 지연).
> - **12세 등급 안내 화면**: NC 로고 직후 노란 `12` 배지(12세 이용가) + `폭력성` 아이콘 카드 + 안내 문구. 정직한 표기 `비공식 프로토타입 자체 등급 안내 · 게임물관리위원회 정식 심의 아님` 포함. 클릭/탭/`Space`/`Esc` 언제든 스킵.
> - **인트로 서브베이스 붐 `audio/sfx_intro_sub.mp3`**: numpy로 합성한 오리지널 2.46s 시네마틱 드롭(55→42→34 Hz 사인/트라이앵글 서브 + 2차 하모닉 + 95 Hz 로우패스 에어 + 저역 리버브 테일, 피크 −3.26 dBFS · 클리핑 0 · 끝 30ms 피크 0.000 · 192 kbps). 이미 언락 상태면 인트로/로딩 진입 시 자동 재생, 첫 클릭·터치·키 입력에서 WebAudio를 언락하고 그 자리에서 즉시 재생합니다.
> - **우측 하단 전용 `NC / PROJECT ZERO` 로딩 아이콘**: 육각 다이아몬드·크로스헤어 SVG가 2.8s 주기로 회전하는 인디케이터를 인트로·등급 안내·로딩 화면 우측 하단에 고정 배치.
> - 표기: `PROTOTYPE 0.7.0` · `KOR / P0.7.0` · `style.css?v=0.7.0` · `main.js?v=0.7.0` (모듈 임포트 `weapons.js?v=0.7.0`) · `PROJECT ZERO / PROTOTYPE 0.7.0`.

> **v0.6.2 — 총 흔들림·발소리 템포 수정 + 마우스 휠 무기 전환**
> - **보빙/발소리 속도 정상화**: 원인은 `weapons.js`의 `rate = (6.8 + 4.2 * moveSpeed) * (0.3 + bobWeight)`가 풀 런에서 **약 38 rad/s = 12.4 steps/sec**까지 치솟던 것. `bobPhase` 진행 속도를 `cadence = 8.6 * sp^0.32 * strideMul`(걷기 0.9 · 앉기 0.82)로 바꿔 풀 런 **8.5 rad/s ≈ 2.7 steps/sec**, 나이프(6.75 m/s)도 8.6 rad/s로 상한, `Shift` 걷기 ≈ 6.4 rad/s(2.0 steps/sec), 앉기 ≈ 5.6 rad/s(1.8 steps/sec). 멈추면 `sp → 0`에 따라 cadence가 0으로 자연 감속합니다. `stepIndex = floor((bobPhase − π/2)/π)`와 `onFootstep` 최저점 1:1 동기화는 그대로입니다(Shift는 기존대로 발소리 0회).
> - **묵직한 8자 궤적**: `bobX = sin φ · 0.0095`, `bobY = (cos 2φ − 1)/2 · 0.0085`(발 디딤 = 최저점), `rz = sin φ · 0.0105`, `rx = sin 2φ · 0.005`, `bobWeight` 댐핑 9 → 6.5. `lookSway`는 댐핑 10 → 7.5, 클램프/계수 소폭 축소로 과한 튐을 줄였습니다.
> - **카메라 바빙 절제**: `main.js` 세로 바빙 0.014 → **0.0052** m, `bobWeight`를 곱해 출발·정지 시 튐 방지(`adsT` 감쇠 0.7 → 0.78).
> - **마우스 휠 무기 전환**: 플레이 중(`state === 'game'`) 휠 아래 = 다음 슬롯, 위 = 이전 슬롯 순환. `deltaMode`를 픽셀로 정규화한 뒤 4px 임계값 + 130ms 쓰로틀, `preventDefault`는 플레이 중에만(`{ passive: false }`). 로비·모달 스크롤은 그대로입니다.
> - 표기: `PROTOTYPE 0.6.2` · `KOR / P0.6.2` · footer `PROJECT ZERO 0.6.2`, `style.css?v=0.6.2` · `main.js?v=0.6.2` (모듈 임포트 `weapons.js?v=0.6.2`로 캐시 무효화).

> **v0.6.1 긴급 핫픽스**
> - **iOS Safari 가로 화면 반쪽 잘림 수정**: `renderer.setSize(w, h, false)`(`updateStyle=false`)로 전환해 Three.js가 캔버스에 inline `width/height`를 쓰지 않게 했습니다(CSS `width:100%; height:100%` 유지). `getViewportSize()`가 캔버스 실제 표시 크기(`clientWidth/clientHeight`, `#app` rect, `visualViewport`, `innerWidth/Height`)를 읽고, `resize`·`orientationchange`(+120ms·+350ms)·`visualViewport.resize`·`screen.orientation.change`·`pageshow`·`visibilitychange`에서 재측정합니다. 렌더 루프(`frame()`) 맨 앞에서도 버퍼 크기/DPR이 컨테이너와 다르면 즉시 `onResize()`를 실행해 회전·전체화면·주소창 변화 타이밍에도 반쪽 잘림이 생기지 않습니다.
> - **로비 리빌 애니메이션 보강**: 대각선 셔터 `pzSlitL/pzSlitR` 0.24s → **0.55s**(`cubic-bezier(0.22, 1, 0.36, 1)`), 블록 컷 0.38~0.48s 순차, 파티 5칸은 0.14/0.21/0.28/0.35/0.42s 스태거로 `pzSlotDrop`(페이드 + 가벼운 하강 스케일, 바운스 없음). 인트로 페이드아웃 0.18s 뒤 150ms에 리빌이 시작돼(빈 틈 없음) 셔터가 열리는 동안 3D 사격장 줌이 0.65s에 걸쳐 안착합니다.
> - 표기: `PROTOTYPE 0.6.1` · `KOR / P0.6.1` · footer `PROJECT ZERO 0.6.1`, `style.css?v=0.6.1` · `main.js?v=0.6.1`.

> **v0.6 업데이트 한눈에 보기**
> - **무빙샷 오차 + 동적 크로스헤어**: 정지·앉기 초탄 정밀 → 걷기(Shift) 약한 오차 → 달리기/점프 큰 오차+연사 블룸. 십자선이 실시간으로 벌어졌다가 정지 시 매끄럽게 모입니다.
> - **`Shift` 무음 걷기**: Shift(PC)·터치 `걷기` 토글 중 발소리 0회(착지·점프음은 유지). 발소리는 시점 모델 `bobPhase` 최저점과 1:1 동기화, 4종 CC0 실제 콘크리트 단발 녹음 랜덤 재생(직전 클립 제외 · playbackRate 0.94~1.06 · 볼륨 변화).
> - **엄격한 연사 쿨타임**: Vandal 9.75 · Phantom 11(ADS 9.9) · Operator 0.6 · Classic 6.75 · Sheriff 4.0 rps. 광클해도 초과 발사 불가, 사격 중지 시 반동·오차 빠른 회복.
> - **Operator 우클릭 = 토글 스코프**: 한 번 클릭에 2.5× 유지(발사·볼트 사이클 중에도 유지), 다시 클릭 시 해제. 터치 ADS 버튼도 동일.
> - **친구 탭 전면 개편**: 기본 닫힘. PC는 오른쪽 `친구` 탭 호버 시 38px peek + 클릭하면 열림/외부 클릭 닫힘. 모바일은 탭 토글. 친구 줄 클릭으로는 절대 닫히지 않고 `전적 보기 · 파티 초대 · 1v1 신청 · 친구 추가` 메뉴가 열립니다.
> - **빠른 택티컬 컷 전환 + 5칸 방패(Chevron) 배너**: PPT식 슬라이드 제거, 180~280ms clip-path 슬릿 스윕 + 즉각 안착.
> - **오디오 전면 교체**: 로비 OST를 차갑고 힙한 다크 일렉트로닉(112 BPM, 68.6s 심리스 루프)으로 새 합성, 아나운서 10줄은 표현력 있게 재합성 후 전술 마스터링, 총성 5종 재설계, 발소리 4종 실녹음.
> - **3D 비주얼 대개편**: 무기 6종 v6 매트 차콜 모델 + 부드러운 장갑 + 회전하며 튀는 황동 탄피 + 강한 머즐 플래시, 창문 햇살이 쏟아지는 밝은 석회·목재 사격장 + 천장 전광판(`04 | 100` TARGETS/TIME) + 주황 발광 레인 라인, 늘씬한 인간형 봇(바이저·가슴 코어), 강화된 스파크·킬 버스트.
> - **전술 미니맵(HUD 좌상단)**: 3D 월드 좌표와 실시간 연동(벽·기둥·크레이트·PEN 01/02·A/B 사이트·플레이어 화살표+회전 시야 콘·생존 봇 점·설치된 스파이크 적색 펄스 다이아몬드·달리기 발소리 링/무음 걷기 숨김).
> - **Phantom ADS 노란 육각 홀로 프레임**, Operator 스코프 오버레이 정돈.
> - 구문 검사: 샌드박스에 `node`가 없어 `node --input-type=module --check` 대신 Python `esprima.parseModule`로 전 JS를 검사했고, Playwright Chromium(SwiftShader WebGL2)으로 실제 모듈 로드·QA 35/35 통과.

Three.js + WebGL2로 만든 **노스킬 정통 전술 FPS 사격장 프로토타입**입니다.
스튜디오 로고는 **NC**, 임시 가제는 **Project Zero**입니다. 브라우저 설치·네트워크 없이 로컬 에셋만으로 동작하며, `project-zero/` 폴더를 그대로 Electron `.exe`에 감쌀 수 있는 구조입니다.

- 라이브: `https://chojab0.github.io/Sync-player/project-zero/`
- 실행: `python3 -m http.server 8000` 후 `http://localhost:8000/project-zero/`
- 지원 환경: **데스크톱 PC**(키보드·마우스 / Pointer Lock)와 **모바일 터치**(iPhone·iPad·Android, 가로 화면 권장). Chrome / Edge / Firefox / Safari, WebGL2.

## 1. 바로 해보기 (Buy 0:00)

1. 인트로(NC 로고 → 12세 이용가·폭력성 안내)를 클릭 · `Space` · `Esc` · 터치로 넘어가면 로비가 담백한 스태거 연출(약 0.45초)로 열립니다(5.6초 자동 진행).
2. 로비에서 `시작`을 누르면 1.3초 로딩 화면 뒤 **사격장**으로 들어갑니다. 구매 시간 없이 바로 이동·사격할 수 있습니다.
3. 사격장에서는 6종 무기와 스파이크가 모두 열려 있습니다. 숫자키 `1`~`7`·마우스 휠(모바일은 하단 무기 슬롯 탭)로 즉시 전환합니다.

### 조작

| 입력 | 동작 |
|---|---|
| `W` `A` `S` `D` | 이동 (카운터 스트레이프 빠른 감속) |
| `Shift` | 무음 걷기 (발소리 완전 0 · 약한 무빙 오차) |
| `Ctrl` | 앉기 (시점 낮아짐·이동 감속) |
| `Space` | 점프 (사격 부스 카운터를 뛰어넘거나, 뒷 통로로 걸어 나갈 수 있음) |
| 마우스 | 시점 (Pointer Lock). 사격장 안에서 포인터 락이 풀리면 화면을 클릭해 다시 잡습니다. |
| 좌클릭 | 사격 · 나이프 약공격 |
| 우클릭 | Vandal/Phantom/Sheriff ADS · Operator 2.5× 스코프 **토글(클릭 유지/재클릭 해제)** · Classic 3점사 · 나이프 강공격 |
| `R` | 재장전 |
| `1`~`7` | Vandal / Phantom / Operator / Classic / Sheriff / Knife / Spike |
| 마우스 휠 | 다음 슬롯(아래) / 이전 슬롯(위) 순환 — 130ms 쓰로틀 |
| `E` 홀드 | A·B 사이트에서 스파이크 설치(4.0초) · 설치된 스파이크 해체(7.0초, 3.5초 체크포인트) |
| `T` | 타깃 봇 5기 전체 리스폰 (라운드 중) |
| `Esc` | Pointer Lock 해제 → 일시정지 메뉴 (계속하기 / 설정 / 사격장 나가기) |

### 모바일 터치 조작 (노스킬 발로란트형 HUD)

터치 기기(`hover: none` + `pointer: coarse`) 또는 첫 터치 입력에서 자동으로 표시되며, PC에서는 완전히 숨겨집니다. Pointer Lock 없이 멀티터치로 동작합니다.

| 입력 | 동작 |
|---|---|
| 왼쪽 가상 조이스틱 | 이동 — 끝까지 밀면 달리기(발소리 링 표시), 살짝 밀면 걷기 밴드(무음) |
| 좌측 보조 `발사` · `걷기` | 엄지 두 개 동시 사격용 보조 발사 · 걷기 고정 토글(무음 걷기) |
| 오른쪽 빈 화면 드래그 | 시점 회전 (설정의 시점 감도와 연동, ADS 시 자동 감쇠) |
| 큰 `발사` | 누르고 있는 동안 연사, 누른 채 드래그로 에임 추적 |
| `ADS / 스코프 / 3점사 / 강공격` | 무기별 우클릭 대응 — 탭 토글(ADS·Operator 스코프도 탭으로 켜고 끄기) 또는 즉시 발동(3점사·강공격) |
| `장전` · `점프` · `앉기` | 재장전 · 점프 · 앉기 토글 |
| `E` 홀드 | 스파이크 설치(4초) / 해체(7초) — 사이트 근처·설치 중에는 레드 펄스로 강조 |
| 하단 무기 슬롯 `1`~`7` | 엄지로 탭해 무기·스파이크 전환 |
| 우측 상단 `Ⅱ` | 일시정지 (`Esc` 대체) |

- 세로 화면으로 게임에 들어가도 강제 차단 없이 그대로 플레이 가능하며, 상단에 `가로 화면으로 돌리면 더 편해요` 배너만 표시됩니다.
- `env(safe-area-inset-*)`로 다이나믹 아일랜드·노치·홈 바를 피해 버튼과 HUD를 배치합니다.
- 첫 터치(`touchstart`/`touchend`/`click`)에서 `AudioContext.resume()`을 호출해 iOS Safari에서도 소리가 나도록 처리합니다.

## 2. 구현된 것

### 화면 흐름
- **인트로(v0.7.0)**: `#0F1923` + NC 로고 + 레드 라인(1.45s) + 헤드폰 안내 → 1.7초 뒤 `12세 이용가 · 폭력성` 등급 카드 → 5.6초 자동 로비. 클릭/탭/`Space`/`Esc` 스킵. 우측 하단 전용 로딩 아이콘.
- **로비**: 상단 슬림 네비(플레이·커리어·컬렉션·설정), 좌측 모드 레일(사격장 기본 / 일반전 준비 중 / 커스텀 1v1 안내), 중앙 5칸 **세로 방패(Chevron) 배너**(1번 활성·노란 셰브런), `-6°` 레드 `시작` 버튼, 오른쪽 `친구` 탭(기본 닫힘 드로어).
  - **로비 구성(v0.7.0)**: 상단 슬림 네비(플레이·커리어·컬렉션·설정) · 좌측 컴팩트 모드 레일(사격장/일반전/커스텀 1v1) · 정중앙 V자 5칸 세로 방패 `[04][02][01 ch_jab][03][05]` + 위 `1 / 5` + 아래 `시작` · 우측 `친구` 탭(기본 닫힘, PC 38px peek/클릭 열기, 모바일 탭 토글).
  - **로비 입장 연출(v0.7.0)**: 카메라 0.55s ease-out 안착 → 방패 정중앙→안쪽→바깥 스태거(총 0.43s) → 상단 레드 헤어라인 스윕 0.46s.
  - **친구 드로어(v0.6)**: PC — 마우스를 오른쪽 `친구` 탭에 올리면 패널이 38px peek, 클릭하면 완전히 열림(외부 클릭 시 닫힘). 모바일 — 탭으로 열기/닫기 토글. 친구 줄 클릭 시 패널은 그대로 있고 `전적 보기·파티 초대·1v1 신청·친구 추가` 인라인 메뉴가 열립니다.
  - **모바일 로비**: 가로(844×390 등)는 PC와 같은 3단 풀 로비(모드 레일 + 5칸 파티 + 친구 레일)를 컴팩트하게, 세로는 모드 전환 3버튼 + 파티 1~5 슬롯 전부가 잘림 없이 보이도록 정리.
- **설정 모달**: 마스터 볼륨, 아나운서 음성 토글(기본 꺼짐 · 자막만 표시), 마우스 감도, 크로스헤어 4종. `localStorage` 저장. 일시정지 메뉴에서도 열림.
- **커리어/컬렉션 모달**: 현재 세션 통계, 6종 무기 + 스파이크 밸런스/가격표.
- **로딩 화면**: `RANGE / SITE-A` + `37°31'N 126°39'E` + 진행 바 + `NC STUDIO PROTOCOL` + 우측 하단 전용 로딩 아이콘 + 페이드.
- **인게임 HUD**: 상단 공격/수비 점수·라운드 타이머(스파이크 설치 시 레드 전환), 하단 체력 100·방어구 50 바, 탄창/예비탄, 우측 무기 슬롯 레일 1~7, 동적 크로스헤어, 히트마커(헤드 옐로/킬 레드), 설치·해체 게이지, 킬 피드, 아나운서 자막, 라운드 결과 배너. **중앙 스킬·궁극기 칸은 없음.**
- **일시정지 메뉴**: 조작 안내 + 계속하기 + 설정 + 사격장 나가기.

### 3D 월드 (Three.js r160 / WebGL2)
- **절차적 PBR 먼저 사용**: v0.4의 1024×1024 타일러블 알베도/노멀 맵 8장(샌드스톤 바닥·석회 플라스터 벽·브러시드 다크 메탈·목재 크레이트)을 그대로 사용.
- 따뜻한 실내 대기(`FogExp2`), 실시간 그림자(`PCFSoftShadowMap`, 2048), 천장 트러스 10열, 매다는 조명 스트립, 펜던트 램프 4기, 스톤 아치 2개, 측면 기둥 10개, 사격 부스 4레인(카운터·구획·LANE 01~04 사인·뒤쪽 삼나무 패널), 목재 크레이트 스택 25개, 앵글 커버, A/B 사이트 패드(데칼+발광 링+스터드), 거리 표시선, 벽면 사인·배너.
- **관통 벽 2면** (`PEN 01/02`, 두께 0.18m) — 관통 무기로 벽 뒤 타깃 타격 가능.
- 등각 반사 환경 텍스처(절차적 equirectangular)를 `scene.environment`에 적용해 금속 재질에 반사 표현.

### 무기 6종 + 스파이크
- v0.4 OBJ의 몸체·트림·손 메쉬를 그대로 재사용하고, Three.js에서 레일·사이트·소음기·스코프·리볼버 실린더·전면 손잡이·머즐 브레이크·코랄 액센트를 **멀티파트로 추가 조립**.
- 별도 viewmodel 신 + 카메라(총기가 벽에 절단되지 않음). 스웨이·걷기 보빙·숨쉬기·발사 반동·장전 틸트+탄창 딥·스왑 드로우·점프 착지 딥·나이프 약/강공격 궤적·ADS 블렌드·Operator 스코프 숨김.
- 머즐 플래시 스프라이트 + 뷰모델 포인트라이트(소음기 Phantom은 약하게), 탄도 트레이서, 월드 임팩트 스파크 + 탄흔 데칼(풀).
- **밸런스 v2 정확 반영** (`js/config.js` — DESIGN.md 7장 표와 동일).
- **방어구 공식**: 피해의 66%를 방어구가 흡수(한도 내), 34%가 체력. 방어구가 다 못 흡수한 초과분은 체력으로 이전.
- **관통 판정**: 벽 명중 후 두께+여유 거리만큼 진행해 재레이캐스트, 유지율 곱연산(최대 관통 횟수 무기별). 벽 뒤 봇 타격 시 킬피드에 `PEN` 태그.

### 타깃 봇 5기
- `dummy_head/visor/torso/arm/leg` OBJ + 추가 방어판·숄더패드·바이저 발광·백팩·안테나.
- **등급 3종**: 무갑(100 HP) `D-01`, 경갑(100+25) `D-02`/`D-04`, 중갑(100+50) `D-03`/`D-05`. 월드 공간 체력·방어구 바(캔버스 스프라이트, 피격 시 즉시 갱신).
- **히트박스 분리**: 머리(0.40×0.42×0.38), 몸통(0.60×0.64×0.44), 어깨 좌/우(별도, 몸통 피해), 다리 좌/우(0.34×0.90×0.34). 무기별 헤드/몸통/다리 피해와 거리 구간(Phantom 20m, Classic/Sheriff 30m) 적용.
- 좌우로 천천히 순찰(고정 전방 시점), 피격 시 짧은 흔들림, 사망 시 뒤로 쓰러지는 애니메이션 후 3초 뒤 숨김. `T`로 전체 리스폰, 라운드 재시작 시 자동 리스폰.
- 나이프: 전방 좌 50/우 75, 봇의 뒤쪽에서 공격하면 2배(100/150). 봇이 사격선(+z)을 바라보므로 뒤로 돌아 들어가면 백스탭 성립.

### 스파이크
- 입체 3D 스파이크: 육각 베이스·3개 스태빌라이저 레그·본체·발광 링 2개·코어·안테나 팁·케이블 튜브 2개·상단 핸들. 설치 중에는 붉은 펄스, 해체 완료 시 민트.
- **설치 4.0초**: 7번 슬롯(스파이크) 장착 → A 또는 B 사이트 패드 안에서 `E` 홀드. 완료 시 45초 카운트다운, 자동으로 Vandal 장착, 아나운서 `폭탄 설치됨`.
- **해체 7.0초 / 3.5초 체크포인트**: 2.35m 이내에서 `E` 홀드. 3.5초 도달 시 체크포인트가 저장되어 손을 떼도 진행도가 유지되며, 그 전에 떼면 0으로 초기화. 완료 시 수비팀 승리.
- **비프 가속**: 설치 후 38초에 1회, 32초에 2회, 26초에 4회, 20초에 8회 버스트 → 이후 남은 시간에 비례해 간격이 좁아짐(20초 ≈ 1.0초 → 7초 ≈ 0.13초).
- **7초 흰 구체**: 폭발 7초 전부터 스파이크 위치에서 반투명 흰 구체가 커지며(반경 1.15→7.4m, 불투명도 0.10→0.60) 화면을 덮습니다.
- 0초 도달 시 `sfx_spike_explode` + 화이트 플래시 + 카메라 셰이크 + 공격팀 승리.
- HUD 게이지·프롬프트: 설치 `E 홀드 — 스파이크 설치 4.0초 · SITE A/B`, 해체 `E 홀드 — 스파이크 해체 7.0초`, 체크포인트 문구.

### 라운드
- 100초 라운드, 구매 시간 0초. 30초/10초 아나운서, 1.8초 뒤 `전투 시작`.
- 타깃 5기 전멸 → 공격팀 승리, 시간 초과 → 수비팀 승리, 스파이크 해체 → 수비팀 승리, 폭발 → 공격팀 승리.
- 라운드 종료 후 5.5초 배너 → 자동 다음 라운드(봇·스파이크·탄약·점수 초기화).
- 3연속 킬 시 `미쳐 날뛰고 있습니다!`, 봇 1기 남으면 `마지막 생존자입니다` 우선순위 큐.

### 오디오
- Web Audio API 버퍼 풀: 발사할 때마다 새 `AudioBufferSourceNode`를 만들어 **연사 중에도 이전 총소리 테일이 잘리지 않음**. 최대 동시 발음 제한으로 컷하지 않음.
- 모든 효과음 17종 + 인트로 서브 + 로비 BGM 1곡 + 아나운서 10줄을 로컬 MP3로 포함. 아나운서 음성은 v0.7.2부터 **기본 OFF**라서 기본 상태에서는 내려받지 않고, 설정에서 켤 때만 10개를 불러옵니다. 기본 상태 파일 누락 0(브라우저 테스트에서 `missingAudio: []`).
- 아나운서: 우선순위 큐, 높은 우선순위만 현재 큐를 인터럽트, 같은 큐 중복 방지, 쿨다운, 자막 콜백, 우선순위→FIFO 정렬. **v0.7.2 기본값은 자막 전용(음성 OFF)** 이며, 켜면 TTS 음성 파일을 재생합니다.
- 로비 BGM: **Aim To Head — `STEALTH`** 114.75초(48 kHz 스테레오 128 kbps, 페이드 인/아웃 루프), 로비 진입 1.8초 페이드 인, `시작` 시 0.45초 페이드 아웃.
- 원격 다운로드·CDN 없음. 모든 에셋 로컬.

### 폰트
- `fonts/Pretendard-{Regular,SemiBold,Bold}.ttf` + `BarlowCondensed-{SemiBold,Bold}.ttf` + 라이선스 원문 동봉. `@font-face`로 로컬 로드.

## 3. 파일 구조

```
project-zero/
├── index.html                 # 인트로·로비·로딩·HUD·일시정지·모달 DOM
├── css/style.css              # 디자인 토큰·전 화면 스타일·반응형
├── js/
│   ├── main.js                # 게임 루프, 상태 머신, 입력, 플레이어 물리, 라운드, HUD, QA 훅
│   ├── config.js              # 무기 밸런스 v2, 방어구 등급, 봇 로스터, 사이트, 상수
│   ├── world.js               # 텍스처/재질, 절차적 사격장, 조명, 관통 벽, 사이트 패드
│   ├── weapons.js             # v0.7.0 GLB 총기 6종 뷰모델(+OBJ 폴백), 발사·관통 레이캐스트, ADS, 재장전, 근접
│   ├── bots.js                # 타깃 봇 5기, 히트박스, 방어구 피해, 체력 바, 사망·리스폰
│   ├── spike.js               # 스파이크 모델·설치/해체·비프·7초 흰 구체·폭발
│   ├── fx.js                  # 스파크·탄흔·트레이서 풀
│   ├── audio.js               # Web Audio 버퍼 풀, BGM(STEALTH), 아나운서 우선순위 큐(음성 기본 OFF)
│   ├── touch.js               # 모바일 터치 HUD(조이스틱·멀티터치 시점·발사·ADS·E 홀드·무기 슬롯)
│   └── utils.js               # OBJ 파서, 캔버스 텍스처(사인·사이트·머즐·데칼), 아치 지오메트리
├── vendor/three.module.min.js # Three.js r160 (MIT) 로컬 내장
├── vendor/GLTFLoader.js · BufferGeometryUtils.js # three r160 예제 GLTF 로더 (MIT, 로컬·CDN 0)
├── fonts/                     # Pretendard · Barlow Condensed + OFL 라이선스
├── textures/                  # v0.4 절차적 PBR 알베도/노멀 8장
├── models/                    # v0.4 절차적 OBJ 30종 + v0.7.0 models/glb/*.glb 7종 (Quaternius CC0)
├── audio/                     # sfx_*.mp3 17종 + sfx_intro_sub.mp3, bgm_lobby.mp3, announcer/*.mp3 10종
├── ANNOUNCER_SCRIPT.md        # 아나운서 10줄 대본·녹음 규격·1:1 교체 가이드 (동준님 실제 녹음용)
├── DESIGN.md                  # UI 디자인 시스템·화면 규격·무기표·Electron 가이드
├── CREDITS.md                 # 음원·폰트·모델·엔진 출처/라이선스 (라이엇 원본 0건 명시)
└── README.md
```

## 4. 검증 (실제 수행)

- `node --input-type=module --check`로 `js/*.js` 9개 문법 검사 통과.
- 로컬 `python3 -m http.server` + Playwright Chromium(WebGL2/SwiftShader)으로 실제 페이지 로드.
- 에셋 참조 81개 경로 존재 확인, OBJ 30종 로드, `audio.missing = []`.
- **오디오 테일**: MP3 디코딩 측정 결과 SFX 17종 + 아나운서 10줄 모두 끝 5ms 피크 ≈ 0.000(Vandal 0.0001 등). BGM은 60초 심리스 루프라 끝이 아니라 루프 이음으로 처리.
- **실제 사용자 흐름**: 인트로 클릭 스킵 → 로비 → 설정 모달(볼륨 55로 변경 시 `audio.volume=0.55`, 크로스헤어 민트 선택 시 CSS `--ch-color:#38E1B8`) → 커스텀 1v1 안내 → 컬렉션 7카드 → 커리어 6셀 → `시작` → 로딩 → 상태 `game`, HUD 표시, Pointer Lock `game-canvas`로 잡힘 → 숫자키 3(OPERATOR), 5(SHERIFF) 전환 → 일시정지/설정/계속하기/사격장 나가기 확인. 실제 클릭 플로우 직후에도 Vandal 헤드샷으로 D-03(중갑) 1발 킬(`shots=1, hits=1, kills=1`) 확인.
- **결정론적 시뮬레이션 스텝 QA** (소프트웨어 렌더러 속도와 무관하게 1/60초 스텝):
  - Vandal 헤드샷 D-01(무갑) 한 방 킬(`kills=1, headshots=1`), D-03(중갑) 헤드샷 한 방 킬.
  - 관통: Vandal로 `pen-wall-01` 뒤 D-02 몸통 명중 → 40×0.65=26 피해가 방어구·체력에 66/34로 나뉘어 적용(HP 91.2, 방어구 7.8) 확인.
  - Classic 3점사: 12→9(3발) 확인. Phantom 풀오토 40스텝(0.667초)에 7발(≈11 rps) 확인. Sheriff 단발 6→5.
  - 재장전: Vandal 23/50 → 2.5초 후 25/48.
  - Operator ADS: `adsT≈1.0`, `body.is-scope=true`, 스코프 오버레이 표시.
  - 점프: W+Space로 사격 부스 카운터를 넘어 z 14.15→9.6(전진 돌파) 확인. 뒤 통로로 걸어 나가기(x 10.1, z 5.1) 확인.
  - 아나운서: 3킬에 `cur=on_fire`, 5킬에 `cur=on_fire, queue=[last_standing, attackers_win]`; 실제 시간 7.5초 후 `cur=null`, 자막 "공격팀 승리" 확인.
  - 스파이크: A 사이트에서 E 홀드 4초 설치 → `planted=true, site=A, weapon=vandal`, 타이머 44.6초; E 홀드 3.67초에 `defuseProgress=3.67, checkpoint=true`; 손 떼어도 3.67 유지; 다시 3.5초 홀드 → `defused=true`, 수비팀 승리(1:1).
  - 비프 마일스톤: 38초 m1, 32초 m2, 26초 m4, 20초 m8 모두 발동 확인(누적 비프 1→3→5→7…). 7.0초 이하에서 `sphereVisible=true`, 라운드 클록 `danger` 클래스·`0:06` 표시.
  - 폭발: 시간 0 도달 시 `exploded=true`, 공격팀 승리, 플래시 오버레이 opacity 0.68.
  - 타깃 봇 5기 전멸 → 공격팀 승리(공격 1) → 6초 스텝 후 라운드 2 자동 시작, 봇 5기 리스폰·점수 유지.
- **모바일 터치(Playwright 844×390 `hasTouch`, 390×844 `hasTouch`)**: `PC에서 플레이해 주세요` 차단 모달 제거 후 로비 → `시작` → 로딩 → 사격장 진입 확인. 터치 HUD 표시·PC 숨김, 버튼/HUD 겹침 0, 가로 3단 로비·세로 3모드/5파티 슬롯 잘림 0, 세로 `가로 화면으로 돌리면 더 편해요` 배너 표시(가로 숨김).
- **터치 멀티터치 기능(CDP 터치 주입)**: 오른쪽 빈 화면 드래그 시점 회전, 조이스틱 끝까지 밀기(5.40 m/s) vs 살짝 밀기(2.89 m/s) 걷기 밴드, 조이스틱 + 발사 + 발사 손가락 드래그 에임 동시 동작, 보조 발사, Vandal ADS 토글·Operator 스코프·Classic 3점사·Knife 강공격·Spike 비활성, 장전·점프·앉기/걷기 토글, 무기 슬롯 탭 전환, E 홀드 설치·해체 및 강조, Ⅱ 일시정지/복귀, 터치 후 `AudioContext` `running` 확인.
- **로비 리빌**: 애니메이션 이름·중간 키프레임(셔터 와이프·레일 슬라이드·슬롯 스태거 opacity/transform)과 종료 상태를 계산 스타일로 확인.
- **레이아웃**: 1440×900 데스크톱(터치 HUD 완전 숨김·Pointer Lock·발사 회귀), 844×390 가로 모바일, 390×844 세로 모바일 스크린샷 확인.
- **미검증 / 한계**: 실제 GPU에서의 프레임률·마우스 손맛(감도), 실제 헤드폰으로 소리를 듣는 청취 검증, 실제 성우 녹음 품질, Electron `.exe` 패키징 실행, Safari/iOS WebGL 호환성, **실제 아이폰 실기기의 멀티터치 손맛·사파리 오디오 출력**은 이 환경에서 확인하지 못했습니다(터치 동작은 Chromium 에뮬레이션·CDP 터치로, 오디오는 `AudioContext.state === 'running'`으로만 검증). 소프트웨어 WebGL 환경에서는 렌더가 매우 느려 체감 속도 검증은 불가능했고, 기능 검증은 결정론적 스텝 시뮬레이션으로 수행했습니다.
- **구현하지 않은 것**: 일반전(봇 전투 AI·매치메이킹), 커스텀 1v1(방 코드·실시간 네트워크). 해당 메뉴는 "준비 중/안내"로만 표시됩니다.
- **저작권**: 라이엇/발로란트 원본 음원·아트는 포함되지 않았습니다(`CREDITS.md` 참고).

## 5. Electron `.exe`로 감싸기

`project-zero/` 폴더 전체를 그대로 리소스로 넣고 Electron `BrowserWindow.loadFile('project-zero/index.html')`로 열면 됩니다. 상대 경로·로컬 에셋·로컬 폰트로만 구성되어 오프라인에서도 동작합니다. 상세 예시 코드와 `NC Client` 런처 연동 메모는 `DESIGN.md` 8장에 있습니다.

---

## v0.6 검증 로그 (실제 수행 · 2026-12-29)

- **구문 검사**: 샌드박스에 `node`가 없어 `node --input-type=module --check` 대신 Python `esprima 4.0.1`의 `parseModule`로 `js/*.js` 전 파일(minimap.js 포함) 통과 확인. Playwright Chromium에서 ES 모듈 실제 로드·`pageerror`/콘솔 error 0건.
- **자동 QA 35/35 통과** (`tmp/pz06/qa_v06.py`, 로컬 HTTP 200 + 헤드리스 Chromium SwiftShader WebGL2):
  - 무빙샷 오차(정지 1.02px → 걷기 3.69px → 달리기 12.80px → 공중 22.52px → 착지 후 1.02px), `--ch-spread` 12.8px 동시 갱신.
  - Shift 걷기 중 발소리 재생 0회(트리거 55→62 증가, silent 2→9), 달리기 재생·4종 클립 비연속 로테이션 확인.
  - 연사 쿨타임: Classic 광클 9발/1.2s(최소 간격 0.167s) · Sheriff 6발/1.5s(0.267s) · Operator 2발/2.2s(1.683s) · Vandal 홀드 9발/1s(0.117s).
  - 반동 회복(0.053 상승 → 0.046 회복), Operator 우클릭 토글 1회 ON 유지(adsT 1.00) → 2회 OFF(0.00) → 3회 ON, 발사 후에도 스코프 유지.
  - PC 친구 레일: 기본 닫힘(탭만 노출) → 호버 peek 38px(탭 고정, 클릭 가능) → 클릭 완전 열림 → 친구 줄 클릭 시 패널 유지 + 4액션 메뉴 → 파티 초대(초대 행+토스트) → 전적 보기 모달 → 친구 추가(로컬 목록 2명) → 외부 클릭 닫힘.
  - 모바일(844×390 터치): 기본 닫힘 → 탭 열기 → 친구 줄 탭 유지+메뉴 → 재탭 닫힘, 미니맵 80px 좌상단이 체력·보조 발사·걷기 버튼과 겹침 0.
  - 미니맵: 캔버스 드로잉(비영 픽셀 2.9만+), 이동·회전·봇 사망 시 실시간 갱신.
  - Phantom ADS `body.is-hex` 노란 육각 홀로 프레임 표시.
  - 오디오 20개 파일(BGM·아나운서 10·총성 5·발소리 4) 끝 5ms 피크 최대 0.00059(BGM), 나머지 ≤ 0.00024.
- **스크린샷**: `/workspace/tmp/project-zero-shots/v06-lobby-shields.png`, `v06-friends-menu.png`, `v06-range-phantom.png`, `v06-ads-hex.png`, `v06-bot-casing.png`(+ 모바일 `v06-mobile-lobby.png`, `v06-mobile-range.png`).
- **미검증(정직 구분)**: 실제 아이폰 Safari 실기기에서의 오디오 재생/발열/터치감, 실제 헤드폰·스피커 청취 품질(스펙트럼·라우드니스·끝 피크 수치만 측정), TTS 아나운서의 감정 표현 한계(성우급 연기 아님 — 파일 교체 슬롯 유지).


---

## v0.7.0 검증 로그 (실제 수행 · 2026-12-29)

- **구문 검사**: `node v22.14.0 --input-type=module --check`로 `js/main.js`·`js/weapons.js`·`js/audio.js`·`js/config.js` 및 `vendor/GLTFLoader.js`·`vendor/BufferGeometryUtils.js` 통과.
- **Playwright Chromium(SwiftShader WebGL2)** 실측:
  - HTTP 200, `pageerror` 0 · console error 0 · HTTP 4xx/404 0 · requestfailed 0. `missingAudio: []`.
  - **GLB 6종 전부 로드·렌더**: `glbInfo()` — vandal/phantom/operator/classic/sheriff/knife 모두 `usedGlb:true · loaded:true`. 총구 로컬 좌표 `[-0.000, y, z]`로 모두 `-Z` 정면: vandal −0.589 / phantom −0.869(소음기 장착 후 끝) / operator −0.786 / classic −0.195 / sheriff −0.254 / knife −0.347. 탄피 배출 좌표는 우측(+x) 약실: vandal [0.016, 0.021, −0.110], phantom [0.020, 0.035, −0.042] 등.
  - **소음기 정렬**: phantom 라이플 길이 0.86 m(§3.609 raw)에 silencer(`rel 0.60`, overlap 0.08 raw)를 동축(mountY = 총구 y 0.640)으로 장착 → 총구 끝 −0.869(z)로 라이플 끝보다 0.28 m 연장, 렌더 스크린샷에서 틈·엇갈림 0 확인.
  - **발사 FX**: Vandal 1발 — 탄약 25→24, `flash.visible=true` at `[0, 0.039, −0.589]`(= GLB 총구), 탄피 1개 배출 `[0.297, −0.118, −0.663]`(우측 약실), Phantom 30→29 · flash at `[0, 0.038, −0.869]`, Classic 클릭 1회 12→11, Operator 스코프 토글 ON(adsT 1.0 · `is-scope` · 뷰모델 숨김)/OFF(adsT 0 · 해제), Phantom ADS `is-hex` 노란 육각 홀로 표시.
  - **로비 배치**: 1440×900 — 방패 그룹 x 453..827 · 중심 **640**(= 1280/2, 1440 캡처에서도 720), 순서 `[4,2,1,3,5]`, 정중앙 1번 `ch_jab`(filled), 위 `1 / 5`, 아래 `시작`, 레일·탭과 겹침 0·화면 밖 0. 844×390 — x 285..559 중심 **422**(=844/2), 956×440 — 중심 **478**, 390×844 — x 14..376 중심 195, 5칸 전부 무잘림. 루트에 `lobby-wipe`/`lobby-footer`/`lobby-stage`/`stage-footnote`/`touch-note`/`mode-note` 없음(설명 문구 제거 확인).
  - **입장 연출**: 계산 스타일 — 방패 `pzVLand` 0.24s 지연 0.03/0.11/0.19s(중앙→안쪽→바깥), 헤더 `pzSoftIn` 0.02s, CTA 0.24s, 헤어라인 `pzHairline` 0.46s 지연 0.22s, 탭 0.26s. `pzSlit*`/`pzCut*`/`lobby-wipe` 제거.
  - **친구 탭**: PC 호버 peek 38px(`railX=1242` @1280, 본문 opacity 0, 세로 `친구` 라벨 scroll 13×34 vs client 12×34 — 잘림 0), 클릭 완전 열림(railX 974→열림 0), 재클릭 닫힘.
  - **등급 안내**: 카드 `['12세 이용가','폭력성']` + `비공식 프로토타입 자체 등급 안내 · 게임물관리위원회 정식 심의 아님` 포함. 자연 진행 시 phase2(등급) 약 2.2초, 로비 약 8.2초(느린 소프트웨어 렌더 환경).
  - **오디오 `sfx_intro_sub.mp3`**: 2.46s(본문 2.40s + MP3 링잉 패드 0.06s) · 피크 −3.26 dBFS · 클리핑 샘플 0 · 끝 30ms 피크 0.000000 · 192 kbps · 60,524 bytes. 구간별 지배 주파수 54→48→42→36→35 Hz(55→42→34 Hz 글라이드). `AudioContext` suspended 상태에서 첫 클릭 → `running` + `intro.boomPlayed=true`, 이미 언락 상태에서 로딩 진입 시 `playSfx` 로그 `['intro_sub']` 재생 확인.
  - **회귀(v0.6.2 유지)**: 보빙 — 달리기 5.40 m/s **8.55 rad/s(2.721 steps/s)**, Shift 걷기 2.97 m/s 6.355 rad/s(2.023 steps/s · 발소리 0), 앉기 2.70 m/s 5.616 rad/s(1.788 steps/s). 휠 — 아래=다음(0→1), 위=이전(1→0), 같은 틱 4회=1칸, 2px×20 무시, deltaMode=1 3줄=1칸. 844×390 리사이즈 시 캔버스 버퍼 844×390 == CSS 844×390, 인라인 스타일 없음(가로 반쪽 잘림 핫픽스 유지). 터치(844×390 hasTouch) — `시작` 탭 → 로딩 → 게임, 터치 HUD block, 발사 탭 1발(0→1, 25→24), 레일 탭 Operator 전환, 보조(스코프) 토글 ON/OFF, 재장전·점프 동작.
- **스크린샷**(`/workspace/tmp/project-zero-shots/`): `v07-intro-logo.png`, `v07-intro-rating.png`, `v07-lobby-desktop.png`, `v07-lobby-mobile-landscape.png`(844×390), `v07-lobby-mobile-956x440.png`, `v07-lobby-mobile-portrait.png`, `v07-lobby-friends-peek.png`, `v07-lobby-friends-open.png`, `v07-loading.png`, `v07-intro-rating-mobile.png`, `v07-range-vandal-glb.png` … `v07-range-knife-glb.png` 6종, `v07-ads-vandal.png`, `v07-ads-phantom.png`, `v07-ads-operator.png`, `v07-fire-vandal.png`.
- **미검증 / 한계**: 실제 아이폰 Safari 실기기에서의 GLB 로드 속도·발열·터치 손맛·오디오 출력은 이 환경에서 확인하지 못했습니다(Chromium SwiftShader 에뮬레이션으로만 검증). 소프트웨어 WebGL 환경에서는 프레임률이 매우 낮아 체감 속도·애니메이션 촉감은 계산 스타일/결정론적 스텝으로 검증했습니다. `sfx_intro_sub.mp3`는 스펙(길이·주파수·피크·끝 피크) 수치로만 검증했고 실제 스피커 청취는 하지 않았습니다.

## v0.7.1 검증 로그 (실제 수행 · 2026-12-29)

- **구문 검사**: `node v22.14.0 --input-type=module --check` — `js/main.js`·`js/audio.js`·`js/weapons.js`·`js/touch.js`·`js/config.js` OK, `esprima.parseModule` OK. CSS 중괄호 균형 OK.
- **`sfx_intro_sub.mp3` 실측** (48 kHz 모노 192 kbps · 2.500s · 120,000 샘플 · 61,676 bytes):
  - FFT 대역 비중: **20-60 Hz 33.3% · 60-120 Hz 28.1% · 120-250 Hz 28.9% · 250-500 Hz 7.2% · 250-600 Hz 7.8% · 500-2000 Hz 2.5% · 2000 Hz+ 0.0%** · <20 Hz 0.04%. 아이폰 스피커가 내는 60-250 Hz가 57.0%.
  - 레벨: RMS −9.50 dBFS · 피크 **−1.74 dBFS**(−2.5~−1.0 범위) · 클리핑 0 · 끝 40ms 피크 **0.0000000**.
  - 음정/글라이드: 초반(0.08-0.35s) D2 81.5 Hz · A2 122.2 Hz · D3 163.0 Hz → 후반(1.0-1.6s) D1 36.7 · D2 73.3 · A2 110.0 · D3 146.7 Hz(약 −2 세미톤 하강 후 D 마이너 파워코드 안착). 최대 피크: 36.8 / 81.2 / 147.6 / 110.0 / 175.2 / 294 / 328 Hz.
- **재생 타이밍 (iOS suspended AudioContext 시뮬레이션, 844×390 touch)**:
  - 로드 직후: `audioState=suspended`, `intro.boomPlayed=false · boomPending=true` → 인트로 첫 탭(스킵): `running` + `boomPlayed=true` + 버퍼 소스 `intro_sub`(2.50s) 시작 확인.
  - 인트로를 손대지 않아 조용히 지나간 뒤 로비에서 `시작` 탭: 탭 직후 `running` + `boomPlayed=true` + `intro_sub`(2.50s) 시작 확인(예전엔 `unlock()` 미대기로 건너뛰던 케이스).
- **iOS Safari 뷰포트 가드 (Playwright Chromium SwiftShader, iPhone UA · hasTouch)**:
  - 956×440: 상단 빈 띠 **0.0 px** · 미니맵(10,62,70×70) ↔ `발사 보조`(28,212,64×64) 겹침 **0 px²** · pageerror/console error 0 · HTTP 4xx 0.
  - 844×390: 상단 빈 띠 **0.0 px** · 미니맵(10,62,62×62) ↔ `발사 보조`(28,162) 겹침 **0 px²**.
  - safe-area 시뮬레이션(L/R 62 · B 21 · T 0): `--safe-l/r=62px · --safe-b=21px` 적용, 미니맵(72,62,70×70) ↔ `발사 보조`(90,191) 겹침 **0 px²**, 상단 빈 띠 0.0 px.
  - visualViewport 변위 시뮬레이션(`offsetTop=62 · height=378` inside 956×440): `#app`이 (0,62,956×378)에 고정(pinned), 캔버스 버퍼 1673×661, 크로스헤어 (478,251)=62+378/2, 보이는 영역(y≥62) 안의 상단 빈 띠 **0.0 px**. 정상으로 돌아오면 자동 해제(핀 제거, 956×440 복귀).
  - Safari 가로 브라우저 바 감지(가짜 vv 378/440 · iPhone Safari UA): `fs-assist` ON → `#fs-hint`·`#fs-spacer` 표시, vv 440 복귀 시 자동 OFF·해제.
- **터치 플로우 회귀(956×440 hasTouch)**: 인트로 탭 → 로비 → `시작` 탭 → 로딩 → 게임(`touch.enabled=true`, 발사 홀드 25→24→23, 무기 레일 탭 → SHERIFF, 일시정지 화면 956×440 전체 덮음). 세로 440×956·데스크톱 1440×900(모달 포함) 회귀 정상.
- **미검증 / 한계**: 실제 아이폰 16 Pro Max Safari 실기기에서의 청취(아이폰 스피커 음색)·상단 띠 해소·`↑ 밀면 전체 화면` 스크롤 제스처 동작은 이 환경에서 확인하지 못했습니다(Chromium SwiftShader·visualViewport/AudioContext 모사로만 검증). 상단 띠가 Safari 브라우저 바 영역 자체인 경우 페이지가 그 영역을 직접 칠할 수 없어, 실기기에서는 필을 쓸어올려 바를 접는 동작이 필요합니다.

## v0.7.2 검증 로그 (실제 수행 · 2026-12-29)

- **구문 검사**: `node v22.14.0 --input-type=module --check` — `js/main.js`·`js/audio.js`·`js/config.js` OK.
- **`audio/bgm_lobby.mp3` 실측**:
  - 원본: 영상 설명 Google Drive 무료 MP3 — 320 kbps · 44.1 kHz 스테레오 · 242.78초 · 9,711,351 bytes · MD5 `626e86b1eb94588793906890c596ab83` (Aim To Head — `STEALTH`, https://www.youtube.com/watch?v=FxjMwR71RAU).
  - 편집: 원본 0.80~115.55초(인트로 → 드롭 1 18.7s → 브레이크 57.6s → 드롭 2 67.2s → 115.35s 끝, 약 100 BPM) → 0.6초 페이드 인 · 0.8초 페이드 아웃 · 48 kHz(`soxr`) 리샘플.
  - 출력: **MP3 128 kbps · 48 kHz 스테레오 · 114.75초 · 1,837,548 bytes · MD5 `18514c4add1cfc160fdd34c540251288`** (구 68.6초 자체 합성 1.37 MB 대비 +0.46 MB).
  - 음량(디코딩 후 MP3 `ebur128`/`astats`): **Integrated −15.3 LUFS · LRA 7.4 LU · True Peak −3.0 dBFS · 샘플 피크 −3.53 dBFS · 클리핑 0 · DC offset −0.00005** (정규화 전 WAV: −15.0 LUFS · 선형 `loudnorm`, 목표 −16~−14 LUFS · 피크 ≤ −1.0 dBFS 충족).
  - ID3: title `STEALTH` · artist `Aim To Head` · comment에 출처 링크.
- **Playwright Chromium(SwiftShader WebGL2) 자동 QA 36/36 통과** (`tmp/pz072/qa_v072.py` · 결과 `tmp/pz072/qa_v072_result.json`):
  - HTTP index 200 · `bgm_lobby.mp3` 200 + MD5 일치 · `pageerror` 0 · console error 0 · HTTP 4xx/404 0.
  - 표기: `PROJECT ZERO / PROTOTYPE 0.7.2` · `KOR / P0.7.2` · `style.css?v=0.7.2` · `main.js?v=0.7.2` (모듈 임포트 `config.js?v=0.7.2` · `audio.js?v=0.7.2` · `weapons.js?v=0.7.2`).
  - **기본 상태(새 컨텍스트)**: `announcerEnabled === false` · `announcer.buffered === 0` · `speaking === false` · `missingAudio: []` · 로드 중 `audio/announcer/*.mp3` 요청 **0회** · `bgm_lobby.mp3` 1회 요청.
  - **로비 BGM**: 디코딩 버퍼 duration **114.75s** · 채널 2(컨텍스트 44.1 kHz로 디코딩) · 인트로 클릭(제스처) 후 `AudioContext.state === 'running'` · `bgmSource.loop === true` 재생 시작(1.8s 페이드 인).
  - **설정 모달**: `아나운서 음성` 전환 스위치(`role=switch` · `aria-checked=false` · 라벨 `꺼짐 · 자막만 표시`) 포함 4행.
  - **게임플레이(음성 OFF)**: `round_start` → 자막 `라운드 시작` → `combat_start` `전투 시작` → `thirty` `30초 남았습니다` → `ten` `10초 남았습니다` → `bomb_planted` `폭탄 설치됨`(+ SFX `spike_plant` 재생 확인) → `on_fire` `미쳐 날뛰고 있습니다!` → `last_standing` `마지막 생존자입니다` + `attackers_win` 큐 대기 → 자동 진행 후 `공격팀 승리`. 전 구간 `announcer.speaking === false`, `audio/announcer/*.mp3` 요청 **0회**.
  - **토글 ON**: 켜는 즉시 `audio/announcer/*.mp3` 10개 요청·디코딩(`buffered 10`) → `round_start`에서 `speaking === true`(실제 AudioBufferSource 재생) → 클립 종료 후 자동 해제. **다시 OFF**: `speaking === false`·자막만 표시·`localStorage.pz_settings_v1.announcer === false` 저장. 새 컨텍스트(빈 저장소)에서 다시 기본 OFF 확인.
  - **모바일 844×390 터치**: 게임 진입 · `라운드 시작` 자막 · 터치 HUD 활성 · 설정 모달 토글 뷰포트 내(281,221 · 52×26).
- **스크린샷**(`/workspace/tmp/project-zero-shots/`): `v072-intro-desktop.png`, `v072-lobby-desktop.png`, `v072-settings-announcer-off.png`, `v072-settings-announcer-on.png`, `v072-range-subtitle-announcer-off.png`, `v072-range-bomb-planted-subtitle.png`, `v072-range-onfire-subtitle.png`, `v072-mobile-range-subtitle.png`, `v072-mobile-settings-announcer.png`.
- **미검증 / 한계**: 실제 스피커·헤드폰으로 `STEALTH` 음색·루프 이음새(페이드 인/아웃)를 귀에 대고 듣는 청취 검증은 하지 못했습니다(포맷·길이·음량·피크·끝 페이드 수치와 브라우저 디코딩·재생 상태로만 확인). 실제 아이폰 16 Pro Max Safari에서의 1.8 MB BGM 다운로드·디코딩 시간, 발열, 무음 스위치 동작은 이 환경에서 확인하지 못했습니다(Chromium SwiftShader 에뮬레이션). 음성을 켰을 때 들리는 소리는 여전히 기존 TTS이며, 동준(`@seodongjun4`)님 실제 녹음 파일로의 교체는 아직 받지 못했습니다(`ANNOUNCER_SCRIPT.md`).
