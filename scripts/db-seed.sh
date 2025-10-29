#!/bin/bash
set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "填充數據庫種子數據..."

# 執行種子腳本
npx prisma db seed

echo "種子數據填充完成！"
