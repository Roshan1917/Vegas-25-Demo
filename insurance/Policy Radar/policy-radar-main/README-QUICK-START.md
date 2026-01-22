# 🚀 Policy Radar - Quick Start Guide

## ✅ **EASIEST WAY TO START THE APP**

### **Option 1: Double-click the batch file (Recommended)**
1. Double-click `quick-start.bat` in your project folder
2. Wait for the server to start
3. Open http://localhost:3000 in your browser

### **Option 2: Manual commands**
If you prefer to use the terminal:

1. **Open PowerShell or Command Prompt**
2. **Navigate to the project folder:**
   ```powershell
   cd "C:\Users\nithi\OneDrive\Desktop\INTERNSHIP\Policy Radar"
   ```
3. **Start the server:**
   ```powershell
   pnpm dev --turbo
   ```
4. **Open your browser to:** http://localhost:3000

## 🎯 **What Each File Does**

- `quick-start.bat` - **Use this!** Automatically navigates to the right folder and starts the server
- `start-dev.bat` - Alternative batch file (same as quick-start)
- `run.bat` - Original batch file with dependency installation
- `setup-local.bat` - Full setup script (run once only)

## ⚡ **Why Use `--turbo`?**

The `--turbo` flag makes the app load **much faster** by:
- Using Turbopack instead of Webpack
- Faster hot reloads
- Better caching
- Faster startup times

## 🔧 **If Something Goes Wrong**

1. **Close all terminals**
2. **Double-click `quick-start.bat`**
3. **Wait for "Ready" message**
4. **Open http://localhost:3000**

## 📝 **For Next Time**

Just double-click `quick-start.bat` - that's it! No need to remember commands or navigate folders.
