# 資管實務專題期末網站

學習歷程＋技術展示站。前端用 HTML、CSS、JavaScript、jQuery，後端用 Node.js、Express 與 SQLite，有一個會永久保存資料的留言板，以及用 EJS 樣板製作的購物車頁面。僅供本機執行。

## 啟動方式

### 第一次使用

1. 到 <https://nodejs.org> 下載安裝 **Node.js 24**（開發版本為 v24.19.0）。資料庫使用 Node 內建的 `node:sqlite`，舊版 Node 可能無法執行。
2. 取得專案（擇一）：
   - 在 GitHub 頁面按綠色的 Code → Download ZIP，下載後解壓縮
   - 有裝 git 的話：`git clone https://github.com/max930201/cnu-project.git`
3. 用 VS Code 開啟專案資料夾（看得到 `package.json` 的那一層），從選單 Terminal → New Terminal 開啟終端機。
4. 安裝套件：

```
npm install
```
這個指令會安裝 Express 和 ejs（`/shop`、`/todo` 頁面用的樣板引擎）。

接著在專案資料夾**新增一個檔案，檔名就是 `.env`**（一個點加 env，前面不要有其他字），內容只有一行，密碼自己決定（建議直接在 VS Code 新增，用記事本容易存成 `.env.txt`）：

```
ADMIN_PASSWORD=自己設定的管理密碼
```

這個密碼是管理後台用的。**沒有 `.env` 檔案時，`npm start` 會直接報錯而無法啟動**；檔案存在但沒有 `ADMIN_PASSWORD` 這一行時，進入管理後台會顯示「伺服器尚未設定管理密碼」。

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
- 改了 `index.js` 要停止後重新 `npm start` 才會生效。
- `/shop` 的圖示和字型從網路載入，離線時外觀會不完整。
- 資料庫檔案 `database/data.db` 不存在時會自動建立（資料表會建好，商品要另外執行上面的指令）。
- `.env` 存放密碼，已列入 `.gitignore`，不會被上傳到 git。

### 管理後台

網址：<http://localhost:3000/admin>。瀏覽器會跳出帳號密碼視窗：

- 帳號：`admin`
- 密碼：`.env` 裡設定的 `ADMIN_PASSWORD`

登入後可以做兩件事：

| 區塊 | 可以做什麼 |
|---|---|
| 留言管理 | 看全部留言；按「刪除留言」刪掉不適當的內容 |
| 商品管理 | 改商品價格後按「儲存價格」（必須是 0 以上的整數）；按「刪除商品」移除商品 |

- 刪除前會跳出確認視窗。刪掉就無法復原；誤刪清單內的商品，可再執行 `node database/seed-products.js` 補回（價格回到清單上的原價）。
- 改價或刪除後，重新整理 `/shop` 就會看到結果。
- 後台沒有新增商品的畫面，新增方式見上面的 `seed-products.js`。

### 購物車 `/shop`

首頁的「購物頁面」頁籤用 `iframe` 載入 `/shop`，所以加入、減少、移除後只有框內重新載入，不會跳回首頁。也可以直接開 `http://localhost:3000/shop`。

按「Add to cart」加入商品，按「－」減少一個（減到 0 會移除），按垃圾桶整筆移除，下方顯示合計金額。購物車每一列都會顯示商品小圖、名稱、單價與數量。每個按鈕都是一個 `<form method="POST">`，伺服器處理完用 `redirect(303)` 轉回 `/shop`，由 EJS 重新畫出畫面。

購物車存在伺服器記憶體，**重啟伺服器就清空**，而且所有訪客共用同一個。左側選單、社群連結與搜尋欄只是版面示範，沒有功能。

### 待辦清單 `/todo`

首頁的「待辦清單」頁籤用 `iframe` 載入 `/todo`，所以新增、切換、刪除後只有框內重新載入，不會跳回首頁。也可以直接開 `http://localhost:3000/todo`。

- **新增**：填「事項」和「姓名」，按「新增」。兩欄只要有一欄空白（或只有空格）就不會新增。
- **切換**：按「切換」，事項會加上或拿掉刪除線，代表完成或未完成。
- **刪除**：按「刪除」，整筆移除。

