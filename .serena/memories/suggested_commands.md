# 建議命令清單

## 重要原則
**所有開發操作必須透過 `scripts/` 目錄下的腳本執行，禁止直接呼叫 `npm`、`node`、`prisma` 等指令。**

## 開發流程命令

### 1. 專案啟動
```bash
./scripts/start.sh
```
啟動 Next.js 開發伺服器（使用 Turbopack），預設在 http://localhost:3000

### 2. 程式碼檢查
```bash
./scripts/check.sh
```
執行完整的程式碼檢查：
- TypeScript 型別檢查（`tsc --noEmit`）
- ESLint 檢查

### 3. 建置專案
```bash
./scripts/build.sh
```
建置生產環境版本

### 4. 停止服務
```bash
./scripts/stop.sh
```
停止正在運行的服務

## 資料庫操作命令

### 初始化資料庫
```bash
./scripts/db-init.sh
```
執行 Prisma 遷移，建立資料庫結構

### 填充種子資料
```bash
./scripts/db-seed.sh
```
使用測試資料填充資料庫（選填）

### 資料庫遷移
```bash
./scripts/db-migrate.sh
```
執行資料庫 Schema 變更

## 系統工具命令（Darwin/macOS）

### 檔案操作
- `ls -la`：列出檔案（包含隱藏檔案）
- `cd <dir>`：切換目錄
- `pwd`：顯示當前路徑
- `mkdir -p <dir>`：建立目錄（含父目錄）
- `rm -rf <path>`：刪除檔案或目錄（危險操作）

### 搜尋操作
- `find . -name "*.ts"`：搜尋檔案
- `grep -r "pattern" .`：搜尋內容

### Git 操作
- `git status`：查看狀態
- `git add .`：暫存所有變更
- `git commit -m "message"`：提交變更
- `git log`：查看提交歷史
- `git diff`：查看差異

### 行程操作
- `ps aux | grep node`：查看 Node.js 行程
- `kill -9 <pid>`：強制終止行程

## 注意事項

### 禁止直接執行的命令
❌ `npm run dev`
❌ `npm run build`
❌ `npm run lint`
❌ `npx prisma migrate`
❌ `node script.js`

### 正確做法
✅ 使用 `./scripts/*.sh` 腳本
✅ 腳本失敗時先修復腳本再重試
✅ 執行日誌統一輸出到 `logs/` 目錄

## 任務完成後必須執行
在完成任何程式碼變更後，**必須**執行：
```bash
./scripts/check.sh
```
確保：
- TypeScript 型別檢查通過（零錯誤）
- ESLint 檢查通過
- 沒有違反程式碼規範
