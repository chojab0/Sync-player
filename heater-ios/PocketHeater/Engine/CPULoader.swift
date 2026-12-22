import Accelerate
import Darwin
import Foundation

/// Burns CPU cycles on a pool of plain worker threads.
///
/// - light kernel: a stream of sin/cos/sqrt/log/exp work (used by 약하게 · 보통 · 최대)
/// - heavy kernel: memory bandwidth streaming + double-precision trig/log + SIMD4 (NEON) FMA
///   + Accelerate BLAS matrix multiply (used by 극한)
final class CPULoader {
    private static let maxThreads = 64

    private var threads: [Thread] = []
    private var tokens: [AtomicFlag] = []
    private let sink: UnsafeMutablePointer<Double>

    init() {
        sink = UnsafeMutablePointer<Double>.allocate(capacity: CPULoader.maxThreads)
        sink.initialize(repeating: 0, count: CPULoader.maxThreads)
    }

    deinit {
        sink.deinitialize(count: CPULoader.maxThreads)
        sink.deallocate()
    }

    /// Starts `threadCount` workers. Returns how many were actually started.
    @discardableResult
    func start(threadCount: Int, heavy: Bool) -> Int {
        stop()
        let count = min(max(0, threadCount), CPULoader.maxThreads)
        guard count > 0 else { return 0 }
        let sinkPointer = sink
        for slot in 0..<count {
            let token = AtomicFlag(true)
            tokens.append(token)
            let seed = 1.0001 + Double(slot) * 0.013
            let thread = Thread {
                if heavy {
                    CPULoader.heavyBurn(token: token, seed: seed, slot: slot, sink: sinkPointer)
                } else {
                    CPULoader.lightBurn(token: token, seed: seed, slot: slot, sink: sinkPointer)
                }
            }
            thread.name = "PocketHeater.CPU.\(slot)"
            thread.qualityOfService = .userInitiated
            thread.start()
            threads.append(thread)
        }
        return count
    }

    func stop() {
        for token in tokens {
            token.set(false)
        }
        tokens.removeAll()
        threads.removeAll()
    }

    // MARK: - Kernels

    private static func lightBurn(token: AtomicFlag, seed: Double, slot: Int, sink: UnsafeMutablePointer<Double>) {
        var x = seed
        var y = seed * 0.5 + 1.0
        while token.isSet {
            for _ in 0..<2048 {
                x = sin(x) * cos(x) + sqrt(abs(x)) + log(abs(x) + 1.1)
                y = exp(sin(y) * 0.5) * 0.5 + y * 0.5
                if x > 10000 { x = 1.0001 }
                if y > 10000 { y = 1.0001 }
            }
            sink[slot] = x + y
        }
    }

    private static func heavyBurn(token: AtomicFlag, seed: Double, slot: Int, sink: UnsafeMutablePointer<Double>) {
        // 1) Streaming buffers (about 2 MB per thread) for memory-bandwidth load.
        let streamCount = 131_072
        let streamA = UnsafeMutablePointer<Double>.allocate(capacity: streamCount)
        let streamB = UnsafeMutablePointer<Double>.allocate(capacity: streamCount)
        defer {
            streamA.deallocate()
            streamB.deallocate()
        }
        for i in 0..<streamCount {
            streamA[i] = Double(i & 97) * 0.013 + 1.0 + seed
            streamB[i] = streamA[i] * 0.5
        }

        // 2) 128 x 128 float matrices for Accelerate BLAS (AMX / NEON).
        let dim = 128
        let dim32 = Int32(dim)
        let matrixCount = dim * dim
        let matrixA = UnsafeMutablePointer<Float>.allocate(capacity: matrixCount)
        let matrixB = UnsafeMutablePointer<Float>.allocate(capacity: matrixCount)
        let matrixC = UnsafeMutablePointer<Float>.allocate(capacity: matrixCount)
        defer {
            matrixA.deallocate()
            matrixB.deallocate()
            matrixC.deallocate()
        }
        for i in 0..<matrixCount {
            matrixA[i] = Float((i % 89) + 1) * 0.01
            matrixB[i] = Float((i % 83) + 1) * 0.01
            matrixC[i] = 0
        }

        var x = seed
        var v0 = SIMD4<Float>(1.0001, 0.9999, 1.0002, 0.9998)
        var v1 = SIMD4<Float>(0.9998, 1.0002, 0.9999, 1.0001)
        let k0 = SIMD4<Float>(1.0000001, 0.9999999, 1.0000002, 0.9999998)
        let k1 = SIMD4<Float>(0.9999999, 1.0000001, 0.9999998, 1.0000002)
        let resetVector = SIMD4<Float>(repeating: 1.0)

        while token.isSet {
            // Memory bandwidth: stream both buffers back and forth.
            for i in 0..<streamCount {
                streamB[i] = streamA[i] * 1.0000001 + 0.5
            }
            for i in 0..<streamCount {
                streamA[i] = streamB[i] * 0.9999999 + 0.1
            }

            // Double-precision trig / log / exp loop.
            for _ in 0..<4096 {
                let s = sin(x + seed)
                let c = cos(x * 1.618 + seed)
                x = fma(s, c, sqrt(abs(x) + 1.0)) + log(abs(c) + 1.1) + exp(min(abs(s), 40.0) * 0.05)
                if x > 1.0e6 || x < -1.0e6 || x.isNaN {
                    x = seed
                }
            }

            // SIMD4<Float> FMA loop (compiles down to NEON on arm64).
            for _ in 0..<8192 {
                v0 = v0 * k0 + v1
                v1 = v1 * k1 - v0 * 0.0000001
                if v0.x.isNaN { v0 = resetVector }
                if v1.x.isNaN { v1 = resetVector }
            }

            // Accelerate BLAS matrix multiply (AMX / NEON).
            for _ in 0..<24 {
                cblas_sgemm(
                    CblasRowMajor, CblasNoTrans, CblasNoTrans,
                    dim32, dim32, dim32,
                    1.0, matrixA, dim32,
                    matrixB, dim32,
                    0.0, matrixC, dim32
                )
            }

            sink[slot] = x
                + streamA[streamCount - 1]
                + streamB[0]
                + Double(v0.x + v1.x)
                + Double(matrixC[matrixCount - 1])
        }
    }
}
