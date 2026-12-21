# 🚇 지하철 탈출 · SUBWAY ESCAPE

Three.js 기반 1인칭 3D 공포 탈출 웹게임. **2000년대 휴대폰 / VHS 바디캠** 감성의 모노크롬 HUD·저해상도 노이즈·크로매틱 애버레이션·모션 블러 후처리.

- **플레이 URL**: https://chojab0.github.io/Sync-player/subway-escape/
- **단일 HTML 파일**: `downloads/subway-escape.html` (오프라인 실행 가능)
- **ZIP 패키지**: `downloads/subway-escape.zip`


## 🤡 2026-12-21 대형 업데이트 — 3D 광대 괴물 · 다국어 · 맵 확장 · 리얼 재질
- **진짜 3D 광대 괴물 (CC0 GLB)**: 도형 조립 괴물을 폐기하고 **Scary Clown Character**(mint.gg CC0, 19,392 tris, 512px JPEG 텍스처 3장, 2.1MB→**0.96MB GLB**)로 교체. 오프라인에서 휴머노이드 18본 스켈레톤(골반·척추·흉곽·목·머리·양팔 3관절·양다리 3관절)을 리깅·스키닝해 `assets/models/clown_monster.glb`로 저장하고, 게임 안에서 본을 절차 애니메이션으로 직접 움직입니다 — 절뚝이는 걸음·걸음 흔들림·고개 갸웃/경련·**추격 시 몸을 숙이고 팔을 뻗는 자세**·은신처 유리/문을 더듬는 손·**점프스케어 시 얼굴 클로즈업 줌**(FOV −26°, 얼굴을 렌즈 높이에 맞춤). 로머(**2.65m**, 창백한 광대·청록 눈빛)와 가디언(**2.95m**, 핏빛 광대·붉은 눈빛) 2종. 열차 진입 차단(`MONSTER_TRAIN_KEEP_OUT_Z = 2.25`) 유지 + 플레이어에게 바짝 붙지 않도록 최소 거리(1.52m/1.6m) 확보로 카메라가 몸속에 들어가지 않음.
- **실제 사람 목소리 괴물 대사 3개 언어 (한국어·日本語·English)**: 연기 보이스 합성(`speech` — 광기·추격은 `Puck`, 수색·은신은 `Charon`)으로 `<laugh>`·`<sigh>`·`<short pause>` 연기 태그를 넣어 녹음한 **음성 .mp3 36종**을 ffmpeg 이중 보이스 호러 믹스로 가공해 내장하고 `AudioBuffer`로 재생. 기존 그라울·신스 소리는 추격/수색 중엔 나오지 않습니다.
  - **광기·추격·도발 대사 8종**(`chase1~6`·`flash`·`vend`): 앞·중간·끝에 웃음이 터지는 히스테릭한 광대 연기(Puck, c00lkidd/Forsaken 스타일) + 1.04배 원음에 미세한 불안정 비브라토 + 0.72~0.75배 저음 악령 그림자 레이어(volume 0.55~0.65) + 비트크러시 디지털 고스트 레이어(0.20, 110ms 지연) + c00lkidd 스타일로 재가공한 웃음(`laugh1~3`, volume 0.25~0.30) + 이중 에코 + 문장 끝 글리치 스터터·테이프스톱 피치 붕괴·비트크러시 마무리(대사 자체는 선명하게 유지).
  - **스산한 수색·은신·발견·피격 대사 4종**(`hide`·`search`·`train`·`blocked`): 낮고 스산한 속삭임(Charon, `<sigh>`·`<short pause>`·`<laugh>`) + 0.95배 원음 + 0.72배 악령 저음 레이어(volume 0.75) + 공간 에코·로우패스.
  - **실제 웃음 녹음 3종**(Freesound CC0: Evil Laugh MUAHAHA·Clown Laugh 01·Clown Cackle) — c00lkidd(Forsaken) 스타일로 고음 피치 상승 리샘플 + 비트크러시·샘플홀드 + 글리치 스터터 + 끝부분 테이프스톱 피치 붕괴로 재가공, 추격 시작·추격 중 랜덤.
  - **추격 대사 6종 랜덤**("어디 숨었니…?" "잡았다…!" "도망쳐 봤자 소용없어…" 등), **상황별 반응**: 은신처 숨을 때 "어디 숨었나~ 숨소리 다 들리는데~" · 수색 중 "나와… 나와!" · 자판기 "목마른가 보네~ 천천히 마셔~" · 손전등 비출 때 "눈부시네~" · 스프린트 도주 "봐야 내 손바닥 안이야!" · 열차 안전구역 피신 "거기 숨으면 못 찾을 줄 알았지?" · 가디언 봉쇄 "꺼져…!" · 피격 "잡았다…!"
  - **하단 자막**: 괴물이 말하면 선택한 목소리 언어로 자막이 뜨고, UI 언어와 다르면 번역 자막이 함께 표시. **명조체(나눔명조 `Nanum Myeongjo` 계열) + 핏빛 빨간색(`#ff2828`)**에 어두운 외곽선·그림자(가독성).