每個按鈕都是一個 `<form method="POST">`，伺服器處理完用 `redirect(303)` 轉回 `/todo`，由 EJS 重新畫出畫面，所以按 F5 不會重複新增。

待辦資料存在伺服器記憶體，**重啟伺服器就回到預設的三筆**，而且所有訪客共用同一份。深色模式會跟著外層頁面的主題一起切換。

## 網站內容

| 頁面 | 內容 |
|---|---|
| 首頁 | 依時段的問候語、現在時間、自我介紹、伺服器狀態、兩門課的進度條 |
| 期中練習 | 依上課日期整理的練習與程式碼 |
| git、github | git 使用步驟教學 |
| 前端網頁開發--display | CSS `display` 實驗室 |
| 留言板 | 留言板（資管實務專題＋聯成電腦） |
| Node.js+Express | 後端說明：前後端分工、留言流程、API 清單、伺服器狀態 |
| JavaScript實驗室 | JavaScript 與 CSS 的互動示範，附程式碼 |
| 購物頁面 | 首頁的頁籤，用 iframe 載入 `/shop`，可加入商品、減少、移除，購物車每列有商品小圖 |
| 待辦清單 | 首頁的頁籤，用 iframe 載入 `/todo`，可新增、切換完成、刪除 |
| `/shop` | 購物車：商品讀自資料庫，畫面由 EJS 在伺服器產生 |
| `/todo` | 待辦清單：畫面由 EJS 在伺服器產生，資料存在伺服器記憶體 |
| `/admin`（需密碼） | 管理後台：留言管理、商品管理 |

## 功能與技術對照

| 功能 | 使用技術 |
|---|---|
| 迎賓訊息 | `prompt`、`trim()`、`.text()` |
| 時鐘與問候 | `Date`、`getHours()`、`setInterval`、`if / else if` |
| 頁籤切換 | `.data()`、`addClass`、`removeClass` |
| 購物頁、待辦清單放進頁籤 | `iframe`（`src` 填路由網址）、`<form method="POST">`、EJS 迴圈 |
| 手風琴與燈箱 | `slideToggle`、`fadeIn` |
| 深色模式（記住選擇） | CSS 變數、`toggleClass`、`localStorage` |
| 程式碼複製按鈕 | `navigator.clipboard`、`setTimeout` |
| 回頂部與閱讀進度線 | `scrollTop`、`animate` |
| 課程進度條 | `data-*`、`.each()`、CSS `transition` |
| CSS 實驗室 | `change` 事件、`.val()`、`.css()`、`switch` |
| 手機版排版 | `@media`、`flex-wrap`、`overflow-x` |
| 留言板前端 | `XMLHttpRequest`、JSON、`preventDefault` |
| 管理後台前端 | `XMLHttpRequest`（GET、DELETE、PATCH）、`confirm()`、`onload`／`onerror`、狀態碼顯示 |
| 後端 API | Express 路由、`express.json()`、`express.static` |
| 管理密碼保護 | middleware、HTTP Basic Auth、`.env` 環境變數 |
| 資料庫 | `node:sqlite`、SQL |
| 購物車 | EJS 樣板、表單 POST、`express.urlencoded`、`redirect(303)`、`find`／`reduce` |
| JavaScript 實驗室 | 事件寫法、字串方法、表單驗證、`var`／`let`、`float`、`overflow` |

## API

