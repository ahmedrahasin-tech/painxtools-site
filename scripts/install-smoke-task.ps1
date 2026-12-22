# PAIN AUTH - install (or update) the daily Windows scheduled task for the live smoke test.
#
# Usage (normal user, no admin needed):
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\install-smoke-task.ps1
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\install-smoke-task.ps1 -Time "09:30"
# Remove it later:
#   schtasks /delete /tn PainAuthSmokeTest /f

param(
  [string]$Time = "10:00",
  [string]$TaskName = "PainAuthSmokeTest"
)

$ErrorActionPreference = "Stop"
$runner = Join-Path $PSScriptRoot "smoke-daily.ps1"
if (-not (Test-Path $runner)) { throw "runner not found: $runner" }

$arg = '-NoProfile -ExecutionPolicy Bypass -File "' + $runner + '"'
$action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument $arg
$trigger = New-ScheduledTaskTrigger -Daily -At $Time
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
$desc = "PAIN AUTH daily live smoke test (node smoke.js --live)"

Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Settings $settings -Description $desc -Force | Out-Null

Write-Output ("Installed scheduled task '" + $TaskName + "' - runs daily at " + $Time + ".")
Write-Output ("Run now:      schtasks /run /tn " + $TaskName)
Write-Output "Check result: logs\smoke-last.txt  (full log: logs\smoke-YYYY-MM-DD.log)"
Write-Output ("Remove:       schtasks /delete /tn " + $TaskName + " /f")