- **실플레이 피드백 패치 (2026-12-21 오후)**:
  1. **괴물 음성 안 들리던 원인 수정**: 3D 오디오 리스너가 월드 원점(0,0,0)에 고정돼 플레이어가 대합실로 가면 거리 감쇠로 대사가 통째로 잘리던 버그 — 매 프레임 `audio.setListener(player.x, player.y+EYE_HEIGHT, player.z)` 갱신. 음성 전용 완만한 감쇠(`max(0.62, k^0.55)`) + 기본 볼륨 1.3, 대사 재생 중 추격 BGM `chaseBed` 0.3배 덕킹.
  2. **형광등 깜빡임 소리 자연화**: `flicker` 루프를 0.78→0.12의 미세한 웅웅거림으로 낮추고, 실제 `flicker_on` 점등음을 중심으로 재점등 순간마다 짧은 접촉 틱(`switch_click`)만. 램프별 국소 접촉음도 원점이 아닌 해당 등기구 위치에서 재생.
  3. **광대 5→3마리, 더 크고 더 빠르게**: 로머 2.12→2.65m, 가디언 2.52→2.95m, 추격 3.85→4.95 m/s, 가디언 돌진 5.4→6.15 m/s, 공격·유지 거리도 몸집에 맞게 조정.
  4. **스프린트 강화**: 스태미나 100→150, 소모율 19→9/s(연속 16.7초), 회복 27→34/s.
  5. **광대 대사 자막**: 나눔명조 명조체 + 핏빛 빨간색.
  6. **탈출 엔딩 사운드 교체**: 기존 차임·밤바람 대신 실제 일본 횡단보도 신호음(피요피요) + 도쿄 길거리 앰비언스 `ending_crossing.mp3`(30s 루프)가 계단~탈출 결과 화면까지 이어짐.
  7. **은신 중 절대 보호 (리듬 미니게임 버그 수정)**: 은신처(부스·화장실 칸·락커)에 숨은 동안(`hide.active`) 어떤 괴물도 플레이어를 감지·공격·점프스케어할 수 없음 — `monsters.js`에 `ctx.player.hidden`을 넘겨 추격 중이던 다른 괴물은 즉시 `return`하고 가디언도 돌진하지 않으며, `monsters.js` 공격 조건(`!hidden`)과 `main.js` `applyDamage`/`monsterAttack`의 `if (hide.active) return;` 이중 가드로 막는다. 데미지는 리듬 실패(`miniFail`)가 은신을 해제한 뒤에만 들어감.
  8. **리듬 링 UI 개선**: 링을 220→**300px**로 키우고 화면 정중앙(50%/50%)에 어두운 원형 배경 위 흰 링·코어·처리(점 4개·게이지·힌트)로 표시(모바일 가로는 0.74배≈222px). 모바일에서 화면 어디를 탭해도 판정(`pointerdown`/`touchstart`/`click` window 캡처 + `#rhythm`·`#gl` 직접 리스너, 한 제스처가 여러 이벤트로 오는 것을 45ms 중복 방지로 1회만 카운트), 모바일 힌트에서는 `SPACE` 키캡 숨김. 사망/탈출 시 `endHideInstant()`로 링 UI를 정리해 사망 화면 뒤에 남지 않음.
  9. **괴물 목소리 기본 언어**: `voiceLang` 기본값이 `uiLang`을 따름(한국어 UI → 한국어 광대 목소리). 설정에서 따로 고르면 그대로 유지.
- **UI 다국어 (한국어 / 日本語 / English) + 괴물 목소리 언어 설정**: 타이틀과 일시정지 화면에 `UI 언어` / `괴물 목소리` 셀렉트 2개. 실시간 전환(타이틀·HUD·프롬프트·토스트·인트로·사망/탈출 통계·버튼·리듬게임 힌트·자막까지 전부) 및 localStorage 저장.
- **추격전 사운드 + FOV 넓어짐(광각 연출)**: 추격 중 **긴장감 루프**(Horror Chase Music loop + 심박 펄스 Real recording 믹스, `chase_loop.mp3` 14.5s)가 깔리고 따돌리면 서서히(약 2초) 꺼짐. 추격 시 카메라 **FOV가 +14° 넓어지고**(스프린트 +3.5° 추가), 커지면 원래대로 부드럽게 복귀. (기존의 좁아지는 연출 제거)
- **맵 확장**: 승강장 좌우 ±32→**±44m**(트랙·천장·조명·웨이포인트 확장), 대합실 동쪽에 **개찰구 너머 연결 복도(16×14m)** 신설 — 티켓 게이트 5대(적/녹 램프·유리 플랩·IC 패드), `改札口 北口` 간판, 코인 락커, 자판기·벤치·발매기. 출구 통로 5곳의 계단·복도를 8m→10.5m로 길게. 미니맵은 없고 출구 트래커/웨이포인트 그래프(7노드 추가)·콜라이더·구역 조명 게이팅(`wing` 구역 추가) 모두 갱신.
- **추가 은신처 (동일한 심박·숨 참기 리듬 미니게임)**:
  - **화장실 칸**(남자/공용 화장실 안쪽 가운데 칸): 문이 열려 있고 들어가면 **문이 스르륵 닫힘**, 변기까지 모델링. 프롬프트 `E 화장실 칸에 숨기`.
  - **코인 락커 2곳**: 동쪽 개찰구 복도 북벽(3×4 락커 뱅크)과 대합실 남벽. 락커 문이 닫히고 안에서 밖을 봄.
  - 기존 공중전화 부스 3곳 포함 총 **6곳** (`world.hideSpots`로 통합, 문 닫힘 애니메이션 지원).
