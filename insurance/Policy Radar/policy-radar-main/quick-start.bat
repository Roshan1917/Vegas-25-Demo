@echo off
echo ========================================
echo Policy Radar - Quick Start
echo ========================================
echo.

echo Changing to project directory...
cd /d "C:\Users\nithi\OneDrive\Desktop\INTERNSHIP\Policy Radar"

echo Current directory: %CD%
echo.

echo Starting Policy Radar with Turbo mode...
echo The app will be available at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

pnpm dev --turbo
