import Foundation

/// A tiny thread-safe boolean shared between the main thread and worker threads.
final class AtomicFlag {
    private let lock = NSLock()
    private var value: Bool

    init(_ initial: Bool) {
        value = initial
    }

    var isSet: Bool {
        lock.lock()
        defer { lock.unlock() }
        return value
    }

    func set(_ newValue: Bool) {
        lock.lock()
        value = newValue
        lock.unlock()
    }
}
