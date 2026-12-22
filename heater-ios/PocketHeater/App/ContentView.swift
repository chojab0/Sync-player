import SwiftUI

struct ContentView: View {
    @StateObject private var vm = HeaterViewModel()
    @Environment(\.scenePhase) private var scenePhase

    private let amber = Color(red: 0.984, green: 0.573, blue: 0.235)
    private let ember = Color(red: 0.95, green: 0.30, blue: 0.24)

    var body: some View {
        ZStack {
            backgroundLayer
            ScrollView {
                VStack(spacing: 20) {
                    header
                    orbSection
                    dashboard
                    levelPicker
                    toggleCard
                    safetySection
                }
                .padding(.horizontal, 22)
                .padding(.top, 8)
                .padding(.bottom, 30)
            }
            .scrollIndicators(.hidden)
            .scrollBounceBehavior(.basedOnSize)
        }
        .preferredColorScheme(.dark)
        .onChange(of: scenePhase) { _, newPhase in
            vm.handleScenePhase(newPhase)
        }
        .alert("⚠️ 극한 모드 주의", isPresented: $vm.showExtremeAlert) {
            Button("취소", role: .cancel) { vm.cancelExtreme() }
            Button("극한 켜기", role: .destructive) { vm.confirmExtreme() }
        } message: {
            Text("CPU·GPU·오디오 DSP·메모리를 한계까지 돌려서 배터리가 아주 빨리 닳고 폰이 심하게 뜨거워질 수 있어. 너무 뜨겁거나 버벅이면 바로 꺼 줘!")
        }
    }

    private var glowColor: Color {
        vm.level == .extreme ? ember : amber
    }

    // MARK: - Background

    private var backgroundLayer: some View {
        ZStack {
            Color(red: 0.03, green: 0.03, blue: 0.035).ignoresSafeArea()
            TimelineView(.animation(minimumInterval: 1.0 / 24.0, paused: !vm.isRunning)) { timeline in
                let t = timeline.date.timeIntervalSinceReferenceDate
                let breathe = vm.isRunning ? (0.5 + 0.5 * sin(t * 2.1)) : 0.0
                RadialGradient(
                    colors: [
                        glowColor.opacity(vm.isRunning ? 0.22 + 0.13 * breathe : 0.05),
                        glowColor.opacity(0.0)
                    ],
                    center: UnitPoint(x: 0.5, y: 0.34),
                    startRadius: 8,
                    endRadius: 360 + 70 * breathe
                )
                .ignoresSafeArea()
            }
        }
    }

    // MARK: - Header

