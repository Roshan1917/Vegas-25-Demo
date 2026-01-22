@echo off
cd /d "%~dp0"
git add .
git commit -m "Update: Latest changes"
git push origin main
if %errorlevel% neq 0 (
    git push origin master
)
pause
