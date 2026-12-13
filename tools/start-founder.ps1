[CmdletBinding()]
param(
  [string]$DataDir = $env:CODELY_FOUNDER_DATA_DIR
)
$ErrorActionPreference = 'Stop'
if (-not $DataDir) { throw 'Set CODELY_FOUNDER_DATA_DIR or pass -DataDir with the verified external founder data directory.' }
$resolved = (Resolve-Path -LiteralPath $DataDir).Path
if ($resolved -match '(?i)[\\/](test-data|tests?|synthetic|tmp|temp)([\\/]|$)') { throw 'Founder startup refuses a synthetic or temporary data directory.' }
$marker = Join-Path $resolved '.codely-environment.json'
$accounts = Join-Path $resolved 'accounts.json'
if (-not (Test-Path -LiteralPath $marker -PathType Leaf)) { throw 'The founder data marker is missing. Use the approved recovery procedure before startup.' }
if (-not (Test-Path -LiteralPath $accounts -PathType Leaf)) { throw 'The founder account store is missing.' }
$markerValue = Get-Content -LiteralPath $marker -Raw | ConvertFrom-Json
if ($markerValue.version -ne 1 -or $markerValue.environment -ne 'founder') { throw 'The founder data marker is invalid.' }
$node = Get-Command node -ErrorAction Stop
$repo = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$branch = 'packaged-source'
$commit = ''
$insideWorktree = (& git -C $repo rev-parse --is-inside-work-tree 2>$null)
if ($LASTEXITCODE -eq 0 -and ($insideWorktree -join '').Trim() -eq 'true') {
  $branch = (& git -C $repo branch --show-current).Trim()
  $commit = (& git -C $repo rev-parse HEAD).Trim()
} else {
  $manifestPath = Join-Path $repo 'Codely_Master_Manifest.json'
  if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf)) { throw 'The extracted source manifest is missing; the source commit cannot be verified.' }
  $manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
  if ($manifest.repository -ne 'https://github.com/krstnkye/codelyuilibrary.git' -or $manifest.branch -ne 'codex/codely-master-recovery') { throw 'The extracted source manifest does not identify the authorized Codely recovery branch.' }
  $commit = [string]$manifest.targetCommit
}
if ($commit -notmatch '^[0-9a-f]{40}$') { throw 'The source commit could not be verified.' }
if (Get-NetTCPConnection -LocalPort 8080 -State Listen -ErrorAction SilentlyContinue) { throw 'Port 8080 is already in use. Stop the existing Codely process explicitly before starting founder mode.' }
Write-Host "Codely founder environment"
Write-Host "Source: $branch @ $commit"
Write-Host "Data: $resolved"
Write-Host "Address: http://localhost:8080"
$env:CODELY_DATA_DIR = $resolved
$env:CODELY_DATA_ENVIRONMENT = 'founder'
& $node.Source (Join-Path $repo 'serve.js') $repo 8080
exit $LASTEXITCODE
