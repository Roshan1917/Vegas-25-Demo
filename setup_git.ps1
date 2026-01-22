# Git Repository Setup Script
# This script initializes a git repository and prepares it for pushing to a remote

$ErrorActionPreference = "Stop"

Write-Host "Initializing git repository..." -ForegroundColor Green
git init

Write-Host "Adding all files..." -ForegroundColor Green
git add .

Write-Host "Creating initial commit..." -ForegroundColor Green
git commit -m "Initial commit"

Write-Host ""
Write-Host "Git repository initialized successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Add your remote repository:" -ForegroundColor Yellow
Write-Host "   git remote add origin YOUR_REMOTE_URL" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Set main branch:" -ForegroundColor Yellow
Write-Host "   git branch -M main" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. Push to remote:" -ForegroundColor Yellow
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
