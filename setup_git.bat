@echo off
cd /d "%~dp0"
git init
git add .
git commit -m "Initial commit"
echo.
echo Git repository initialized and initial commit created.
echo.
echo To push to a remote repository, run:
echo   git remote add origin YOUR_REMOTE_URL
echo   git branch -M main
echo   git push -u origin main
echo.
pause
