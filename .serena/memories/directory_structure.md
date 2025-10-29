# 目錄結構說明

## 專案根目錄
```
MyTOEFLStats/
├── app/              # Next.js App Router（頁面與路由）
├── components/       # React 組件
├── lib/              # 工具函數與服務層
├── prisma/           # 資料庫 Schema 與遷移
├── scripts/          # 執行腳本
├── public/           # 靜態資源
├── data/             # 靜態資料檔案
├── docs/             # 正式文件
├── discuss/          # 討論與方案
├── logs/             # 日誌輸出
├── .claude/          # Claude 配置
├── .serena/          # Serena 記憶檔案
└── 配置檔案
```

## app/ - Next.js App Router

### 結構
```
app/
├── page.tsx                  # 首頁（儀表板）
├── layout.tsx                # 根佈局
├── globals.css               # 全域樣式
├── actions/
│   └── practice.ts           # Server Actions（CRUD 操作）
├── practice/
│   ├── page.tsx              # 練習列表頁
│   ├── new/
│   │   └── page.tsx          # 新增練習頁
│   └── [id]/
│       └── page.tsx          # 練習詳細頁（動態路由）
├── statistics/
│   └── page.tsx              # 統計分析頁
└── goals/
    └── page.tsx              # 目標設定頁
```

### App Router 慣例
- `page.tsx`：頁面元件（對應路由）
- `layout.tsx`：佈局元件（包裹子頁面）
- `[id]/`：動態路由（使用 `params.id` 取得參數）
- `actions/`：Server Actions（資料操作）

## components/ - React 組件

### 結構
```
components/
├── ui/                       # shadcn/ui 基礎組件
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── select.tsx
│   ├── tabs.tsx
│   ├── progress.tsx
│   ├── badge.tsx
│   ├── separator.tsx
│   ├── label.tsx
│   └── textarea.tsx
├── layout/                   # 佈局組件
│   ├── main-layout.tsx
│   ├── header.tsx
│   ├── sidebar.tsx
│   └── theme-toggle.tsx
├── charts/                   # 圖表組件
│   ├── score-trend-chart.tsx
│   ├── module-radar-chart.tsx
│   └── progress-ring.tsx
├── practice/                 # 練習相關組件
│   ├── practice-form.tsx
│   ├── practice-list.tsx
│   └── practice-detail.tsx
└── providers.tsx             # Context Providers
```

### 組件分類原則
- **ui/**：可複用的基礎 UI 組件（shadcn/ui）
- **layout/**：佈局與導航組件
- **charts/**：資料視覺化組件
- **practice/**：業務邏輯組件（練習相關）
- 單一組件單一檔案，超過 200 行需拆分

## lib/ - 工具與服務

### 典型結構
```
lib/
├── db.ts                     # 資料庫查詢函數
├── utils.ts                  # 工具函數（cn, formatDate 等）
├── types.ts                  # 共用型別定義
└── constants.ts              # 常數定義
```

### 職責
- 資料庫操作封裝
- 共用工具函數
- 型別定義
- 業務邏輯輔助

## prisma/ - 資料庫

### 結構
```
prisma/
├── schema.prisma             # 資料庫 Schema 定義
├── migrations/               # 遷移歷史
│   └── YYYYMMDDHHMMSS_name/
│       └── migration.sql
└── seed.ts                   # 種子資料腳本
```

### Prisma 工作流
1. 修改 `schema.prisma`
2. 執行 `./scripts/db-migrate.sh` 生成遷移
3. 遷移自動套用至資料庫
4. Prisma Client 自動更新

## scripts/ - 執行腳本

### 所有腳本
```
scripts/
├── start.sh                  # 啟動開發伺服器
├── build.sh                  # 建置專案
├── check.sh                  # 型別 + ESLint 檢查
├── stop.sh                   # 停止服務
├── db-init.sh                # 初始化資料庫
├── db-migrate.sh             # 資料庫遷移
└── db-seed.sh                # 填充種子資料
```

### 腳本規範
- 所有操作必須透過腳本執行
- 腳本開頭使用 `set -e`（遇錯即停）
- 腳本使用 `PROJECT_ROOT` 定位專案根目錄
- 輸出訊息使用繁體中文

## docs/ - 正式文件

### 建議結構
```
docs/
├── adr/                      # Architecture Decision Records
│   └── NNNN-title.md
└── releases/                 # 釋出說明
    └── vX.Y.Z.md
```

### 文件規範
- 使用繁體中文
- 禁止 emoji
- Markdown 格式

## discuss/ - 討論與方案

### 建議結構
```
discuss/
├── waivers/                  # 規範例外申請
│   └── YYYY-MM-DD-reason.md
└── proposals/                # 技術方案討論
    └── feature-name.md
```

## 配置檔案（根目錄）

### 重要配置
- `package.json`：NPM 配置與腳本
- `tsconfig.json`：TypeScript 配置（嚴格模式）
- `next.config.js`：Next.js 配置
- `tailwind.config.ts`：Tailwind CSS 配置
- `.eslintrc.json`：ESLint 配置
- `postcss.config.js`：PostCSS 配置
- `.gitignore`：Git 忽略清單
- `.env.example`：環境變數範例
- `CLAUDE.md`：工程治理準則（給 Claude 使用）
- `AGENTS.md`：工程治理準則（給 AI Agent 使用）
- `README.md`：專案說明

### 配置原則
- 配置檔案保持精簡
- 複雜配置拆分為多個檔案
- 敏感資訊使用環境變數

## 目錄規範

### 檔案數量限制
- 每層目錄檔案數 ≤ 8 個
- 超過需拆分子目錄
- 保持目錄扁平化，避免過深巢狀

### 命名規範
- 目錄名稱：kebab-case（`module-name/`）
- 檔案名稱：kebab-case（`component-name.tsx`）
- 特殊檔案：遵循框架慣例（`page.tsx`, `layout.tsx`）
