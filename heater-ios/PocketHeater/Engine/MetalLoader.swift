import Foundation
import Metal

/// Saturates the GPU with a compute kernel on its own worker thread.
///
/// The shader is compiled at runtime from the source string below, so the
/// project needs no `.metal` build phase and builds cleanly with XcodeGen.
final class MetalLoader {
    /// Must match the mask inside `heaterKernel` (buffer holds this many float4 values).
    static let maxGrid = 8192

    private let queue: MTLCommandQueue?
    private let pipeline: MTLComputePipelineState?
    private let output: MTLBuffer?
    private var token: AtomicFlag?

    let isAvailable: Bool
    private(set) var lastError: String?

    init() {
        let device = MTLCreateSystemDefaultDevice()
        var queue: MTLCommandQueue?
        var pipeline: MTLComputePipelineState?
        var output: MTLBuffer?
        var failure: String?

        if let device {
            queue = device.makeCommandQueue()
            do {
                let library = try device.makeLibrary(source: MetalLoader.shaderSource, options: nil)
                if let function = library.makeFunction(name: "heaterKernel") {
                    pipeline = try device.makeComputePipelineState(function: function)
                } else {
                    failure = "heaterKernel function missing"
                }
            } catch {
                failure = error.localizedDescription
            }
            output = device.makeBuffer(
                length: MetalLoader.maxGrid * MemoryLayout<SIMD4<Float>>.stride,
                options: .storageModePrivate
            )
        } else {
            failure = "Metal device unavailable"
        }

        self.queue = queue
        self.pipeline = pipeline
        self.output = output
        self.lastError = failure
        self.isAvailable = (queue != nil && pipeline != nil && output != nil)
    }

    /// Starts the GPU load loop. Returns false when Metal is unavailable.
    @discardableResult
    func start(grid: Int, iterations: Int, passes: Int) -> Bool {
        stop()
        guard isAvailable, let queue, let pipeline, let output, iterations > 0, passes > 0 else {
            return false
        }
        let boundedGrid = min(max(grid, 256), MetalLoader.maxGrid)
        let token = AtomicFlag(true)
        self.token = token
        let thread = Thread { [weak self] in
            self?.run(
                token: token,
                queue: queue,
                pipeline: pipeline,
                output: output,
                grid: boundedGrid,
                iterations: iterations,
                passes: passes
            )
        }
        thread.name = "PocketHeater.Metal"
        thread.qualityOfService = .userInitiated
        thread.start()
        return true
    }

    func stop() {
        token?.set(false)
        token = nil
    }

    // MARK: - Worker thread

    private func run(
        token: AtomicFlag,
        queue: MTLCommandQueue,
        pipeline: MTLComputePipelineState,
        output: MTLBuffer,
        grid: Int,
        iterations: Int,
        passes: Int
    ) {
        let threadsPerGrid = MTLSize(width: grid, height: 1, depth: 1)
        let threadsPerGroup = MTLSize(width: 256, height: 1, depth: 1)
        var seed: Float = 0.001

        while token.isSet {
            guard let commandBuffer = queue.makeCommandBuffer() else { break }
            for _ in 0..<passes {
                guard let encoder = commandBuffer.makeComputeCommandEncoder() else { break }
                encoder.setComputePipelineState(pipeline)
                encoder.setBuffer(output, offset: 0, index: 0)
                var iterationCount = UInt32(iterations)
                seed += 0.137
                if seed > 100.0 { seed -= 100.0 }
                encoder.setBytes(&iterationCount, length: MemoryLayout<UInt32>.size, index: 1)
                encoder.setBytes(&seed, length: MemoryLayout<Float>.size, index: 2)
                encoder.dispatchThreads(threadsPerGrid: threadsPerGrid, threadsPerThreadgroup: threadsPerGroup)
                encoder.endEncoding()
            }
            commandBuffer.commit()
            commandBuffer.waitUntilCompleted()
            if commandBuffer.status == .error {
                // For example the app was backgrounded and the GPU went away.
                break
            }
        }
    }

    // MARK: - Shader

    private static let shaderSource = """
    #include <metal_stdlib>
    using namespace metal;

    kernel void heaterKernel(device float4 *out [[buffer(0)]],
                             constant uint &iterations [[buffer(1)]],
                             constant float &seed [[buffer(2)]],
                             uint gid [[thread_position_in_grid]]) {
        float4 z = float4(float(gid & 255u) * 0.011 + seed,
                          float((gid >> 8) & 255u) * 0.013 + seed * 0.7,
                          seed + 0.37,
                          0.71 + seed * 0.3);
        float4 acc = float4(0.0);
        for (uint i = 0; i < iterations; i++) {
            z = float4(z.x * z.x - z.y * z.y,
                       2.0 * z.x * z.y,
                       z.z * z.w + z.w * z.w,
                       z.w * z.z - z.x * z.w) + float4(0.285, 0.01, 0.123, 0.456);
            acc += float4(sin(z.x * 3.1 + seed) * cos(z.y * 2.7 + seed),
                          cos(z.z * 1.9) * sin(z.w * 2.3),
                          fma(z.x, z.y, sqrt(abs(z.w) + 1.0)),
                          fma(z.z, z.w, log(abs(z.x) + 1.0)));
        }
        out[gid & 8191u] = acc;
    }
    """
}
