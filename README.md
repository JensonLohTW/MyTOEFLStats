# MyTOEFLStats - TOEFL 訓練進度追蹤系統

追蹤個人 TOEFL 訓練進度，包含聽力、口說、閱讀、寫作四個模塊的完整數據分析系統。

## 技術棧

- **前端框架**：Next.js 15.4 (App Router)
- **UI 框架**：React 19
- **樣式**：Tailwind CSS v4
- **UI 組件**：shadcn/ui
- **數據庫**：SQLite + Prisma ORM
- **圖表**：Recharts
- **語言**：TypeScript (嚴格模式)

## 功能特性

- 記錄 TPO 練習數據（支援靈活的題目結構）
- 四個模塊的分數趨勢追蹤
- 多維度數據可視化（折線圖、雷達圖、進度環）
- 目標設定與進度追蹤
- 數據匯出/匯入（CSV/JSON）
- 完整的亮色/暗色模式支援
- 符合無障礙標準（a11y）

## 快速開始

### 1. 安裝依賴

\`\`\`bash
npm install
\`\`\`

### 2. 初始化數據庫

\`\`\`bash
./scripts/db-init.sh
\`\`\`

### 3. 填充種子數據（選填）

\`\`\`bash
./scripts/db-seed.sh
\`\`\`

### 4. 啟動開發伺服器

\`\`\`bash
./scripts/start.sh
\`\`\`

專案將在 http://localhost:3000 啟動

### 其他指令

建置專案：
\`\`\`bash
./scripts/build.sh
\`\`\`

程式碼檢查（TypeScript + ESLint）：
\`\`\`bash
./scripts/check.sh
\`\`\`

## 目錄結構

\`\`\`
MyTOEFLStats/
├── app/              # Next.js App Router
├── components/       # React 組件
├── lib/             # 工具函數與服務
├── scripts/         # 執行腳本
├── docs/            # 文件
├── prisma/          # 數據庫 Schema
└── public/          # 靜態資源
\`\`\`

## 開發規範

請參閱 [CLAUDE.md](./CLAUDE.md) 了解完整的工程規範與治理準則。

## 授權

MIT
