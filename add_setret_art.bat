@echo off
cd /d "%~dp0"
if "%~1"=="" (node add_setret_art.js) else (node add_setret_art.js %1)
pause
