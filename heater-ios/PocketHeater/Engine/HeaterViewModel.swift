import Foundation
import SwiftUI
import UIKit

/// Drives the heating engine and publishes everything the UI shows.
@MainActor
final class HeaterViewModel: ObservableObject {
    // MARK: - Controls

    @Published var level: HeatingLevel = .medium
    @Published var toggles = HardwareToggles() {
        didSet {
            guard toggles != oldValue else { return }
            if isRunning {
                hardware.apply(toggles: toggles, heating: true)
            }
        }
    }
    @Published var autoStopOnCritical = true
    @Published var showExtremeAlert = false

    // MARK: - Live state

    @Published private(set) var isRunning = false
    @Published private(set) var elapsed: TimeInterval = 0
    @Published private(set) var thermalState: ProcessInfo.ThermalState = ProcessInfo.processInfo.thermalState
    @Published private(set) var batteryLevel: Float = -1
    @Published private(set) var batteryState: UIDevice.BatteryState = .unknown
    @Published private(set) var activeThreadCount = 0
    @Published private(set) var gpuActive = false
    @Published private(set) var audioActive = false
    @Published private(set) var statusMessage: String?
    @Published private(set) var torchAvailable = false

    private enum PendingExtremeAction {
        case none
        case start
        case switchLevel
    }

    private let cpu = CPULoader()
    private let gpu = MetalLoader()
    private let audio = AudioLoader()
    private let hardware = HardwareController()

    private var timer: Timer?
    private var startDate: Date?
    private var pendingExtremeAction: PendingExtremeAction = .none

    // MARK: - Lifecycle

    init() {
        UIDevice.current.isBatteryMonitoringEnabled = true
        torchAvailable = hardware.hasTorch
        hardware.onCameraPermissionDenied = { [weak self] in
            Task { @MainActor in
                guard let self else { return }
                if self.toggles.camera {
                    self.toggles.camera = false
                }
                self.statusMessage = "카메라 권한이 없어서 카메라 가열은 자동으로 꺼졌어."
            }
        }
        refreshSystemState()
        let timer = Timer(timeInterval: 0.25, repeats: true) { [weak self] _ in
            Task { @MainActor in
                self?.tick()
            }
        }
        RunLoop.main.add(timer, forMode: .common)
        self.timer = timer
    }

    // MARK: - User actions

    func toggleRequested() {
        if isRunning {
            stopHeating()
        } else {
            requestStart()
        }
    }

    private func requestStart() {
        guard !isRunning else { return }
        if level.requiresConfirmation {
            pendingExtremeAction = .start
            showExtremeAlert = true
            return
        }
        startHeating()
    }

    func confirmExtreme() {
        let action = pendingExtremeAction
        pendingExtremeAction = .none
        showExtremeAlert = false
        if level != .extreme {
            level = .extreme
        }
        switch action {
        case .start:
            startHeating()
        case .switchLevel:
            applyWorkloads()
        case .none:
            break
        }
    }

    func cancelExtreme() {
        pendingExtremeAction = .none
        showExtremeAlert = false
    }

    func select(level newLevel: HeatingLevel) {
        guard newLevel != level else { return }
        if newLevel.requiresConfirmation && isRunning {
            pendingExtremeAction = .switchLevel
            showExtremeAlert = true
            return
        }
        level = newLevel
        if isRunning {
            applyWorkloads()
        }
    }

    /// Stops every heat source and restores the hardware toggles.
    func stopHeating(message: String? = nil) {
        guard isRunning else { return }
        isRunning = false
        cpu.stop()
        gpu.stop()
        audio.stop()
        activeThreadCount = 0
        gpuActive = false
        audioActive = false
        hardware.restoreAll()
        startDate = nil
        if let message {
            statusMessage = message
        }
    }

    func handleScenePhase(_ phase: ScenePhase) {
        guard phase == .background else { return }
        if isRunning {
            stopHeating(message: "앱을 나가서 안전을 위해 자동으로 멈췄어.")
        } else {
            hardware.restoreAll()
        }
    }

    // MARK: - Engine

