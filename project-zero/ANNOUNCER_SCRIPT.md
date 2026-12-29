# Project Zero — 아나운서 대본 · 녹음 교체 가이드 (`ANNOUNCER_SCRIPT.md`)

> **v0.7.2부터 아나운서 TTS 음성은 기본 OFF입니다.**
> 화면 자막(`라운드 시작`, `폭탄 설치됨`, `미쳐 날뛰고 있습니다!` 등)과 게임 효과음(SFX)은 항상 켜져 있고, 목소리 파일(`audio/announcer/announcer_XX_*.mp3`)만 재생하지 않습니다.
> 설정 모달의 **아나운서 음성** 토글로 켤 수 있으며(기본 꺼짐), 이 폴더의 10개 파일을 **동준(`@seodongjun4`)님이 직접 녹음한 파일로 이름 그대로 덮어쓰기만 하면** 코드 수정 없이 1:1 교체됩니다.

## 1. 10줄 대본 (파일 · 자막 · 대사)

| # | 파일 (`audio/announcer/`) | 화면 자막 (`subtitle`) | 녹음 대사 (제안) | 재생 시점 | 우선순위 |
|---|---|---|---|---|---|
| 00 | `announcer_00_round_start.mp3` | 라운드 시작 | 라운드 시작. | 라운드 시작 직후 | 60 |
| 01 | `announcer_01_combat_start.mp3` | 전투 시작 | 전투 시작! | 라운드 시작 1.8초 뒤 | 55 |
| 02 | `announcer_02_thirty_seconds.mp3` | 30초 남았습니다 | 30초 남았습니다. | 남은 시간 30초 | 40 |
| 03 | `announcer_03_ten_seconds.mp3` | 10초 남았습니다 | 10초 남았습니다. | 남은 시간 10초 | 45 |
| 04 | `announcer_04_bomb_planted.mp3` | 폭탄 설치됨 | 폭탄이 설치되었습니다. | 스파이크 설치 완료 | 80 |
| 05 | `announcer_05_bomb_defused.mp3` | 폭탄 해체 완료 | 폭탄 해체 완료. | 스파이크 해체 완료 | 85 |
| 06 | `announcer_06_last_standing.mp3` | 마지막 생존자입니다 | 마지막 생존자입니다. | 적 1기 남음 | 70 |
| 07 | `announcer_07_on_fire.mp3` | 미쳐 날뛰고 있습니다! | 미쳐 날뛰고 있습니다! | 3연속 킬 | 75 |
| 08 | `announcer_08_attackers_win.mp3` | 공격팀 승리 | 공격팀 승리. | 라운드 승리(공격) | 50 |
| 09 | `announcer_09_defenders_win.mp3` | 수비팀 승리 | 수비팀 승리. | 라운드 승리(수비) | 50 |

- 자막 문구는 `js/audio.js`의 `ANNOUNCER_CUES`에 들어 있는 값과 같습니다. 대사를 바꿔 녹음해도 화면 자막은 그대로 표시됩니다.
- 현재 들어 있는 10개 파일은 v0.6에서 Pickle TTS(`ko-kr-podcaster-9`)로 만든 **임시 TTS 음성**입니다(기본 OFF라 평소에는 들리지 않음).

## 2. 녹음 파일 규격 (권장)

| 항목 | 권장값 |
|---|---|
| 파일 형식 | MP3 (`.mp3`) — 기존 파일명 그대로 덮어쓰기 |
| 샘플레이트 / 채널 | 44.1 kHz 또는 48 kHz · 모노 또는 스테레오 |
| 비트레이트 | 128~192 kbps |
| 길이 | 1.0 ~ 2.3초 (자막 유지 시간은 `max(1.8초, 길이 + 0.55초)`) |
| 음량 / 피크 | 피크 ≤ −1.5 dBFS, 클리핑 0 — 말소리가 또렷하게 |
| 앞뒤 정리 | 시작 무음 30 ms 이내로 자르기, 끝은 60~80 ms 페이드 아웃 |
| 톤 | 발로란트 한국어 아나운서처럼 짧고 단호하게 · 과장된 AI 억양 금지 |

- **라이엇/발로란트 원본 음성·목소리 클론 금지** — 직접 녹음한 본인(또는 동의받은 성우)의 목소리만 사용합니다.
- 같은 마이크·같은 거리·같은 게인으로 10줄을 한 번에 녹음하면 톤이 일관됩니다.

## 3. 코드 수정 없이 교체하는 방법

1. 위 표의 파일명 그대로 `project-zero/audio/announcer/`에 덮어쓴다.
2. `chojab0/Sync-player` `main`에 커밋·푸시하면 라이브(`https://chojab0.github.io/Sync-player/project-zero/`)에 반영된다.
3. 게임에서 설정 → **아나운서 음성** 토글을 켜면 새 녹음이 재생된다.
   - 토글을 켜는 순간 `audio/announcer/*.mp3` 10개를 그때 불러온다(`AudioEngine.loadAnnouncers()`).
   - 파일이 없거나 디코딩에 실패하면 그 줄은 자막만 표시된다.

## 4. 관련 코드 위치

- `js/audio.js` — `ANNOUNCER_CUES`(파일·자막·우선순위·쿨다운·자막 유지 `hold`), `announce()`, `startCue()`, `setAnnouncerEnabled()`, `loadAnnouncers()`
- `js/config.js` — `ANNOUNCER_DEFAULT_ENABLED = false` (기본값)
- `js/main.js` — 설정 모달의 `아나운서 음성` 토글(`#set-announcer`), `settings.announcer` 저장(`localStorage` `pz_settings_v1`), 자막 콜백 `showSubtitle()`
- 자막과 큐 규칙: 우선순위가 높은 큐만 현재 큐를 인터럽트, 같은 큐 중복 방지, 우선순위 → FIFO 정렬. 음성이 꺼져 있어도 이 큐와 자막은 동일하게 동작합니다.
