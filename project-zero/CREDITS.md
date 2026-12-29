# Project Zero — Web 빌드 출처와 라이선스 (CREDITS)

> **저작권 안내**: 이 프로젝트의 어떤 음원에도 **라이엇 게임즈 / 발로란트의 원본 음성·효과음·음악은 포함되지 않았습니다.**
> 모든 효과음은 **Freesound**의 **Creative Commons 0 (CC0, 퍼블릭 도메인)** 실제 녹음/제작 음원을 v0.4에서 내려받아(공개 HQ 미리듣기 MP3) `ffmpeg`로 다듬은 것을, 이 웹 빌드에서 **MP3(192 kbps SFX · 160 kbps 아나운서)**로 다시 인코딩해 포함했습니다.
> **로비 OST(v0.7.2~)**: **Aim To Head — `STEALTH`** (YouTube `https://www.youtube.com/watch?v=FxjMwR71RAU`, Aim To Head Official). 제작자 허용 조건(비영리 사용 + YouTube 채널 링크 크레딧)에 따라 출처를 표기하고 사용합니다 — 3장·8장 참고. 아나운서 음성은 v0.6에서 만든 오리지널 생성 TTS이며 v0.7.2부터 **기본 OFF**입니다.

---

## 1. 무기 · 피드백 · 스파이크 효과음 17종 (`audio/sfx_*.mp3`)

원본 작업: `downloads/project-zero-unity/Assets/_Project/Audio/sfx_*.wav`
(44.1 kHz · 16-bit PCM · 모노 → 앞뒤 무음 정리 → 피크 정규화 → 25 Hz 하이패스 → 페이드 인 2~20 ms / 페이드 아웃 40~350 ms)
이 웹 빌드: 동일 원본을 `ffmpeg -c:a libmp3lame -b:a 192k`로 변환. 변환 후 17종 모두 끝 5 ms 피크가 사실상 0(테일 페이드 유지)임을 디코딩 측정으로 확인했습니다.

| 게임 파일 | Freesound 제목 | 작성자 | 라이선스 | 원본 길이 | Freesound URL |
|---|---|---|---|---|---|
| `sfx_gun_vandal.mp3` | An automatic rifle being shot once // punchy sounding | serøutōnin--deprivəd | CC0 1.0 | 0.78 s | https://freesound.org/people/ser%C3%B8ut%C5%8Dnin--depriv%C9%99d/sounds/855654/ |
| `sfx_gun_phantom.mp3` | Silenced Gunshot.wav | morganpurkis | CC0 1.0 | 0.66 s | https://freesound.org/people/morganpurkis/sounds/369781/ |
| `sfx_gun_operator.mp3` | Sniper Shot Echoey | qubodup | CC0 1.0 | 1.55 s | https://freesound.org/people/qubodup/sounds/815476/ |
| `sfx_gun_sheriff.mp3` | 357 Magnum Revolver Gunshot with Tail | Shark_Anthony | CC0 1.0 | 2.78 s | https://freesound.org/people/Shark_Anthony/sounds/683175/ |
| `sfx_gun_classic.mp3` | 9mm pistol shot | michorvath | CC0 1.0 | 1.66 s (1.20 s로 정리) | https://freesound.org/people/michorvath/sounds/427592/ |
| `sfx_knife_swing.mp3` | Small Knife Whoosh.wav | Shamewap | CC0 1.0 | 1.32 s (0.70 s로 정리) | https://freesound.org/people/Shamewap/sounds/389690/ |
| `sfx_reload.mp3` | AK-47 Assault Rifle being unloaded and reloaded | serøutōnin--deprivəd | CC0 1.0 | 1.57 s | https://freesound.org/people/ser%C3%B8ut%C5%8Dnin--depriv%C9%99d/sounds/674742/ |
| `sfx_dryfire.mp3` | A rifle being dry fired once | serøutōnin--deprivəd | CC0 1.0 | 0.52 s | https://freesound.org/people/ser%C3%B8ut%C5%8Dnin--depriv%C9%99d/sounds/725402/ |
| `sfx_footstep.mp3` | concrete footstep 1 | Yoyodaman234 | CC0 1.0 | 0.53 s | https://freesound.org/people/Yoyodaman234/sounds/166509/ |
| `sfx_land.mp3` | Human Impact on Ground | alegemaate | CC0 1.0 | 0.80 s | https://freesound.org/people/alegemaate/sounds/364690/ |
| `sfx_spike_explode.mp3` | BOOMING PUNCHY EXPLOSION - close, big SCHOEPS MK41.wav | misosound | CC0 1.0 | 2.99 s (2.83 s로 정리) | https://freesound.org/people/misosound/sounds/251759/ |
| `sfx_hitmarker.mp3` | Metal tick 1 | kubawolanin | CC0 1.0 | 0.15 s | https://freesound.org/people/kubawolanin/sounds/185611/ |
| `sfx_headshot.mp3` | Click Metal Ting | GameAudio | CC0 1.0 | 0.50 s | https://freesound.org/people/GameAudio/sounds/220179/ |
| `sfx_kill.mp3` | Triple_Ping_Notification_Sound_Mobile_Optimized | PiesHelpfulOven | CC0 1.0 | 0.97 s | https://freesound.org/people/PiesHelpfulOven/sounds/842513/ |
| `sfx_spike_beep.mp3` | Setting Electronic Timer 1 Beep | Rudmer_Rotteveel | CC0 1.0 | 0.21 s (0.15 s로 정리) | https://freesound.org/people/Rudmer_Rotteveel/sounds/536422/ |
| `sfx_spike_plant.mp3` | Digital Notification Blips | Qvantor | CC0 1.0 | 0.77 s | https://freesound.org/people/Qvantor/sounds/879788/ |
| `sfx_spike_defuse.mp3` | XP Gain | Qvantor | CC0 1.0 | 1.37 s | https://freesound.org/people/Qvantor/sounds/878620/ |

