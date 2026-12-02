# ci/ — 자동 빌드 워크플로우 (한 번 옮겨야 켜진다)

`build-apps.yml` 은 GitHub Actions 워크플로우다. main 에 푸시할 때마다
안드로이드 `Sync-player.apk` 와 아이폰 `Sync-player.ipa` 를 만들어
Actions 아티팩트와 Releases(`app-latest`)에 올린다.

> **왜 여기 있나** — Pickle 의 GitHub 앱에는 `.github/workflows/` 파일을 쓸 수 있는
> `workflows` 권한이 없어서, 자동으로 그 자리에 올리지 못했다. 한 번만 옮겨 두면 된다.

## 켜는 방법 (둘 중 하나)

**① GitHub 웹에서 옮기기 (가장 쉬움)**
1. https://github.com/chojab0/Sync-player/blob/main/ci/build-apps.yml 열기
2. 오른쪽 위 연필(Edit) → 파일 이름 칸의 `ci/build-apps.yml` 을 `.github/workflows/build-apps.yml` 로 바꾸기
3. Commit changes

**② Pickle 에 Workflows 권한 주기**
- GitHub → Settings → Applications → Pickle → Configure 에서 Workflows 권한을 켜고 승인하면,
  이후에는 푸시만으로 올릴 수 있다.

옮기고 나면 이 폴더는 지워도 된다 (`ci/README.md`, `ci/build-apps.yml`).

## 결과물 받는 곳

- Actions → Build Sync apps → 실행 → 아래 Artifacts
  - `Sync-player-android-apk` (안드로이드, 그대로 설치)
  - `Sync-player-ios-ipa` (아이폰, SideStore 로 서명해서 설치)
- Releases → `app-latest` 에서는 로그인 없이 바로 받을 수 있다.
