@echo off
title Push Project to GitHub
echo ========================================================
echo         Push Cloud Project to Your GitHub Repo
echo ========================================================
echo.
git branch -M main
echo Pushing your local code to GitHub (overwriting default repo files)...
echo.
git push -u origin main --force
echo.
if errorlevel 1 (
    echo.
    echo If prompted to sign in, please complete sign-in in your browser window.
) else (
    echo.
    echo ========================================================
    echo   Successfully pushed your project to GitHub!
    echo ========================================================
)
echo.
pause
