import UIKit
import Capacitor
import WebKit
import AVFoundation
import MediaPlayer
import AudioToolbox
import Network
import LocalAuthentication

/// 아이폰 앱(WKWebView)에서는 env(safe-area-inset-*) 이 0 으로 오는 경우가 있어
/// 방 화면 헤더가 상태바·다이나믹 아일랜드 밑으로 들어간다 (12/02 스크린샷 제보).
/// 실제 safeAreaInsets 를 CSS 변수(--safe-top/right/bottom/left)로 넣어 주고,
/// 웹 CSS 는 var(--safe-top, env(safe-area-inset-top, 0px)) 로 읽는다.
/// (스토리보드 클래스를 바꾸지 않고, 창의 CAPBridgeViewController 를 찾아 주입한다 —
///  무언가 달라도 앱이 죽지 않고 그냥 지나간다.)
final class SafeAreaInjector {
    static let shared = SafeAreaInjector()

    weak var window: UIWindow?
    private var timer: Timer?
    private var last = ""
    private var ticks = 0

    func start() {
        apply(force: true)
        if timer != nil { return }
        ticks = 0
        timer = Timer.scheduledTimer(withTimeInterval: 0.5, repeats: true) { [weak self] t in
            guard let self = self else { t.invalidate(); return }
            self.ticks += 1
            self.apply(force: true)
            if self.ticks >= 28 {           // 약 14초 뒤에는 스스로 멈춘다 (앱이 살아 있는 동안 한 번이면 충분)
                t.invalidate()
                self.timer = nil
            }
        }
    }

    private func bridgeController() -> CAPBridgeViewController? {
        var vc: UIViewController? = window?.rootViewController
        while let cur = vc {
            if let bridge = cur as? CAPBridgeViewController { return bridge }
            if let nav = cur as? UINavigationController { vc = nav.viewControllers.first; continue }
            if let tab = cur as? UITabBarController { vc = tab.selectedViewController; continue }
            vc = cur.presentedViewController
        }
        return nil
    }

    func apply(force: Bool) {
        guard let bridge = bridgeController(), let webView = bridge.webView else { return }
        var i = bridge.view.safeAreaInsets
        /* Capacitor 는 view 자체가 WKWebView 라 이 값이 0 으로 오는 빌드도 있다 — 그때는 창의 안전 영역 */
        if i.top == 0 && i.bottom == 0 && i.left == 0 && i.right == 0,
           let w = bridge.view.window?.safeAreaInsets, !(w.top == 0 && w.bottom == 0 && w.left == 0 && w.right == 0) {
            i = w
        }
        let top = Int(i.top.rounded())
        let right = Int(i.right.rounded())
        let bottom = Int(i.bottom.rounded())
        let left = Int(i.left.rounded())
        let key = "\(top),\(right),\(bottom),\(left)"
        if !force && key == last { return }
        last = key
        let js = "(function(){var d=document.documentElement;if(!d||!d.style)return;"
            + "d.style.setProperty('--safe-top','\(top)px');"
            + "d.style.setProperty('--safe-right','\(right)px');"
            + "d.style.setProperty('--safe-bottom','\(bottom)px');"
            + "d.style.setProperty('--safe-left','\(left)px');"
            + "d.setAttribute('data-safe-insets','\(key)');})();"
        DispatchQueue.main.async {
            webView.evaluateJavaScript(js, completionHandler: nil)
        }
    }
}

// MARK: - 앱 v3 (12/02 밤)
//  · iOS 26 순정 Liquid Glass UITabBar + UIGlassEffect 미니 플레이어
//  · Swift 햅틱(nativeHaptic) — 웹뷰 플러그인에 기대지 않는 진동
//  · AVAudioSession .playback + Now Playing + 리모트 커맨드 (백그라운드 재생)

/// 웹뷰로 JS 를 보내는 통로 (한 곳에서만 잡는다)
final class SyncWeb {
    static let shared = SyncWeb()
    weak var webView: WKWebView?
    func eval(_ js: String) {
        DispatchQueue.main.async { [weak self] in
            guard let wv = self?.webView else { return }
            wv.evaluateJavaScript(js, completionHandler: nil)
        }
    }
}

/// 셀룰러 감지 (12/03) — iOS WKWebView 에는 navigator.connection 이 없다
///  · NWPathMonitor 로 '지금 회선이 셀룰러뿐인가'를 보고,
///    바뀔 때마다 window.__setNetCellular(true/false) 로 웹에 알린다
///  · 웹의 저데이터 모드(auto)가 이 값을 읽어 유튜브 화질을 144p 로 낮춘다
final class SyncNetwork {
    static let shared = SyncNetwork()
    private let monitor = NWPathMonitor()
    private let queue = DispatchQueue(label: "app.sync.network")
    private(set) var cellular = false
    private var started = false

    func start() {
        guard !started else { return }
        started = true
        monitor.pathUpdateHandler = { [weak self] path in
            guard let self = self else { return }
            let cell = path.usesInterfaceType(.cellular)
                && !path.usesInterfaceType(.wifi)
                && !path.usesInterfaceType(.wiredEthernet)
            DispatchQueue.main.async {
                self.cellular = cell
                self.push()
            }
        }
        monitor.start(queue: queue)
    }

    /// 지금 상태를 웹으로 밀어 준다 (페이지가 새로 뜰 때마다 다시 부른다)
    func push() {
        SyncWeb.shared.eval("window.__setNetCellular && window.__setNetCellular(\(cellular ? "true" : "false"));")
    }
}

/// Face ID / 기기 암호 — 게스트 참여 2차 인증 (12/04)
///
///  웹이 window.webkit.messageHandlers.syncBiometric.postMessage({type:'auth', id, reason}) 를 보내면
///  LAContext 로 기기 인증(deviceOwnerAuthentication — Face ID, 안 되면 기기 암호)을 받고
///  결과를 window.__nativeBiometricResult(id, ok, reason) 으로 돌려준다.
///  · 켜자마자 자동으로 띄우지 않는다 — 호스트가 시트의 '계속'을 눌렀을 때만 부른다
///  · 웹은 window.__nativeBiometric(faceid|touchid|passcode|'') 으로 이 껍데기의 지원 수준을 안다
final class SyncBiometrics: NSObject, WKScriptMessageHandler {
    static let shared = SyncBiometrics()
    private var busy = false
    private var ctx: LAContext?

    /// 지금 기기가 무엇으로 확인할 수 있는지 (웹의 버튼 이름이 이 값을 쓴다)
    static func capability() -> String {
        let c = LAContext()
        var err: NSError?
        if c.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &err) {
            if #available(iOS 11.0, *) {
                if c.biometryType == .faceID { return "faceid" }
                if c.biometryType == .touchID { return "touchid" }
            }
            return "touchid"
        }
        var err2: NSError?
        if c.canEvaluatePolicy(.deviceOwnerAuthentication, error: &err2) { return "passcode" }
        return ""
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "syncBiometric" else { return }
        var id = "auth"
        var reason = "게스트 참여 2차 인증 코드를 확인해요"
        if let body = message.body as? [String: Any] {
            if let v = body["id"] as? String, !v.isEmpty { id = v }
            if let v = body["reason"] as? String, !v.isEmpty { reason = v }
        }
        authenticate(id: id, reason: reason)
    }

    func authenticate(id: String, reason: String) {
        run {
            guard !self.busy else { self.reply(id, ok: false, why: "busy"); return }
            let c = LAContext()
            c.localizedCancelTitle = "취소"
            c.localizedFallbackTitle = "기기 암호 사용"
            var err: NSError?
            guard c.canEvaluatePolicy(.deviceOwnerAuthentication, error: &err) else {
                self.reply(id, ok: false, why: "unavailable")
                return
            }
            self.busy = true
            self.ctx = c
            c.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: reason) { ok, error in
                DispatchQueue.main.async {
                    self.busy = false
                    self.ctx = nil
                    if ok {
                        SyncHaptics.shared.tap()
                        self.reply(id, ok: true, why: "")
                        return
                    }
                    self.reply(id, ok: false, why: self.reasonName(error))
                }
            }
        }
    }

    /// 웹이 구분해서 안내할 수 있게 이유를 짧은 이름으로
    private func reasonName(_ error: Error?) -> String {
        guard let e = error as NSError? else { return "fail" }
        switch e.code {
        case LAError.userCancel.rawValue: return "cancel"
        case LAError.systemCancel.rawValue: return "systemCancel"
        case LAError.appCancel.rawValue: return "appCancel"
        case LAError.userFallback.rawValue: return "fallback"
        case LAError.biometryNotAvailable.rawValue, LAError.passcodeNotSet.rawValue: return "unavailable"
        case LAError.biometryLockout.rawValue: return "lockout"
        default: return "fail"
        }
    }

    private func reply(_ id: String, ok: Bool, why: String) {
        SyncWeb.shared.eval("window.__nativeBiometricResult && window.__nativeBiometricResult('\(jsQuote(id))', \(ok ? "true" : "false"), '\(jsQuote(why))');")
    }

    private func run(_ body: @escaping () -> Void) {
        if Thread.isMainThread { body() } else { DispatchQueue.main.async(execute: body) }
    }
}

