@echo off
echo ========================================
echo Policy Radar - Performance Check
echo ========================================
echo.

echo [1/4] Checking Node.js performance...
node --version
echo.

echo [2/4] Checking available memory...
wmic OS get TotalVisibleMemorySize,FreePhysicalMemory /format:table
echo.

echo [3/4] Checking disk space...
dir "C:\Users\nithi\OneDrive\Desktop\INTERNSHIP\Policy Radar" /s /-c | find "bytes"
echo.

echo [4/4] Starting optimized development server...
echo Using Turbo mode for faster builds...
echo.

pnpm dev --turbo --port 3000
