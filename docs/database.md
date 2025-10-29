# 數據庫設計文件

## 概述

MyTOEFLStats 使用 SQLite 作為本地數據庫，通過 Prisma ORM 進行管理。

## Schema 設計

### PracticeSession（練習記錄表）

主表，記錄每次 TPO 練習的基本信息。

| 欄位 | 類型 | 說明 |
|------|------|------|
| id | Int | 主鍵，自動遞增 |
| date | DateTime | 練習日期 |
| tpoNumber | Int | TPO 編號（如 54） |
| module | String | 模塊（reading/listening/speaking/writing） |
| totalScore | Float? | 總分（0-30），選填 |
| timeSpent | Int | 耗時（秒） |
| notes | String? | 備註 |
| createdAt | DateTime | 創建時間 |
| updatedAt | DateTime | 更新時間 |

**索引**：
- `date`：按日期查詢
- `module`：按模塊篩選
- `tpoNumber`：按 TPO 編號查詢

### SectionResult（部分結果表）

記錄每個練習的各部分表現，支援靈活的題目結構。

| 欄位 | 類型 | 說明 |
|------|------|------|
| id | Int | 主鍵，自動遞增 |
| sessionId | Int | 關聯 PracticeSession 的外鍵 |
| sectionName | String | 部分名稱（如 "Passage 1"） |
| correctCount | Int | 答對題數 |
| totalQuestions | Int | 總題數 |
| score | Float? | 該部分得分，選填 |

**關聯**：
- 多對一：多個 SectionResult 屬於一個 PracticeSession
- 級聯刪除：刪除練習時自動刪除所有部分記錄

### Goal（目標表）

記錄用戶設定的學習目標。

| 欄位 | 類型 | 說明 |
|------|------|------|
| id | Int | 主鍵，自動遞增 |
| module | String | 目標模塊 |
| targetScore | Float | 目標分數（0-30） |
| targetDate | DateTime? | 目標日期，選填 |
| isActive | Boolean | 是否啟用 |
| createdAt | DateTime | 創建時間 |
| updatedAt | DateTime | 更新時間 |

**索引**：
- `(module, isActive)`：查詢啟用的模塊目標

## 數據庫操作

### 初始化

\`\`\`bash
./scripts/db-init.sh
\`\`\`

### 遷移

\`\`\`bash
./scripts/db-migrate.sh
\`\`\`

### 種子數據

\`\`\`bash
./scripts/db-seed.sh
\`\`\`

## 服務層

所有數據庫操作通過 `lib/services/` 中的服務層進行，確保型別安全和業務邏輯封裝：

- `practice.ts`：練習記錄 CRUD
- `statistics.ts`：統計數據查詢
- `goals.ts`：目標管理

## 備份與恢復

數據庫文件位於 `data/toefl.db`，可直接複製備份。

恢復時將備份文件替換 `data/toefl.db` 即可。
