#!/bin/bash
set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "執行數據庫遷移..."

# 執行 Prisma 遷移
npx prisma migrate dev

echo "數據庫遷移完成！"