정직한 구분:
- 총·리볼버·소음기·저격총·권총·장전·공이치기·발소리·착지·폭발·칼 휘두름·금속 타격음은 **실제 화기/사물 녹음**(또는 실제 녹음을 가공한 제작자 설명이 붙은 음원)입니다.
- `sfx_kill`, `sfx_spike_plant`, `sfx_spike_defuse`, `sfx_spike_beep`는 Freesound에서 만든 **디자인된 알림/전자음**(합성·가공된 CC0)입니다. `sfx_kill`은 3음 상승(980 → 1180 → 1560 Hz) 핑입니다.
- CC0는 저작자 표시가 필수는 아니지만, 출처를 투명하게 남기기 위해 기록합니다.

---

## 2. 한국어 아나운서 10줄 (`audio/announcer/announcer_XX_*.mp3`)

- **오리지널 생성 음성**: v0.4에서 Pickle `speech` TTS(한국어 남성 `ko-kr-assistant-5`)로 생성, 70 Hz 하이패스 · 210 Hz / 3.3 kHz EQ · 경량 컴프레서 · 피크 -3 dBFS · 페이드 아웃 80 ms 처리.
- 이 웹 빌드: 160 kbps MP3로 변환. 10줄 모두 끝 5 ms 피크 ≈ 0 확인.
- **라이엇/발로란트 원본 음성 아님.** 파일만 교체하면 실제 성우 녹음으로 바꿔 끼울 수 있습니다(`js/audio.js`의 `ANNOUNCER_CUES` 순서 유지).
- **v0.7.2부터 기본 OFF**: 이 TTS 음성은 기본으로 재생되지 않고 화면 자막만 표시됩니다(설정 모달 `아나운서 음성` 토글, 기본 꺼짐). 파일과 `ANNOUNCER_CUES` 슬롯은 실제 녹음으로 1:1 교체할 수 있도록 그대로 보존합니다 — 대본·규격·교체 방법은 `ANNOUNCER_SCRIPT.md`.