- **재질 업그레이드 (모바일 유지)**: PMREM 저해상도 환경맵(따뜻한 역 조명)을 생성해 금속 PBR에 반사 연결.
  - 열차 좌석: 새 절차 생성 **모켓/벨벳 텍스처**(diff/nor/rough, 512px)로 꾸민 쿠션·등받이(초록=롱시트, 빨강=사이드 시트) + 좌석 `roughness 0.96`.
  - 열차 차체·문: `metalness 0.92`, `roughness 0.40`, envMap 강한 스테인리스 반사. 대합실 기둥: 타일→브러시드 스틸 클래딩. 금속 배관·셔터·자판기에도 envMap 반사.
  - 바닥: 기존 젖은 대합실 Reflector(저해상도 256×144, 대합실 구역에서만 렌더) 유지, 새 개찰구 복도는 저비용 습식 광택 바닥+물웅덩이.
  - 터널·역 벽면: 새 **tunnel_wet**(젖은 콘크리트·물자국·균열 PBR) 텍스처로 트랙 벽·출구 통로·플랫폼 끝벽 교체, 트랙 벽의 **호박색 나트륨 벽등 + 케이블 번들 + 정션박스 + 붉은 LED + 콘크리트 리브**, 플랫폼 벽 램프·배선 추가.
- **용량**: embedded 자산 135개 / 단일 HTML 38.8MB, ZIP 54.8MB. 모바일 프리셋 실측(844×390·터치 가로모드, 800×450 데스크톱)에서 콘솔 에러 0, 음원 89/89 디코딩·스킨 괴물 6/6 로드 확인.

## 조작법
- `W A S D` 이동 / `Shift` 스프린트(스태미나 소진 시 탈진 — 완전 회복 전까지 달리기 불가) / `Space` 점프 / 마우스(포인터 락) 시선 / `E` 자판기 사용 / `Esc` 일시정지
- 모바일(iPhone Safari): 터치 조이스틱 + 드래그 시선 + 점프/달리기/사용 버튼 자동 표시

