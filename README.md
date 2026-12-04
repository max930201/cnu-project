# 資管實務專題期末網站

學習歷程＋技術展示站。前端用 HTML、CSS、JavaScript、jQuery，後端用 Node.js、Express 與 SQLite，加上一個會永久保存資料的留言板。僅供本機執行。

## 啟動方式

需要 **Node.js 24**（開發與測試版本為 v24.19.0）。資料庫使用 Node 內建的 `node:sqlite`，舊版 Node 無法執行。

在專案資料夾開啟終端機：

```
npm install
npm start
```

終端機出現「開始執行express」後，用瀏覽器開啟 <http://localhost:3000>。

- 停止伺服器：`Ctrl + C`
- 請不要直接雙擊 `index.html` 或用 Live Server 開啟，留言板會連不到後端。
- 資料庫檔案 `data.db` 不存在時會自動建立。

## 網站內容

| 頁籤 | 內容 |
|---|---|
| 首頁 | 歡迎訊息、兩門課的進度條 |
| 期中練習 | 依上課日期整理的練習與程式碼 |
| git、github | git 使用步驟教學 |
| 前端網頁開發 | CSS `display` 實驗室 |
| 資管實務專題 | 留言板 |

## 功能與技術對照

| 功能 | 使用技術 |
|---|---|
| 迎賓訊息 | `prompt`、`trim()`、`.text()` |
| 頁籤切換 | `.data()`、`addClass`、`removeClass` |
| 手風琴與燈箱 | `slideToggle`、`fadeIn` |
| 深色模式（記住選擇） | CSS 變數、`toggleClass`、`localStorage` |
| 程式碼複製按鈕 | `navigator.clipboard`、`setTimeout` |
| 回頂部與閱讀進度線 | `scrollTop`、`animate` |
| 課程進度條 | `data-*`、`.each()`、CSS `transition` |
| CSS 實驗室 | `change` 事件、`.val()`、`.css()`、`switch` |
| 手機版排版 | `@media`、`flex-wrap`、`overflow-x` |
| 留言板前端 | `XMLHttpRequest`、JSON、`preventDefault` |
| 後端 API | Express 路由、`express.json()`、`express.static` |
| 資料庫 | `node:sqlite`、SQL |

## API

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/messages` | 回傳 `{ messages: [...] }`，最新的在前，最多 50 筆 |
| POST | `/api/messages` | 傳入 `name`（1～20 字）與 `content`（1～100 字）。成功回 201，格式不符回 400 |

資料表 `messages`：`id`、`name`、`content`、`created_at`（以 UTC 儲存，畫面上轉為當地時間）。

## 安全設計

- **只開放前台檔案**：`express.static` 只指向 `css`、`js`、`images`，首頁另以路由回傳。`index.js`、`db.js`、`package.json`、`data.db` 無法從瀏覽器下載。
- **防 XSS**：留言內容一律用 `.text()` 顯示，輸入的 HTML 標籤只會呈現為文字。
- **防 SQL 注入**：寫入資料庫使用 `?` 佔位符。
- **後端驗證**：長度與空白檢查在伺服器端執行，不只依賴前端限制。

## 檔案結構

```
├─ index.js          伺服器：路由、驗證、讀寫資料庫
├─ db.js             資料庫連線與建立資料表
├─ index.html        網站頁面
├─ css/style.css     樣式
├─ js/               jQuery 與 script.js
├─ images/           圖片
├─ package.json      套件清單與啟動指令
└─ 筆記/              學習筆記
```

## 開發備註

原規劃使用 `sqlite3` 套件，但在 Windows ARM64 上無法安裝，因此改用 Node 內建的 `node:sqlite`。
