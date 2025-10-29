#!/bin/bash
set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "開始執行程式碼檢查..."

# 型別檢查
echo "1. TypeScript 型別檢查..."
npm run type-check

# ESLint 檢查
echo "2. ESLint 檢查..."
npm run lint

echo "所有檢查通過！"
