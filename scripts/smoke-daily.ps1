# PAIN AUTH — daily live smoke test runner (Windows).
# Runs: node smoke.js --live
# Writes the full output to logs\smoke-YYYY-MM-DD.log and logs\smoke-last.txt.
# Exit code: 0 = all checks passed, 1 = a check failed, 2 = Node.js not found.
#
# Run by hand:   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\smoke-daily.ps1
# Install daily task: scripts\install-smoke-task.ps1

param(
  [string]$OutDir = ""
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
if (-not $OutDir) { $OutDir = Join-Path $root "logs" }
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

function Find-Node {
  $cmd = Get-Command node -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  $candidates = @(
    "D:\tools\nodeportable\node-v22.11.0-win-x64\node.exe",
    "$env:ProgramFiles\nodejs\node.exe",
    "$env:LOCALAPPDATA\Programs\nodejs\node.exe"
  )
  foreach ($c in $candidates) { if (Test-Path $c) { return $c } }
  return $null
}

$stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$logFile = Join-Path $OutDir ("smoke-" + (Get-Date -Format "yyyy-MM-dd") + ".log")
$lastFile = Join-Path $OutDir "smoke-last.txt"

$node = Find-Node
if (-not $node) {
  $msg = "[$stamp] FAILED: Node.js not found. Install Node 18+ or keep the portable Node folder."
  Add-Content -Path $logFile -Value $msg -Encoding UTF8
  Set-Content -Path $lastFile -Value $msg -Encoding UTF8
  Write-Output $msg
  exit 2
}

Push-Location $root
try {
  $out = & $node "smoke.js" "--live" 2>&1 | Out-String
  $code = $LASTEXITCODE
} finally {
  Pop-Location
}

$block = "[$stamp] exit=$code" + [Environment]::NewLine + $out
Add-Content -Path $logFile -Value $block -Encoding UTF8
Set-Content -Path $lastFile -Value $block -Encoding UTF8

Write-Output $out
if ($code -ne 0) {
  Write-Output "SMOKE TEST FAILED (exit $code) — see $lastFile"
} else {
  Write-Output "SMOKE TEST OK — full log: $logFile"
}
exit $code
