# 技術棧

## 前端框架
- **Next.js 15.4**：使用 App Router，啟用 Turbopack 加速開發
- **React 19**：最新版本，支援伺服器元件與並發特性

## 程式語言
- **TypeScript 5+**：嚴格模式，啟用所有型別檢查選項
  - `strict: true`
  - `noImplicitAny: true`
  - `strictNullChecks: true`
  - `noUnusedLocals: true`
  - `noUnusedParameters: true`
  - `noImplicitReturns: true`

## 樣式與 UI
- **Tailwind CSS v4**：最新版本，採用新的配置語法
- **shadcn/ui**：基於 Radix UI 的組件庫
- **Radix UI 組件**：
  - @radix-ui/react-label
  - @radix-ui/react-progress
  - @radix-ui/react-select
  - @radix-ui/react-separator
  - @radix-ui/react-slot
  - @radix-ui/react-tabs
- **class-variance-authority**：組件變體管理
- **clsx + tailwind-merge**：樣式合併工具
- **lucide-react**：圖示庫
- **next-themes**：主題切換（亮色/暗色模式）

## 資料庫與 ORM
- **SQLite**：本地資料庫
- **Prisma 6.18**：ORM 與資料庫遷移工具
- **@prisma/client**：Prisma 客戶端

## 資料視覺化
- **Recharts 3.3**：圖表庫（折線圖、雷達圖等）
- **date-fns 4.1**：日期處理工具

## 開發工具
- **ESLint 9**：程式碼檢查（使用 Next.js 配置）
- **PostCSS + Autoprefixer**：CSS 處理
- **tsx**：TypeScript 執行器（用於資料庫種子腳本）

## 模組系統
- **ESM Only**：嚴禁使用 CommonJS
- **Path Alias**：`@/*` 指向專案根目錄

## 重要版本限制
根據 CLAUDE.md 工程準則：
- Next.js 必須 ≥ 15.4
- React 必須 ≥ 19
- Tailwind CSS 必須 ≥ v4
- 禁止使用任何 CommonJS 模組
