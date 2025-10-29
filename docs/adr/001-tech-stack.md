# ADR-001: 技術棧選型

## 狀態

已接受

## 日期

2025-10-29

## 背景

需要為 TOEFL 訓練進度追蹤系統選擇合適的技術棧，以滿足以下需求：
- 支援單用戶本地使用
- 記錄並可視化四個模塊的訓練數據
- 支援靈活的題目結構（每個模塊可能有不同數量的部分）
- 提供良好的用戶體驗（亮色/暗色模式）
- 符合無障礙標準
- 遵循專案準則（CLAUDE.md）

## 決策

### 前端框架

**選擇**：Next.js 15.4 + React 19

**理由**：
- 專案準則明確要求使用 Next.js 15.4 和 React 19
- App Router 提供優秀的開發體驗和效能
- Server Components 減少客戶端 JavaScript
- 內建優化（圖片、字型等）

### 樣式方案

**選擇**：Tailwind CSS v4 + shadcn/ui

**理由**：
- 專案準則要求使用 Tailwind CSS v4
- shadcn/ui 提供高品質、可自訂的組件
- 與 React 19 完全兼容
- 原生支援暗色模式

### 數據庫

**選擇**：SQLite + Prisma ORM

**理由**：
- 單用戶本地應用，無需複雜的數據庫伺服器
- Prisma 提供型別安全的數據存取（符合禁止 any 的要求）
- 自動遷移管理
- 與 Next.js Server Components 完美整合

### 圖表庫

**選擇**：Recharts 2.12+

**理由**：
- 與 React 19 完全兼容
- 組件化設計，易於使用
- 支援多種圖表類型（折線、雷達、環形等）
- 原生支援響應式設計
- 可輕鬆整合暗色模式

### 暗色模式

**選擇**：next-themes

**理由**：
- Next.js 官方推薦
- 自動處理 SSR 水合問題
- 支援系統偏好自動切換
- 與 Tailwind CSS 無縫整合

## 後果

### 正面影響

- 完整的型別安全（TypeScript + Prisma）
- 優秀的開發體驗（Turbopack、熱重載）
- 零配置伺服器部署（SQLite 本地存儲）
- 豐富的 UI 組件（shadcn/ui）
- 符合所有專案規範要求

### 負面影響

- Tailwind CSS v4 若尚未穩定，可能需使用 v3.4.x 作為過渡
- Recharts 在 SSR 環境需使用 Client Component
- SQLite 不適合多用戶或高並發場景（但符合當前需求）

### 風險緩解

- 若 Tailwind v4 不穩定，使用 v3.4.x 並預留升級時間
- Recharts 組件使用 dynamic import 避免 SSR 問題
- 數據庫設計預留擴展性（若未來需支援多用戶）

## 參考資料

- Next.js 15 文檔：https://nextjs.org/docs
- React 19 發布說明：https://react.dev/blog
- Tailwind CSS 文檔：https://tailwindcss.com
- Prisma 文檔：https://www.prisma.io/docs
- shadcn/ui 文檔：https://ui.shadcn.com
