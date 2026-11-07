@echo off
setlocal
echo ========================================================
echo  SoWeBuild Master PDF Generator (All 11 Documents)
echo ========================================================

set "NODE_PATH=C:\Users\Admin\AppData\Roaming\npm\node_modules;%NODE_PATH%"
node "%~dp0pdf-templates\scripts\build-pdf.cjs" %*

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================================
    echo  [OK] Build completed! All PDFs updated in /PDFs
    echo ========================================================
) else (
    echo.
    echo  [ERROR] Build encountered an error.
)
pause

