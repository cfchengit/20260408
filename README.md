# 🍜 阿龍小吃店點餐系統

Vue 3 + Google Sheets + GitHub Pages 全端點餐系統。

## 功能

- **點餐頁**：分類菜單、購物車、送出訂單
- **廚房看板**：即時看訂單狀態（待處理 → 製作中 → 完成），30 秒自動刷新
- **管理後台**：今日營業額、熱銷排行、訂單記錄

## 快速開始（本地開發）

```bash
npm install
cp .env.example .env   # 填入你的 Apps Script URL（可先留空，使用 Demo 模式）
npm run dev
```

瀏覽器開啟 http://localhost:5173

---

## 部署步驟

### 第一步：建立 Google Sheets

1. 開啟 [Google Sheets](https://sheets.google.com) 建立新試算表
2. 記下網址中的 **試算表 ID**（`/d/` 和 `/edit` 之間的那串字）
3. 建立兩個工作表：**菜單** 和 **訂單**

**菜單工作表欄位（第一列）：**
```
id | category | emoji | name | desc | price | tag | available
```

**範例資料：**
```
1 | 麵飯 | 🍜 | 滷肉飯 | 香濃滷汁三十年老配方 | 50 | 招牌 | TRUE
2 | 麵飯 | 🍲 | 牛肉麵 | 紅燒湯頭燉煮四小時 | 130 | 熱門 | TRUE
3 | 小菜 | 🥚 | 滷蛋 | 入味滷蛋兩顆 | 20 |  | TRUE
```

**訂單工作表欄位（第一列）：**
```
id | tableNumber | items | totalAmount | note | status | createdAt
```
（此工作表由程式自動寫入，不需手動填資料）

---

### 第二步：部署 Google Apps Script

1. 開啟 [script.google.com](https://script.google.com)
2. 建立新專案
3. 將 `google-apps-script/Code.gs` 的內容貼入
4. 修改第 18 行的 `SPREADSHEET_ID`，填入你的試算表 ID
5. 點選「部署」→「新增部署」
   - 類型：**網頁應用程式**
   - 執行身分：**我**
   - 存取權限：**所有人（包含匿名）**
6. 複製部署後的 URL

---

### 第三步：部署到 GitHub Pages

1. 將此專案推上 GitHub
2. 進入 GitHub 倉庫 → Settings → Secrets and variables → Actions
3. 新增 Secret：
   - Name：`VITE_APPS_SCRIPT_URL`
   - Value：第二步複製的 Apps Script URL
4. 進入 Settings → Pages
   - Source 選擇 **GitHub Actions**
5. 推送到 `main` 分支，GitHub Actions 會自動部署

部署完成後，你的網址會是：`https://你的帳號.github.io/倉庫名稱`

---

## 專案結構

```
food-ordering/
├── src/
│   ├── assets/
│   │   └── global.css          # 全域樣式（復古台灣風）
│   ├── components/
│   │   ├── MenuCard.vue         # 菜單卡片
│   │   ├── CartPanel.vue        # 購物車面板
│   │   ├── OrderCard.vue        # 廚房訂單卡
│   │   └── ToastNotification.vue
│   ├── composables/
│   │   ├── useGoogleSheets.js   # API 溝通層
│   │   ├── useCart.js           # 購物車狀態
│   │   └── useDemoData.js       # 離線 Demo 資料
│   ├── views/
│   │   ├── CustomerView.vue     # 點餐頁
│   │   ├── KitchenView.vue      # 廚房看板
│   │   └── AdminView.vue        # 管理後台
│   ├── App.vue
│   └── main.js
├── google-apps-script/
│   └── Code.gs                  # 後端 API（貼到 Apps Script）
├── .github/workflows/
│   └── deploy.yml               # 自動部署設定
├── .env.example
├── vite.config.js
└── package.json
```

## Demo 模式

若未設定 `VITE_APPS_SCRIPT_URL`，系統會自動使用內建的範例資料運作，適合展示與開發測試。

## 技術選型

| 項目 | 技術 | 費用 |
|------|------|------|
| 前端框架 | Vue 3 + Vite | 免費 |
| 路由 | Vue Router 4 | 免費 |
| 資料庫 | Google Sheets | 免費 |
| 後端 API | Google Apps Script | 免費 |
| 靜態託管 | GitHub Pages | 免費 |

**總費用：$0**
