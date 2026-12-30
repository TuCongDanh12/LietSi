@echo off
chcp 65001 > nul
title Nhung Dong Ten Khong Khuat - Offline Launcher (T07)
setlocal

set "ROOT_DIR=%~dp0app"
if not exist "%ROOT_DIR%\index.html" (
    echo [LOI] Khong tim thay thu muc app\index.html. Vui long kiem tra lai goi USB.
    pause
    exit /b 1
)

echo ========================================================================
echo   NHUNG DONG TEN KHONG KHUAT - AN PHAM LUU TRU SO TUONG TAC (T07)
echo   Dang khoi dong may chu cuc bo (khong can Internet)...
echo ========================================================================
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$root = [System.IO.Path]::GetFullPath('%ROOT_DIR%');" ^
  "$port = 8727;" ^
  "$listener = $null;" ^
  "while ($port -lt 8750) {" ^
  "  try {" ^
  "    $l = New-Object System.Net.HttpListener;" ^
  "    $l.Prefixes.Add('http://localhost:' + $port + '/');" ^
  "    $l.Start();" ^
  "    $listener = $l; break;" ^
  "  } catch { $port++ }" ^
  "}" ^
  "if ($null -eq $listener) { Write-Host '[LOI] Khong the mo cong localhost.'; exit 1 }" ^
  "$url = 'http://localhost:' + $port + '/';" ^
  "Write-Host ('Dang chay tai: ' + $url);" ^
  "Write-Host 'Giu cua so nay mo trong khi xem tac pham. Nhan Ctrl+C hoac dong cua so de thoat.';" ^
  "Start-Process $url;" ^
  "$mime = @{" ^
  "  '.html'='text/html; charset=utf-8';" ^
  "  '.js'='application/javascript; charset=utf-8';" ^
  "  '.mjs'='application/javascript; charset=utf-8';" ^
  "  '.css'='text/css; charset=utf-8';" ^
  "  '.svg'='image/svg+xml';" ^
  "  '.webp'='image/webp';" ^
  "  '.png'='image/png';" ^
  "  '.jpg'='image/jpeg';" ^
  "  '.jpeg'='image/jpeg';" ^
  "  '.woff2'='font/woff2';" ^
  "  '.woff'='font/woff';" ^
  "  '.mp3'='audio/mpeg';" ^
  "  '.wav'='audio/wav';" ^
  "  '.ogg'='audio/ogg';" ^
  "  '.json'='application/json; charset=utf-8'" ^
  "};" ^
  "while ($listener.IsListening) {" ^
  "  $ctx = $listener.GetContext();" ^
  "  $reqPath = $ctx.Request.Url.AbsolutePath;" ^
  "  if ($reqPath -eq '/') { $reqPath = '/index.html' }" ^
  "  $rel = $reqPath.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar);" ^
  "  $filePath = [System.IO.Path]::GetFullPath((Join-Path $root $rel));" ^
  "  if (-not $filePath.StartsWith($root) -or -not (Test-Path $filePath -PathType Leaf)) {" ^
  "    $filePath = Join-Path $root 'index.html';" ^
  "  }" ^
  "  $ext = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant();" ^
  "  $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' };" ^
  "  $bytes = [System.IO.File]::ReadAllBytes($filePath);" ^
  "  $ctx.Response.ContentLength64 = $bytes.Length;" ^
  "  $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length);" ^
  "  $ctx.Response.OutputStream.Close();" ^
  "}"
