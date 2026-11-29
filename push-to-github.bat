@echo off
title Push Updates to GitHub
echo ========================================================
echo         Pushing Clean Codebase to GitHub
echo ========================================================
echo.
git push origin main
echo.
if errorlevel 1 (
    echo If needed, use: git push origin main --force
) else (
    echo ========================================================
    echo      Successfully pushed latest changes to GitHub!
    echo ========================================================
)
echo.
pause
