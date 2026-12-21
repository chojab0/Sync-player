# 🚇 지하철 탈출 · SUBWAY ESCAPE

Three.js 기반 1인칭 3D 공포 탈출 웹게임. **2000년대 휴대폰 / VHS 바디캠** 감성의 모노크롬 HUD·저해상도 노이즈·크로매틱 애버레이션·모션 블러 후처리.

- **플레이 URL**: https://chojab0.github.io/Sync-player/subway-escape/
- **단일 HTML 파일**: `downloads/subway-escape.html` (오프라인 실행 가능)
- **ZIP 패키지**: `downloads/subway-escape.zip`

## 조작법
- `W A S D` 이동 / `Shift` 스프린트(스태미나 소진 시 탈진 — 완전 회복 전까지 달리기 불가) / `Space` 점프 / 마우스(포인터 락) 시선 / `E` 자판기 사용 / `Esc` 일시정지
- 모바일(iPhone Safari): 터치 조이스틱 + 드래그 시선 + 점프/달리기/사용 버튼 자동 표시

## 게임 내용
1. **열차 인트로(시네마틱)**: 어두운 터널을 달리는 객차(창밖 불빛 휙휙·덜컹거림·레터박스) → 감속·제동 → 차임과 안내방송("다음 역은 아오바역...") → "아오바역 青葉駅 — 00:17 AM" → 문이 열리며 승강장으로 내리는 몰입형 오프닝. 로딩 중 셰이더를 미리 컴파일해 인트로 중 끊김 없음
2. **괴물(2종)**: 관절 리그로 조립한 섬뜩한 비율의 괴물 — 팔다리·턱·손가락 애니메이션, 어둠 속 발광하는 눈과 실루엣(림), 추격/수호 자세, 다가올수록 카메라 흔들림·심박·숨소리 고조, 피격 시 **점프스케어 컷**(괴물 얼굴 클로즈업 → 암전 → 사망 화면)
3. **출구 1~5**: 대합실 곳곳 5개 출구 게이트+계단. 매 판 무작위 3곳에 수호자 괴물(봉쇄·공격), 나머지 2곳이 진짜 탈출구. 순찰/배회 괴물 5마리
4. **안전구역(역무실)**: 중앙 유리 부스 — 괴물 진입 불가, 내부에 모니터 4대(CCTV)·책상·키보드·전화·머그·장부·서류·책꽂이·시계·시간표·데스크램프·의자, SAFE ZONE 배지, 체력 회복
5. **화장실 거울**: 세면대 벽면 `Reflector` 실시간 반사. 거울에는 **플레이어 실루엣(1인칭 손전등·몸통 프록시)**이 비치고 물자국·얼룩·가장자리 오염 셰이더 적용
6. **일본 자판기 5대**: 승강장 2 + 대합실 3. 3D 쇼케이스에 음료 캔 18개(3단)가 입체로 진열되고, `E` 사용 → 동전/버튼/낙하음과 함께 **캔이 취출구로 떨어지는 모션**(투하 → 튕김 → 정지) → 10초간 체력·스태미나 최대치/스프린트 속도/회복 1.5배 버프 + 60초 쿨타임(전용 게이지 UI)
7. **무작위 정전**: 형광등 다다다다 깜빡임(스위치·플리커 사운드와 프레임 단위 동기화) → 탁 꺼짐 → 비상등과 강해진 손전등으로 버티기 → 릴레이 소리와 함께 서서히 복구
8. **역 디테일·조명**: 습기 찬 바닥 반사(`Reflector` + 반투명 타일 PBR), 천장 배관·덕트·구조 보, 기둥 안전 스트라이프, 녹슨 셔터 상점(定期券うりば·コインロッカー·ラーメン 青葉 등), 노선도·벽면 포스터·발매기·공중전화·벤치·젖은 바닥 표지·소화기·CCTV, 출구 계단 위 밤공기 글로우
9. **탈출 엔딩**: 진짜 출구 계단을 올라가면 시점이 계단을 따라 올라가며 시야가 밝아지고(화이트아웃 + 바람·차임·발소리) **통계 카드** 표시 — 탈출 시간, 탈출한 출구, 자판기 사용 횟수, 남은 체력, 발견한 봉쇄 출구 수
10. **사운드**: 발소리·점프·착지·열차 주행/제동/문·자판기·탈진 숨소리·심박·무작위 환경음 + 형광등/정전음 (전부 실제 오디오 파일, 38/38 로드)
11. **후처리**: VHS 노이즈(필름 그레인·스캔라인·트래킹·저해상도 480p 내부 렌더), 스프린트 소진 시 크로매틱 애버레이션·붉은 비네트, 이동/회전 비례 모션 블러(velocity blur + 이전 프레임 트레일), 피격 시 가장자리 붉은 플래시
12. **UI(모노크롬)**: 타이틀·HUD·체력/스태미나 바·자판기 버프/쿨타임 바·안전구역 배지·출구 추적 칩·조작 안내·모바일 터치 UI·일시정지/사망/탈출 결과 화면까지 흰색·회색·검정만 사용

