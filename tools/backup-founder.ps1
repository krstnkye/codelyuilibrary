[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$DataDir,
  [Parameter(Mandatory = $true)][string]$BackupRoot
)
$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$source = (Resolve-Path -LiteralPath $DataDir).Path
$backupBase = [IO.Path]::GetFullPath($BackupRoot)
if ($source -match '(?i)[\\/]OneDrive[\\/]' -or $backupBase -match '(?i)[\\/]OneDrive[\\/]') { throw 'Founder data and backups must remain outside automatic OneDrive synchronization.' }
$separator = [IO.Path]::DirectorySeparatorChar
$repoPrefix = $repo.TrimEnd([char[]]'\/') + $separator
$sourcePrefix = $source.TrimEnd([char[]]'\/') + $separator
$backupPrefix = $backupBase.TrimEnd([char[]]'\/') + $separator
if ($source -eq $repo -or $source.StartsWith($repoPrefix, [StringComparison]::OrdinalIgnoreCase) -or $backupBase -eq $repo -or $backupBase.StartsWith($repoPrefix, [StringComparison]::OrdinalIgnoreCase)) { throw 'Founder data and backups must remain outside the source repository.' }
if ($backupBase -eq $source -or $backupBase.StartsWith($sourcePrefix, [StringComparison]::OrdinalIgnoreCase) -or $source.StartsWith($backupPrefix, [StringComparison]::OrdinalIgnoreCase)) { throw 'The backup root and live founder directory must not overlap.' }
& node (Join-Path $repo 'tools\founder-environment-check.js') $source $repo | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'Founder data validation failed. No backup was created.' }
New-Item -ItemType Directory -Path $backupBase -Force | Out-Null
$target = Join-Path $backupBase ('codely-founder-backup-' + (Get-Date).ToUniversalTime().ToString('yyyyMMdd-HHmmss'))
if (Test-Path -LiteralPath $target) { throw 'The timestamped backup target already exists.' }
New-Item -ItemType Directory -Path $target | Out-Null
Get-ChildItem -LiteralPath $source -Force | Copy-Item -Destination $target -Recurse -Force
function Get-CodelySha256([string]$File) {
  $stream = [IO.File]::OpenRead($File)
  $algorithm = [Security.Cryptography.SHA256]::Create()
  try { return ([BitConverter]::ToString($algorithm.ComputeHash($stream))).Replace('-', '').ToLowerInvariant() }
  finally { $algorithm.Dispose(); $stream.Dispose() }
}
$rows = Get-ChildItem -LiteralPath $target -File -Recurse | Sort-Object FullName | ForEach-Object {
  $relative = $_.FullName.Substring($target.Length).TrimStart([char[]]'\/')
  $hash = Get-CodelySha256 $_.FullName
  "$hash  $relative"
}
$manifest = Join-Path $target 'SHA256SUMS.txt'
[IO.File]::WriteAllLines($manifest, $rows, (New-Object Text.UTF8Encoding($false)))
Write-Host "Private founder backup created: $target"
Write-Host "Files verified in manifest: $($rows.Count)"
