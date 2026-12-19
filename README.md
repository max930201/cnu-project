# 資管實務專題期末網站

學習歷程＋技術展示站。前端用 HTML、CSS、JavaScript、jQuery，後端用 Node.js、Express 與 SQLite，加上一個會永久保存資料的留言板。僅供本機執行。

## 啟動方式

需要 **Node.js 24**（開發與測試版本為 v24.19.0）。資料庫使用 Node 內建的 `node:sqlite`，舊版 Node 無法執行。

在專案資料夾開啟終端機：

```
npm install
```
這個指令會安裝 Express 和 ejs（`/shop` 頁面用的樣板引擎）。

接著在專案資料夾**新增一個檔案，檔名就是 `.env`**（一個點加 env，前面不要有其他字），內容只有一行，密碼自己決定：

```
ADMIN_PASSWORD=自己設定的管理密碼
```

這個密碼是留言管理後台用的。**沒有 `.env` 檔案時，`npm start` 會直接報錯而無法啟動**；檔案存在但沒有 `ADMIN_PASSWORD` 這一行時，進入管理後台會顯示「伺服器尚未設定管理密碼」。

接著把商品資料放進資料庫（第一次安裝時執行一次即可）：

```
node database/seed-products.js
```

資料庫檔案 `data.db` 不進 git，所以剛拿到專案時裡面沒有任何商品。這個指令會依照檔案裡的商品清單新增4筆商品（洋芋片、卡拉姆久、巧克力、綠茶），圖片直接存在資料庫裡。每新增一筆會顯示「新增：商品名稱」；已經存在的同名商品會顯示「已經有了，跳過」，重複執行不會多出資料。

要增加商品時：把圖片（JPEG）放進 `20261125/images/`，在 `database/seed-products.js` 的清單多寫一行，再執行一次這個指令。這支腳本只會新增，不會修改或刪除已經在資料庫裡的商品。

然後啟動：

```
npm start
```

終端機出現「開始執行express」後，用瀏覽器開啟 <http://localhost:3000>。

- 停止伺服器：`Ctrl + C`
- 請不要直接雙擊 `index.html` 或用 Live Server 開啟，留言板會連不到後端。
- 資料庫檔案 `database/data.db` 不存在時會自動建立（資料表會建好，商品要另外執行上面的指令）。
- `.env` 存放密碼，已列入 `.gitignore`，不會被上傳到 git。

### 留言管理後台

網址：<http://localhost:3000/admin>。瀏覽器會跳出帳號密碼視窗：

- 帳號：`admin`
- 密碼：`.env` 裡設定的 `ADMIN_PASSWORD`

登入後可以看到全部留言，並刪除不適當的留言。

## 網站內容

| 頁籤 | 內容 |
|---|---|
| 首頁 | 歡迎訊息、兩門課的進度條 |
| 期中練習 | 依上課日期整理的練習與程式碼 |
| git、github | git 使用步驟教學 |
| 前端網頁開發 | CSS `display` 實驗室 |
| 資管實務專題 | 留言板 |
| `/shop` | 購物車頁面：由ejs在伺服器畫出畫面；商品來自data.db，購物車存在伺服器的陣列（重啟就清空） |
| `/admin`（需密碼） | 留言管理後台：列出全部留言、刪除留言 |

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
| 管理後台前端 | `XMLHttpRequest`（GET、DELETE）、`confirm()`、`onload`／`onerror`、狀態碼顯示 |
| 後端 API | Express 路由、`express.json()`、`express.static` |
| 管理密碼保護 | middleware、HTTP Basic Auth、`.env` 環境變數 |
| 資料庫 | `node:sqlite`、SQL |

## API

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/messages` | 回傳 `{ messages: [...] }`，最新的在前，最多 50 筆 |
| POST | `/api/messages` | 傳入 `name`（1～20 字）與 `content`（1～100 字）。成功回 201，格式不符回 400 |
| DELETE | `/api/messages/:id` | 刪除指定留言。成功回 200，找不到回 404。**需要管理密碼** |
| GET | `/api/admin/messages` | 回傳 `{ messages: [...] }`，**全部**留言、最新的在前、不限筆數。**需要管理密碼** |
| GET | `/admin` | 留言管理頁面。**需要管理密碼** |
| GET | `/api/products` | 回傳 `{ products: [...] }`，每筆有 `id`、`name`、`docs`、`price`（不含圖片） |
| GET | `/api/products/:id/image` | 回傳該商品的圖片。找不到回 404 |
| GET | `/shop` | 購物車頁面 |

標示「需要管理密碼」的路徑使用 HTTP Basic Auth。沒帶帳密或帳密錯誤回 401。`GET`／`POST /api/messages` 是公開的，訪客不用密碼。

資料表 `messages`：`id`、`name`、`content`、`created_at`（以 UTC 儲存，畫面上轉為當地時間）。

資料表 `products`：`id`、`name`、`docs`、`price`、`image`（BLOB，圖片本身）、`image_type`。

## 安全設計

- **只開放前台檔案**：`express.static` 只指向 `css`、`js`、`images`，首頁另以路由回傳。`index.js`、`package.json`、`database/` 資料夾（含 `db.js`、`data.db`）無法從瀏覽器下載。
- **防 XSS**：留言內容一律用 `.text()` 顯示，輸入的 HTML 標籤只會呈現為文字。
- **防 SQL 注入**：寫入資料庫使用 `?` 佔位符。
- **後端驗證**：長度與空白檢查在伺服器端執行，不只依賴前端限制。
- **管理後台密碼保護**：不只擋管理頁面，連「讀取全部留言」與「刪除留言」的 API 也在後端檢查，直接呼叫 API 同樣需要密碼。密碼放在 `.env`，不寫在程式碼、也不會進入 git；沒設定密碼時一律拒絕，不會有預設密碼。
- **Basic Auth 的限制**：帳密只是 Base64 編碼、不是加密，正式上線必須搭配 HTTPS；沒有登出按鈕（關閉瀏覽器才會清除登入狀態）。本專案僅供本機執行。

## 檔案結構

```
├─ index.js          伺服器：路由、驗證、密碼檢查、讀寫資料庫
├─ database/
│  ├─ db.js          資料庫連線與建立資料表
│  ├─ seed-products.js  把商品清單與圖片存進資料庫
│  └─ data.db        資料庫檔案（自動建立，不進 git）
├─ 20261125/         購物車練習頁面，商品圖片的來源
├─ index.html        網站頁面
├─ admin.html        留言管理頁面
├─ .env              管理密碼（自行建立，不進 git）
├─ css/style.css     樣式
├─ js/               jQuery、script.js（首頁）、admin.js（管理頁）
├─ images/           圖片
├─ package.json      套件清單與啟動指令
└─ 筆記/              學習筆記
```

## 開發備註

原規劃使用 `sqlite3` 套件，但在 Windows ARM64 上無法安裝，因此改用 Node 內建的 `node:sqlite`。