    private func startHeating() {
        guard !isRunning else { return }
        statusMessage = nil
        isRunning = true
        startDate = Date()
        elapsed = 0
        applyWorkloads()
    }

    private func applyWorkloads() {
        guard isRunning else { return }
        let cores = ProcessInfo.processInfo.activeProcessorCount
        let profile = level.profile(cores: cores)

        cpu.stop()
        gpu.stop()
        audio.stop()

        activeThreadCount = cpu.start(threadCount: profile.cpuThreads, heavy: profile.heavyCPU)

        if profile.gpuGrid > 0, profile.gpuIterations > 0, profile.gpuPasses > 0 {
            gpuActive = gpu.start(grid: profile.gpuGrid, iterations: profile.gpuIterations, passes: profile.gpuPasses)
        } else {
            gpuActive = false
        }

        if profile.audioVoices > 0 {
            audioActive = audio.start(voices: profile.audioVoices)
        } else {
            audioActive = false
        }

        hardware.apply(toggles: toggles, heating: true)
    }

    // MARK: - Periodic refresh

    private func tick() {
        refreshSystemState()
        if isRunning, let startDate {
            elapsed = Date().timeIntervalSince(startDate)
        }
        if isRunning, thermalState == .critical, autoStopOnCritical {
            stopHeating(message: "기기가 과열돼서 안전을 위해 자동으로 멈췄어. 좀 식힌 뒤에 다시 켜 줘.")
        }
    }

    private func refreshSystemState() {
        let process = ProcessInfo.processInfo
        if process.thermalState != thermalState {
            thermalState = process.thermalState
        }
        let device = UIDevice.current
        if device.batteryLevel != batteryLevel {
            batteryLevel = device.batteryLevel
        }
        if device.batteryState != batteryState {
            batteryState = device.batteryState
        }
    }

    // MARK: - Derived display values

    var subtitle: String {
        if isRunning {
            return level.runningSubtitle
        }
        return "누르면 CPU·GPU가 열을 내기 시작해"
    }

    var elapsedText: String {
        let total = max(0, Int(elapsed))
        return String(format: "%02d:%02d", total / 60, total % 60)
    }

    var thermalTitle: String {
        switch thermalState {
        case .nominal: return "정상"
        case .fair: return "따뜻함"
        case .serious: return "뜨거움"
        case .critical: return "과열 주의"
        @unknown default: return "알 수 없음"
        }
    }

    var thermalIcon: String {
        switch thermalState {
        case .nominal: return "thermometer.low"
        case .fair: return "thermometer.medium"
        case .serious: return "thermometer.high"
        case .critical: return "exclamationmark.triangle.fill"
        @unknown default: return "thermometer.medium"
        }
    }

    var thermalTint: Color {
        switch thermalState {
        case .nominal: return Color(red: 0.35, green: 0.85, blue: 0.55)
        case .fair: return Color(red: 0.98, green: 0.80, blue: 0.35)
        case .serious: return Color(red: 0.98, green: 0.57, blue: 0.24)
        case .critical: return Color(red: 0.95, green: 0.32, blue: 0.30)
        @unknown default: return .white
        }
    }

    var batteryText: String {
        guard batteryLevel >= 0 else { return "--%" }
        let percent = Int((batteryLevel * 100).rounded())
        switch batteryState {
        case .charging: return "\(percent)% · 충전 중"
        case .full: return "\(percent)% · 충전 완료"
        case .unplugged: return "\(percent)%"
        case .unknown: return "\(percent)%"
        @unknown default: return "\(percent)%"
        }
    }

    var batteryIcon: String {
        if batteryState == .charging { return "battery.100.bolt" }
        let value = batteryLevel < 0 ? 0.5 : batteryLevel
        if value >= 0.85 { return "battery.100" }
        if value >= 0.6 { return "battery.75" }
        if value >= 0.35 { return "battery.50" }
        if value >= 0.15 { return "battery.25" }
        return "battery.0"
    }

    var batteryTint: Color {
        switch batteryState {
        case .charging, .full: return Color(red: 0.35, green: 0.85, blue: 0.55)
        default: return .white.opacity(0.85)
        }
    }
}
