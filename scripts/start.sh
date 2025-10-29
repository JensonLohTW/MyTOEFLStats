#!/bin/bash
set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "啟動 MyTOEFLStats 開發伺服器..."

# 確保日誌目錄存在
mkdir -p logs

# 啟動 Next.js 開發伺服器
npm run dev
