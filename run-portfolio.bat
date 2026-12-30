@echo off
title Arush Portfolio - Angular Dev Server
cd /d "%~dp0"

set "URL=http://localhost:4200"

echo ================================================
echo   Arush Portfolio - Angular Dev Server Launcher
echo ================================================

if not exist "node_modules" (
  echo [INFO] Installing dependencies first...
  call npm install
)

netstat -ano | findstr ":4200 " | findstr "LISTENING" >nul 2>&1
if %ERRORLEVEL%==0 (
  echo [OK] Angular dev server is already running at %URL%
  start "" "%URL%"
  exit /b 0
)

echo [INFO] Starting Angular dev server and opening Chrome at %URL% ...
call npm start -- --open
