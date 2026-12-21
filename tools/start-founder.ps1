[CmdletBinding()]
param(
  [string]$DataDir = $env:CODELY_FOUNDER_DATA_DIR,
  [string]$ApprovedCommit = $env:CODELY_APPROVED_COMMIT,
  [switch]$Sync,
  [switch]$CheckOnly
)
$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
if (-not $DataDir) { throw 'Set CODELY_FOUNDER_DATA_DIR or pass -DataDir with the verified external founder data directory.' }
if (-not $ApprovedCommit -or $ApprovedCommit -notmatch '^[0-9a-fA-F]{40}$') { throw 'Set CODELY_APPROVED_COMMIT to the full independently accepted main commit.' }
$resolved = (Resolve-Path -LiteralPath $DataDir).Path
if ($resolved -match '(?i)[\\/](OneDrive|test-data|tests?|synthetic|tmp|temp)([\\/]|$)') { throw 'Founder startup refuses OneDrive, synthetic and temporary data directories.' }

$remote = (& git -C $repo remote get-url origin).Trim()
if ($LASTEXITCODE -ne 0 -or $remote -notmatch '(?i)(github\.com[:/])krstnkye/codelyuilibrary(?:\.git)?$') { throw 'This is not the authoritative Codely repository.' }
if ($Sync) {
  & npm.cmd --prefix $repo run sync
  if ($LASTEXITCODE -ne 0) { throw 'Synchronization failed. No server was started.' }
}
& npm.cmd --prefix $repo run doctor
if ($LASTEXITCODE -ne 0) { throw 'Workspace diagnostics failed. Preserve local changes and correct the reported problem.' }

$branch = (& git -C $repo branch --show-current).Trim()
$commit = (& git -C $repo rev-parse HEAD).Trim().ToLowerInvariant()
$remoteMain = (& git -C $repo rev-parse origin/main).Trim().ToLowerInvariant()
$changes = (& git -C $repo status --porcelain)
if ($branch -ne 'main') { throw "Founder startup requires the accepted main branch. Current branch: $branch" }
if ($changes) { throw 'Founder startup refuses a changed working tree. Preserve the changes in a task branch or worktree.' }
if ($commit -ne $remoteMain) { throw 'Local main and fetched GitHub main do not match.' }
if ($commit -ne $ApprovedCommit.ToLowerInvariant()) { throw "The running source is not the approved commit. Local: $commit" }

$node = (Get-Command node -ErrorAction Stop).Source
$check = & $node (Join-Path $repo 'tools\founder-environment-check.js') $resolved $repo
if ($LASTEXITCODE -ne 0) { throw 'Founder data validation failed. No server was started.' }
$safe = $check | ConvertFrom-Json
Write-Host 'Codely founder environment'
Write-Host "Source: main @ $commit"
Write-Host "Data: $($safe.label), $($safe.accountCount) account record(s), marker v$($safe.markerVersion)"
Write-Host 'Address: http://localhost:8080/'

$listener = Get-NetTCPConnection -LocalPort 8080 -State Listen -ErrorAction SilentlyContinue
if ($listener) {
  try {
    $running = Invoke-RestMethod -Uri 'http://localhost:8080/api/auth/session' -TimeoutSec 3
    if ($running.build.revision -eq $commit -and $running.dataEnvironment.id -eq 'founder') {
      Write-Host 'The approved founder server is already running on port 8080.'
      exit 0
    }
  } catch {}
  $owner = Get-Process -Id $listener.OwningProcess -ErrorAction SilentlyContinue
  throw "Port 8080 is owned by a different or unverifiable process (PID $($listener.OwningProcess), $($owner.ProcessName)). Stop it only after confirming ownership."
}
if ($CheckOnly) { Write-Host 'Founder startup preflight passed. No server was started.'; exit 0 }

$env:CODELY_DATA_DIR = $resolved
$env:CODELY_FOUNDER_DATA_DIR = $resolved
$env:CODELY_DATA_ENVIRONMENT = 'founder'
$env:CODELY_BETA = '0'
$env:CODELY_SOURCE_COMMIT = $commit
$env:CODELY_SOURCE_BRANCH = $branch
$env:CODELY_SOURCE_DIRTY = '0'
& $node (Join-Path $repo 'serve.js') $repo 8080
exit $LASTEXITCODE
