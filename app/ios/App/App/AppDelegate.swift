import UIKit
import Capacitor
import WebKit

/// 아이폰 앱(WKWebView)에서는 env(safe-area-inset-*) 이 0 으로 오는 경우가 있어
/// 헤더·버튼이 상태바·다이나믹 아일랜드 밑으로 들어간다 (12/02 제보).
/// 실제 view.safeAreaInsets 를 CSS 변수(--safe-top/right/bottom/left)로 넣어 주고,
/// 웹 CSS 는 var(--safe-top, env(safe-area-inset-top, 0px)) 로 읽는다.
/// Main.storyboard 의 view controller 클래스가 이 클래스다.
class SyncBridgeViewController: CAPBridgeViewController {

    private var lastInsets = UIEdgeInsets(top: -1, left: -1, bottom: -1, right: -1)
    private var applyTimer: Timer?

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        pushSafeAreaInsets(force: true)
        /* 문서가 처음 만들어질 때 documentElement 가 새로 생길 수 있어 잠깐 여러 번 다시 넣는다 */
        applyTimer?.invalidate()
        var left = 12
        applyTimer = Timer.scheduledTimer(withTimeInterval: 0.4, repeats: true) { [weak self] timer in
            left -= 1
            self?.pushSafeAreaInsets(force: true)
            if left <= 0 { timer.invalidate() }
        }
    }

    override func viewSafeAreaInsetsDidChange() {
        super.viewSafeAreaInsetsDidChange()
        pushSafeAreaInsets(force: true)
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        pushSafeAreaInsets(force: false)
    }

    private func pushSafeAreaInsets(force: Bool) {
        guard let webView = self.webView else { return }
        var i = view.safeAreaInsets
        /* Capacitor 는 view 자체가 WKWebView 라, 이 값이 0 으로 오는 빌드도 있다 —
           그때는 창(window)의 안전 영역을 쓴다 (아이폰 상태바·홈 인디케이터) */
        if i.top == 0 && i.bottom == 0 && i.left == 0 && i.right == 0,
           let w = view.window?.safeAreaInsets, !(w.top == 0 && w.bottom == 0 && w.left == 0 && w.right == 0) {
            i = w
        }
        if !force && i == lastInsets { return }
        lastInsets = i
        let top = Int(i.top.rounded())
        let right = Int(i.right.rounded())
        let bottom = Int(i.bottom.rounded())
        let left = Int(i.left.rounded())
        let js = "(function(){var d=document.documentElement;if(!d||!d.style)return;"
            + "d.style.setProperty('--safe-top','\(top)px');"
            + "d.style.setProperty('--safe-right','\(right)px');"
            + "d.style.setProperty('--safe-bottom','\(bottom)px');"
            + "d.style.setProperty('--safe-left','\(left)px');"
            + "d.setAttribute('data-safe-insets','\(top),\(right),\(bottom),\(left)');})();"
        DispatchQueue.main.async {
            webView.evaluateJavaScript(js, completionHandler: nil)
        }
    }
}

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Override point for customization after application launch.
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
