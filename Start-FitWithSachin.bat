@echo off
title FitWithSachin Server
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
echo Starting FitWithSachin...
echo Close this window when you are done using the app.
start "" /b cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:4173/"
call npm.cmd run preview -- --port 4173 --host
pause
