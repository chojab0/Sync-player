# 시계 EXE 스모크 테스트 — 빌드된 portable exe 를 실제로 띄워 본다.
#   1) 실행하면 http://127.0.0.1:47311/ 에 시계 페이지가 응답하는지
#   2) 창을 닫아도(WM_CLOSE) 프로세스와 서버가 살아 있는지 (트레이 상주)
# 실패하면 throw → 워크플로우가 실패로 표시된다.

param(
  [string]$ExePath
)

$ErrorActionPreference = 'Stop'
$port = 47311

function Stop-ClockProcesses {
  Get-Process | Where-Object { $_.ProcessName -like 'Sync*Clock*' } |
    ForEach-Object { try { $_.Kill() } catch {} }
}

if (-not $ExePath) {
  $ExePath = (Get-ChildItem (Join-Path $PSScriptRoot '..\dist\*.exe') | Select-Object -First 1).FullName
}
if (-not $ExePath -or -not (Test-Path $ExePath)) { throw '스모크: exe 를 찾을 수 없음' }

Stop-ClockProcesses
Write-Host "스모크: 실행 $ExePath ($([math]::Round((Get-Item $ExePath).Length/1MB,1)) MB)"
Start-Process -FilePath $ExePath | Out-Null

$served = $null
for ($i = 0; $i -lt 60; $i++) {
  Start-Sleep -Seconds 2
  try {
    $r = Invoke-WebRequest -Uri "http://127.0.0.1:$port/" -UseBasicParsing -TimeoutSec 3
    if ($r.StatusCode -eq 200 -and $r.Content -match 'css/clock.css') { $served = $r; break }
  } catch {}
}
if (-not $served) {
  Get-Process | Where-Object { $_.ProcessName -like 'Sync*Clock*' } | Select-Object Id, ProcessName | Format-Table | Out-String | Write-Host
  throw '스모크: 시계 페이지가 응답하지 않음'
}
Write-Host '스모크: 페이지 응답 OK'

$proc = Get-Process -Name 'Sync Clock' -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $proc) {
  $proc = Get-Process | Where-Object { $_.ProcessName -like 'Sync*Clock*' } | Select-Object -First 1
}
if (-not $proc) { throw '스모크: 앱 프로세스를 찾을 수 없음' }

$summary = '- 스모크: 페이지 응답 OK'
if ($proc.MainWindowHandle -ne 0) {
  $sig = '[DllImport("user32.dll")] public static extern bool PostMessage(System.IntPtr hWnd, uint Msg, System.IntPtr wParam, System.IntPtr lParam);'
  $win = Add-Type -MemberDefinition $sig -Name 'SmokeWinMsg' -Namespace 'Smoke' -PassThru
  $win::PostMessage($proc.MainWindowHandle, 0x0010, [IntPtr]::Zero, [IntPtr]::Zero) | Out-Null
  Write-Host '스모크: 창에 WM_CLOSE(X) 전송'
  Start-Sleep -Seconds 5

  if (-not (Get-Process -Id $proc.Id -ErrorAction SilentlyContinue)) {
    throw '스모크: 창을 닫자 프로세스가 종료됨 (트레이 상주 실패)'
  }
  $r = Invoke-WebRequest -Uri "http://127.0.0.1:$port/" -UseBasicParsing -TimeoutSec 5
  if ($r.StatusCode -ne 200) { throw '스모크: 창을 닫은 뒤 서버가 응답하지 않음' }
  Write-Host '스모크: 창을 닫아도 프로세스·서버 유지 OK (트레이 상주)'
  $summary = '- 스모크: 페이지 응답 OK · 창 닫아도 트레이에서 계속 동작 OK'
} else {
  Write-Host '스모크: 창 핸들이 없어 WM_CLOSE 테스트는 건너뜀 (헤드리스 러너)'
  $summary = '- 스모크: 페이지 응답 OK (창 핸들 없음 — 닫기 테스트 생략)'
}

if ($env:GITHUB_STEP_SUMMARY) {
  $summary | Out-File -FilePath $env:GITHUB_STEP_SUMMARY -Append -Encoding utf8
}

Stop-ClockProcesses
Write-Host '스모크: 정리 완료'
