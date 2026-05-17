@echo off
title Create Portable Package
echo Creating Pascal Triangle Visualizer Portable Package...
echo.

REM Create a folder for the portable package
if not exist "Pascal-Triangle-Visualizer-Portable" mkdir "Pascal-Triangle-Visualizer-Portable"

REM Copy essential files
echo Copying essential files...
copy "index.html" "Pascal-Triangle-Visualizer-Portable\"
copy "script.js" "Pascal-Triangle-Visualizer-Portable\"
copy "styles.css" "Pascal-Triangle-Visualizer-Portable\"
copy "portable-app.bat" "Pascal-Triangle-Visualizer-Portable\"
copy "launcher.html" "Pascal-Triangle-Visualizer-Portable\"
copy "README-PORTABLE.md" "Pascal-Triangle-Visualizer-Portable\"

REM Create a simple README for the package
echo Creating README for package...
(
echo Pascal Triangle Visualizer - Portable Package
echo =============================================
echo.
echo How to use:
echo 1. Double-click "portable-app.bat" to start the application
echo 2. Or double-click "launcher.html" for a quick start
echo 3. Or open "index.html" directly in your web browser
echo.
echo Requirements:
echo - Windows operating system
echo - Python 3.x (for portable-app.bat)
echo - Modern web browser
echo.
echo Features:
echo - Unlimited Pascal Triangle generation
echo - Binomial coefficient calculator
echo - Interactive interface
echo - Calculation history
echo - Customization options
echo.
echo Version: 1.0.0
echo Academic Year: 2025-2026
echo Group 4 - Probability and Statistics for Computer Science
echo Lecturer: Sylvain HABIMANA
) > "Pascal-Triangle-Visualizer-Portable\README.txt"

echo.
echo Portable package created successfully!
echo.
echo The package is located in: "Pascal-Triangle-Visualizer-Portable"
echo.
echo You can now:
echo 1. Test the package by running "portable-app.bat"
echo 2. ZIP the folder for distribution
echo 3. Share with others
echo.
pause
