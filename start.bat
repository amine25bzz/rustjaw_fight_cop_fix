@echo off
cd /d "%~dp0"
node server.js
if errorlevel 1 (
  echo.
  echo Node.js was not found. Install it from https://nodejs.org or run: python -m http.server 8080
  pause
)
