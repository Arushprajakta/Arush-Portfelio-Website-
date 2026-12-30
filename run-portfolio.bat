@echo off
title Arush Portfolio - Local Preview Launcher
cd /d "%~dp0"

set "URL=http://127.0.0.1:4173"
set "CHROME=C:\Program Files\Google\Chrome\Application\chrome.exe"
set "CHROME_X86=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"

echo ================================================
echo   Arush Portfolio - Local Preview Launcher
echo ================================================

netstat -ano | findstr ":4173 " | findstr "LISTENING" >nul 2>&1
if %ERRORLEVEL%==0 (
  echo [OK] Server already running at %URL%
  goto open_browser
)

where python >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
  echo [WARN] Python not found on PATH. Opening index.html directly...
  set "URL=%~dp0index.html"
  goto open_browser
)

echo [INFO] Starting local server on %URL% ...
start "Portfolio Server (4173)" /min python -m http.server 4173 --bind 127.0.0.1
timeout /t 2 /nobreak >nul

:open_browser
echo [INFO] Opening %URL% in Chrome...
if exist "%CHROME%" (
  start "" "%CHROME%" "%URL%"
) else if exist "%CHROME_X86%" (
  start "" "%CHROME_X86%" "%URL%"
) else (
  start "" "%URL%"
)
echo [DONE] Website launched.