    private var header: some View {
        VStack(spacing: 8) {
            HStack(spacing: 6) {
                Circle()
                    .fill(vm.isRunning ? amber : Color.white.opacity(0.3))
                    .frame(width: 7, height: 7)
                    .shadow(color: vm.isRunning ? amber.opacity(0.9) : .clear, radius: 5)
                Text(vm.isRunning ? "발열 중 · \(vm.level.title)" : "대기 중")
                    .font(.system(size: 12, weight: .semibold, design: .rounded))
                    .foregroundStyle(vm.isRunning ? Color(red: 1.0, green: 0.86, blue: 0.7) : Color.white.opacity(0.6))
            }
            .padding(.horizontal, 13)
            .padding(.vertical, 6)
            .background(Capsule().fill(Color.white.opacity(0.07)))
            .overlay(Capsule().stroke(Color.white.opacity(0.08), lineWidth: 1))

            Text("포켓 손난로")
                .font(.system(size: 30, weight: .bold, design: .rounded))
                .foregroundStyle(.white)

            Text(vm.subtitle)
                .font(.system(size: 14, weight: .medium))
                .foregroundStyle(.white.opacity(0.55))
                .multilineTextAlignment(.center)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    // MARK: - Orb (start / stop)

    private var orbSection: some View {
        ZStack {
            TimelineView(.animation(minimumInterval: 1.0 / 30.0, paused: !vm.isRunning)) { timeline in
                let t = timeline.date.timeIntervalSinceReferenceDate
                let breathe = vm.isRunning ? (0.5 + 0.5 * sin(t * 2.4)) : 0.0
                Circle()
                    .fill(glowColor.opacity(vm.isRunning ? 0.28 + 0.24 * breathe : 0.10))
                    .frame(width: 236 + 26 * breathe, height: 236 + 26 * breathe)
                    .blur(radius: 42)
            }
            orbButton
        }
        .frame(height: 252)
    }

    private var orbButton: some View {
        Button {
            vm.toggleRequested()
        } label: {
            ZStack {
                Circle()
                    .fill(
                        RadialGradient(
                            colors: vm.isRunning
                                ? [glowColor.opacity(0.55), glowColor.opacity(0.10)]
                                : [Color.white.opacity(0.16), Color.white.opacity(0.03)],
                            center: UnitPoint(x: 0.32, y: 0.26),
                            startRadius: 6,
                            endRadius: 150
                        )
                    )
                    .overlay(
                        Circle()
                            .stroke(
                                vm.isRunning ? glowColor.opacity(0.75) : Color.white.opacity(0.16),
                                lineWidth: 1.5
                            )
                    )
                VStack(spacing: 5) {
                    Image(systemName: vm.isRunning ? "stop.fill" : "flame.fill")
                        .font(.system(size: 24, weight: .semibold))
                        .foregroundStyle(vm.isRunning ? Color.white : amber.opacity(0.9))
                    Text(vm.isRunning ? "끄기" : "켜기")
                        .font(.system(size: 26, weight: .bold, design: .rounded))
                        .foregroundStyle(.white)
                    Text(vm.elapsedText)
                        .font(.system(size: 14, weight: .medium, design: .monospaced))
                        .foregroundStyle(.white.opacity(0.55))
                }
            }
            .frame(width: 190, height: 190)
            .shadow(color: glowColor.opacity(vm.isRunning ? 0.45 : 0.12), radius: vm.isRunning ? 30 : 16, x: 0, y: 10)
        }
        .buttonStyle(OrbButtonStyle())
        .accessibilityLabel(vm.isRunning ? "발열 끄기" : "발열 켜기")
    }

    // MARK: - Dashboard

    private var dashboard: some View {
        VStack(spacing: 10) {
            HStack(spacing: 10) {
                statTile(icon: vm.thermalIcon, label: "발열 상태", value: vm.thermalTitle, tint: vm.thermalTint)
                statTile(icon: vm.batteryIcon, label: "배터리", value: vm.batteryText, tint: vm.batteryTint)
            }
            HStack(spacing: 8) {
                workloadChip(
                    name: "CPU",
                    value: vm.isRunning ? "\(vm.activeThreadCount)스레드" : "대기",
                    active: vm.isRunning && vm.activeThreadCount > 0
                )
                workloadChip(name: "GPU", value: vm.gpuActive ? "가동 중" : "꺼짐", active: vm.gpuActive)
                workloadChip(name: "DSP", value: vm.audioActive ? "가동 중" : "꺼짐", active: vm.audioActive)
            }
            if let message = vm.statusMessage {
                HStack(spacing: 8) {
                    Image(systemName: "exclamationmark.triangle.fill")
                        .font(.system(size: 12, weight: .semibold))
                        .foregroundStyle(amber)
                    Text(message)
                        .font(.system(size: 12.5, weight: .medium))
                        .foregroundStyle(.white.opacity(0.82))
                        .fixedSize(horizontal: false, vertical: true)
                    Spacer(minLength: 0)
                }
                .padding(.horizontal, 12)
                .padding(.vertical, 9)
                .background(
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .fill(amber.opacity(0.12))
                )
            }
        }
    }

    private func statTile(icon: String, label: String, value: String, tint: Color) -> some View {
        HStack(spacing: 10) {
            Image(systemName: icon)
                .font(.system(size: 17, weight: .semibold))
                .foregroundStyle(tint)
                .frame(width: 30, height: 30)
                .background(Circle().fill(tint.opacity(0.16)))
            VStack(alignment: .leading, spacing: 2) {
                Text(label)
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundStyle(.white.opacity(0.5))
                Text(value)
                    .font(.system(size: 15, weight: .bold, design: .rounded))
                    .foregroundStyle(.white)
                    .lineLimit(1)
                    .minimumScaleFactor(0.8)
            }
            Spacer(minLength: 0)
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 10)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(cardBackground(cornerRadius: 16))
    }

    private func workloadChip(name: String, value: String, active: Bool) -> some View {
        HStack(spacing: 6) {
            Circle()
                .fill(active ? amber : Color.white.opacity(0.25))
                .frame(width: 6, height: 6)
            Text(name)
                .font(.system(size: 11, weight: .bold))
                .foregroundStyle(.white.opacity(0.5))
            Text(value)
                .font(.system(size: 12, weight: .semibold, design: .rounded))
                .foregroundStyle(active ? Color.white : Color.white.opacity(0.45))
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 9)
        .background(cardBackground(cornerRadius: 12))
    }

    // MARK: - Level picker

    private var levelPicker: some View {
        VStack(spacing: 8) {
            HStack(spacing: 6) {
                ForEach(HeatingLevel.allCases) { item in
                    levelButton(item)
                }
            }
            .padding(5)
            .background(cardBackground(cornerRadius: 17))

            Text(vm.level.detail)
                .font(.system(size: 12, weight: .medium))
                .foregroundStyle(.white.opacity(0.45))
        }
    }

    private func levelButton(_ item: HeatingLevel) -> some View {
        let selected = vm.level == item
        return Button {
            vm.select(level: item)
        } label: {
            Text(item.title)
                .font(.system(size: 14, weight: .semibold))
                .foregroundStyle(levelForeground(item, selected: selected))
                .frame(maxWidth: .infinity)
                .padding(.vertical, 11)
                .background(
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .fill(levelFill(item, selected: selected))
                )
        }
        .buttonStyle(.plain)
    }

    private func levelForeground(_ item: HeatingLevel, selected: Bool) -> Color {
        if !selected { return Color.white.opacity(0.55) }
        return item == .extreme
            ? Color(red: 1.0, green: 0.80, blue: 0.80)
            : Color(red: 1.0, green: 0.93, blue: 0.85)
    }

    private func levelFill(_ item: HeatingLevel, selected: Bool) -> Color {
        guard selected else { return Color.clear }
        if item == .extreme { return ember.opacity(0.34) }
        return amber.opacity(0.26)
    }

    // MARK: - Hardware toggles

    private var toggleCard: some View {
        VStack(spacing: 0) {
            toggleRow(
                icon: "sun.max.fill",
                title: "화면 밝기 최대",
                subtitle: "화면 백라이트를 최대로 올려",
                isOn: $vm.toggles.maxBrightness
            )
            rowDivider
            toggleRow(
                icon: "flashlight.on.fill",
                title: "플래시(손전등)",
                subtitle: vm.torchAvailable ? "후면 LED를 최대로 켜" : "이 기기에서는 쓸 수 없어",
                isOn: $vm.toggles.torch,
                disabled: !vm.torchAvailable
            )
            rowDivider
            toggleRow(
                icon: "camera.fill",
                title: "카메라 ISP 가열",
                subtitle: "숨은 카메라 세션으로 ISP 칩을 달궈",
                isOn: $vm.toggles.camera
            )
            rowDivider
            toggleRow(
                icon: "lock.open.fill",
                title: "화면 꺼짐 방지",
                subtitle: "발열 중 화면이 잠들지 않아",
                isOn: $vm.toggles.keepAwake
            )
        }
        .background(cardBackground(cornerRadius: 20))
    }

    private var rowDivider: some View {
        Rectangle()
            .fill(Color.white.opacity(0.06))
            .frame(height: 1)
            .padding(.leading, 56)
    }

    private func toggleRow(
        icon: String,
        title: String,
        subtitle: String,
        isOn: Binding<Bool>,
        disabled: Bool = false
    ) -> some View {
        HStack(spacing: 12) {
            Image(systemName: icon)
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(isOn.wrappedValue ? amber : Color.white.opacity(0.5))
                .frame(width: 30, height: 30)
                .background(Circle().fill(Color.white.opacity(0.06)))
            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                    .font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(.white)
                Text(subtitle)
                    .font(.system(size: 11.5))
                    .foregroundStyle(.white.opacity(0.45))
            }
            Spacer(minLength: 8)
            Toggle("", isOn: isOn)
                .labelsHidden()
                .tint(amber)
                .disabled(disabled)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 10)
        .opacity(disabled ? 0.45 : 1)
    }

    // MARK: - Safety

    private var safetySection: some View {
        VStack(spacing: 10) {
            Toggle(isOn: $vm.autoStopOnCritical) {
                Text("과열(위험) 상태가 되면 자동으로 멈춤")
                    .font(.system(size: 13, weight: .medium))
                    .foregroundStyle(.white.opacity(0.75))
            }
            .tint(amber)
            .padding(.horizontal, 14)
            .padding(.vertical, 10)
            .background(cardBackground(cornerRadius: 14))

            Text("장시간 피부에 직접 대지 말고, 충전 중엔 특히 주의해. 뜨거우면 바로 꺼!")
                .font(.system(size: 12))
                .foregroundStyle(.white.opacity(0.4))
                .multilineTextAlignment(.center)
                .fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, 6)
        }
    }

    // MARK: - Shared styling

    private func cardBackground(cornerRadius: CGFloat) -> some View {
        RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
            .fill(Color.white.opacity(0.055))
            .overlay(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .stroke(Color.white.opacity(0.07), lineWidth: 1)
            )
    }
}

private struct OrbButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.95 : 1.0)
            .animation(.easeOut(duration: 0.15), value: configuration.isPressed)
    }
}
