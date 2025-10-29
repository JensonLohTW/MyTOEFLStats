#!/bin/bash
set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "初始化數據庫..."

# 創建數據目錄
mkdir -p data

# 執行 Prisma 遷移
npx prisma migrate dev --name init

echo "數據庫初始化完成！"