## 게임 내용
1. **열차 인트로(시네마틱)**: 어두운 터널을 달리는 객차(창밖 불빛 휙휙·덜컹거림·레터박스) → **약 5초에 걸친 부드러운 S-커브 감속·제동**(실제 열차 제동음+에어 방출음, 터널 스크롤 속도 동기화, 완전 정차 순간의 미세한 관성 반동) → 정차와 함께 시계 초침 소리(`띡띡띡띡..`, 실제 벽시계 녹음)가 울리는 안내 텍스트("다음 역은 아오바역..." → "아오바역 青葉駅 — 00:17 AM") → 실제 지하철 출입문 열림음(공기압 쉬익)과 함께 문이 열리며 승강장으로 내리는 몰입형 오프닝. 문이 열려도 플레이어가 직접 걸어 나가기 전까지는 열차 안에 그대로 서 있으며, 괴물은 열차 내부·문 앞 안전 구역으로 들어오지 못함. 로딩 중 셰이더를 미리 컴파일해 인트로 중 끊김 없음
2. **괴물(2종) — 절차 리그 전면 개편**: 귀에서 귀까지 찢어진 아가리(위·아래 각 2줄, 이빨 50개 이상 병합 메시), 비대칭 눈(한쪽은 핏발 선 거대한 우윳빛 눈알, 반대쪽은 뚫린 빈 소켓+실핏줄 봉합), 혀 체인, 드러난 갈비뼈·등뼈 가시, 4손가락+엄지의 긴 발톱 팔, 절뚝이는 걸음·늘어진 목, 추격 시 웅크린 자세, 턱 탈구 점프스케어. 관절마다 애니메이션, 어둠 속 발광하는 눈, 피격 시 **점프스케어 컷**(괴물 얼굴 클로즈업 → 암전 → 사망 화면). 정적 파츠(이빨·갈비뼈·발가락 등)는 `mergeGeometries`로 병합해 마리당 드로우콜 최소화
3. **출구 1~5**: 대합실 곳곳 5개 출구 게이트+계단. 매 판 무작위 3곳에 수호자 괴물(봉쇄·공격), 나머지 2곳이 진짜 탈출구. 배회 괴물 3마리(2026-12-21 실플레이 피드백: 5마리 → 3마리, 대신 로머 2.12m → **2.65m**·가디언 2.52m → **2.95m**로 거대화, 추격 속도 3.85 → **4.95 m/s**, 수호자 돌진 5.4 → 6.15 m/s)
4. **공중전화 부스 숨기 + 심박·숨 참기 리듬 미니게임**: 대합실 3곳의 공중전화 부스(북쪽 중앙·동쪽 계단 모서리·남쪽 출구 근처). 부스 앞에서 `E`/사용 → 숨기(시야 좌우 ±32°만 둘러보기 가능, 손전등 자동 소등, 괴물 시야에서 사라짐). 쫓기던 괴물이 부스로 다가와 유리창에 얼굴을 붙이고 수색(머리 갸웃·경련·호흡·유리 긁기) → 화면 중앙 모노크롬 심박 링 미니게임: 바깥 링이 목표 링에 겹치는 타이밍에 `Space`/클릭/탭/‘숨 참기’ 4회 성공(`● ● ○ ○`) → 괴물이 포기하고 떠남(추격 해제, 잠시 안전). 너무 이르게 누르거나 박자를 놓치면 숨이 새어 나와 실패 → 괴물이 부스를 부수고 강타(60 피해+넉백, 남은 체력에 따라 점프스케어). 수색 중에는 부스에서 나올 수 없음
4-1. **역무실(안전구역) 삭제**: 기존 중앙 안전구역·SAFE ZONE 배지·안전구역 체력 회복 로직은 완전히 제거됨
5. **화장실 거울**: 세면대 벽면 `Reflector` 실시간 반사. 거울에는 **플레이어 실루엣(1인칭 손전등·몸통 프록시)**이 비치고 물자국·얼룩·가장자리 오염 셰이더 적용
6. **일본 자판기 5대**: 승강장 2 + 대합실 3. 3D 쇼케이스에 음료 캔 18개(3단)가 입체로 진열되고, `E` 사용 → 동전/버튼/낙하음과 함께 **캔이 취출구로 떨어지는 모션**(투하 → 튕김 → 정지) → 10초간 체력·스태미나 최대치/스프린트 속도/회복 1.5배 버프 + 60초 쿨타임(전용 게이지 UI)
7. **무작위 정전**: 형광등 다다다다 깜빡임(실제 `flicker_on` 점등·접촉음 중심, 형광등 루프 `flicker`는 0.12의 미세한 웅웅거림으로만 깔림 + 재점등 순간마다 짧은 접촉 틱, 램프별 국소 접촉음은 해당 등기구 위치에서 3D 재생) → 탁 꺼짐 → 비상등과 강해진 손전등으로 버티기 → 릴레이 소리와 함께 서서히 복구
8. **역 디테일·조명**: 습기 찬 바닥 반사(`Reflector` + 반투명 타일 PBR), 천장 배관·덕트·구조 보, 기둥 안전 스트라이프, 녹슨 셔터 상점(定期券うりば·コインロッカー·ラーメン 青葉 등), 노선도·벽면 포스터·발매기·공중전화·벤치·젖은 바닥 표지·소화기·CCTV, 출구 계단 위 밤공기 글로우
9. **탈출 엔딩**: 진짜 출구 계단을 올라가면 시점이 계단을 따라 올라가며 시야가 밝아지고(화이트아웃 + 발소리 + **실제 일본 횡단보도 음향식 신호기(피요피요) + 도쿄 야간 길거리 앰비언스** `ending_crossing`, 30초 루프가 계단부터 통계 카드 화면까지 이어짐) **통계 카드** 표시 — 탈출 시간, 탈출한 출구, 자판기 사용 횟수, 남은 체력, 발견한 봉쇄 출구 수
10. **사운드(전면 실제 녹음 교체)**: 발소리·점프·착지·열차 주행/제동/문·자판기·탈진 숨소리·심박·무작위 환경음 + 형광등/정전음. 예전 Web Audio 합성음(UI 삐- 소리, 환풍기 웅웅거림, 열차 굴림·레일 덜컹임, 밤바람)을 전부 실제 녹음으로 교체 — `ui_beep`/`ui_click`(UI음), `train_ride`(실제 지하철 실내 주행음 루프, 속도에 따라 볼륨·피치 변화)+`rail_clack`(그 녹음에서 추출한 레일 클랙), `wind_night`(밤바람 루프), `booth_door`(공중전화 부스 문), `heart_thump`(심박 한 박자), `breath_gasp`(실패 시 숨 가쁜 소리), `clock_tick`(인트로 텍스트가 화면에 뜨는 동안 울리는 실제 아날로그 벽시계 초침 소리, 띡띡띡띡..), `brake`(실제 열차 제동 스퀼+에어 브레이크 방출음 믹스), `train_door`(실제 지하철 출입문 열림음), `flicker`/`flicker_on`(실제 형광등 웅웅거림·플리커·점등음), `power_cut`/`power_down`(실제 배전반 브레이커 차단음/전기 계량기 스위치 차단음 — 정전 플리커는 짧은 접촉 틱과 낮은 형광등 루프·브레이커음으로 재생), `ending_crossing`(탈출 엔딩 실제 일본 횡단보도 피요피요 신호음 + 도쿄 길거리 앰비언스 30초 루프), `v_{ko,ja,en}_*`(괴물 대사 36종 — 리스너를 플레이어 카메라로 매 프레임 갱신하고 음성은 완만한 감쇠+볼륨 하한, 재생 중 추격 BGM 덕킹). 재생 엔진은 **Web Audio API `AudioBuffer`**(`fetch`→`decodeAudioData`, 89/89 디코딩) 기반 `AudioBufferSourceNode`+`GainNode`로 전환 — iOS Safari/WKWebView에서 제스처 밖 `.play()`가 `NotAllowedError`로 막혀 합성음으로 폴백되던 문제를 없앴고, Web Audio 합성은 최후 폴백으로만 유지
11. **후처리·화질**: VHS 노이즈(필름 그레인·스캔라인·트래킹), 스프린트 소진 시 크로매틱 애버레이션·붉은 비네트, 이동/회전 비례 모션 블러(velocity blur + 이전 프레임 트레일), 피격 시 가장자리 붉은 플래시. 내부 렌더 해상도는 고정 480p가 아니라 기기별 프리셋(데스크톱: 짧은 변 ≥720·긴 변 ≤1560·6탭 / 모바일: 짧은 변 540·긴 변 ≤1080·3탭), `setPixelRatio`도 데스크톱 2·모바일 1.5 상한으로 레티나 선명도와 발열을 균형
12. **UI(모노크롬)**: 타이틀·HUD·체력/스태미나 바·자판기 버프/쿨타임 바·출구 추적 칩·조작 안내·모바일 터치 UI·숨기 리듬 미니게임·일시정지/사망/탈출 결과 화면까지 흰색·회색·검정만 사용(예외: 광대 대사 자막 — 나눔명조 `Nanum Myeongjo` 계열 명조체 + 핏빛 빨간색 `#ff2828`, 어두운 외곽선/그림자; Google Fonts 로드, 오프라인에서는 Noto Serif KR·Batang·serif 폴백). 로딩 화면은 텍스트 없이 검은 바탕에 얇은 흰 바만, 스태미나는 가득 찼을 때 숨김(닳으면 페이드인, 탈진 시 빨강), 세로 화면 FOV 보정(74→84°), 가로 모드 전용 컴팩트 레이아웃
13. **열차(실제 모델)**: CC0 메트로 차량 GLB(tevy.dev "Metro Train Car" LOD1, 25,120 트라이앵글)을 채택 — 스테인리스 외관·플루티드 패널·4쌍 슬라이딩 도어(개별 노드), 파란 패브릭 벤치 시트, 수직·수평 손잡이 파이프, 천장 조명 스트립, 도어 위 행선 표시기. 도어 1쌍(`door_R2a/b`)은 인트로에서 실제로 옆으로 밀려 열리고, 내부에 LED 목적지 표시·도어 주의 스티커·흔들리는 손잡이 스트랩을 추가. 창밖 터널 스크롤 텍스처는 문이 열리기 전에만 보이고(스크림) 개방 시 즉시 숨김. 로드 실패 시 기존 절차 생성 열차로 자동 폴백
14. **피격·추격 1인칭 연출(텍스트 제거)**: "손전등으로 버텨라/괴물에게 쫓기고 있다" 같은 토스트·위험 표시를 삭제하고, 대신 추격/심박에 연동된 화면 가장자리 붉은 비네트·화면 조임·테이프 지터·카메라 떨림·호흡 흔들림·FOV 심박 조임을 PostFX 유니폼(`uChase`/`uHeart`)으로 구현

