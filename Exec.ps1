# Exec.ps1 - Executa o projeto CodeSpark

Set-Location $PSScriptRoot

if (-not (Test-Path "node_modules")) {
    Write-Host "Instalando dependencias..." -ForegroundColor Yellow
    npm install
}

Write-Host "Iniciando o servidor de desenvolvimento..." -ForegroundColor Green
npm run dev
