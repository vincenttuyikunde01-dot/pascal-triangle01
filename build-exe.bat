@echo off
title Build Pascal Triangle Visualizer EXE
echo Building Pascal Triangle Visualizer as Portable EXE...
echo.

REM Check if Node.js is available
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    echo.
    echo Alternative: Use the portable solution instead
    pause
    exit /b 1
)

REM Check if npm is available
npm --version >nul 2>&1
if errorlevel 1 (
    echo npm is not available
    echo Please ensure Node.js is properly installed
    pause
    exit /b 1
)

echo Dependencies found, proceeding with build...
echo.

REM Clean previous builds
if exist "dist" rmdir /s /q "dist"
if exist "node_modules" rmdir /s /q "node_modules"

REM Install dependencies
echo Installing Electron and electron-builder...
npm install electron@latest electron-builder@latest --save-dev

if errorlevel 1 (
    echo Failed to install dependencies
    echo This might be due to network issues
    echo.
    echo Alternative solutions:
    echo 1. Use the portable HTML version (portable-app.bat)
    echo 2. Try installing dependencies manually
    echo 3. Check your internet connection
    pause
    exit /b 1
)

echo.
echo Building the executable...
npm run build-portable

if errorlevel 1 (
    echo Build failed
    echo Check the error messages above
    pause
    exit /b 1
)

echo.
echo Build completed successfully!
echo.
echo The executable should be in the "dist" folder
echo.
pause
