# SYNC 앱 (Android · iOS)

웹앱(`../index.html`)을 [Capacitor](https://capacitorjs.com) 로 감싸 휴대폰 설치 앱으로 만든다.
웹 배포(Vercel · GitHub Pages)는 저장소 루트를 그대로 쓰고, 앱만 이 폴더를 쓴다.

| | |
|---|---|
| 앱 이름 | `Sync` |
| 앱 ID | `com.syncplayer.app` |
| 웹 자산 | 루트의 `index.html` · `manifest.json` · `sw.js` · `icon-*.png` → `www/` 로 복사 (오프라인 폴백용) |
| 앱이 여는 곳 | **`https://sync-player-olive.vercel.app`** (`server.url`) — 웹/UI 수정은 재설치 없이 자동 반영 |
| 자동 빌드 | `.github/workflows/build-apps.yml` (main 푸시마다 APK · IPA) |

## 원격 자동 업데이트 (12/02)

`capacitor.config.json` 의 `server.url` 이 Vercel 배포본을 가리킨다. 앱을 켜면 항상 최신 웹을 불러오므로
**웹·UI 를 고칠 때는 `.ipa`/`.apk` 를 다시 받을 필요가 없다.** 껍데기(네이티브 코드)를 고쳤을 때만 다시 빌드한다.

- `server.errorPath: "index.html"` — 인터넷이 없거나 Vercel 이 안 뜨면 앱에 들어 있는 `www/` 사본을 연다.
- `server.allowNavigation` — Vercel · GitHub Pages 는 웹뷰 안에서, 그 밖의 링크는 기본 브라우저로.
- Capacitor 는 원격 문서에도 브리지를 주입한다(iOS `WKUserScript(documentStart)`, Android `addDocumentStartJavaScript(원격 출처)`).
  → `html.is-native` · `@capacitor/haptics` · 안전 영역 주입이 원격 모드에서도 그대로 동작한다(Android WebView 86 미만은 제외).
- 출처가 `capacitor://localhost` → `https://…vercel.app` 로 바뀌므로 **앱 안의 `localStorage`(닉네임·설정·저장 목록)는 한 번 새로 시작**한다.

## iOS 네이티브 껍데기 (`ios/App/App/AppDelegate.swift`)

- `SafeAreaInjector` — 실제 `safeAreaInsets` 를 `--safe-top/…` 로 넣는다.
- `SyncChrome` — iOS 26 순정 Liquid Glass **UITabBar**(홈 · 내 재생목록 · 설정, SF Symbols)를 웹뷰 위에 얹고
  `UIGlassEffect` **미니 플레이어**를 탭바 위에 띄운다. 탭/미니 조작은 `window.nativeSwitchTab` 등 JS 로 넘긴다.
  네이티브 탭바가 뜨면 웹의 CSS 탭바는 숨고(`html.native-tabbar`), 아래 여백만 `--nt-inset` 로 맞춘다.
- `SyncHaptics` — `nativeHaptic` 메시지로 `UIImpactFeedbackGenerator` / `UISelectionFeedbackGenerator` 를 울린다(웹보다 우선).
- `SyncAudio` — `AVAudioSession.playback` + `MPNowPlayingInfoCenter` + 리모트 커맨드(재생/일시정지/이전/다음).
  화면을 꺼도 소리가 이어지고, 잠금화면·제어센터에 곡이 뜬다.

## 자동 빌드 결과물

- **Android** `Sync-player.apk` — 디버그 서명이라 그대로 설치된다.
- **iOS** `Sync-player.ipa` — 서명 없는 빌드다. SideStore 에서 본인 Apple ID 로 서명해 설치한다.
- 두 파일 모두 Actions 아티팩트와 Releases 의 `app-latest` 에 올라간다.
  (CI 의 `Publish download links` 잡이 git 저장소 없이 `gh release` 를 불러 실패하면, 아티팩트를 받아
   `gh release upload app-latest Sync-player.apk Sync-player.ipa --clobber` 로 직접 올린다.)

## 손으로 빌드할 때

```bash
cd app
npm install
npm run web:copy          # 루트 웹 파일 → www/
npx cap sync android      # 또는 ios (macOS + CocoaPods 필요)
cd android && ./gradlew assembleDebug
```

## 손댄 곳

- `index.html` — `haptic()` 이 앱 안에서는 `nativeHaptic`(Swift) → `@capacitor/haptics` 순서로 부른다(웹은 기존 그대로).
  앱에서는 서비스 워커를 등록하지 않는다(옛 화면이 캐시에 붙잡히지 않게).
- `ios/App/App/Info.plist` — `UIBackgroundModes: audio` (화면을 꺼도 재생 유지).
  `scripts/patch-ios-plist.mjs` 가 `cap sync` 뒤에 다시 확인한다.
- 아이콘·스플래시 — `assets/` 의 그림에서 `capacitor-assets` 가 만든다.
  `scripts/make-assets.py` 로 루트 `icon-512.png` 에서 다시 뽑을 수 있다.