| 인덱스 | 파일 | 자막 | 대사 |
|---|---|---|---|
| 0 | `announcer_00_round_start.mp3` | 라운드 시작 | 라운드 시작. |
| 1 | `announcer_01_combat_start.mp3` | 전투 시작 | 전투 시작. |
| 2 | `announcer_02_thirty_seconds.mp3` | 30초 남았습니다 | 30초 남았습니다. |
| 3 | `announcer_03_ten_seconds.mp3` | 10초 남았습니다 | 10초 남았습니다. |
| 4 | `announcer_04_bomb_planted.mp3` | 폭탄 설치됨 | 폭탄이 설치되었습니다. |
| 5 | `announcer_05_bomb_defused.mp3` | 폭탄 해체 완료 | 폭탄 해체 완료. |
| 6 | `announcer_06_last_standing.mp3` | 마지막 생존자입니다 | 마지막 생존자입니다. |
| 7 | `announcer_07_on_fire.mp3` | **미쳐 날뛰고 있습니다!** | 미쳐 날뛰고 있습니다. |
| 8 | `announcer_08_attackers_win.mp3` | 공격팀 승리 | 공격팀 승리. |
| 9 | `announcer_09_defenders_win.mp3` | 수비팀 승리 | 수비팀 승리. |

---

## 3. 로비 OST (`audio/bgm_lobby.mp3`) — **Aim To Head — `STEALTH`** (v0.7.2~)

