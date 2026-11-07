param (
    [string]$InputHtml = "$PSScriptRoot\packages\social-media-meta-ads\package.html",
    [string]$OutputPdf = "$PSScriptRoot\packages\social-media-meta-ads\social-media-meta-ads-package.pdf"
)

Write-Host "========================================================" -ForegroundColor Cyan
Write-Host " SoWeBuild Standard PDF Generator" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan

$env:NODE_PATH = "C:\Users\Admin\AppData\Roaming\npm\node_modules;$env:NODE_PATH"
$scriptPath = Join-Path $PSScriptRoot "scripts\build-pdf.cjs"

node $scriptPath $InputHtml $OutputPdf

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "[OK] Successfully built PDF: $OutputPdf" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "[ERROR] Failed generating PDF." -ForegroundColor Red
}