## 기술 메모
- `index.html` + `js/app.bundle.js` (Three.js r160 + 게임 코드, esbuild IIFE 번들) + `assets/`
- 실패/오프라인 대비: 모든 PBR 텍스처는 고해상도 캔버스 PBR 폴백을 내장하고, 모든 사운드는 Web Audio API 합성 폴백을 내장 → 핑크/블랙박스·무음 오류 없음. 신규 그래픽 요소(표지판·노선도·CCTV 화면·캔 라벨·시간표·그라피티·글로우 등)는 전부 캔버스 절차 생성
- `file://` 실행(ZIP/단일 HTML): `js/embedded-assets.js`(data URI) 자동 사용
- 로딩 화면에서 모든 셰이더 컴파일·텍스처 워밍업 렌더를 수행하고, GPU 컨텍스트 손실 시 캔버스 텍스처를 자동 재업로드
- 일시정지 중에는 게임 시간이 정지되어 인트로·타이머·버프가 어긋나지 않음
- 성능(iOS Safari 홈 화면 추가·Pickle WKWebView 포함 모바일 최적화):
  - 렌더 프리셋: 모바일(coarse pointer/터치)은 PostFX 내부 해상도 540×≤1080·모션블러 3탭·pixelRatio 1.5 상한, 데스크톱은 720×≤1560·6탭·pixelRatio 2 상한
  - Reflector: 젖은 바닥·화장실 거울 모두 해당 구역에서 **플레이 중**일 때만 렌더(타이틀·열차 인트로·사망·승리 중엔 무조건 꺼짐), 모바일 해상도는 256px대(바닥 256×144·거울 256×160), 데스크톱 384px대
  - 조명: 실시간 PointLight 14개 → 8개(승강장 2·대합실 5·화장실 1·서쪽 계단 1·비상등 1·열차 1)로 줄이고, 플레이어가 있는 구역의 라이트만 `visible`로 켜는 구역 게이팅(대합실 체류 시 활성 조명 약 7개). 나머지 등기구는 자체발광만
  - 드로우콜: 계단(2×60→2×2), 천장 보·배관 브래킷·플랜지(약 50→1), 자판기 캔 18개·버튼 16개·선반·프레임(기기당 35+→병합), 괴물 정적 파츠(이빨·갈비뼈·등뼈·이빨 병합 + 팔다리 림 헐 제거), 괴물은 타이틀·인트로에서 숨기고 플레이 중 28m 밖은 렌더 제외
  - 모바일 실측(390×844 DPR3): 내부 499×1080·캔버스 585×1266·대합실 활성 라이트 7·장면 드로우콜 약 290(Reflector 패스 포함, 이전 대비 대폭 감소), 콘솔 에러 0