- **곡**: **Aim To Head — `STEALTH`** (Dark Cyberpunk / EBM / Industrial Type Beat)
- **출처**: Aim To Head Official, YouTube https://www.youtube.com/watch?v=FxjMwR71RAU (2021-06-05 공개, 원곡 4:02)
- **무료 MP3**: 영상 설명의 Google Drive 링크(https://drive.google.com/file/d/1DWj-k1tA8tDq4d83Y37aSSM3Kr47oQ_j/view?usp=drivesdk)에서 내려받은 320 kbps · 44.1 kHz 스테레오 원본 (9,711,351 bytes · MD5 `626e86b1eb94588793906890c596ab83`).
- **사용 조건(영상 설명 FAQ)**: "You are completely free to use this beat for any purpose … the only thing we ask you back is to link our YouTube channel." · YouTube 수익화 가능(크레딧 표기) · YouTube 밖 **비영리 사용 가능(크레딧 표기)** · 보컬을 입혀 재배포하거나 자신의 창작물로 재업로드하는 것은 불가. → 이 프로토타입은 **비영리 사용 + 출처(YouTube 채널) 링크 크레딧 표기**로 사용하며, 곡을 재판매·재배포하지 않습니다.
- **편집**: 원본 0.80s~115.55s 구간(인트로 18.3초 → 드롭 1 → 브레이크 → 드롭 2 끝, 약 100 BPM)을 잘라 **114.75초**로 편집. 앞 0.6초 페이드 인 · 끝 0.8초 페이드 아웃, 48 kHz 스테레오 리샘플(`aresample=soxr`).
- **음량**: `ffmpeg loudnorm` 선형 정규화 → **−15.0 LUFS** (디코딩 후 MP3 측정 −15.3 LUFS · LRA 7.4 LU) · **True Peak −3.0 dBFS** · 샘플 피크 −3.53 dBFS · 클리핑 0 (목표: −16~−14 LUFS · 피크 ≤ −1.0 dBFS).
- **인코딩**: `libmp3lame 128 kbps · 48 kHz 스테레오 · 114.75초 · 1,837,548 bytes` · MD5 `18514c4add1cfc160fdd34c540251288`. ID3: title `STEALTH` / artist `Aim To Head` / comment에 출처 링크.
- 재생: `AudioBufferSourceNode.loop = true`, 로비 진입 시 1.8초 페이드 인 / `시작` 시 0.45초 페이드 아웃.
- **라이엇/발로란트 음악 아님.** v0.6에서 쓰던 자체 합성 68.6초 루프는 v0.7.2에서 교체되어 더 이상 포함되지 않습니다.

---

## 4. 텍스처 · 3D 모델 · 폰트

- **PBR 텍스처 8종** (`textures/tex_*_albedo.png`, `*_normal.png`): v0.4에서 numpy + Pillow로 이 프로젝트용으로 직접 절차적으로 생성한 오리지널 1024×1024 타일러블 알베도/노멀 맵(샌드스톤 타일 바닥, 석회 플라스터 벽, 브러시드 다크 메탈, 목재 크레이트). 이 웹 빌드에서 그대로 사용.
- **OBJ 모델 30종** (`models/*.obj`): v0.4에서 Python으로 생성한 오리지널 절차적 메쉬. 웹 빌드에서 `js/utils.js`의 자체 경량 OBJ 파서로 로드해 다음에 재사용합니다.
  - 무기 6종 몸체/트림과 손: `rifle_vandal_*`, `rifle_phantom_*`, `sniper_operator_*`, `pistol_classic_*`, `revolver_sheriff_*`, `knife_*`, `hand_knife`, `hand_rifle_left/right`, `hand_pistol`
  - 타깃 봇: `dummy_head`, `dummy_visor`, `dummy_torso`, `dummy_arm`, `dummy_leg`
  - 맵 소품: `crate_beveled`, `cover_angled`, `arch_4m`, `truss_6m`, `booth_counter`, `stair_2m`, `signboard_frame`, `spike_case`, `spike_core` (일부는 예비 에셋으로 포함)
- **폰트**: `Pretendard` (SIL OFL 1.1, `fonts/Pretendard-LICENSE.txt`) / `Barlow Condensed` (SIL OFL 1.1, `fonts/BarlowCondensed-OFL.txt`). v0.4의 TTF를 그대로 내장해 오프라인·네트워크 없이 동일하게 표시됩니다.
- **3D 엔진**: Three.js r160 (`vendor/three.module.min.js`, MIT License, Copyright 2010-2023 Three.js Authors). 웹 빌드에서 새로 내려받아 로컬에 포함했습니다.
- **UI·3D 월드·효과 코드**: 이번 웹 빌드에서 새로 작성한 오리지널 코드.

---

## 5. 저작권 요약

| 구분 | 포함 여부 |
|---|---|
| 라이엇 게임즈 / 발로란트 원본 효과음·아나운서·음악 | **미포함 (0건)** |
| 라이엇 게임즈 아트·모델·UI 이미지 | **미포함** (UI는 CSS/HTML로 새로 작성) |
| Freesound CC0 효과음 17종 | 포함 (MP3 변환) |
| 오리지널 생성 아나운서 10줄(v0.7.2~ 기본 OFF) · Aim To Head `STEALTH` 로비 OST 1곡(비영리·크레딧) | 포함 |
| Pretendard · Barlow Condensed | 포함 (SIL OFL 1.1, 라이선스 원문 동봉) |
| Three.js | 포함 (MIT) |
| 절차적 텍스처 8종 · OBJ 메쉬 30종 | 포함 (v0.4 오리지널 생성물 재사용) |

---

## 6. v0.6 오디오·모델 교체 내역 (라이엇 원본 0건)

> v0.6에서 로비 OST·아나운서 10줄·총성 5종·발소리 4종을 새로 제작/교체했고, 무기 6종 뷰모델을 새로 생성했습니다. **라이엇 게임즈/발로란트의 어떤 원본 음원·아트도 추출·사용하지 않았습니다.** 레퍼런스 이미지(`downloads/vgun/sheet2~4.jpg`)는 분위기·구도 참고용으로만 보고 손으로 새로 작성했습니다.

### 6.1 로비 OST `audio/bgm_lobby.mp3` (전면 교체)
- 이 프로젝트를 위해 **numpy DSP로 처음부터 직접 합성**한 오리지널 트랙(샘플·루프 소재 0). 112 BPM, 32마디, 약 68.57초, 스테레오 44.1 kHz → MP3 160 kbps.
- 구성: 깊은 서브 베이스 펄스, 타이트한 킥/스네어/하이햇/퍼커션 틱, 절제된 신스 플럭 모티프(핑퐁 딜레이), 패드, 라이저. A/B/C/브레이크다운/E 섹션.
- **심리스 루프**: 마지막 꼬리를 시작 구간에 접어 넣고, 끝 150ms 코사인 + 30ms² 램프 페이드 → 끝 5ms 피크 ≈ 0.0006.

### 6.2 아나운서 10줄 (`audio/announcer/announcer_XX_*.mp3`) — 재합성 + 전술 마스터링
- **오리지널 생성 음성**: Pickle `speech` TTS 한국어 남성 `ko-kr-podcaster-9`로 10줄을 **감정/에너지/느낌표를 살려 다시 생성**(예: `전투 시작!`, `폭탄이 설치되었습니다!`, `미쳐 날뛰고 있습니다!!`, `30초 남았습니다!`).
- 마스터 체인(`ffmpeg`): 앞뒤 무음 트림 → 피치 -10%(중저음) → 하이패스 65Hz → EQ 170Hz +2.5 / 450Hz -1.2 / 2.7kHz +4.5 / 4.2kHz +2 → 컴프레서(th -20dB, ratio 5) → 얇은 공간감 `aecho` 3탭 → 리미터 → 피크 -1.6dB 정규화 → 끝 페이드아웃. 재생 길이 1.02~1.70초, 끝 5ms 피크 ≤ 0.00024.
- **한계(정직)**: 감정·에너지 강조는 텍스트/억양 수준이며 성우급 연기·입 모양 더빙은 아닙니다. 파일명·`ANNOUNCER_CUES` 순서만 유지하면 실제 성우 녹음으로 교체 가능합니다.
- **라이엇/발로란트 원본 음성 아님** — 발로란트 아나운서 음원·목소리 클론을 사용하지 않았습니다.

### 6.3 총성 5종 (`audio/sfx_gun_*.mp3`) — CC0 실녹음 재료 + 합성 레이어링
| 파일 | 주 재료 (Freesound, 전부 CC0 1.0) | 추가 레이어/처리 |
|---|---|---|
| `sfx_gun_vandal.mp3` | **865984** `db465` — ak74m_fire | 100~180Hz 펀치 합성, 2~5kHz 크랙, 실내 테일, 컴프레서 |
| `sfx_gun_phantom.mp3` | **369781** morganpurkis — Silenced Gunshot | 펀치·크랙 레이어, EQ/컴프레서 |
| `sfx_gun_operator.mp3` | **514228** SuperPhat — Sniper Rifle | 서브 펀치, 크랙, 긴 실내 테일, 컴프레서 |
| `sfx_gun_sheriff.mp3` | **683175** Shark_Anthony — 357 Magnum Revolver Gunshot with Tail | 펀치·크랙, 컴프레서 |
| `sfx_gun_classic.mp3` | **344142** Brokenphono — Gunshot_002 | 펀치·크랙, 짧은 테일, 컴프레서 |
- 모두 피크 -1.3~-2.2dB, 끝 5ms 페이드아웃(피크 ≤ 0.00002).

### 6.4 발소리 4종 (`audio/sfx_footstep_01..04.mp3`) — CC0 실녹음
- 원본: Freesound **712084** (areniporgen, "Steps on concrete, indoor", CC0 1.0)의 한 녹음에서 서로 다른 4걸음을 잘라 사용(2.50s / 3.55s / 11.20s / 14.53s).
- 처리: 하이패스 85Hz, 120Hz -2.5 / 260Hz +1.5 / 2.5kHz +5 / 4.5kHz +3.5, 컴프레서, 앞뒤 페이드. 길이 0.28~0.29초, 끝 5ms 피크 ≤ 0.00004.
- 게임에서는 4클립 중 직전 클립을 제외한 랜덤 선택 + `playbackRate 0.94~1.06` + 속도/볼륨 변화로 반복감을 줄였고, 시점 모델 `bobPhase` 최저점에서만 재생합니다.

### 6.5 무기 뷰모델 6종 (`models/v6_*_{body,trim}.obj`) — 자체 생성 오리지널
- Python으로 작성한 슈퍼타원체 라운드박스·회전체(lathe)·구 메쉬 생성기로 **이 프로젝트용으로 새로 생성**한 오리지널 OBJ 10개(v0.5 레이아웃·치수에서 전면 재설계).
- v0.4/v0.5의 기존 모델(`hand_knife`, 맵 소품 등)은 일부 유지. 맵 텍스처 8종은 v0.4 오리지널 절차적 텍스처 그대로 사용.
- 텍스처·모델 어떤 것도 라이엇 에셋을 추출/복제하지 않았습니다.

### 6.6 v0.6 라이선스 요약
| 구분 | 포함 여부 |
|---|---|
| 라이엇 게임즈 / 발로란트 원본 음원·아나운서·음악 | **미포함 (0건)** |
| Freesound CC0 음원 (기존 17종 + 신규/교체 712084·865984·514228·344142) | 포함 (가공·MP3) |
| 자체 생성 아나운서 재합성 10줄 · 자체 합성 BGM 1곡 | 포함 |
| 자체 절차 생성 OBJ v6 10종 · v0.4 텍스처/OBJ 재사용분 | 포함 |

---

## 7. v0.7.0 GLB 총기 모델 · 로더 (라이엇 원본 0건)

### 7.1 3D 총기 모델 7종 (`models/glb/*.glb`) — Quaternius, CC0 1.0 Universal (Public Domain)
- 출처: **Quaternius** (https://quaternius.com, `q-guns50-*` 배포분) — **CC0 1.0 Universal (Public Domain Dedication)**. 저작자 표시 의무는 없으나 출처를 투명하게 남깁니다.
- 원본 다운로드: `downloads/pz_guns_preview/selected_glb/`의 7개 파일을 이름만 바꿔 `project-zero/models/glb/`에 그대로 복사했습니다(기하 수정 없음).

| 게임 파일 | 원본 파일 | 게임 내 무기 | 비고 |
|---|---|---|---|
| `vandal.glb` | `q-guns50-assaultrifle-2.glb` | Vandal (소총) | 1.30K tris · 5 머티리얼 |
| `phantom.glb` | `q-guns50-assaultrifle2-1.glb` | Phantom (소총) | 1.93K tris |
| `phantom_silencer.glb` | `q-guns50-silencer-long.glb` | Phantom 소음기 | 총구에 동축 장착(rel 0.60) |
| `operator.glb` | `q-guns50-sniperrifle-3.glb` | Operator (저격소총, 스코프 포함) | 1.72K tris |
| `classic.glb` | `q-guns50-pistol-3.glb` | Classic (권총) | 1.44K tris |
| `sheriff.glb` | `q-guns50-revolver-3.glb` | Sheriff (리볼버) | 1.44K tris |
| `knife.glb` | `q-guns50-bayonet-2.glb` | Knife (총검) | 368 tris |

- v0.7.0 런타임에서는 **GLB 6종이 실제로 로드·렌더링**되며, 기존 v0.6 자체 생성 OBJ(`models/v6_*`)는 GLB 로드 실패 시 폴백으로만 남아 있습니다.
- GLB의 원본 머티리얼(단색 baseColor)은 무시하고, 런타임에 이 프로젝트용 무광 투톤 PBR 팔레트(`js/weapons.js` `_buildGlbPalette`)로 재질을 매핑했습니다(다크 거메탈 `#1B222B~#2A3440` / 새틴 스틸 / 무광 블랙 폴리머 / 스코프 글래스).

### 7.2 GLTF 로더 (`vendor/GLTFLoader.js`, `vendor/BufferGeometryUtils.js`)
- three.js r160 예제 모듈(`https://unpkg.com/three@0.160.0/examples/jsm/loaders/GLTFLoader.js`, `.../utils/BufferGeometryUtils.js`)을 내려받아 import 경로만 로컬(`./three.module.min.js`)로 바꿔 벤더링했습니다. **MIT License, Copyright 2010-2023 Three.js Authors** — `vendor/THREE-LICENSE.txt` 적용. 외부 CDN 요청 없음.

### 7.3 인트로 서브베이스 붐 `audio/sfx_intro_sub.mp3` — 자체 합성 오리지널
- numpy DSP로 이 프로젝트를 위해 새로 합성(샘플·기존 음원 0): 48 kHz 모노 2.40초(MP3 링잉 방지용 0.06초 무음 패드 포함 2.46초), 55→42→34 Hz 사인+트라이앵글 서브 글라이드, 2차 하모닉, 95 Hz 로우패스 노이즈 에어, 저역 리버브 테일(합성 IR 컨볼루션), 피크 −3.26 dBFS · 클리핑 0 · 끝 30ms 피크 0.000. `ffmpeg libmp3lame 192 kbps`.
- **라이엇/발로란트 원본 음원 아님.**

### 7.4 v0.7.0 라이선스 요약
| 구분 | 포함 여부 |
|---|---|
| 라이엇 게임즈 / 발로란트 원본 음원·아트·모델 | **미포함 (0건)** |
| Quaternius CC0 1.0 GLB 총기 7종 | 포함 (원본 그대로 복사, 재질만 런타임 매핑) |
| three.js r160 + GLTFLoader/BufferGeometryUtils | 포함 (MIT) |
| 자체 합성 `sfx_intro_sub.mp3` | 포함 (오리지널) |
| 레퍼런스 이미지(`downloads/vcheck/sheet.jpg`, 사용자 피드백 캡처) | 분위기·구도 참고용으로만 보고 CSS/HTML로 새로 작성 |

---

## 8. v0.7.2 로비 OST 교체 · 아나운서 기본 OFF (라이엇 원본 0건)

### 8.1 로비 OST `audio/bgm_lobby.mp3` — **Aim To Head — `STEALTH`**
- v0.6의 자체 합성 로비 BGM(112 BPM · 68.6초)을 **실제 프로듀서 곡으로 교체**했습니다: **Aim To Head — `STEALTH`** · YouTube https://www.youtube.com/watch?v=FxjMwR71RAU (Aim To Head Official, 2021-06-05).
- 출처·라이선스 조건·편집 구간·음량·인코딩 수치는 3장에 기재했습니다. 요약: 비영리 사용 + YouTube 채널 링크 크레딧 표기 조건으로 사용, 원곡 무료 MP3(Google Drive)에서 0.80~115.55초 구간을 잘라 114.75초 · 48 kHz 스테레오 · 128 kbps MP3 · −15.3 LUFS · True Peak −3.0 dBFS.
- **라이엇 게임즈 / 발로란트 음악이 아닙니다.**

### 8.2 아나운서 음성 — 기본 OFF (슬롯 보존)
- v0.6에서 재합성한 TTS 아나운서 10줄(`audio/announcer/announcer_XX_*.mp3`)은 **기본 재생하지 않습니다** (`ANNOUNCER_DEFAULT_ENABLED = false`).
- 화면 자막(`라운드 시작`, `전투 시작`, `폭탄 설치됨`, `미쳐 날뛰고 있습니다!` 등)과 효과음(SFX)은 그대로 동작합니다. 음성을 꺼도 우선순위 큐·쿨다운·자막 유지 시간은 동일하게 동작합니다.
- 설정 모달의 `아나운서 음성` 토글(기본 꺼짐)을 켜면 그때 `audio/announcer/*.mp3` 10개를 불러와 재생합니다.
- 파일명·`ANNOUNCER_CUES` 슬롯은 **동준(`@seodongjun4`)님이 직접 녹음한 실제 음성으로 1:1 교체**할 수 있도록 보존합니다(`ANNOUNCER_SCRIPT.md`).

### 8.3 v0.7.2 라이선스 요약
| 구분 | 포함 여부 |
|---|---|
| 라이엇 게임즈 / 발로란트 원본 음원·아트·모델 | **미포함 (0건)** |
| Aim To Head — `STEALTH` (로비 OST, 비영리·크레딧 표기) | 포함 (114.75초 구간 편집 · 128 kbps MP3) |
| 오리지널 생성 TTS 아나운서 10줄 | 파일 보존 · **기본 OFF** (자막만 재생) |
| Freesound CC0 SFX · Quaternius CC0 GLB · three.js MIT · OFL 폰트 | 포함 (기존과 동일) |

