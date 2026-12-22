import AVFoundation
import CoreMedia
import UIKit

/// The extra hardware heat sources that can be switched on while heating.
struct HardwareToggles: Equatable {
    var maxBrightness = false
    var torch = false
    var camera = false
    var keepAwake = true
}

private final class FrameSink: NSObject, AVCaptureVideoDataOutputSampleBufferDelegate {
    func captureOutput(
        _ output: AVCaptureOutput,
        didOutput sampleBuffer: CMSampleBuffer,
        from connection: AVCaptureConnection
    ) {
        // Intentionally empty. The sensor → ISP → memory path is the heater;
        // simply delivering frames keeps the whole camera pipeline running.
    }
}

/// Applies and restores the hardware heat toggles:
/// screen brightness, torch, hidden camera ISP capture and the idle timer.
@MainActor
final class HardwareController {
    private(set) var brightnessApplied = false
    private(set) var torchActive = false
    private(set) var cameraActive = false
    private(set) var idleTimerDisabled = false

    var onCameraPermissionDenied: (() -> Void)?

    private var savedBrightness: CGFloat?
    private var wantsTorch = false
    private var wantsCamera = false

    private let sessionQueue = DispatchQueue(label: "com.chojab.pocketheater.camera")
    private var captureSession: AVCaptureSession?
    private var frameSink: FrameSink?

    var hasTorch: Bool {
        guard let device = AVCaptureDevice.default(for: .video) else { return false }
        return device.hasTorch
    }

    // MARK: - Apply / restore

    func apply(toggles: HardwareToggles, heating: Bool) {
        if heating && toggles.maxBrightness {
            applyMaxBrightness()
        } else {
            restoreBrightness()
        }

        setIdleTimerDisabled(heating && toggles.keepAwake)

        wantsTorch = heating && toggles.torch
        updateTorch()

        wantsCamera = heating && toggles.camera
        updateCamera()
    }

    func restoreAll() {
        restoreBrightness()
        setIdleTimerDisabled(false)
        wantsTorch = false
        updateTorch()
        wantsCamera = false
        updateCamera()
    }

    // MARK: - Screen brightness

    private var activeScreen: UIScreen? {
        UIApplication.shared.connectedScenes
            .compactMap { $0 as? UIWindowScene }
            .first?.screen
    }

    private func applyMaxBrightness() {
        guard let screen = activeScreen else { return }
        if savedBrightness == nil {
            savedBrightness = screen.brightness
        }
        if screen.brightness < 1.0 {
            screen.brightness = 1.0
        }
        brightnessApplied = true
    }

    private func restoreBrightness() {
        if let saved = savedBrightness, let screen = activeScreen {
            screen.brightness = min(max(saved, 0.0), 1.0)
        }
        savedBrightness = nil
        brightnessApplied = false
    }

    // MARK: - Idle timer

    private func setIdleTimerDisabled(_ disabled: Bool) {
        if UIApplication.shared.isIdleTimerDisabled != disabled {
            UIApplication.shared.isIdleTimerDisabled = disabled
        }
        idleTimerDisabled = disabled
    }

    // MARK: - Torch

    private func updateTorch() {
        guard let device = AVCaptureDevice.default(for: .video), device.hasTorch else {
            torchActive = false
            return
        }
        do {
            try device.lockForConfiguration()
            defer { device.unlockForConfiguration() }

            if wantsTorch, device.isTorchAvailable, device.isTorchModeSupported(.on) {
                try device.setTorchModeOn(level: AVCaptureDevice.maxAvailableTorchLevel)
                torchActive = true
            } else {
                if device.torchMode != .off {
                    device.torchMode = .off
                }
                torchActive = false
            }
        } catch {
            torchActive = false
        }
    }

    // MARK: - Hidden camera capture (ISP heat)

    private func updateCamera() {
        if wantsCamera {
            switch AVCaptureDevice.authorizationStatus(for: .video) {
            case .authorized:
                startCameraSession()
            case .notDetermined:
                AVCaptureDevice.requestAccess(for: .video) { [weak self] granted in
                    Task { @MainActor in
                        guard let self else { return }
                        if granted {
                            if self.wantsCamera {
                                self.startCameraSession()
                            }
                        } else {
                            self.cameraActive = false
                            self.onCameraPermissionDenied?()
                        }
                    }
                }
            default:
                cameraActive = false
                onCameraPermissionDenied?()
            }
        } else {
            stopCameraSession()
        }
    }

    private func startCameraSession() {
        if let existing = captureSession {
            if !existing.isRunning {
                sessionQueue.async {
                    existing.startRunning()
                }
            }
            cameraActive = true
            return
        }

        guard let device = AVCaptureDevice.default(.builtInWideAngleCamera, for: .video, position: .back)
            ?? AVCaptureDevice.default(for: .video)
        else {
            cameraActive = false
            return
        }

        let session = AVCaptureSession()
        session.beginConfiguration()
        if session.canSetSessionPreset(.hd4K3840x2160) {
            session.sessionPreset = .hd4K3840x2160
        } else if session.canSetSessionPreset(.high) {
            session.sessionPreset = .high
        }

        guard let input = try? AVCaptureDeviceInput(device: device), session.canAddInput(input) else {
            session.commitConfiguration()
            cameraActive = false
            return
        }
        session.addInput(input)

        let output = AVCaptureVideoDataOutput()
        output.alwaysDiscardsLateVideoFrames = true
        let sink = FrameSink()
        output.setSampleBufferDelegate(sink, queue: sessionQueue)
        guard session.canAddOutput(output) else {
            session.commitConfiguration()
            cameraActive = false
            return
        }
        session.addOutput(output)
        session.commitConfiguration()

        // Push the capture pipeline to 60 fps when the active format allows it.
        if let range = device.activeFormat.videoSupportedFrameRateRanges.first(where: { $0.maxFrameRate >= 60.0 }) {
            let fps = min(range.maxFrameRate, 60.0)
            let timescale = CMTimeScale(max(1, Int(fps.rounded())))
            do {
                try device.lockForConfiguration()
                let duration = CMTime(value: 1, timescale: timescale)
                device.activeVideoMinFrameDuration = duration
                device.activeVideoMaxFrameDuration = duration
                device.unlockForConfiguration()
            } catch {
                // Keep the default frame rate.
            }
        }

        frameSink = sink
        captureSession = session
        cameraActive = true
        sessionQueue.async {
            session.startRunning()
        }
    }

    private func stopCameraSession() {
        cameraActive = false
        guard let session = captureSession else { return }
        captureSession = nil
        frameSink = nil
        sessionQueue.async {
            if session.isRunning {
                session.stopRunning()
            }
        }
    }
}
