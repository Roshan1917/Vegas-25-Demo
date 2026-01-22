@echo off
echo Starting Policy Radar...
echo.
echo Installing dependencies (if needed)...
call pnpm install
echo.
echo Starting development server...
echo The app will open in your browser at http://localhost:3000
echo.
call pnpm dev --turbo
