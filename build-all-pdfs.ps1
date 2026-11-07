Write-Host "========================================================" -ForegroundColor Cyan
Write-Host " SoWeBuild Master PDF Generator (All 11 Documents)" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan

$env:NODE_PATH = "C:\Users\Admin\AppData\Roaming\npm\node_modules;$env:NODE_PATH"
$scriptPath = Join-Path $PSScriptRoot "pdf-templates\scripts\build-pdf.cjs"

node $scriptPath

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "[OK] All 11 PDFs successfully built and updated in \PDFs\" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "[ERROR] Build failed." -ForegroundColor Red
}

