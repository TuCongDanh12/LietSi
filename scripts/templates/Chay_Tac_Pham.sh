#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$DIR/app"
PORT=8727

if [ ! -f "$APP_DIR/index.html" ]; then
  echo "[LOI] Khong tim thay thu muc app/index.html"
  exit 1
fi

echo "Dang khoi dong Nhung Dong Ten Khong Khuat tai http://localhost:$PORT"
if command -v open >/dev/null 2>&1; then
  (sleep 1 && open "http://localhost:$PORT/") &
elif command -v xdg-open >/dev/null 2>&1; then
  (sleep 1 && xdg-open "http://localhost:$PORT/") &
fi

python3 -m http.server "$PORT" --directory "$APP_DIR"
