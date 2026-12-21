@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0START_CODELY.ps1" %*
if errorlevel 1 pause
endlocal
