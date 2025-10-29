#!/bin/bash
set -e

echo "停止 MyTOEFLStats 服務..."

# 查找並停止 Next.js 進程
pkill -f "next dev" || true

echo "服務已停止"
