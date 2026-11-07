@echo off
setlocal
echo ========================================================
echo  SoWeBuild Standard PDF Generator
echo ========================================================

set "NODE_PATH=C:\Users\Admin\AppData\Roaming\npm\node_modules;%NODE_PATH%"
node "%~dp0scripts\build-pdf.cjs" %*

if %ERRORLEVEL% EQU 0 (
    echo.
    echo [✓] Build completed successfully!
) else (
    echo.
    echo [X] Build encountered an error.
)
pause

