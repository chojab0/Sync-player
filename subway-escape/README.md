# 🚇 지하철 탈출 · SUBWAY ESCAPE

Three.js 기반 1인칭 3D 공포 탈출 웹게임. 2000년대 휴대폰 / VHS 바디캠 노이즈 · 크로매틱 애버레이션 · 모션 블러 후처리.

- **플레이 URL**: https://chojab0.github.io/Sync-player/subway-escape/
- **단일 HTML 파일**: `downloads/subway-escape.html` (오프라인 실행 가능)
- **ZIP 패키지**: `downloads/subway-escape.zip`

## 조작법
- `W A S D` 이동 / `Shift` 스프린트(스태미나 소진 시 탈진 — 완전 회복 전까지 달리기 불가, 중간에 멈추면 즉시 회복) / `Space` 점프 / 마우스(포인터 락) 시선 / `E` 자판기 사용 / `Esc` 일시정지
- 모바일(iPhone Safari): 터치 조이스틱 + 드래그 시선 + 점프/달리기/사용 버튼 자동 표시

## 게임 내용
1. **인트로**: 아오바역에 도착한 열차 객차 안에서 문이 열리며 승강장으로 내리는 연출
2. **출구 1~5**: 대합실 곳곳 5개 출구 게이트+계단. 매 판 무작위 3곳에 괴물(수호자) 배치(봉쇄·공격), 나머지 2곳이 진짜 탈출구. 순찰/배회 괴물 5마리 추가
3. **안전구역**: 중앙 역무실/고객안내센터 유리 부스 — 괴물 진입 불가, HUD 배지 표시, 체력 회복
4. **거울**: 화장실 세면대 벽면 `Reflector` 실시간 반사(서쪽 벽, 북서쪽 화장실 입구 X=-21, Z 34~37)
5. **일본 자판기 5대**: 승강장 2 + 대합실 3. `E` 사용 → 동전/캔 떨어지는 소리(덜컹- 툭!) → 10초간 체력·스태미나 최대치/스프린트 속도/회복 1.5배 버프, 60초 쿨타임
6. **무작위 정전**: 다다다다 깜빡임 → 탁 꺼짐 → 손전등으로 버티기 → 서서히 복구
7. **사운드**: 발소리·점프·착지·열차 문·자판기·탈진 숨소리·심장박동 + 무작위 환경음(끼익끼익/쿵쿵쿵/다다다다/갱갱갱) + 형광등/정전음
8. **후처리**: VHS 노이즈(필름 그레인·스캔라인·트래킹·저해상도), 스프린트 소진 시 강한 크로마틱 애버레이션, 화면 회전/이동 속도 비례 모션 블러(방향성 velocity blur + 이전 프레임 트레일 블렌딩)

## 기술 메모
- `index.html` + `js/app.bundle.js` (Three.js r160 + 게임 코드, esbuild IIFE 번들) + `assets/`
- 실패/오프라인 대비: 모든 PBR 텍스처는 고해상도 캔버스 PBR 폴백(노멀·러프니스 포함)을 내장하고, 모든 사운드는 Web Audio API 합성 폴백을 내장 → 핑크/블랙박스·무음 오류 없음
- `file://` 실행(ZIP/단일 HTML): `js/embedded-assets.js`(data URI) 자동 사용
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