| 方法 | 路徑 | 說明 | 密碼 |
|---|---|---|---|
| GET | `/` | 網站首頁 | |
| GET | `/api/messages` | 回傳 `{ messages: [...] }`，最新的在前，最多 50 筆 | |
| POST | `/api/messages` | 傳入 `name`（1～20 字）與 `content`（1～100 字）。成功回 201，格式不符回 400 | |
| GET | `/api/admin/messages` | 回傳**全部**留言，最新的在前 | 需要 |
| DELETE | `/api/messages/:id` | 刪除指定留言。成功回 200，找不到回 404 | 需要 |
| GET | `/api/time` | 回傳 `{ uptime, nodeVersion }`，首頁顯示伺服器狀態用 | |
| GET | `/api/progress` | 回傳 `{ courses: [...] }`，首頁進度條用 | |
| GET | `/api/products` | 回傳 `{ products: [...] }`，每筆有 `id`、`name`、`docs`、`price`（不含圖片） | |
| GET | `/api/products/:id/image` | 回傳商品圖片。找不到回 404 | |
| PATCH | `/api/products/:id` | 傳入 `price`（0 以上整數）修改價格。格式不符回 400，找不到回 404 | 需要 |
| DELETE | `/api/products/:id` | 刪除商品。成功回 200，找不到回 404 | 需要 |
| GET | `/admin` | 管理後台頁面 | 需要 |
| GET | `/shop` | 購物車頁面（EJS） | |
| GET | `/todo` | 待辦清單頁面（EJS） | |
| POST | `/todo` | 新增，事項或姓名空白不新增，成功回 303 | |
| POST | `/todo/:id/toggle` | 切換完成，找不到時不處理，成功回 303 | |
| POST | `/todo/:id/delete` | 刪除，找不到回 404，成功回 303 | |
| POST | `/shop/cart/:id/add` | 加入購物車。沒有這個商品回 404，成功回 303 | |
| POST | `/shop/cart/:id/minus` | 數量減 1。購物車沒有這個商品回 404，成功回 303 | |
| POST | `/shop/cart/:id/remove` | 整筆移除。購物車沒有這個商品回 404，成功回 303 | |

需要密碼的路徑使用 HTTP Basic Auth，沒帶帳密或帳密錯誤回 401。

資料表 `messages`：`id`、`name`、`content`、`created_at`（以 UTC 儲存，畫面上轉為當地時間）。

資料表 `products`：`id`、`name`、`docs`、`price`、`image`（BLOB，圖片本身）、`image_type`。

## 安全設計

- **只開放前台檔案**：`express.static` 只指向 `css`、`js`、`images`（以及 `20261125/` 底下的同名三個資料夾），首頁另以路由回傳。`index.js`、`package.json`、`database/` 資料夾（含 `db.js`、`data.db`）無法從瀏覽器下載。
- **防 XSS**：留言內容一律用 `.text()` 顯示，EJS 樣板用 `<%= %>` 輸出，HTML 標籤只會呈現為文字。
- **防 SQL 注入**：寫入資料庫使用 `?` 佔位符。
- **後端驗證**：長度與空白檢查在伺服器端執行，不只依賴前端限制。
- **管理後台密碼保護**：不只擋管理頁面，連「讀取全部留言」「刪除留言」「改價」「刪除商品」的 API 也在後端檢查，直接呼叫 API 同樣需要密碼。密碼放在 `.env`，不寫在程式碼、也不會進入 git；沒設定密碼時一律拒絕，不會有預設密碼。
- **Basic Auth 的限制**：帳密只是 Base64 編碼、不是加密，正式上線必須搭配 HTTPS；沒有登出按鈕（關閉瀏覽器才會清除登入狀態）。本專案僅供本機執行。

## 檔案結構

```
├─ index.js          伺服器：路由、驗證、密碼檢查、讀寫資料庫、購物車
├─ views/shop.ejs    購物車頁面樣板
├─ views/todo.ejs    待辦清單頁面樣板
├─ database/
│  ├─ db.js          資料庫連線與建立資料表
│  ├─ seed-products.js  把商品清單與圖片存進資料庫
│  └─ data.db        資料庫檔案（自動建立，不進 git）
├─ 20261125/         舊版購物車練習；/shop 仍使用它的 CSS 與商品圖片，不可刪除
├─ index.html        網站頁面
├─ admin.html        管理後台頁面
├─ .env              管理密碼（自行建立，不進 git）
├─ css/style.css     樣式
├─ js/               jQuery、script.js（首頁）、admin.js（管理頁）
├─ images/           圖片
├─ package.json      套件清單與啟動指令
└─ 筆記/              學習筆記
```

## 開發備註

原規劃使用 `sqlite3` 套件，但在 Windows ARM64 上無法安裝，因此改用 Node 內建的 `node:sqlite`。