- 열차 GLB: `assets/models/metro_train.glb`(1.13MB, tevy.dev CC0 LOD1을 브라우저에서 Meshopt/KTX2 해제→PNG 텍스처를 JPEG로 재압축→plain glTF로 변환, KHR_materials_transmission 글라스는 단순 반투명 재질로 대체). 런타임 추가 디코더 불필요(기본 `GLTFLoader`만 사용)
- 소스: `src/` (`main.js`, `world.js`, `monsters.js`, `postfx.js`, `assets.js`, `audio.js`)

## 에셋 출처
### PBR 텍스처 — Poly Haven (CC0)
https://polyhaven.com/

| 키 | Poly Haven 에셋 | URL |
|---|---|---|
| concourse_floor | grey_tiles | https://polyhaven.com/a/grey_tiles |
| platform_wall | concrete_tiles_02 | https://polyhaven.com/a/concrete_tiles_02 |
| wall_white_tiles | long_white_tiles | https://polyhaven.com/a/long_white_tiles |
| restroom_tiles | dirty_tiles | https://polyhaven.com/a/dirty_tiles |
| tactile_tiles | anti_skid_tiles | https://polyhaven.com/a/anti_skid_tiles |
| ceiling | ceiling_interior | https://polyhaven.com/a/ceiling_interior |
| concrete_wall | concrete_wall_008 | https://polyhaven.com/a/concrete_wall_008 |
| metal_plate | metal_plate | https://polyhaven.com/a/metal_plate |
| rust_metal | rusty_metal_02 | https://polyhaven.com/a/rusty_metal_02 |
| shutter | painted_metal_shutter | https://polyhaven.com/a/painted_metal_shutter |
| seat_fabric | fabric_pattern_07 | https://polyhaven.com/a/fabric_pattern_07 |

