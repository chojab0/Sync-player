# SYNC 앱 (Android · iOS)

웹앱(`../index.html`)을 [Capacitor](https://capacitorjs.com) 로 감싸 휴대폰 설치 앱으로 만든다.
웹 배포(Vercel · GitHub Pages)는 저장소 루트를 그대로 쓰고, 앱만 이 폴더를 쓴다.

| | |
|---|---|
| 앱 이름 | `Sync` |
| 앱 ID | `com.syncplayer.app` |
| 웹 자산 | 루트의 `index.html` · `manifest.json` · `sw.js` · `icon-*.png` → `www/` 로 복사 |
| 자동 빌드 | `.github/workflows/build-apps.yml` (main 푸시마다 APK · IPA) |

## 자동 빌드 결과물

- **Android** `Sync-player.apk` — 디버그 서명이라 그대로 설치된다.
- **iOS** `Sync-player.ipa` — 서명 없는 빌드다. SideStore 에서 본인 Apple ID 로 서명해 설치한다.
- 두 파일 모두 Actions 아티팩트와 Releases 의 `app-latest` 에 올라간다.

## 손으로 빌드할 때

```bash
cd app
npm install
npm run web:copy          # 루트 웹 파일 → www/
npx cap sync android      # 또는 ios (macOS + CocoaPods 필요)
cd android && ./gradlew assembleDebug
```

## 손댄 곳

- `index.html` — `haptic()` 이 앱 안에서는 `@capacitor/haptics` 를 부른다(웹은 기존 그대로).
  앱에서는 서비스 워커를 등록하지 않는다(옛 화면이 캐시에 붙잡히지 않게).
- `ios/App/App/Info.plist` — `UIBackgroundModes: audio` (화면을 꺼도 재생 유지).
  `scripts/patch-ios-plist.mjs` 가 `cap sync` 뒤에 다시 확인한다.
- 아이콘·스플래시 — `assets/` 의 그림에서 `capacitor-assets` 가 만든다.
  `scripts/make-assets.py` 로 루트 `icon-512.png` 에서 다시 뽑을 수 있다.