/// 햅틱 — JS 가 window.webkit.messageHandlers.nativeHaptic.postMessage({type:'selection'|'impact'|'light'})
///  · 12/03: 엔진을 메인 스레드에서만 만지고, 울릴 때마다 prepare() 로 대기시켜
///    '슬라이드 다다다'가 중간에 씹히지 않게 한다. 메시지가 어떤 스레드로 와도 메인으로 넘긴다.
final class SyncHaptics: NSObject, WKScriptMessageHandler {
    static let shared = SyncHaptics()
    private let impactGen = UIImpactFeedbackGenerator(style: .medium)
    private let lightGen = UIImpactFeedbackGenerator(style: .light)
    private let selectionGen = UISelectionFeedbackGenerator()

    func prepare() {
        run {
            self.impactGen.prepare()
            self.lightGen.prepare()
            self.selectionGen.prepare()
        }
    }

    /// 코드에서 직접 한 번 울린다 (탭 선택 등)
    func tap() {
        run {
            self.impactGen.impactOccurred()
            self.impactGen.prepare()
        }
    }
    func tick() {
        run {
            self.selectionGen.selectionChanged()
            self.selectionGen.prepare()
        }
    }

    private func run(_ body: @escaping () -> Void) {
        if Thread.isMainThread { body() } else { DispatchQueue.main.async(execute: body) }
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "nativeHaptic" else { return }
        var kind = "impact"
        if let body = message.body as? [String: Any], let t = body["type"] as? String { kind = t }
        else if let s = message.body as? String, !s.isEmpty { kind = s }
        run {
            switch kind {
            case "selection", "tick", "soft":
                self.selectionGen.selectionChanged()
                self.selectionGen.prepare()
            case "light":
                self.lightGen.impactOccurred()
                self.lightGen.prepare()
            default:
                self.impactGen.impactOccurred()
                self.impactGen.prepare()
            }
        }
    }
}

/// 백그라운드 오디오 — 오디오 세션 + 잠금화면/제어센터
final class SyncAudio {
    static let shared = SyncAudio()
    private var ready = false
    private var artCache: [String: MPMediaItemArtwork] = [:]
    private var artLoading: Set<String> = []
    /// 마지막으로 받은 'now' — 백그라운드로 갈 때 잠금화면·다이나믹 아일랜드에 한 번 더 밀어 준다 (12/02)
    private var last: (title: String, artist: String, playing: Bool, pos: Double, dur: Double, art: String?)?

    var isPlaying: Bool { return last?.playing ?? false }

    func start() {
        guard !ready else { return }
        ready = true
        let s = AVAudioSession.sharedInstance()
        do {
            try s.setCategory(.playback, mode: .default, options: [])
            try s.setActive(true)
        } catch {
            // 조용히 넘어간다 — 재생 자체는 웹뷰가 한다
        }
        UIApplication.shared.beginReceivingRemoteControlEvents()
        let c = MPRemoteCommandCenter.shared()
        c.playCommand.isEnabled = true
        c.pauseCommand.isEnabled = true
        c.togglePlayPauseCommand.isEnabled = true
        c.nextTrackCommand.isEnabled = true
        c.previousTrackCommand.isEnabled = true
        _ = c.playCommand.addTarget { _ in
            SyncWeb.shared.eval("window.nativePlay && window.nativePlay()")
            return .success
        }
        _ = c.pauseCommand.addTarget { _ in
            SyncWeb.shared.eval("window.nativePause && window.nativePause()")
            return .success
        }
        _ = c.togglePlayPauseCommand.addTarget { _ in
            SyncWeb.shared.eval("window.nativeTogglePlay && window.nativeTogglePlay()")
            return .success
        }
        _ = c.nextTrackCommand.addTarget { _ in
            SyncWeb.shared.eval("window.nativeNext && window.nativeNext()")
            return .success
        }
        _ = c.previousTrackCommand.addTarget { _ in
            SyncWeb.shared.eval("window.nativePrev && window.nativePrev()")
            return .success
        }
        /* 통화·시리 등으로 세션이 끊겼다 돌아오면 소리를 되살린다 */
        NotificationCenter.default.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] note in
            guard let self = self,
                  let raw = note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
                  let type = AVAudioSession.InterruptionType(rawValue: raw),
                  type == .ended else { return }
            self.reactivate()
            self.reassert()
            if self.isPlaying { SyncWeb.shared.eval("window.nativeResumeAudio && window.nativeResumeAudio()") }
        }
    }

    /// 잠금화면·다이나믹 아일랜드의 '지금 재생'을 마지막 상태로 다시 그린다
    func reassert() {
        guard let l = last else { return }
        var info: [String: Any] = [:]
        info[MPMediaItemPropertyTitle] = l.title
        info[MPMediaItemPropertyArtist] = l.artist
        info[MPNowPlayingInfoPropertyPlaybackRate] = l.playing ? 1.0 : 0.0
        info[MPNowPlayingInfoPropertyElapsedPlaybackTime] = max(0, l.pos)
        info[MPNowPlayingInfoPropertyMediaType] = NSNumber(value: MPNowPlayingInfoMediaType.audio.rawValue)
        if l.dur > 0 { info[MPMediaItemPropertyPlaybackDuration] = l.dur }
        if let key = l.art, let cached = artCache[key] { info[MPMediaItemPropertyArtwork] = cached }
        MPNowPlayingInfoCenter.default().nowPlayingInfo = info
        MPNowPlayingInfoCenter.default().playbackState = l.playing ? .playing : .paused
    }

    func reactivate() {
        guard ready else { return }
        try? AVAudioSession.sharedInstance().setActive(true)
    }

    func nowPlaying(title: String, artist: String, playing: Bool, pos: Double, dur: Double, art: String?) {
        last = (title, artist, playing, pos, dur, art)
        var info: [String: Any] = [:]
        info[MPMediaItemPropertyTitle] = title
        info[MPMediaItemPropertyArtist] = artist
        info[MPNowPlayingInfoPropertyPlaybackRate] = playing ? 1.0 : 0.0
        info[MPNowPlayingInfoPropertyElapsedPlaybackTime] = max(0, pos)
        info[MPNowPlayingInfoPropertyMediaType] = NSNumber(value: MPNowPlayingInfoMediaType.audio.rawValue)
        if dur > 0 { info[MPMediaItemPropertyPlaybackDuration] = dur }
        if let key = art, let url = URL(string: key) {
            if let cached = artCache[key] {
                info[MPMediaItemPropertyArtwork] = cached
            } else if !artLoading.contains(key) {
                artLoading.insert(key)
                URLSession.shared.dataTask(with: url) { [weak self] data, _, _ in
                    guard let self = self else { return }
                    self.artLoading.remove(key)
                    guard let data = data, let img = UIImage(data: data) else { return }
                    let artwork = MPMediaItemArtwork(boundsSize: img.size) { _ in img }
                    self.artCache[key] = artwork
                    DispatchQueue.main.async {
                        if var cur = MPNowPlayingInfoCenter.default().nowPlayingInfo {
                            cur[MPMediaItemPropertyArtwork] = artwork
                            MPNowPlayingInfoCenter.default().nowPlayingInfo = cur
                        }
                    }
                }.resume()
            }
        }
        MPNowPlayingInfoCenter.default().nowPlayingInfo = info
        MPNowPlayingInfoCenter.default().playbackState = playing ? .playing : .paused
    }
}