## 기술 메모
- `index.html` + `js/app.bundle.js` (Three.js r160 + 게임 코드, esbuild IIFE 번들) + `assets/`
- 실패/오프라인 대비: 모든 PBR 텍스처는 고해상도 캔버스 PBR 폴백을 내장하고, 모든 사운드는 Web Audio API 합성 폴백을 내장 → 핑크/블랙박스·무음 오류 없음. 신규 그래픽 요소(표지판·노선도·CCTV 화면·캔 라벨·시간표·그라피티·글로우 등)는 전부 캔버스 절차 생성
- `file://` 실행(ZIP/단일 HTML): `js/embedded-assets.js`(data URI) 자동 사용
- 로딩 화면에서 모든 셰이더 컴파일·텍스처 워밍업 렌더를 수행하고, GPU 컨텍스트 손실 시 캔버스 텍스처를 자동 재업로드
- 일시정지 중에는 게임 시간이 정지되어 인트로·타이머·버프가 어긋나지 않음
- 성능: 구역별로 반사(Reflector) 패스를 게이팅하고(거울은 화장실 구역에서만, 젖은 바닥은 대합실에서만) 동시에 두 Reflector가 중첩되지 않게 처리. 조명은 14개 PointLight + 손전등 SpotLight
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


### 사운드 — Freesound (CC0)
https://freesound.org/

| 게임 파일 | 원본 제목 | 출처 |
|---|---|---|
| footsteps.mp3 | Concrete footsteps.m4a by dazzamoo | https://freesound.org/people/dazzamoo/sounds/651359/ |
| footsteps_alt.mp3 | Indoor Footsteps.wav by WakuWakuWakuWaku | https://freesound.org/people/WakuWakuWakuWaku/sounds/366111/ |
| jump.mp3 | jump.wav by pcmac | https://freesound.org/people/pcmac/sounds/464527/ |
| land.mp3 | Landing_Stone_2.wav by KieranKeegan | https://freesound.org/people/KieranKeegan/sounds/422754/ |
| train_door.mp3 | Subway interior, emergency exit doors open and close inbetween stops.wav by SpliceSound | https://freesound.org/people/SpliceSound/sounds/369854/ |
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
| flicker.mp3 | fluorescent light flickering 1.wav by TemperMode | https://freesound.org/people/TemperMode/sounds/484157/ |
| flicker_on.mp3 | Fluorescent Light Flicker On by Qvantor | https://freesound.org/people/Qvantor/sounds/881763/ |
| fluorescent_hum.mp3 | fluorescent light turn on hum buzz various.flac by kyles | https://freesound.org/people/kyles/sounds/637546/ |
| metal_bang.mp3 | Metal Banging.WAV by jewelconnor | https://freesound.org/people/jewelconnor/sounds/533750/ |
| door_bang.mp3 | door metal knock heavy bang from other side.flac by kyles | https://freesound.org/people/kyles/sounds/637480/ |
| gate_hit.mp3 | hit - metallic - metal gate.wav by Anthousai | https://freesound.org/people/Anthousai/sounds/406557/ |
| bang_echo.mp3 | Metal_bang_echo.wav by Jamitch2 | https://freesound.org/people/Jamitch2/sounds/344710/ |
| power_cut.mp3 | power cut by ninjatrappeur | https://freesound.org/people/ninjatrappeur/sounds/400194/ |
| power_down.mp3 | Cutting Power by swag1773 | https://freesound.org/people/swag1773/sounds/636578/ |
| switch_click.mp3 | On-Off Light Switch.mp3 by binxa | https://freesound.org/people/binxa/sounds/595832/ |
| monster_growl.mp3 | Hybrid Monster Growl by john129pats | https://freesound.org/people/john129pats/sounds/146558/ |
| monster_growl2.mp3 | MonsterSynthesizedGrowl_04 by Johnny25225 | https://freesound.org/people/Johnny25225/sounds/718009/ |
| monster_growl3.mp3 | Monster_Growls_Grunts_10 by SignatureSoundsOrg | https://freesound.org/people/SignatureSoundsOrg/sounds/869056/ |
| monster_growl_long.mp3 | Creepy Evil Demon Monster Growl Halloween by Voices_Of_Marz | https://freesound.org/people/Voices_Of_Marz/sounds/444444/ |
| ambience_station.mp3 | subway sub way ambience.wav by pawsound | https://freesound.org/people/pawsound/sounds/154853/ |
| train_arrive.mp3 | Underground Train Station Ambience by florianreichelt | https://freesound.org/people/florianreichelt/sounds/451720/ |
| brake.mp3 | Tram sound_brakes by semenov_nick | https://freesound.org/people/semenov_nick/sounds/385284/ |
| jumpscare.mp3 | Jumpscare 1 by zombyKlr | https://freesound.org/people/zombyKlr/sounds/712416/ |

모든 사운드·텍스처는 실제 파일로 로컬에 포함되어 있으며 출처는 위와 같습니다.
