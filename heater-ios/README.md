# 포켓 손난로 (PocketHeater)

아이폰을 진짜로 따뜻하게 만드는 네이티브 발열 앱. 웹 버전(`../heater/`)이 iOS Safari의 전력 제한에 걸려 잘 안 뜨거웠던 걸,
SwiftUI + Metal + Accelerate + AVAudioEngine 으로 다시 만든 SideStore용 서명 없는 `.ipa`입니다.

- Bundle ID: `com.chojab.pocketheater`
- 표시 이름: **포켓 손난로**
- 최소 버전: iOS 18.0 · arm64 (iPhone 전용)
- 외부 의존성 없음. XcodeGen(`project.yml`) + SwiftUI / Metal / AVFoundation / Accelerate만 사용

## 기능

- **4단계 발열**
  - `약하게` — CPU 코어 일부만 가볍게 (`sin/cos/log/exp` 루프)
  - `보통` — CPU 절반 + 가벼운 Metal compute (GPU 4096스레드 × 128회 × 1패스)
  - `최대` — 전체 CPU 코어 + 연속 Metal compute (GPU 8192스레드 × 512회 × 2패스)
  - `극한` — ⚠️ 확인 창 후 시작. 전체 CPU ×2 스레드(메모리 대역폭 스트리밍 + Double 삼각함수/`fma` + SIMD4 NEON FMA + Accelerate `cblas_sgemm` 행렬곱) + 무거운 Metal compute(8192 × 2048 × 4패스, 삼각함수/FMA) + 무음 `AVAudioEngine` DSP 6보이스
- **하드웨어 가열 토글** (발열 중에만 켜지고, 끄면 바로 원복)
  - `화면 밝기 최대` — 켜기 전 밝기를 기억해 뒀다가 정지/백그라운드 시 복원
  - `플래시(손전등)` — 후면 LED 최대 밝기 (`setTorchModeOn(level: maxAvailableTorchLevel)`)
  - `카메라 ISP 가열` — 숨은 `AVCaptureSession`(4K 우선, 60fps 가능하면 60fps) + `AVCaptureVideoDataOutput`으로 ISP 파이프라인을 계속 돌림. 화면 표시 없음. 첫 사용 시 카메라 권한 1회 필요
  - `화면 꺼짐 방지` — 발열 중 `isIdleTimerDisabled = true` (기본 켜짐)
- **실시간 대시보드**: 발열 상태 배지(정상 / 따뜻함 / 뜨거움 / 과열 주의), 배터리 %·충전 상태, 경과 타이머(`MM:SS`), 활성 워크로드(CPU 스레드 수 · GPU · DSP)
- **안전장치**: 정지 · 앱이 백그라운드로 갈 때 · `thermalState == .critical`(과열 위험)일 때 모든 발열원을 끄고 밝기/손전등/카메라를 원복. `과열(위험) 시 자동 정지` 스위치가 기본 켜짐
- 화면 안내 문구: "장시간 피부에 직접 대지 말고, 충전 중엔 특히 주의해. 뜨거우면 바로 꺼!"

## 설치 (SideStore)

1. Releases의 `heater-latest`에서 `PocketHeater.ipa`를 내려받습니다.
2. SideStore에서 **+** → 이 `.ipa` 선택 → 본인 Apple ID로 서명 → 홈 화면에 **포켓 손난로**가 생깁니다.
3. 처음 `카메라 ISP 가열`을 켜고 발열을 시작하면 카메라 권한을 한 번 물어봅니다(허용).
   - 카메라를 쓰는 동안 아이폰 상태 표시줄에 초록 점이 뜹니다(화면에 영상은 나오지 않습니다).
   - 손전등과 카메라는 같은 후면 카메라 장치를 함께 씁니다. 둘 다 켜면 손전등이 흐려질 수 있습니다.

## 소스에서 빌드

```bash
brew install xcodegen
cd heater-ios
xcodegen generate
xcodebuild -project PocketHeater.xcodeproj -scheme PocketHeater -configuration Release \
  -sdk iphoneos -destination 'generic/platform=iOS' \
  CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" \
  CONFIGURATION_BUILD_DIR="$PWD/build/Release-iphoneos" build
```

## 자동 빌드 (GitHub Actions)

워크플로우 정의는 `ci/build-heater-ipa.yml` 에 있습니다.
`.github/workflows/build-heater-ipa.yml` 로 올려 두면 `heater-ios/**` 가 바뀌는 `main` 푸시나 수동 실행(`workflow_dispatch`) 때
`macos-26` 러너에서 XcodeGen + `xcodebuild`로 서명 없는 `.ipa`를 만들어
Actions 아티팩트와 Releases의 `heater-latest` 릴리스에 `PocketHeater.ipa`로 올립니다. (`app-latest`는 건드리지 않음)

## 파일 구조

```
heater-ios/
  project.yml                     XcodeGen 프로젝트 정의
  ci/build-heater-ipa.yml         .github/workflows/ 로 옮길 워크플로우 원본
  PocketHeater/
    App/PocketHeaterApp.swift     @main
    App/ContentView.swift         SwiftUI 화면 (오브 버튼, 대시보드, 단계 선택, 토글, 안전 문구)
    Model/HeatingLevel.swift      4단계와 단계별 부하 프로필
    Engine/HeaterViewModel.swift  상태 관리 · 타이머 · 과열 자동 정지 · UI 표시값
    Engine/CPULoader.swift        CPU 워커 스레드 (라이트 / 극한 커널)
    Engine/MetalLoader.swift      Metal compute 셰이더 (런타임 컴파일) GPU 포화
    Engine/AudioLoader.swift      무음 AVAudioEngine + AVAudioSourceNode DSP
    Engine/HardwareController.swift 밝기 · 손전등 · 카메라 ISP · 화면 꺼짐 방지
    Engine/AtomicFlag.swift       워커 스레드 정지 플래그
    Resources/Info.plist          NSCameraUsageDescription 포함
    Resources/Assets.xcassets     AppIcon · AccentColor
```
