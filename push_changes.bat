@echo off
echo ========================================
echo Checking git status and pushing changes
echo ========================================
echo.

echo Checking git status...
git status
if %errorlevel% neq 0 (
    echo.
    echo Git repository not initialized. Initializing now...
    git init
    git add .
    git commit -m "Initial commit"
    echo.
    echo Adding remote repository...
    git remote add origin https://github.com/Roshan1917/Vegas-25-Demo.git 2>nul
    if %errorlevel% neq 0 (
        git remote set-url origin https://github.com/Roshan1917/Vegas-25-Demo.git
    )
    git branch -M main
    echo.
    echo Pushing to GitHub...
    git push -u origin main
    pause
    exit /b
)

echo.
echo Adding all changes...
git add .
if %errorlevel% neq 0 (
    echo Error: Failed to add files
    pause
    exit /b 1
)

echo.
echo Creating commit...
git commit -m "Update: Latest changes"
if %errorlevel% neq 0 (
    echo Warning: No changes to commit, or commit failed
    echo Checking if remote is set up...
    git remote -v
    if %errorlevel% neq 0 (
        echo Adding remote repository...
        git remote add origin https://github.com/Roshan1917/Vegas-25-Demo.git
    )
    echo.
    echo Attempting to push...
    git push -u origin main
    if %errorlevel% neq 0 (
        git push -u origin master
    )
    pause
    exit /b
)

echo.
echo Checking remote repository...
git remote -v
if %errorlevel% neq 0 (
    echo Adding remote repository...
    git remote add origin https://github.com/Roshan1917/Vegas-25-Demo.git
) else (
    echo Updating remote URL if needed...
    git remote set-url origin https://github.com/Roshan1917/Vegas-25-Demo.git
)

echo.
echo Setting main branch...
git branch -M main 2>nul

echo.
echo Pushing to GitHub...
echo Note: You may be prompted for authentication credentials
git push -u origin main
if %errorlevel% neq 0 (
    echo Trying with master branch...
    git push -u origin master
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
)

echo.
echo ========================================
echo Success! Changes pushed to GitHub
echo ========================================
echo.
pause
