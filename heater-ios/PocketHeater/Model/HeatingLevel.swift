import Foundation

/// How much work each heating level asks from the CPU, GPU and audio DSP.
struct HeatingProfile {
    let cpuThreads: Int
    let heavyCPU: Bool
    let gpuGrid: Int
    let gpuIterations: Int
    let gpuPasses: Int
    let audioVoices: Int
}

enum HeatingLevel: Int, CaseIterable, Identifiable {
    case low = 0
    case medium = 1
    case high = 2
    case extreme = 3

    var id: Int { rawValue }

    var title: String {
        switch self {
        case .low: return "약하게"
        case .medium: return "보통"
        case .high: return "최대"
        case .extreme: return "극한"
        }
    }

    /// Shown under the title while heating.
    var runningSubtitle: String {
        switch self {
        case .low: return "은은하게 따뜻해지는 중"
        case .medium: return "기분 좋게 데워지는 중"
        case .high: return "최대 화력으로 데우는 중"
        case .extreme: return "CPU·GPU·DSP·메모리 극한 풀로드 중"
        }
    }

    /// One-line description of the level, shown under the level picker.
    var detail: String {
        switch self {
        case .low: return "CPU 일부 코어만 가볍게 돌려"
        case .medium: return "CPU 절반 + 가벼운 Metal 연산"
        case .high: return "전체 CPU 코어 + 연속 Metal 연산"
        case .extreme: return "전체 CPU·GPU·DSP·메모리 한계까지"
        }
    }

    var requiresConfirmation: Bool { self == .extreme }

    func profile(cores: Int) -> HeatingProfile {
        let c = max(cores, 1)
        switch self {
        case .low:
            return HeatingProfile(
                cpuThreads: max(1, c / 3),
                heavyCPU: false,
                gpuGrid: 0,
                gpuIterations: 0,
                gpuPasses: 0,
                audioVoices: 0
            )
        case .medium:
            return HeatingProfile(
                cpuThreads: max(2, c / 2),
                heavyCPU: false,
                gpuGrid: 4096,
                gpuIterations: 128,
                gpuPasses: 1,
                audioVoices: 0
            )
        case .high:
            return HeatingProfile(
                cpuThreads: c,
                heavyCPU: false,
                gpuGrid: 8192,
                gpuIterations: 512,
                gpuPasses: 2,
                audioVoices: 0
            )
        case .extreme:
            return HeatingProfile(
                cpuThreads: min(c * 2, 64),
                heavyCPU: true,
                gpuGrid: 8192,
                gpuIterations: 2048,
                gpuPasses: 4,
                audioVoices: 6
            )
        }
    }
}