### 이미지 — Wikimedia Commons
| 파일 | 원본 | 라이선스 |
|---|---|---|
| Coca-Cola_Japan_Company_soft_drink_vending_machine.jpg | [File:Coca-Cola Japan Company soft drink vending machine 20081024.jpg](https://commons.wikimedia.org/wiki/File:Coca-Cola_Japan_Company_soft_drink_vending_machine_20081024.jpg) | CC BY-SA 3.0 |
| Cosmos-vending-machine_motegi-town_japan.JPG | [File:Cosmos-vending-machine,motegi-town,japan.JPG](https://commons.wikimedia.org/wiki/File:Cosmos-vending-machine,motegi-town,japan.JPG) | CC BY 2.5 |
| Kyoto_subway_2834_interior_20230927.jpg | [File:Kyoto subway 2834 interior 20230927.jpg](https://commons.wikimedia.org/wiki/File:Kyoto_subway_2834_interior_20230927.jpg) | CC0 |
| Subway_train_in_motion_(Unsplash).jpg | [File:Subway train in motion (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Subway_train_in_motion_(Unsplash).jpg) | CC0 |
| Toei-subway-E15-Monzen-nakacho-station-platform-20.jpg | [File:Toei-subway-E15-Monzen-nakacho-station-platform-20231014-143248.jpg](https://commons.wikimedia.org/wiki/File:Toei-subway-E15-Monzen-nakacho-station-platform-20231014-143248.jpg) | CC BY-SA 4.0 |

- 위 사진에서 자판기 정면 텍스처(vending_red/blue)와 포스터(poster_*)를 가공해 사용했습니다. (CC BY-SA 크레딧 포함)


### 3D 모델 — CC0
| 파일 | 원본 | 라이선스 |
|---|---|---|
| assets/models/metro_train.glb | [Metro Train Car (tevy.dev)](https://tevy.dev/models/metro-train-car) — LOD1(25,120 tris, 1.1MB GLB), 브라우저에서 plain GLB로 재포장 | CC0 1.0 |

- 괴물·지하철 내부 모델 후보 탐색: 적합한 무료 GLB(내부·열림 도어·모바일 용량)가 없어 열차만 CC0 GLB를 채택하고, 괴물은 절차 리그로 제작(외부 모델 미사용). 괴물 디자인 참고 키워드: "귀에서 귀까지 찢어진 이빨 많은 아가리, 드러난 갈비뼈, 긴 발톱 팔, 탈구되는 턱, 절뚝이는 걸음"

### 사운드 — Freesound (CC0)
https://freesound.org/

| 게임 파일 | 원본 제목 | 출처 |
|---|---|---|
| footsteps.mp3 | Concrete footsteps.m4a by dazzamoo | https://freesound.org/people/dazzamoo/sounds/651359/ |
| footsteps_alt.mp3 | Indoor Footsteps.wav by WakuWakuWakuWaku | https://freesound.org/people/WakuWakuWakuWaku/sounds/366111/ |
| jump.mp3 | jump.wav by pcmac | https://freesound.org/people/pcmac/sounds/464527/ |
| land.mp3 | Landing_Stone_2.wav by KieranKeegan | https://freesound.org/people/KieranKeegan/sounds/422754/ |
| train_door.mp3 | metro_open_doors.wav by Flylab — 실제 지하철 출입문 열림(공기압 쉬익 + 문 열림) | https://freesound.org/people/Flylab/sounds/121878/ |
| chime.mp3 | Old Toronto Subway Chime by chungus43A | https://freesound.org/people/chungus43A/sounds/720572/ |
| vending_drop.mp3 | Soda Machine Bottle Drop (Binaural).wav by courter | https://freesound.org/people/courter/sounds/448673/ |
| vend_coin.mp3 | vending_machine_coin_insert.wav by Krokulator | https://freesound.org/people/Krokulator/sounds/696745/ |
| vend_coins.mp3 | Sound - 11.wav by polanko | https://freesound.org/people/polanko/sounds/233204/ |
| breath_heavy.mp3 | Heavy Breathing Man/Boy.WAV by darranambler | https://freesound.org/people/darranambler/sounds/321669/ |
| breath_panic.mp3 | Breathing.wav by scarbelly25 | https://freesound.org/people/scarbelly25/sounds/33939/ |
| breath_heavy2.mp3 | Heavy Breathing_1.mp3 by DarkSidedGenXer | https://freesound.org/people/DarkSidedGenXer/sounds/654352/ |
| monster_breath.mp3 | MONSTER BREATH 1.wav by mucky_pete7 | https://freesound.org/people/mucky_pete7/sounds/574208/ |
| heartbeat.mp3 | Loop_SimulatedHeartbeat_Normal.wav by RavenWolfProds | https://freesound.org/people/RavenWolfProds/sounds/547434/ |
| metal_creak.mp3 | Creaking Metal - Slow by EagleStealthTeam | https://freesound.org/people/EagleStealthTeam/sounds/172411/ |
| metal_creak2.mp3 | Metal Creak 4.wav by ingudios | https://freesound.org/people/ingudios/sounds/119468/ |
| metal_scrape.mp3 | MetalScrape_4.wav by deerlord | https://freesound.org/people/deerlord/sounds/534853/ |
| thud_knock.mp3 | Low Pitch Knocking 1.wav by Osiruswaltz | https://freesound.org/people/Osiruswaltz/sounds/457742/ |
| thud_low.mp3 | low thump.wav by Reitanna | https://freesound.org/people/Reitanna/sounds/332670/ |
| pipe_thud.mp3 | metal pipe or sign sheet hit thud soft resonate.flac by kyles | https://freesound.org/people/kyles/sounds/455808/ |
| flicker.mp3 | Flickering Fluorescent Light with Background Hum (Seamless Loop) by kentspublicdomain — 실제 형광등 웅웅거림 + 간헐적 플리커 (루프) | https://freesound.org/people/kentspublicdomain/sounds/777053/ |
| flicker_on.mp3 | Lights Flicker On.wav by mmaruska — 실제 형광등 점등 시도(깜빡임 + 웅웅거림) | https://freesound.org/people/mmaruska/sounds/232447/ |
| fluorescent_hum.mp3 | fluorescent light turn on hum buzz various.flac by kyles | https://freesound.org/people/kyles/sounds/637546/ |
| metal_bang.mp3 | Metal Banging.WAV by jewelconnor | https://freesound.org/people/jewelconnor/sounds/533750/ |
| door_bang.mp3 | door metal knock heavy bang from other side.flac by kyles | https://freesound.org/people/kyles/sounds/637480/ |
| gate_hit.mp3 | hit - metallic - metal gate.wav by Anthousai | https://freesound.org/people/Anthousai/sounds/406557/ |
| bang_echo.mp3 | Metal_bang_echo.wav by Jamitch2 | https://freesound.org/people/Jamitch2/sounds/344710/ |
| power_cut.mp3 | Electric Panel Power Switch Off SFX by MamickaBeeGames — 실제 배전반 브레이커 스위치 차단음 | https://freesound.org/people/MamickaBeeGames/sounds/800354/ |
| power_down.mp3 | power cut by ninjatrappeur — 실제 프랑스 전기 계량기 차단 스위치 소리 (Zoom H5 현장 녹음) | https://freesound.org/people/ninjatrappeur/sounds/400194/ |
| switch_click.mp3 | On-Off Light Switch.mp3 by binxa | https://freesound.org/people/binxa/sounds/595832/ |
| monster_growl.mp3 | Hybrid Monster Growl by john129pats | https://freesound.org/people/john129pats/sounds/146558/ |
| monster_growl2.mp3 | MonsterSynthesizedGrowl_04 by Johnny25225 | https://freesound.org/people/Johnny25225/sounds/718009/ |
| monster_growl3.mp3 | Monster_Growls_Grunts_10 by SignatureSoundsOrg | https://freesound.org/people/SignatureSoundsOrg/sounds/869056/ |
| monster_growl_long.mp3 | Creepy Evil Demon Monster Growl Halloween by Voices_Of_Marz | https://freesound.org/people/Voices_Of_Marz/sounds/444444/ |
| ambience_station.mp3 | subway sub way ambience.wav by pawsound | https://freesound.org/people/pawsound/sounds/154853/ |
| train_arrive.mp3 | Underground Train Station Ambience by florianreichelt | https://freesound.org/people/florianreichelt/sounds/451720/ |
| brake.mp3 | Train braking by cribbler(스웨덴 지하철 제동음 2.0~8.2s 구간) + Train Air Brake 01.wav by totalcult(에어 브레이크 방출음)을 믹스 | https://freesound.org/people/cribbler/sounds/592351/ · https://freesound.org/people/totalcult/sounds/388568/ |
| jumpscare.mp3 | Jumpscare 1 by zombyKlr | https://freesound.org/people/zombyKlr/sounds/712416/ |
| train_ride.mp3 | TravellingOnMetroTrain.wav by ahill86 | https://freesound.org/people/ahill86/sounds/207134/ |
| rail_clack.mp3 | 위 207134 녹음에서 추출·편집한 레일 클랙 0.34초 | https://freesound.org/people/ahill86/sounds/207134/ |
| wind_night.mp3 | night_wind.wav by BranndyBottle | https://freesound.org/people/BranndyBottle/sounds/464694/ |
| ui_beep.mp3 | Simple beep sound by solernix | https://freesound.org/people/solernix/sounds/540902/ |
| ui_click.mp3 | UI Button Press by el_boss | https://freesound.org/people/el_boss/sounds/788611/ |
| booth_door.mp3 | 230104-028_normalized_phone_booth_door_1.wav by mmmtoop | https://freesound.org/people/mmmtoop/sounds/674027/ |
| heart_thump.mp3 | Single Heartbeat Clean HQ_BeatSmith.wav by Lunardrive | https://freesound.org/people/Lunardrive/sounds/22440/ |
| breath_gasp.mp3 | man holds breath- gasp by morganveilleux | https://freesound.org/people/morganveilleux/sounds/389996/ |
| clock_tick.mp3 | Clock Tick 10sec (Precise Loop, CC0) by modusmogulus | https://freesound.org/people/modusmogulus/sounds/790486/ |
| ending_crossing.mp3 (2026-12-21 추가) | 탈출 엔딩: `okinawacrosswalk4.mp3` by morgantj(오키나와 실제 일본 횡단보도 피요피요 신호음, 27.5s) + `Japan_Tokyo_Street_Cars_Construction_City_Evening_Night.wav` by RutgerMuller(도쿄 저녁·야간 길거리 차·도시 앰비언스 54~84s 구간)을 ffmpeg로 30초 루프 믹스 (CC BY 4.0 + CC0) | https://freesound.org/people/morgantj/sounds/59643/ · https://freesound.org/people/RutgerMuller/sounds/364865/ |

모든 사운드·텍스처·모델은 실제 파일로 로컬에 포함되어 있으며 출처는 위와 같습니다.

### 3D 모델 — CC0 (2026-12-21 추가)
| 파일 | 원본 | 라이선스 |
|---|---|---|
| assets/models/clown_monster.glb | [Scary Clown Character — Mint Free 3D Models](https://mint.gg/free-3d-models/scary-clown-character) — 19,392 tris, 512px JPEG 텍스처(원본 2048→축소), 정적 메시에 휴머노이드 18본 스켈레톤·스킨 웨이트를 계산해 재포장(0.96MB) | CC0 1.0 |

### 사운드 추가 — Freesound CC0 / 신경망 TTS (2026-12-21)
| 게임 파일 | 원본 | 출처 |
|---|---|---|
| laugh1.mp3 | Evil Laugh MUAHAHA.wav by WannyManny → c00lkidd 스타일(고음 피치 상승·비트크러시·글리치 스터터·테이프스톱 피치 붕괴) | https://freesound.org/people/WannyManny/sounds/626796/ |
| laugh2.mp3 | Clown Laugh 01 by alexisrivera3d → c00lkidd 스타일(고음 피치 상승·비트크러시·글리치 스터터·테이프스톱 피치 붕괴) | https://freesound.org/people/alexisrivera3d/sounds/808417/ |
| laugh3.mp3 | Clown Cackle by magnuswaker → c00lkidd 스타일(고음 피치 상승·비트크러시·글리치 스터터·테이프스톱 피치 붕괴) | https://freesound.org/people/magnuswaker/sounds/581095/ |
| chase_loop.mp3 | Horror Chase Music loop by PearceWilsonKing (14.55s) + heart_thump(펄스 레이어) 믹스 | https://freesound.org/people/PearceWilsonKing/sounds/422274/ |
| chase_sting.mp3 | Horror Loop by caboose3146 (앞 3.2s 가공) | https://freesound.org/people/caboose3146/sounds/365646/ |
| v_{ko,ja,en}_{chase1..6,hide,vend,flash,train,search,blocked}.mp3 (36종) | `speech` 연기 보이스 합성(Puck: 광기 웃음 / Charon: 스산한 속삭임, `<laugh>`·`<sigh>`·`<short pause>` 태그) → ffmpeg 이중 보이스 믹스(원음 1.04×/0.95× + 저음 악령 레이어 0.72~0.75× + 비브라토·c00lkidd 웃음 레이어·비트크러시 고스트·공간 에코·컴프레서·라우드니스 정규화 + 광기 대사 끝 글리치 워프), 모노 24kHz 64kbps | 이 프로젝트용으로 생성 |

### 텍스처 추가 — 이 프로젝트용 절차 생성 (2026-12-21)
| 키 | 내용 |
|---|---|
| moquette_diff/nor/rough | 모켓(벨벳) 좌석 천 — 직조 다이아 패턴 + 파일 섬유 노이즈 |
| tunnel_wet_diff/nor/rough | 젖은 콘크리트 터널 벽 — 얼룩·물 흘림 자국·균열 |