/// '#' 로 시작하는 강조색 문자열 → UIColor (잘못된 값이면 nil)
extension UIColor {
    convenience init?(syncHex hex: String) {
        var s = hex.trimmingCharacters(in: .whitespacesAndNewlines).uppercased()
        if s.hasPrefix("#") { s.removeFirst() }
        guard s.count == 6, let v = UInt32(s, radix: 16) else { return nil }
        self.init(red: CGFloat((v >> 16) & 0xFF) / 255.0,
                  green: CGFloat((v >> 8) & 0xFF) / 255.0,
                  blue: CGFloat(v & 0xFF) / 255.0,
                  alpha: 1)
    }
}

// MARK: - 앱 v7 (12/03) : 애플 순정 UIMenu — 방 화면 `···` 풀다운 메뉴
//
//  웹이 nativeUI {type:'menu'} 를 보내면 iOS 순정 메뉴를 띄운다 (메모 앱의 `···` 처럼).
//   · mode 'anchor' : 방 화면 오른쪽 위, 웹이 잡아 둔 자리(rect)에 UIGlassEffect 동그란 `···`
//                     버튼을 직접 얹는다. 사용자가 그 버튼을 누르면 100% 순정 UIMenu 가 펼쳐진다.
//   · mode 'open'   : 웹이 준 rect 자리에 보이지 않는 버튼을 세우고 코드로 메뉴를 연다
//                     (iOS 17.4+ UIControl.performPrimaryAction — 설정 화면의 '색상 테마 ›' 줄이 이 경로).
//   · mode 'remove' : 얹어 둔 버튼을 치운다
//
//  웹 → 네이티브
//    { type:'menu', mode, id, rect:{x,y,w,h}, vw, vh, visible, sfSymbol, isLight,
//      items:[{ id, title, subtitle?, sfSymbol?, state:'on'|'off', destructive:true, children:[…] },
//              { separator:true }] }
//  네이티브 → 웹
//    window.__nativeMenuResult(id, itemId)   항목을 고른 순간
//    window.__nativeMenuReady(id)            메뉴를 열었다 (예전 껍데기와 구분하려고)
//
//  rect 는 웹의 CSS px(뷰포트 기준) — vw/vh 로 나눠 WKWebView 좌표로 바꾼다.
//  UIMenu 는 iOS 14+, 코드로 여는 건 iOS 17.4+ 라서 그 아래에서는 웹이 HTML 컨트롤을 그대로 쓴다.

/// 지금 껍데기가 메뉴를 어디까지 할 수 있는지 — 웹의 window.__nativeMenu 값이 된다
var syncMenuCapability: String {
    if #available(iOS 17.4, *) { return "open" }   // 코드로 열기까지 가능
    return "anchor"                                 // 유리 버튼(직접 탭)만
}

@available(iOS 14.0, *)
final class SyncMenu: NSObject {
    static let shared = SyncMenu()

    weak var bridge: CAPBridgeViewController?
    /// 방 화면 `···` — iOS 26 은 순정 유리 버튼(UIButton.Configuration.glass) 자체, 그 아래는 블러 래퍼
    private var host: UIView?
    private var anchorButton: UIButton?
    /// 설정 줄에서 코드로 열 때 잠깐 세우는 투명한 버튼
    private var oneShot: UIButton?
    /// 지금 `···` 버튼에 물려 있는 메뉴의 내용 지문 — 같은 내용이면 다시 대입하지 않는다.
    /// (메뉴가 펼쳐진 동안 button.menu 를 갈아끼우면 고른 항목이 씹혔다 · 12/03 테마 제보)
    private var anchorMenuKey = ""
    /// 웹에 마지막으로 알린 '올라와 있음' 상태 (같은 값을울리 보내지 않는다)
    private var lastAck = false

    func attach(_ bridge: CAPBridgeViewController?) {
        if let b = bridge { self.bridge = b }
    }

    // MARK: 웹 → 네이티브
    func handle(_ body: [String: Any]) {
        run {
            let mode = body["mode"] as? String ?? "open"
            let id = body["id"] as? String ?? "menu"
            let items = body["items"] as? [[String: Any]] ?? []
            let title = body["title"] as? String ?? ""      /* 나가기 확인처럼 제목이 있는 메뉴 */
            switch mode {
            case "anchor": self.setAnchor(id: id, body: body, items: items, title: title)
            case "remove": self.hideAnchor()
            default:       self.openOnce(id: id, body: body, items: items, title: title)
            }
        }
    }

    private func run(_ body: @escaping () -> Void) {
        if Thread.isMainThread { body() } else { DispatchQueue.main.async(execute: body) }
    }

