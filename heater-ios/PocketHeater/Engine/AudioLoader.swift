import AVFoundation
import AudioToolbox
import Foundation

/// Runs a silent `AVAudioEngine` graph whose source nodes do heavy per-sample
/// DSP on the audio render thread. The mixer volume is 0, so nothing is heard.
final class AudioLoader {
    /// Per-voice DSP state, touched only by that node's render block.
    private final class VoiceState {
        var phase: Double
        var f1: Double = 0.1
        var f2: Double = 0.2
        var f3: Double = 0.3
        var f4: Double = 0.4

        init(seed: Double) {
            phase = seed
        }
    }

    private var engine: AVAudioEngine?
    private var nodes: [AVAudioSourceNode] = []
    private var states: [VoiceState] = []
    private(set) var isRunning = false

    @discardableResult
    func start(voices: Int) -> Bool {
        stop()
        guard voices > 0 else { return false }

        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
            try session.setActive(true)
        } catch {
            return false
        }

        guard let format = AVAudioFormat(standardFormatWithSampleRate: 44100, channels: 2) else {
            return false
        }

        let engine = AVAudioEngine()
        var builtNodes: [AVAudioSourceNode] = []
        var builtStates: [VoiceState] = []
        let twoPi = 2.0 * Double.pi

        for voice in 0..<voices {
            let state = VoiceState(seed: Double(voice + 1) * 0.37 + 0.11)
            let node = AVAudioSourceNode(format: format) { _, _, frameCount, audioBufferList -> OSStatus in
                let abl = UnsafeMutableAudioBufferListPointer(audioBufferList)
                let frames = Int(frameCount)
                guard frames > 0, abl.count > 0 else { return noErr }

                var phase = state.phase
                var f1 = state.f1
                var f2 = state.f2
                var f3 = state.f3
                var f4 = state.f4

                for frame in 0..<frames {
                    // 16 stacked sine partials with a slow glide.
                    var s = 0.0
                    for k in 0..<16 {
                        phase += 0.001 + Double(k) * 0.00037
                        if phase > twoPi { phase -= twoPi }
                        s += sin(phase * Double(k + 1) + f1 * 0.5)
                    }
                    // Nonlinear waveshaping and a four-stage state-variable filter.
                    let drive = tanh(s * 0.25 + f2)
                    f1 = f1 * 0.99 + sin(drive + f3) * 0.01
                    f2 = f2 * 0.99 + cos(drive + f4) * 0.01
                    f3 = f3 * 0.99 + sin(f1 + drive) * 0.01
                    f4 = f4 * 0.99 + cos(f2 - drive) * 0.01
                    let sample = Float(drive * 0.0001)

                    for buffer in abl {
                        guard let mData = buffer.mData else { continue }
                        let pointer = mData.assumingMemoryBound(to: Float.self)
                        pointer[frame] = sample
                    }
                }

                state.phase = phase
                state.f1 = f1
                state.f2 = f2
                state.f3 = f3
                state.f4 = f4
                return noErr
            }
            engine.attach(node)
            engine.connect(node, to: engine.mainMixerNode, format: format)
            builtNodes.append(node)
            builtStates.append(state)
        }

        // Mute the output: the DSP still runs, but nothing reaches the speaker.
        engine.mainMixerNode.outputVolume = 0
        engine.prepare()
        do {
            try engine.start()
        } catch {
            return false
        }

        self.engine = engine
        self.nodes = builtNodes
        self.states = builtStates
        self.isRunning = true
        return true
    }

    func stop() {
        guard engine != nil || isRunning else { return }
        engine?.stop()
        for node in nodes {
            engine?.detach(node)
        }
        engine = nil
        nodes.removeAll()
        states.removeAll()
        isRunning = false
        try? AVAudioSession.sharedInstance().setActive(false, options: [.notifyOthersOnDeactivation])
    }
}
