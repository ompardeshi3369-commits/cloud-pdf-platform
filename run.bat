@echo off
title Cloud-Native PDF Platform Dev Server
echo ========================================================
echo   Starting Cloud-Native Serverless Document Platform
echo ========================================================
echo.
echo Opening server at http://localhost:8080 ...
echo Press Ctrl+C anytime to stop.
echo.
call npm.cmd run dev
pause