    // MARK: 방 화면 `···` 유리 버튼
    private func setAnchor(id: String, body: [String: Any], items: [[String: Any]], title: String) {
        guard body["visible"] as? Bool ?? true else { hideAnchor(); return }
        guard let frame = viewFrame(body) else {
            /* 좌표를 못 잡았다 — 버튼을 숨긴 채로 웹에 알린다(웹은 HTML 버튼을 그대로 쓴다) */
            hideAnchor()
            return
        }
        if host == nil { buildAnchor() }
        guard let host = host, let button = anchorButton else { return }

        host.isHidden = false
        host.frame = frame
        /* 둥근 모서리는 '상자'가 직접 자른다 — 유리 하이라이트가 네모로 풀려도 동그랗게 남는다 */
        host.layer.cornerRadius = max(10, min(frame.width, frame.height) / 2)
        host.layer.cornerCurve = .circular
        host.clipsToBounds = true
        /* WKWebView 안쪽 스크롤 뷰가 다시 얹히면 버튼이 뒤로 가려진다 — 매번 맨 앞으로 올린다 (빌드 9) */
        if let sv = host.superview { sv.bringSubviewToFront(host) }

        let light = body["isLight"] as? Bool ?? false
        host.overrideUserInterfaceStyle = light ? .light : .dark
        button.tintColor = light ? UIColor.black.withAlphaComponent(0.82) : UIColor.white

        let symbol = body["sfSymbol"] as? String ?? "ellipsis"
        let pt = max(13, min(frame.width, frame.height) * 0.46)
        let cfg = UIImage.SymbolConfiguration(pointSize: pt, weight: .semibold)
        let icon = UIImage(systemName: symbol, withConfiguration: cfg)
        if #available(iOS 15.0, *), var c = button.configuration {
            /* iOS 26 유리 버튼 — 구성(configuration)에 그림과 색을 넣는다 */
            c.image = icon
            c.baseForegroundColor = light ? UIColor.black.withAlphaComponent(0.82) : UIColor.white
            button.configuration = c
            button.tintColor = c.baseForegroundColor
        } else {
            button.setImage(icon, for: .normal)
        }
        button.showsMenuAsPrimaryAction = true
        /* 내용이 그대로면 menu 를 다시 대입하지 않는다 — 펼쳐진 메뉴의 액션이 씹히지 않게 */
        let key = menuKey(title: title, items: items)
        if key != anchorMenuKey {
            anchorMenuKey = key
            button.menu = buildMenu(items, menuId: id, title: title)
        }
        ackShown(true)
    }

    /// 웹에 '`···` 를 실제로 올렸는지' 알린다 (빌드 9)
    /// — 웹은 이 신호가 1.4초 동안 없으면 HTML 공유·설정 버튼을 되살린다.
    private func ackShown(_ on: Bool) {
        let shown = on && host != nil && host?.isHidden == false
            && (host?.frame.width ?? 0) > 1 && (host?.frame.height ?? 0) > 1
            && host?.window != nil
        if shown == lastAck { return }
        lastAck = shown
        SyncWeb.shared.eval("window.__nativeMenuShown && window.__nativeMenuShown(\(shown ? "true" : "false"));")
    }

    /// 메뉴 내용 지문 (제목 + 항목 전체를 정렬된 JSON 으로)
    private func menuKey(title: String, items: [[String: Any]]) -> String {
        if let d = try? JSONSerialization.data(withJSONObject: ["t": title, "i": items], options: [.sortedKeys]),
           let s = String(data: d, encoding: .utf8) { return s }
        return ""
    }

    private func buildAnchor() {
        guard let bridge = bridge else { return }
        /* 프레임을 직접 잡는 '상자'(UIView)를 먼저 만들고, 그림·유리는 그 안에 채운다.
           (빌드 8 은 iOS 26 유리 버튼 자체에 frame 을 줘서 그렸는데, 그 버튼이 화면에 안 나오는
            기기가 있었다 — 22:09 제보로 `···` 가 통째로 사라짐. 상자는 평범한 UIView 라
            프레임만으로 반드시 자리를잡고, 안쪽 유리 버튼은 상자를 꽉 채우게 붙인다) */
        let box = UIView(frame: CGRect(x: 0, y: 0, width: 38, height: 38))
        box.backgroundColor = .clear
        box.translatesAutoresizingMaskIntoConstraints = true
        box.autoresizingMask = []
        box.clipsToBounds = true
        box.layer.cornerCurve = .circular
        box.layer.cornerRadius = 19
        box.isHidden = true
        box.isUserInteractionEnabled = true
        bridge.view.addSubview(box)
        bridge.view.bringSubviewToFront(box)

        /* iOS 26 — 순정 리퀴드 글래스 버튼.
           UIVisualEffectView + isInteractive 는 누르는 순간 하이라이트가 사각형으로 풀려
           동그란 버튼이 보였다 (12/03 제보) → 상자가 잘라 동그랗게 유지한다. */
        if #available(iOS 26.0, *) {
            var cfg = UIButton.Configuration.glass()
            cfg.cornerStyle = .capsule
            cfg.contentInsets = NSDirectionalEdgeInsets(top: 0, leading: 0, bottom: 0, trailing: 0)
            let b = UIButton(configuration: cfg)
            b.frame = box.bounds
            b.autoresizingMask = [.flexibleWidth, .flexibleHeight]
            b.translatesAutoresizingMaskIntoConstraints = true
            b.showsMenuAsPrimaryAction = true
            b.backgroundColor = .clear
            box.addSubview(b)
            host = box
            anchorButton = b
            return
        }
        let v = UIVisualEffectView(effect: UIBlurEffect(style: .systemUltraThinMaterial))
        v.frame = box.bounds
        v.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        v.clipsToBounds = true

        let b = UIButton(type: .system)
        b.frame = v.contentView.bounds
        b.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        b.showsMenuAsPrimaryAction = true
        v.contentView.addSubview(b)
        box.addSubview(v)
        host = box
        anchorButton = b
    }

    private func hideAnchor() {
        host?.isHidden = true
        ackShown(false)
    }

    /// 웹이 층을 다시 올릴 수 있게 `···` 상자를 보여 준다 (빌드 9)
    func hostView() -> UIView? { return host }

    /// 페이지가 새로 뜰 때 — 이전 화면에 얹혀 있던 `···` 를 먼저 치운다
    func hide() {
        run { self.hideAnchor(); self.removeOneShot() }
    }

    // MARK: 코드로 열기 (설정 화면의 변경 줄)
    private func openOnce(id: String, body: [String: Any], items: [[String: Any]], title: String) {
        guard let bridge = bridge, let frame = viewFrame(body) else { return }
        removeOneShot()
        let b = UIButton(type: .system)
        b.frame = frame
        b.backgroundColor = .clear
        b.showsMenuAsPrimaryAction = true
        b.menu = buildMenu(items, menuId: id, title: title)
        bridge.view.addSubview(b)
        oneShot = b

        if #available(iOS 17.4, *) {
            b.performPrimaryAction()          // 메뉴를 코드로 펼치는 공개 API
        } else {
            b.sendActions(for: .primaryActionTriggered)
        }
        /* 펼친 뒤엔 이 버튼이 화면 터치·스크롤을 가로채지 않게 한다.
           메뉴는 따로 창에 떠 있어서 여기서 손을 떼도 그대로 동작한다. */
        b.isUserInteractionEnabled = false
        SyncWeb.shared.eval("window.__nativeMenuReady && window.__nativeMenuReady('\(jsQuote(id))');")
        /* 메뉴는 따로 창에 떠서 이 버튼이 사라져도 유지된다.
           예전엔 2.6초 뒤 치웠는데, 그보다 오래 고르면 액션이 씹혀서 안전망(30초)만 남긴다. */
        DispatchQueue.main.asyncAfter(deadline: .now() + 30) { [weak self] in
            self?.removeOneShot()
        }
    }

    private func removeOneShot() {
        oneShot?.removeFromSuperview()
        oneShot = nil
    }

    // MARK: 항목 → UIMenu (서브메뉴·체크·빨강·구분선)
    private func buildMenu(_ list: [[String: Any]], menuId: String, title: String = "") -> UIMenu? {
        var groups: [[UIMenuElement]] = []
        var current: [UIMenuElement] = []
        for raw in list {
            if (raw["separator"] as? Bool) == true {
                if !current.isEmpty { groups.append(current); current = [] }
                continue
            }
            if let el = buildElement(raw, menuId: menuId) { current.append(el) }
        }
        if !current.isEmpty { groups.append(current) }
        if groups.isEmpty { return nil }
        /* 제목이 있으면 메뉴 맨 위에 회색 머리글로 붙는다 (UIMenu(title:) · 12/03) */
        if groups.count == 1 { return UIMenu(title: title, children: groups[0]) }
        /* 덩어리가 둘 이상이면 inline 그룹으로 감싸 사이에 구분선이 생긴다 */
        let children: [UIMenuElement] = groups.map { group -> UIMenuElement in
            UIMenu(options: .displayInline, children: group)
        }
        return UIMenu(title: title, children: children)
    }

    private func buildElement(_ raw: [String: Any], menuId: String) -> UIMenuElement? {
        let title = raw["title"] as? String ?? ""
        guard !title.isEmpty else { return nil }
        let image = (raw["sfSymbol"] as? String).flatMap { UIImage(systemName: $0) }

        /* children 이 있으면 서브메뉴 — 메뉴 안에서 `›` 로 펼쳐진다 */
        if let kids = raw["children"] as? [[String: Any]], !kids.isEmpty {
            let sub = buildMenu(kids, menuId: menuId)
            return UIMenu(title: title, image: image, children: sub?.children ?? [])
        }


        let itemId = raw["id"] as? String ?? title
        var attrs: UIAction.Attributes = []
        if (raw["destructive"] as? Bool) == true { attrs.insert(.destructive) }
        let state: UIAction.State = ((raw["state"] as? String) == "on") ? .on : .off
        let action = UIAction(title: title, image: image, identifier: UIAction.Identifier(itemId),
                              discoverabilityTitle: nil, attributes: attrs, state: state) { [weak self] _ in
            SyncHaptics.shared.tick()
            self?.removeOneShot()
            SyncWeb.shared.eval("window.__nativeMenuResult && window.__nativeMenuResult('\(jsQuote(menuId))', '\(jsQuote(itemId))');")
        }
        if #available(iOS 15.0, *), let sub = raw["subtitle"] as? String, !sub.isEmpty {
            action.subtitle = sub
        }
        return action
    }

    // MARK: 웹 좌표 → 껍데기 좌표
    private func viewFrame(_ body: [String: Any]) -> CGRect? {
        guard let bridge = bridge, let wv = bridge.webView else { return nil }
        guard let r = body["rect"] as? [String: Any] else { return nil }
        let x = (r["x"] as? NSNumber)?.doubleValue ?? 0
        let y = (r["y"] as? NSNumber)?.doubleValue ?? 0
        let w = max(1, (r["w"] as? NSNumber)?.doubleValue ?? 0)
        let h = max(1, (r["h"] as? NSNumber)?.doubleValue ?? 0)
        let vw = (body["vw"] as? NSNumber)?.doubleValue ?? 0
        let vh = (body["vh"] as? NSNumber)?.doubleValue ?? 0
        guard wv.bounds.width > 1, wv.bounds.height > 1 else { return nil }
        let sx = vw > 1 ? wv.bounds.width / CGFloat(vw) : 1
        let sy = vh > 1 ? wv.bounds.height / CGFloat(vh) : 1
        let origin = wv.convert(CGPoint.zero, to: bridge.view)
        return CGRect(x: origin.x + CGFloat(x) * sx, y: origin.y + CGFloat(y) * sy,
                      width: CGFloat(w) * sx, height: CGFloat(h) * sy)
    }
}

