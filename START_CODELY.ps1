[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$reviewData = Join-Path $projectRoot '.data\founder-review-isolated'
$accountsFile = Join-Path $reviewData 'accounts.json'
$port = 8080

Set-Location -LiteralPath $projectRoot

$listener = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
if ($listener) {
  $owner = Get-Process -Id $listener.OwningProcess -ErrorAction SilentlyContinue
  $description = if ($owner) { "$($owner.ProcessName) (PID $($owner.Id))" } else { "PID $($listener.OwningProcess)" }
  Write-Host "Port $port is already used by $description." -ForegroundColor Yellow
  Write-Host 'No process was stopped. Close the existing server yourself or choose which server should remain running.'
  exit 1
}

New-Item -ItemType Directory -Force -Path $reviewData | Out-Null
$env:CODELY_DATA_DIR = $reviewData
$env:HOST = '127.0.0.1'
$env:PORT = [string]$port

if (-not (Test-Path -LiteralPath $accountsFile)) {
  Write-Host 'This isolated review environment has no account yet.' -ForegroundColor Cyan
  Write-Host 'Create a local-only administrator now. The password is hidden and is not stored in Git.'
  & node tools/create-admin.js
  if ($LASTEXITCODE -ne 0) { throw 'Local account creation did not complete.' }
}

Write-Host "Starting Codely from $projectRoot" -ForegroundColor Green
Write-Host "Isolated data: $reviewData"
Write-Host 'Press Ctrl+C in this window to stop the local server.'

$server = Start-Process -FilePath 'node' -ArgumentList @('serve.js', '.', [string]$port) -WorkingDirectory $projectRoot -NoNewWindow -PassThru
try {
  $ready = $false
  for ($attempt = 0; $attempt -lt 40; $attempt++) {
    if ($server.HasExited) { throw "Codely stopped before it became ready (exit code $($server.ExitCode))." }
    try {
      $response = Invoke-WebRequest -Uri "http://127.0.0.1:$port/" -UseBasicParsing -TimeoutSec 1
      if ($response.StatusCode -eq 200) { $ready = $true; break }
    } catch { Start-Sleep -Milliseconds 250 }
  }
  if (-not $ready) { throw 'Codely did not become ready on port 8080.' }
  Write-Host 'Codely is ready at http://localhost:8080/' -ForegroundColor Green
  Start-Process 'http://localhost:8080/'
  Wait-Process -Id $server.Id
} finally {
  if (-not $server.HasExited) { Stop-Process -Id $server.Id -ErrorAction SilentlyContinue }
}

