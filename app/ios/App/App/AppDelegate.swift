import UIKit
import Capacitor
import WebKit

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

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        SafeAreaInjector.shared.window = window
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
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.
        SafeAreaInjector.shared.window = window
        SafeAreaInjector.shared.start()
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
