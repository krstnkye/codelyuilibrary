[CmdletBinding()]
param(
  [string]$DataDir = $env:CODELY_FOUNDER_DATA_DIR,
  [string]$ApprovedCommit = $env:CODELY_APPROVED_COMMIT,
  [switch]$Sync,
  [switch]$CheckOnly
)
$ErrorActionPreference = 'Stop'
& (Join-Path $PSScriptRoot 'tools\start-founder.ps1') -DataDir $DataDir -ApprovedCommit $ApprovedCommit -Sync:$Sync -CheckOnly:$CheckOnly
exit $LASTEXITCODE
