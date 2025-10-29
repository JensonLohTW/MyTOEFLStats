#!/bin/bash
set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "建置 MyTOEFLStats 專案..."

# 執行建置
npm run build

echo "建置完成！"
