# Push Changes to GitHub Script
# This script checks git status, commits changes, and pushes to GitHub

$ErrorActionPreference = "Continue"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Checking git status and pushing changes" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if git is initialized
if (-not (Test-Path .git)) {
    Write-Host "Git repository not initialized. Initializing now..." -ForegroundColor Yellow
    git init
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Error: Failed to initialize git repository" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
}

Write-Host "Checking git status..." -ForegroundColor Green
git status
Write-Host ""

Write-Host "Adding all changes..." -ForegroundColor Green
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to add files" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "Creating commit..." -ForegroundColor Green
$commitMessage = Read-Host "Enter commit message (or press Enter for default: 'Update: Latest changes')"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Update: Latest changes"
}

git commit -m $commitMessage
if ($LASTEXITCODE -ne 0) {
    Write-Host "Warning: No changes to commit or commit failed" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Checking remote repository..." -ForegroundColor Green
$remoteExists = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Adding remote repository..." -ForegroundColor Yellow
    git remote add origin https://github.com/Roshan1917/Vegas-25-Demo.git
} else {
    Write-Host "Updating remote URL..." -ForegroundColor Yellow
    git remote set-url origin https://github.com/Roshan1917/Vegas-25-Demo.git
}

Write-Host ""
Write-Host "Setting main branch..." -ForegroundColor Green
git branch -M main 2>$null

Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Green
Write-Host "Note: You may be prompted for authentication credentials" -ForegroundColor Yellow
git push -u origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Trying with master branch..." -ForegroundColor Yellow
    git push -u origin master
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "Error: Failed to push to remote" -ForegroundColor Red
        Write-Host ""
        Write-Host "Troubleshooting:" -ForegroundColor Yellow
        Write-Host "- Make sure you have authentication set up (SSH key or Personal Access Token)" -ForegroundColor Yellow
        Write-Host "- For HTTPS, you may need to use a Personal Access Token instead of password" -ForegroundColor Yellow
        Write-Host "- Check that the repository exists and you have push access" -ForegroundColor Yellow
        Read-Host "Press Enter to exit"
        exit 1
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Success! Changes pushed to GitHub" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Read-Host "Press Enter to exit"