/// 웹으로 넘길 문자열 (따옴표·역슬래시만 막는다)
func jsQuote(_ s: String) -> String {
    return s.replacingOccurrences(of: "\\", with: "\\\\")
            .replacingOccurrences(of: "'", with: "\\'")
            .replacingOccurrences(of: "\n", with: " ")
            .replacingOccurrences(of: "\r", with: " ")
}

/// 탭바 스트립만 차지하는 탭 컨트롤러 (콘텐츠 영역은 웹뷰가 그대로 쓴다)
final class SyncTabController: UITabBarController {
    var onLayout: (() -> Void)?
    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        onLayout?()
    }
}

/// 미니 플레이어 — iOS 26 UIGlassEffect / 그 아래는 블러
final class SyncMiniPlayer: UIVisualEffectView {
    let art = UIImageView()
    let artFallback = UILabel()
    let title = UILabel()
    let sub = UILabel()
    let play = UIButton(type: .system)
    let zoom = UIButton(type: .system)
    let line = UIView()
    let fill = UIView()
    var onPlay: (() -> Void)?
    var onOpen: (() -> Void)?
    var onZoom: (() -> Void)?
    private var fillWidth: NSLayoutConstraint?

    static func makeEffect() -> UIVisualEffect {
        if #available(iOS 26.0, *) {
            let g = UIGlassEffect(style: .regular)
            g.isInteractive = false
            return g
        }
        return UIBlurEffect(style: .systemThinMaterial)
    }

    init() {
        super.init(effect: SyncMiniPlayer.makeEffect())
        layer.cornerRadius = 20
        layer.cornerCurve = .continuous
        clipsToBounds = true

        let cv = contentView
        art.translatesAutoresizingMaskIntoConstraints = false
        art.contentMode = .scaleAspectFill
        art.layer.cornerRadius = 10
        art.layer.cornerCurve = .continuous
        art.clipsToBounds = true
        art.backgroundColor = UIColor.white.withAlphaComponent(0.10)
        artFallback.translatesAutoresizingMaskIntoConstraints = false
        artFallback.text = "♪"
        artFallback.font = .systemFont(ofSize: 15, weight: .semibold)
        artFallback.textColor = UIColor.white.withAlphaComponent(0.7)
        artFallback.textAlignment = .center

        title.translatesAutoresizingMaskIntoConstraints = false
        title.font = .systemFont(ofSize: 13, weight: .semibold)
        title.textColor = .label
        title.lineBreakMode = .byTruncatingTail
        sub.translatesAutoresizingMaskIntoConstraints = false
        sub.font = .systemFont(ofSize: 10.5, weight: .medium)
        sub.textColor = .secondaryLabel
        sub.lineBreakMode = .byTruncatingTail

        play.translatesAutoresizingMaskIntoConstraints = false
        play.tintColor = .label
        play.setImage(UIImage(systemName: "play.fill"), for: .normal)
        zoom.translatesAutoresizingMaskIntoConstraints = false
        zoom.tintColor = .tertiaryLabel
        zoom.setImage(UIImage(systemName: "chevron.up"), for: .normal)

        line.translatesAutoresizingMaskIntoConstraints = false
        line.backgroundColor = UIColor.white.withAlphaComponent(0.14)
        fill.translatesAutoresizingMaskIntoConstraints = false
        fill.backgroundColor = UIColor(red: 0.20, green: 0.96, blue: 0.65, alpha: 1)

        cv.addSubview(art)
        cv.addSubview(artFallback)
        cv.addSubview(title)
        cv.addSubview(sub)
        cv.addSubview(play)
        cv.addSubview(zoom)
        cv.addSubview(line)
        line.addSubview(fill)

        NSLayoutConstraint.activate([
            art.leadingAnchor.constraint(equalTo: cv.leadingAnchor, constant: 10),
            art.centerYAnchor.constraint(equalTo: cv.centerYAnchor, constant: -2),
            art.widthAnchor.constraint(equalToConstant: 38),
            art.heightAnchor.constraint(equalToConstant: 38),
            artFallback.centerXAnchor.constraint(equalTo: art.centerXAnchor),
            artFallback.centerYAnchor.constraint(equalTo: art.centerYAnchor),

            title.leadingAnchor.constraint(equalTo: art.trailingAnchor, constant: 10),
            title.topAnchor.constraint(equalTo: cv.topAnchor, constant: 11),
            title.trailingAnchor.constraint(lessThanOrEqualTo: play.leadingAnchor, constant: -8),
            sub.leadingAnchor.constraint(equalTo: title.leadingAnchor),
            sub.topAnchor.constraint(equalTo: title.bottomAnchor, constant: 2),
            sub.trailingAnchor.constraint(lessThanOrEqualTo: play.leadingAnchor, constant: -8),

            play.trailingAnchor.constraint(equalTo: zoom.leadingAnchor, constant: -4),
            play.centerYAnchor.constraint(equalTo: cv.centerYAnchor, constant: -2),
            play.widthAnchor.constraint(equalToConstant: 38),
            play.heightAnchor.constraint(equalToConstant: 38),
            zoom.trailingAnchor.constraint(equalTo: cv.trailingAnchor, constant: -8),
            zoom.centerYAnchor.constraint(equalTo: cv.centerYAnchor, constant: -2),
            zoom.widthAnchor.constraint(equalToConstant: 28),
            zoom.heightAnchor.constraint(equalToConstant: 38),

            line.leadingAnchor.constraint(equalTo: cv.leadingAnchor, constant: 10),
            line.trailingAnchor.constraint(equalTo: cv.trailingAnchor, constant: -10),
            line.bottomAnchor.constraint(equalTo: cv.bottomAnchor, constant: -1),
            line.heightAnchor.constraint(equalToConstant: 2)
        ])
        fillWidth = fill.widthAnchor.constraint(equalToConstant: 0)
        NSLayoutConstraint.activate([
            fill.leadingAnchor.constraint(equalTo: line.leadingAnchor),
            fill.topAnchor.constraint(equalTo: line.topAnchor),
            fill.bottomAnchor.constraint(equalTo: line.bottomAnchor),
            fillWidth!
        ])

        play.addTarget(self, action: #selector(tapPlay), for: .touchUpInside)
        zoom.addTarget(self, action: #selector(tapZoom), for: .touchUpInside)
        let tap = UITapGestureRecognizer(target: self, action: #selector(tapBody(_:)))
        tap.cancelsTouchesInView = false
        cv.addGestureRecognizer(tap)
    }

    required init?(coder: NSCoder) { fatalError("init(coder:) has not been implemented") }

    @objc private func tapPlay() { onPlay?() }
    @objc private func tapZoom() { onZoom?() }
    @objc private func tapBody(_ g: UITapGestureRecognizer) {
        let p = g.location(in: self)
        if play.frame.contains(p) || zoom.frame.contains(p) { return }
        onOpen?()
    }

    func setPlaying(_ on: Bool) {
        play.setImage(UIImage(systemName: on ? "pause.fill" : "play.fill"), for: .normal)
    }
    /// 테마 강조색 — 진행 게이지 색을 웹의 포인트 색과 맞춘다 (12/02)
    func setAccent(_ color: UIColor) {
        if let cg = fill.backgroundColor?.cgColor, cg == color.cgColor { return }
        fill.backgroundColor = color
    }
    func setAccentHex(_ hex: String?) {
        guard let hex = hex, let c = UIColor(syncHex: hex) else { return }
        setAccent(c)
    }
    func setProgress(_ pct: CGFloat) {
        let total = max(0, bounds.width - 20)
        fillWidth?.constant = total * max(0, min(1, pct))
    }
    func setArt(_ url: String?) {
        art.image = nil
        artFallback.isHidden = false
        guard let s = url, let u = URL(string: s) else { return }
        URLSession.shared.dataTask(with: u) { [weak self] data, _, _ in
            guard let data = data, let img = UIImage(data: data) else { return }
            DispatchQueue.main.async {
                self?.art.image = img
                self?.artFallback.isHidden = true
            }
        }.resume()
    }
}

/// 네이티브 껍데기 총괄 — 탭바 · 미니 플레이어 · 웹 브리지
final class SyncChrome: NSObject, UITabBarControllerDelegate, WKScriptMessageHandler {
    static let shared = SyncChrome()

    weak var window: UIWindow?
    private weak var bridgeVC: CAPBridgeViewController?
    private var tabC: SyncTabController?
    private var mini: SyncMiniPlayer?
    private var stripHeight: CGFloat = 96
    private var pollTimer: Timer?
    private var ticks = 0
    private var installed = false
    private var programmatic = false
    private var chromeVisible = false          // 웹이 chrome(visible:true) 를 보낼 때까지 숨김 — 부트 중 깜빡임 방지 (12/02)
    private var miniShown = false

    private let tabs: [(String, String, String)] = [
        ("home", "지금 재생", "house.fill"),
        ("library", "내 재생목록", "music.note.list"),
        ("settings", "설정", "gearshape.fill")
    ]

    /// 웹에 알리는 순정 메뉴 지원 수준 — iOS 14 미만이면 빈 문자열(웹은 HTML 컨트롤 그대로)
    private var menuCapability: String {
        if #available(iOS 14.0, *) { return syncMenuCapability }
        return ""
    }

    // MARK: 부착
    func attach(window: UIWindow?) {
        if let w = window { self.window = w }
        guard let win = self.window else { return }
        guard let bridge = findBridge(win) else { return }
        guard let webView = bridge.webView else { return }
        bridgeVC = bridge
        SyncWeb.shared.webView = webView
        if #available(iOS 14.0, *) { SyncMenu.shared.attach(bridge) }
        if installed { layout(); return }

        installed = true
        let uc = webView.configuration.userContentController
        uc.add(SyncHaptics.shared, name: "nativeHaptic")
        uc.add(SyncBiometrics.shared, name: "syncBiometric")
        uc.add(self, name: "nativeUI")
        let bioCap = SyncBiometrics.capability()
        let boot = WKUserScript(source: """
            window.__nativeTabBar = true;
            window.__nativeMini = true;
            window.__nativeHaptic = true;
            window.__nativeBiometric = '\(bioCap)';
            window.__nativeMenu = '\(menuCapability)';
            window.__nativeTabBarInset = \(Int(stripHeight));
            window.__netCellular = \(SyncNetwork.shared.cellular ? "true" : "false");
            """, injectionTime: .atDocumentStart, forMainFrameOnly: true)
        uc.addUserScript(boot)

        /* 페이지가 뜰 때마다 셀룰러 상태를 한 번 더 밀어 준다 (문서 시작 스크립트를 놓친 경우 대비) */
        uc.addUserScript(WKUserScript(source: """
            window.addEventListener('load', function(){
              setTimeout(function(){ try { window.__setNetCellular && window.__setNetCellular(\(SyncNetwork.shared.cellular ? "true" : "false")); } catch (e) {} }, 300);
            });
            """, injectionTime: .atDocumentEnd, forMainFrameOnly: true))

        buildTabs(on: bridge)
        buildMini(on: bridge)
        layout()
        if let t = tabC?.view { bridge.view.bringSubviewToFront(t) }
        SyncHaptics.shared.prepare()

        // 이미 떠 있는 문서에도 지금 값을 넣어 준다 + 뒤늦게 붙었을 때도 즉시 재바인딩 (빌드 10)
        SyncWeb.shared.eval("window.__nativeTabBar = true; window.__nativeMini = true; window.__nativeHaptic = true; window.__nativeBiometric = '\(bioCap)'; window.__nativeMenu = '\(menuCapability)'; window.nativeTabBarInset && window.nativeTabBarInset(\(Int(stripHeight))); window.__ntxRebind && window.__ntxRebind();")
        NotificationCenter.default.addObserver(forName: UIDevice.orientationDidChangeNotification, object: nil, queue: .main) { [weak self] _ in
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { self?.layout() }
        }
        /* 키보드가 내려간 뒤 웹뷰가 인셋·프레임을 되돌리지 못해 화면 아래가
           회색 빈칸으로 남던 문제 (빌드 8 · 12/03 제보) */
        NotificationCenter.default.addObserver(forName: UIResponder.keyboardWillHideNotification, object: nil, queue: .main) { [weak self] _ in
            self?.restoreWebGeometry()
        }
        NotificationCenter.default.addObserver(forName: UIResponder.keyboardDidHideNotification, object: nil, queue: .main) { [weak self] _ in
            self?.restoreWebGeometry(after: 0.05)
        }
    }

    /// 키보드가 사라진 뒤 웹뷰의 스크롤 인셋·표시자·프레임을 원래대로 돌린다.
    /// (contentInset.bottom 이 키보드 높이만큼 남으면 아래쪽에 빈 띠가 남고,
    ///  fixed 로 붙은 상단바·바닥 시트가 밀린 채로 굳는다)
    func restoreWebGeometry(after delay: TimeInterval = 0) {
        let work = { [weak self] in
            guard let self = self, let bridge = self.bridgeVC, let wv = bridge.webView else { return }
            let sv = wv.scrollView
            if sv.contentInset != .zero { sv.contentInset = .zero }
            if sv.verticalScrollIndicatorInsets != .zero { sv.verticalScrollIndicatorInsets = .zero }
            if sv.horizontalScrollIndicatorInsets != .zero { sv.horizontalScrollIndicatorInsets = .zero }
            if sv.contentOffset != .zero { sv.contentOffset = .zero }
            /* Capacitor 는 bridge.view 가 곰 웹뷰인 빌드도 있다 — 그때는 부모의 크기를 따른다 (빌드 9) */
            let target = wv.superview?.bounds ?? bridge.view.bounds
            if target.width > 2, target.height > 2, wv.frame != target { wv.frame = target }
            wv.setNeedsLayout()
            wv.layoutIfNeeded()
        }
        if delay <= 0 { work(); return }
        DispatchQueue.main.asyncAfter(deadline: .now() + delay, execute: work)
    }

    func startPolling() {
        attach(window: window)
        guard pollTimer == nil, !installed else { return }
        ticks = 0
        pollTimer = Timer.scheduledTimer(withTimeInterval: 0.15, repeats: true) { [weak self] t in
            guard let self = self else { t.invalidate(); return }
            self.ticks += 1
            self.attach(window: self.window)
            if self.installed || self.ticks >= 48 { t.invalidate(); self.pollTimer = nil }
        }
    }

    private func findBridge(_ win: UIWindow) -> CAPBridgeViewController? {
        var vc: UIViewController? = win.rootViewController
        while let cur = vc {
            if let b = cur as? CAPBridgeViewController { return b }
            if let nav = cur as? UINavigationController { vc = nav.viewControllers.first; continue }
            if let tab = cur as? UITabBarController { vc = tab.selectedViewController; continue }
            vc = cur.presentedViewController
        }
        return nil
    }

    // MARK: 탭바
    private func buildTabs(on bridge: UIViewController) {
        let tabC = SyncTabController()
        tabC.viewControllers = tabs.map { _ in UIViewController() }
        tabC.view.backgroundColor = .clear
        tabC.tabBar.isTranslucent = true
        tabC.delegate = self
        tabC.onLayout = { [weak self] in self?.layout() }
        for (i, cfg) in tabs.enumerated() {
            guard let vc = tabC.viewControllers?[i] else { continue }
            vc.view.backgroundColor = .clear
            let img = UIImage(systemName: cfg.2)
            vc.tabBarItem = UITabBarItem(title: cfg.1, image: img, tag: i)
        }
        bridge.addChild(tabC)
        bridge.view.addSubview(tabC.view)
        tabC.didMove(toParent: bridge)
        tabC.view.isHidden = true              // 웹이 준비를 알리기 전에는 탭바를 띄우지 않는다 (첫 진입 깜빡임 · 12/02)
        tabC.view.isUserInteractionEnabled = false
        tabC.selectedIndex = 0
        self.tabC = tabC
    }

    private func buildMini(on bridge: UIViewController) {
        let m = SyncMiniPlayer()
        m.onPlay = {
            SyncHaptics.shared.tap()
            SyncWeb.shared.eval("window.nativeTogglePlay && window.nativeTogglePlay()")
        }
        m.onOpen = {
            SyncWeb.shared.eval("window.nativeOpenRoom ? window.nativeOpenRoom() : null")
        }
        m.onZoom = {
            SyncWeb.shared.eval("window.nativeExpand && window.nativeExpand()")
        }
        m.isHidden = true
        bridge.view.addSubview(m)
        self.mini = m
    }

    // MARK: 배치
    private var layingOut = false
    func layout() {
        guard let bridge = bridgeVC, let tabC = tabC, !layingOut else { return }
        let b = bridge.view.bounds
        /* 화면 크기를 아직 모를 때(부트 직후) 계산하면 탭바가 화면 밖 좌표로 굳는다 (빌드 9) */
        guard b.width > 2, b.height > 2 else { return }
        layingOut = true
        defer { layingOut = false }
        let safeBottom = bridge.view.safeAreaInsets.bottom
        /* 탭바가 실제로 차지하는 높이를 잰다 — 예전엔 96 + safeBottom 으로 박아 둬서
           미니 플레이어가 탭바 위 96pt 허공에 떠 있었다 (12/03 제보)
           1) 잠정 높이로 탭 컨트롤러를 먼저 자리를 잡게 하고
           2) 그 다음 실제 tabBar.frame.height 로 프레임을 꽉 맞춘다 */
        var provisional = tabC.tabBar.sizeThatFits(CGSize(width: b.width, height: .greatestFiniteMagnitude)).height
        if !(provisional > 24) { provisional = 49 }
        if provisional < 49 + safeBottom { provisional += safeBottom }   // safe-area 가 빠져 있으면 더해 준다
        if provisional > b.height { provisional = b.height }
        tabC.view.frame = CGRect(x: 0, y: b.height - provisional, width: b.width, height: provisional)
        tabC.view.layoutIfNeeded()
        var strip = tabC.tabBar.frame.height
        if !(strip > 24) { strip = provisional }
        if abs(strip - provisional) > 0.5 {
            tabC.view.frame = CGRect(x: 0, y: b.height - strip, width: b.width, height: strip)
            tabC.view.layoutIfNeeded()
        }
        stripHeight = strip
        SyncWeb.shared.eval("window.nativeTabBarInset && window.nativeTabBarInset(\(Int(strip)))")
        if let m = mini {
            let w = min(b.width - 24, 460)
            /* 탭바 바로 위에 9pt 만 띄워 붙인다 */
            let gap: CGFloat = 9, h: CGFloat = 58
            let barTop = b.height - strip + tabC.tabBar.frame.minY
            var y = barTop - gap - h
            if y < 0 { y = 0 }
            m.frame = CGRect(x: (b.width - w) / 2, y: y, width: w, height: h)
        }
        SyncWeb.shared.eval("document.documentElement.style.setProperty('--nt-inset','\(Int(strip))px')")
        /* 탭바·미니 플레이어는 늘 웹뷰 '위'에 있어야 한다 — WKWebView 가 내부 스크롤 뷰를 다시 얹으면
           자식 순서가 뒤집혀 통째로 가려질 수 있다 (빌드 9 · 22:09 '탭바 실종' 제보) */
        bridge.view.bringSubviewToFront(tabC.view)
        if let m = mini, !m.isHidden { bridge.view.bringSubviewToFront(m) }
        if #available(iOS 14.0, *) { if let h = SyncMenu.shared.hostView(), !h.isHidden { bridge.view.bringSubviewToFront(h) } }
    }

    // MARK: 탭 선택
    func tabBarController(_ tabBarController: UITabBarController, didSelect viewController: UIViewController) {
        guard !programmatic else { return }
        let idx = tabBarController.selectedIndex
        guard idx >= 0 && idx < tabs.count else { return }
        SyncHaptics.shared.tap()
        let name = tabs[idx].0
        if name == "library" {
            SyncWeb.shared.eval("window.nativeSwitchTab && window.nativeSwitchTab('library')")
        } else if name == "settings" {
            SyncWeb.shared.eval("window.nativeSwitchTab && window.nativeSwitchTab('settings')")
        } else {
            SyncWeb.shared.eval("window.nativeSwitchTab && window.nativeSwitchTab('room')")
        }
    }

    private func select(tab: String) {
        guard let tabC = tabC else { return }
        /* 첫 탭 라벨 — 방에 있으면 '지금 재생', 아니면 '홈' */
        if let first = tabC.viewControllers?.first {
            first.tabBarItem.title = (tab == "room") ? "지금 재생" : "홈"
        }
        var idx = 0
        if tab == "library" { idx = 1 }
        else if tab == "settings" { idx = 2 }
        else { idx = 0 }
        if tabC.selectedIndex == idx { return }
        programmatic = true
        tabC.selectedIndex = idx
        programmatic = false
    }

    // MARK: 웹 → 네이티브
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "nativeUI" else { return }
        guard let body = message.body as? [String: Any] else { return }
        let type = body["type"] as? String ?? ""
        switch type {
        case "ready":
            SyncAudio.shared.start()
            if #available(iOS 14.0, *) { SyncMenu.shared.hide() }
            SyncWeb.shared.eval("window.nativeTabBarInset && window.nativeTabBarInset(\(Int(stripHeight)))")
            SyncNetwork.shared.push()
        case "alert":
            presentAlert(body)
        case "mini":
            applyMini(body)
        case "now":
            SyncAudio.shared.nowPlaying(
                title: body["title"] as? String ?? "SYNC",
                artist: body["artist"] as? String ?? "SYNC",
                playing: body["playing"] as? Bool ?? false,
                pos: (body["pos"] as? NSNumber)?.doubleValue ?? 0,
                dur: (body["dur"] as? NSNumber)?.doubleValue ?? 0,
                art: body["art"] as? String
            )
        case "chrome":
            setChromeVisible(body["visible"] as? Bool ?? true)
        case "tab":
            select(tab: body["tab"] as? String ?? "home")
        case "theme":
            applyTheme(accent: body["accent"] as? String, isLight: body["isLight"] as? Bool ?? false)
        case "menu":
            /* 방 화면 `···` 유리 버튼 · 설정 줄의 순정 UIMenu (빌드 7) */
            if #available(iOS 14.0, *) { SyncMenu.shared.handle(body) }
        default:
            break
        }
    }

    /// 웹 테마 → 네이티브 색·밝기 (탭바 tint · 미니 플레이어 게이지 · 다크/라이트) (12/02)
    private func applyTheme(accent: String?, isLight: Bool) {
        let style: UIUserInterfaceStyle = isLight ? .light : .dark
        let color = accent.flatMap { UIColor(syncHex: $0) }
        if let c = color { tabC?.tabBar.tintColor = c }
        tabC?.overrideUserInterfaceStyle = style
        if let m = mini {
            m.overrideUserInterfaceStyle = style
            if let c = color { m.setAccent(c) }
        }
    }

    private func applyMini(_ body: [String: Any]) {
        guard let m = mini else { return }
        let show = body["show"] as? Bool ?? false
        miniShown = show && chromeVisible
        m.isHidden = !miniShown
        if let t = body["title"] as? String { m.title.text = t }
        if let s = body["sub"] as? String { m.sub.text = s }
        m.setPlaying(body["playing"] as? Bool ?? false)
        let pct = (body["pct"] as? NSNumber)?.doubleValue ?? 0
        layout()
        m.setProgress(CGFloat(pct / 100.0))
        m.setArt(body["art"] as? String)
    }

    private func setChromeVisible(_ on: Bool) {
        chromeVisible = on
        tabC?.view.isHidden = !on
        tabC?.view.isUserInteractionEnabled = on
        if let m = mini { m.isHidden = !(on && miniShown) }
        /* 자리·층을 다시 잡는다 — 화면을 돌리거나 웹뷰가 자리를 바꾼 뒤에도
           탭바가 엉뚱한 곳에 가 있거나 웹뷰 뒤로 가려지지 않게 (빌드 9) */
        if on { layout() }
        SyncWeb.shared.eval("document.documentElement.style.setProperty('--nt-inset','\(on ? Int(stripHeight) : 0)px')")
        SyncWeb.shared.eval("window.__nativeChromeShown && window.__nativeChromeShown(\(on ? "true" : "false"));")
    }

    /// 웹 상태를 모를 때를 대비한 재정렬 (빌드 9) — 화면 복귀·회전·페이지 재로드 뒤에 부른다
    func reassert() {
        attach(window: window)
        layout()
        if chromeVisible {
            tabC?.view.isHidden = false
            tabC?.view.isUserInteractionEnabled = true
            if let m = mini { m.isHidden = !miniShown }
        }
        if #available(iOS 14.0, *) { if let h = SyncMenu.shared.hostView(), !h.isHidden { h.superview?.bringSubviewToFront(h) } }
    }

    // MARK: 확인 창 — 애플 순정 팝업 (12/03)
    /// 웹이 nativeUI {type:'alert', id, title, message, style:'alert'|'sheet', buttons:[{title, style}]} 를 보내면
    /// UIAlertController 로 띄우고, 고른 버튼 번호를 window.__nativeAlertResult(id, index) 로 돌려준다.
    /// · 버튼 색: cancel → 취소(굵게), destructive → 빨강, 그 외 기본
    /// · 아이패드·가로에서는 actionSheet 는 popover 기준점이 필요해 화면 아래를 잡아 준다
    private func presentAlert(_ body: [String: Any]) {
        let id = (body["id"] as? String ?? "").replacingOccurrences(of: "'", with: "")
        let title = body["title"] as? String
        let message = body["message"] as? String
        let sheet = (body["style"] as? String) == "sheet"
        let items = body["buttons"] as? [[String: Any]] ?? []
        let alert = UIAlertController(title: title, message: message,
                                      preferredStyle: sheet ? .actionSheet : .alert)
        for (i, b) in items.enumerated() {
            let t = b["title"] as? String ?? "확인"
            let st = b["style"] as? String ?? "default"
            var style: UIAlertAction.Style = .default
            if st == "cancel" { style = .cancel } else if st == "destructive" { style = .destructive }
            alert.addAction(UIAlertAction(title: t, style: style) { _ in
                SyncHaptics.shared.tick()
                SyncWeb.shared.eval("window.__nativeAlertResult && window.__nativeAlertResult('\(id)', \(i));")
            })
        }
        DispatchQueue.main.async { [weak self] in
            var top = self?.window?.rootViewController
            while let p = top?.presentedViewController { top = p }
            guard let host = top else { return }
            if let pop = alert.popoverPresentationController, let v = host.view {
                pop.sourceView = v
                pop.sourceRect = CGRect(x: v.bounds.midX, y: v.bounds.maxY - 30, width: 1, height: 1)
                pop.permittedArrowDirections = []
            }
            host.present(alert, animated: true)
        }
    }
}

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        SafeAreaInjector.shared.window = window
        /* 백그라운드에서도 소리가 이어지게 — 오디오 세션·잠금화면 컨트롤 (12/02 밤) */
        SyncAudio.shared.start()
        /* 셀룰러 감지 — 웹의 저데이터 모드가 이 값을 쓴다 (12/03) */
        SyncNetwork.shared.start()
        SyncChrome.shared.attach(window: window)
        /* 화면을 돌리면 안전 영역이 달라진다 (가로에서는 위아래가 0, 양옆이 생긴다) */
        NotificationCenter.default.addObserver(forName: UIDevice.orientationDidChangeNotification, object: nil, queue: .main) { _ in
            SafeAreaInjector.shared.apply(force: true)
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) {
                SafeAreaInjector.shared.apply(force: true)
            }
        }
        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {
        // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
        // Use this method to pause ongoing tasks, disable timers, and invalidate graphics rendering callbacks. Games should use this method to pause the game.
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
        // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
        /* 화면을 나가도 소리와 '지금 재생'이 살아 있게 — 세션을 다시 열고 잠금화면·다이나믹 아일랜드 정보를 밀어 준다 (12/02) */
        SyncAudio.shared.reactivate()
        SyncAudio.shared.reassert()
        SyncWeb.shared.eval("window.nativeResumeAudio && window.nativeResumeAudio()")
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.
        SafeAreaInjector.shared.window = window
        SafeAreaInjector.shared.start()
        SyncChrome.shared.window = window
        SyncChrome.shared.attach(window: window)
        SyncChrome.shared.startPolling()
        SyncChrome.shared.reassert()          /* 탭바·`···` 자리와 층을 다시 올린다 (빌드 9) */
        SyncHaptics.shared.prepare()          // 앱으로 돌아올 때마다 Taptic 엔진을 다시 대기시킨다 (12/03)
        SyncAudio.shared.reactivate()
        SyncNetwork.shared.start()
        SyncNetwork.shared.push()             // 회선이 바뀐 채로 돌아왔을 수 있다
    }

    func applicationWillTerminate(_ application: UIApplication) {
        // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    }

    func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        // Called when the app was launched with a url. Feel free to add additional processing here,
        // but if you want the App API to support tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(app, open: url, options: options)
    }

    func application(_ application: UIApplication, continue userActivity: NSUserActivity, restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void) -> Bool {
        // Called when the app was launched with an activity, including Universal Links.
        // Feel free to add additional processing here, but if you want the App API to support
        // tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(application, continue: userActivity, restorationHandler: restorationHandler)
    }

}
