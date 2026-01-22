@echo off
echo ========================================
echo Setting up Git repository and pushing to GitHub
echo ========================================
echo.

echo Step 1: Initializing git repository...
git init
if %errorlevel% neq 0 (
    echo Error: Failed to initialize git repository
    pause
    exit /b 1
)

echo.
echo Step 2: Adding all files...
git add .
if %errorlevel% neq 0 (
    echo Error: Failed to add files
    pause
    exit /b 1
)

echo.
echo Step 3: Creating initial commit...
git commit -m "Initial commit"
if %errorlevel% neq 0 (
    echo Error: Failed to create commit
    pause
    exit /b 1
)

echo.
echo Step 4: Adding remote repository...
git remote add origin https://github.com/Roshan1917/Vegas-25-Demo.git
if %errorlevel% neq 0 (
    echo Warning: Remote may already exist. Setting URL...
    git remote set-url origin https://github.com/Roshan1917/Vegas-25-Demo.git
)

echo.
echo Step 5: Setting main branch...
git branch -M main
if %errorlevel% neq 0 (
    echo Warning: Branch may already be main
)

echo.
echo Step 6: Pushing to GitHub...
echo Note: You may be prompted for authentication credentials
git push -u origin main
if %errorlevel% neq 0 (
    echo.
    echo Error: Failed to push to remote
    echo.
    echo Troubleshooting:
    echo - Make sure you have authentication set up (SSH key or Personal Access Token)
    echo - For HTTPS, you may need to use a Personal Access Token instead of password
    echo - Check that the repository exists and you have push access
    pause
    exit /b 1
)

echo.
echo ========================================
echo Success! Repository pushed to GitHub
echo ========================================
echo.
pause
