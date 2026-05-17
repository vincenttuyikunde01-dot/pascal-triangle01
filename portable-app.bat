@echo off
title Pascal Triangle Visualizer - Portable App
echo Starting Pascal Triangle Visualizer...
echo.
echo This portable app will start a local server and open the application
echo in your default web browser.
echo.
echo Press Ctrl+C to stop the server when you're done.
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Python is not installed on this system.
    echo Please install Python from https://www.python.org/
    echo.
    pause
    exit /b 1
)

REM Start the local server
echo Starting local server on http://localhost:8080
echo Opening browser...
start http://localhost:8080
python -m http.server 8080

pause
