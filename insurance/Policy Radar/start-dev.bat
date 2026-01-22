@echo off
echo Starting Policy Radar Development Server...
echo.
cd /d "C:\Users\nithi\OneDrive\Desktop\INTERNSHIP\Policy Radar"
echo Current directory: %CD%
echo.
echo Starting server on http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
pnpm dev --turbo
