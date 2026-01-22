@echo off
echo ========================================
echo Policy Radar - Local Setup Script
echo ========================================
echo.

echo [1/6] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    echo Recommended version: 18.17 or later
    pause
    exit /b 1
)
echo ✓ Node.js is installed

echo.
echo [2/6] Checking pnpm installation...
pnpm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing pnpm...
    npm install -g pnpm
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install pnpm
        echo Please install pnpm manually: npm install -g pnpm
        pause
        exit /b 1
    )
)
echo ✓ pnpm is available

echo.
echo [3/6] Installing dependencies...
pnpm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed successfully

echo.
echo [4/6] Creating necessary directories...
if not exist "uploads" mkdir uploads
if not exist "reports" mkdir reports
echo ✓ Directories created

echo.
echo [5/6] Creating environment file...
if not exist ".env.local" (
    echo # Azure OpenAI Configuration > .env.local
    echo AZURE_OPENAI_API_KEY=51ba5d46601c477b844d3883af93463c >> .env.local
    echo AZURE_OPENAI_ENDPOINT=https://genai-trigent-openai.openai.azure.com/ >> .env.local
    echo AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4o-mini >> .env.local
    echo AZURE_OPENAI_API_VERSION=2024-02-15-preview >> .env.local
    echo. >> .env.local
    echo # Gmail SMTP Configuration >> .env.local
    echo SMTP_HOST=smtp.gmail.com >> .env.local
    echo SMTP_PORT=587 >> .env.local
    echo SMTP_USER=nithin_si@trigent.com >> .env.local
    echo SMTP_PASS=gaxb bfcp ubba kxwo >> .env.local
    echo. >> .env.local
    echo # Tesseract Configuration >> .env.local
    echo TESSERACT_PATH=C:\\Program Files\\Tesseract-OCR\\tesseract.exe >> .env.local
    echo TESSERACT_TESSDATA_PATH=C:\\Program Files\\Tesseract-OCR\\tessdata\\ >> .env.local
    echo. >> .env.local
    echo # File Storage >> .env.local
    echo UPLOAD_DIR=./uploads >> .env.local
    echo REPORTS_DIR=./reports >> .env.local
    echo. >> .env.local
    echo # Next.js Configuration >> .env.local
    echo NEXT_PUBLIC_APP_URL=http://localhost:3000 >> .env.local
    echo ✓ Environment file created
) else (
    echo ✓ Environment file already exists
)

echo.
echo [6/6] Checking Tesseract OCR installation...
if exist "C:\Program Files\Tesseract-OCR\tesseract.exe" (
    echo ✓ Tesseract OCR is installed
) else (
    echo WARNING: Tesseract OCR not found at default location
    echo Please install Tesseract OCR from: https://github.com/UB-Mannheim/tesseract/wiki
    echo Or update the TESSERACT_PATH in .env.local
)

echo.
echo ========================================
echo Setup completed successfully!
echo ========================================
echo.
echo To start the application:
echo   pnpm dev
echo.
echo The application will be available at:
echo   http://localhost:3000
echo.
echo Press any key to start the development server...
pause >nul

echo Starting development server...
pnpm dev
