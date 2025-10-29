# 程式碼風格與慣例

## 語言規範

### TypeScript 嚴格模式
專案啟用所有 TypeScript 嚴格檢查選項：
- `strict: true`：啟用所有嚴格型別檢查
- `noImplicitAny: true`：禁止隱含的 any 型別
- `strictNullChecks: true`：嚴格的 null/undefined 檢查
- `strictFunctionTypes: true`：嚴格的函數型別檢查
- `noUnusedLocals: true`：禁止未使用的本地變數
- `noUnusedParameters: true`：禁止未使用的參數
- `noImplicitReturns: true`：函數所有路徑必須有返回值
- `noFallthroughCasesInSwitch: true`：Switch 必須有 break
- `forceConsistentCasingInFileNames: true`：強制檔案名稱大小寫一致

### 禁止事項
- ❌ **禁止使用 `any` 型別**：除非徵得同意
- ❌ **禁止使用 CommonJS**：不得使用 `require()` 或 `module.exports`
- ❌ **禁止非結構化 JSON**：使用前須定義型別或介面
- ❌ **禁止使用 emoji**：程式碼、註解、文件中皆不得使用

## 檔案與目錄規範

### 檔案尺寸限制
- **TypeScript/JavaScript 單檔 ≤ 200 行**
- 超過限制需拆分為多個模組或子目錄
- 每層資料夾檔案數 ≤ 8 個

### 命名慣例
- **組件檔案**：kebab-case（如 `score-trend-chart.tsx`）
- **目錄名稱**：kebab-case（如 `app/practice/new/`）
- **組件名稱**：PascalCase（如 `ScoreTrendChart`）
- **函數/變數**：camelCase（如 `handleSubmit`）
- **常數**：UPPER_SNAKE_CASE（如 `MAX_SCORE`）

### 路徑別名
使用 `@/*` 指向專案根目錄：
```typescript
import { Button } from '@/components/ui/button'
import { getPractices } from '@/lib/db'
```

## 組件結構

### React 組件範例
```typescript
// 1. 型別定義
interface ComponentProps {
  title: string
  score?: number
}

// 2. 組件實作
export function Component({ title, score = 0 }: ComponentProps) {
  // 邏輯實作
  return (
    <div>...</div>
  )
}
```

### Server Actions
```typescript
'use server'

// 明確定義輸入輸出型別
export async function actionName(data: InputType): Promise<ResultType> {
  // 實作
}
```

## 樣式慣例

### Tailwind CSS
- 使用 `cn()` 函數合併樣式（來自 `@/lib/utils`）
- 優先使用 Tailwind 內建類別
- 響應式設計：mobile-first（預設 → sm → md → lg → xl）

### 主題支援
- 使用 CSS 變數實作暗色模式
- 所有顏色使用 HSL 格式
- 確保符合 WCAG 對比度標準

## 程式碼品質原則（Linus 方法論）

### 好品味原則
- **消除特殊情況**：重構以移除 if/else 分支
- **資料結構優先**：選對資料結構可簡化 90% 的邏輯
- **縮排層級 ≤ 3**：超過 3 層縮排即是設計異味

### 三問自檢
在任何實作前問自己：
1. 這是**真問題**嗎？
2. 有**更簡單**的方法嗎？
3. 會**破壞**什麼嗎（向後相容性）？

### 壞味道零容忍
發現以下問題必須立即提出優化：
- 僵化（Rigidity）
- 冗餘（Redundancy）
- 循環依賴（Circular Dependency）
- 脆弱（Fragility）
- 晦澀（Obscurity）
- 資料泥團（Data Clump）
- 不必要的複雜性（Needless Complexity）

## 註解與文件

### 註解原則
- 程式碼應**自解釋**，減少註解依賴
- 註解說明「為什麼」而非「是什麼」
- 複雜邏輯必須註解說明意圖

### 文件規範
- 所有文件使用**繁體中文**
- 禁止使用 emoji
- 技術文件置於 `docs/`
- 討論與方案置於 `discuss/`

## ESLint 規範
遵循 Next.js 官方 ESLint 配置：
- 使用 React Hooks 規則
- 禁止未使用的變數與匯入
- 強制一致的程式碼風格

## 無障礙標準（a11y）
- 所有互動元素必須支援鍵盤操作
- 使用語義化 HTML 標籤
- 提供 ARIA 標籤
- 確保焦點管理正確
- 對比度符合 WCAG AA 標準
