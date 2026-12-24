# PROGRESS（期末網頁引導手冊進度）

## 專案設定（步驟 0 問到的）
- 專案資料夾：就放在「資管實務專題期末網站」這個資料夾（舊網站檔案留在根目錄不動，新專案網頁檔放 `public/`）
- 繳交格式：HTML 檔，有後端時格式一樣（步驟 11 打包前再確認 `index.js`、`package.json` 要不要一起交）
- 截止日：2027/1/12
- 範圍：前後端都要，Express + SQLite，本機執行即可，不部署
- npm 套件名：`finalfile`（資料夾名稱是中文，不能當套件名）

## 計畫調整（2026-12-01，使用者決定）
- **不搬檔案**：舊網站的 `index.html`、`css/`、`js/`、`images/` 留在根目錄，不放進 `public/`
- 因此 `express.static` 不能直接指向根目錄（會洩漏 `index.js`、`package.json`、`data.db`）；改成**只開放**：`/` → `index.html`（`res.sendFile`）、`/css`、`/js`、`/images` 三個資料夾
- 留言板放在 **#tab4（資管實務專題）**，改寫進現有的 `index.html`、`js/script.js`、`css/style.css`
- 手冊步驟處理：
  - 步驟 2：略過（網站已有導覽列與頁籤），只需確認 jQuery 載入順序
  - 步驟 3 深色模式：**要做**
  - 步驟 4 時鐘：略過（#tab1 期中練習已有）
  - 步驟 5 頁籤與手風琴、步驟 7 燈箱、步驟 8 回頂部：已完成，略過
  - 步驟 6 輪播：暫不做（使用者未提及）；步驟 8 的工具提示暫不做
  - 步驟 9、10（後端 API、SQLite、留言板串接）、步驟 11 總驗收：**必做**
- 新順序：步驟 1b（改寫 index.js 的路由）→ 步驟 3 深色模式 → 步驟 9 → 步驟 10 → 步驟 11
- 刪除或忽略 `public/`（內容只是步驟 1 的測試頁）

## 完成步驟
| 步驟 | 日期 | 狀態 |
|---|---|---|
| 0 準備 | 2026-11-30 | ✅ `.gitignore`（`node_modules/`、`data.db`）、`package.json`、第一次 commit `5cb5fe1` |
| 1 Express 靜態網站 | 2026-12-01 | ✅ `index.js`（`express.static`、`path.join`、`app.listen`）、`public/index.html`、`npm start` 可啟動、瀏覽器看得到頁面；理解題三題皆過（靜態檔案＝固定現成檔案、路由＝程式現場決定內容） |
| 1b 提供外面的舊網站 | 2026-12-01 | ✅ `app.use("/css"|"/js"|"/images", express.static(...))` 只開放三個資料夾；`app.get("/")` + `res.sendFile` 回傳根目錄 `index.html`；已刪除 `public` 那行；實測 `/index.js` 為 `Cannot GET`（未洩漏）；理解題過：`express.static` 指向根目錄會把後台檔案全洩漏 |
| 3 深色模式 | 2026-12-02 | ✅ CSS 變數（`:root`／`.dark` 兩邊同名）、`#toggleTheme` 按鈕、`updateThemeText()` 載入與點擊都呼叫、`localStorage` 記住主題（載入只讀、點擊才存）；header、手風琴、燈箱、blockquote、pre／code、下載連結都改用變數；詳見 筆記/2026-12-02_步驟3深色模式進度紀錄.md |

## 卡關點紀錄
- 步驟 0：`npm init -y` 因資料夾名稱含中文報 `Invalid name`；`--name=` 無效；改用不加 `-y` 的互動式 `npm init` 並手動輸入名稱成功
- 步驟 0：`.gitignore` 第一次把說明文字當成內容寫進去；`data.db/` 結尾多了 `/`（`/` 只用在資料夾）

- 步驟 1：`require express` 少括號和引號；`const app = express` 少括號；`app.use(require("path"))`、只寫 `path.join(...)` 都漏了層次；看到 `Cannot GET /` 不知道原因，經引導理解「沒告訴 Express 倉庫在哪」；`--name` 無效是我（引導者）給錯的提示

- 步驟 3：括號沒關與函式名後多加 `()`（變成立刻執行）；`git add` 路徑少資料夾；`setItem` 參數誤用句點；localStorage 的「存」放在 click 外面導致載入時被覆蓋；`--xxx: var(--xxx)`（定義與使用搞混）；兩個 `header` 規則互蓋；燈箱 `#fff` 底配白字；`code` 自帶邊框造成框中框；變數只在 `.dark` 定義、`:root` 沒有
- 步驟 1b：`express.static` 的第二個參數要的是「資料夾」，不是檔案、也不能填空字串（空字串 = 整個根目錄，會洩漏後台）；在 `public/` 建了空的 `css/style.css`，因 Express 先找先回傳而蓋住真正的 CSS；改了 `index.js` 沒重啟，看到舊結果；把「靜態檔案 / 路由」的對應答反（`express.static`＝靜態，`app.get`＝路由）

## 下一步
1. 步驟 9：後端 API 與 SQLite（`npm install sqlite3` → `db.js` 建 `messages` 表 → `GET`／`POST /api/messages`）
2. `public/` 資料夾已用不到，可自行刪除

## 開發排程進度（2026-12-08 起，清單見 筆記/期末網站_開發進度排程.md）
- 0-1 備份（12/08）：無卡關；學到 `data.db` 不進 git，要另外複製備份
- 0-2 更換管理密碼（12/08）：無卡關；學到 `.env` 只在伺服器啟動時讀一次，改完要重啟
- 0-3 建立實驗室頁籤（12/08）：無卡關；學到 `data-tab` 要對應區塊 `id`，找不到區塊時畫面會整片空白
- 1-1 購物車入口（12/08）：卡在 `href` 填檔案路徑（`20261125/index.html`、`/index.html`），以及用 `file:///` 開網頁；學到 `href` 要看 `app.get(` 的網址（`/shop`、`/`）
- 1-2 管理頁標題（12/08）：無卡關；學到分頁上的字來自 `<title>`
- 1-3 清除殘留程式碼（12/08）：JS 部分請 Claude 代刪；學到刪程式前要分清相似名稱（`.btn_hover` 要留、`#html_content` 和 `#html_content02` 不同）
- 1-4 手風琴展示程式碼（12/08）：無卡關；學到展示的程式碼只是文字，要和實際的 class 一致，`02` 是為了避開外層手風琴
- 1-5 刪除失敗訊息（12/09）：卡在 `status`／`success` 拼字、`loadMessages` 忘了宣告參數且改錯呼叫位置；學到 jQuery 找不到元素不會報錯，非同步載入會蓋掉先顯示的訊息
- 1-6 驗收進行中（12/09）：第 1 步改價與防呆、第 2 步刪除與購物車通過
- 1-6 商品後台驗收（12/09）完成：修正改價遇到 401 時 `JSON.parse` 出錯；學到不是每個回應都是 JSON
- 1-7 API 表（12/09）：卡在方法填成 `send`／網址、`/shop` 以為是回首頁；學到方法看 `app.` 後面那個字、`res.send` 是回應不是方法、`/api` 開頭給程式拿資料而沒有的是給人看的網頁
- 2-1 函式計算器（12/09）：卡在 `type="numner"` 拼錯、input 要用 `.val()` 不是 `.text()`、`Number` 寫成 `num`、`<span>` 內嵌 `style` 讓寬螢幕也換行；學到輸入框的值是字串（`"2"+"3"` 是 `"23"`）、`Number("")` 是 0 所以要先擋空字串、jQuery `.val()` 對應原生 `.value`、窄螢幕用 media query 把 input／button 改 block
- 2-2 事件三種寫法（12/09）：無大卡關；學到 `.onclick =` 是屬性、重複賦值會覆蓋前值，`addEventListener` 可綁多個；`onclick`／`addEventListener` 是原生 DOM 才有，jQuery 物件要用 `.on()`；展示程式碼用 `.text()` 不用跳脫 `<`；既有 bug：`pre` 自己捲動時裡面的絕對定位複製鈕會跟著捲，改成 `pre code { display:block; overflow-x:auto }` 讓 `code` 捲動
- 2-3 純 JS 切換 A/B（12/09）：卡在 CSS 兩條規則的 `none`／`inline` 改到隔壁那條（A、B 都被藏起來）、純 JS 寫成 jQuery 的 `classList.toggleClass`（原生是 `classList.toggle`）；學到對照：`getElementById`↔`$("#id")`、`addEventListener`↔`.on`、`classList.toggle`↔`.toggleClass`，顯示／隱藏交給 CSS、JS 只開關 class
- 2-4 Email 格式檢查（12/10）：卡在 `type="email"` 沒改成 `text`（瀏覽器會先檢查，看不出自己寫的程式）、事件寫成 `click`（要 `input` 才會每打一字就觸發）、`contain` 寫錯（正確是 `includes`）；學到 `trim()` 去前後空白、`.includes()` 判斷包含、`$(this)` 指目前觸發的元素、用 `removeClass` 再 `addClass` 避免紅綠同時存在、顏色用 CSS 變數且 `:root`／`.dark` 都要定義
- 2-5 成績／BMI 計算器（12/10）：卡在 `elif` 與 `else if` 分不清、`Number(score >100)` 括號位置錯（碰巧能用）、BMI 分類多寫 `&& bmi > 18.5` 造成剛好 18.5 或 24 變「肥胖」、想不起 `toFixed`；學到三元運算式（兩選一）、`if / else if` 由上往下成立就停、邊界值要測、`Number("")` 是 0 要先擋、flex 並排＋手機版 media query 改直排；Console 的 `favicon.ico 404` 是既有狀況，與程式無關
- 2-6 switch／邏輯運算小遊戲（12/10）：卡在 `switch` 的「其他情況」寫法（`default:`）、`.text()` 會把 `&nbsp;` 原樣印出（要空行改用兩個 `<p>` 分行）；學到 `switch` 用嚴格相等所以要先 `Number()`、每個 `case` 要 `break`、`||` 把 0／空字串／false 當沒有值而 `??` 只認 null／undefined（0 是有效值時用 `??`）
- 2-7 var／let／const 迴圈示範（12/10）：卡在 `＿＿` 空格忘了換成 `i`（留著會語法錯誤）、`i < 4` 多跑一圈（從 0 數，3 圈是 `< 3`）；學到 `var` 只有一個 `i`、`setTimeout` 到時迴圈早跑完所以印 `3 3 3`，`let` 每圈各有自己的 `i` 所以印 `0 1 2`；另學到 HTML 標籤上的 inline `style` 優先權高於 CSS 檔（2-6 加框時踩到）
- 2-7a 每個實驗室功能加程式碼展示（12/10，使用者新增）：卡在 `＿＿` 沒換掉、展示文字（反引號內）誤留提示註解、複製貼上沒改乾淨（`let` 展示還寫 `var`）、`/*JS*/` 標示黏在程式第一行、展示漏掉結尾 `});`、縮排亂；學到展示用 `<pre><code id>` 放空的、JS 用 `.text()` 塞反引號多行字串，內容必須與實際程式逐行一致，反引號內的註解會顯示在畫面，一張卡片一張卡片做並驗收
- 2-8 字串方法實驗室（12/11）：卡在 `data-method` 與 `case` 名稱複製貼上沒改乾淨（`replaceAll` 按鈕寫成 `replace`、`spilt` 拼錯）、展示文字拼錯（`replacwAll`）、`code = 'code' = ...` 多一個 `=` 造成語法錯誤讓全站 JS 停擺、程式碼展示漏掉函式開頭；學到五顆按鈕共用 class＋`data-method`＋`$(this).attr()` 只寫一段、字串方法不改原字串要用變數接、`slice` 含頭不含尾、陣列顯示用 `JSON.stringify`、`code`（展示）與 `result`（真實執行）要成對
- 2-9 註冊／問卷表單（12/12）：卡在程式碼展示的 id 連字號與底線搞混（`#sv-result` 被塞整段 HTML、`#sv-code` 找不到元素 jQuery 不報錯）、展示內容放進外層卡片標籤、把 `required` 的行為誤說成 `preventDefault()` 的作用；學到 `required`／`type="email"`／`type="date"` 瀏覽器自己檢查、radio 同一個 `name` 才是同一組、監聽 `submit` 不是按鈕 `click`、`e.preventDefault()` 取消送出預設的重新整理；另做：實驗室程式碼區塊用 `<details><summary>` 收起（14 個）、字串／問卷卡片用 `.lab-split` 左右兩欄加說明（flex 欄位要加 `min-width: 0` 避免被長程式撐開）；我方提供的位置說明讓問卷卡片被包進字串卡片，已修正
- 2-10 單選複選結果讀取（12/13）：無大卡關；學到 `:checked` 只選被選中的、單選 `.val()` 取一個、複選用 `.each()` 配 `$(this).val()` 收進陣列再 `join("、")`、沒勾選用三元運算式顯示「未選擇」、同一個表單只留一個 `submit` 事件；改了實際程式，程式碼展示要同步更新
- 3-1 float 文繞圖示範（12/13）：卡在 jQuery 方法名拼成 `addclass`（應為 `addClass`，語法檢查抓不到）、程式碼展示漏放 CSS（文繞圖核心在 CSS）又把外層卡片整段貼進去、`#float-img` 的 id 選擇器蓋掉 `.float-box img` 的寬度；學到 `float` 只有 `left`／`right`／`none`（沒有 bottom，要做得換 flex 的 `column-reverse`）、浮動後父元素高度會塌所以用 `::after { clear: both; display: table }` 清除、顯示狀態交給 CSS 只用 JS 切 class（`removeClass` 再 `addClass`）、id 選擇器優先權高於 class
- 3-2 overflow 三種並排（12/13）：卡在三個方塊文字不一致（`auto` 多了一段，差別就不單純是 `overflow`）、一長串數字沒空格不會換行（要加 `word-break: break-all`）、程式碼展示又貼了整張卡片與超長文字、id 留著 `＿＿` 沒換；學到 `overflow` 的 `hidden`（裁掉）／`scroll`（永遠有捲軸）／`auto`（超出才有），比較時要控制變因只改一個條件
- 排程調整（12/13）：實驗室頁籤太長，使用者決定階段 3 的 3-3～3-7（flex 分欄、背景圖、選擇器、position/flex/box-sizing、jQuery 動畫）不做，排程標 `[-]`；3-1、3-2 已完成保留；下一個做階段 4 的 4-1 自我介紹
- 4-1 自我介紹（12/16）：卡在 float 讓文字掉到圖片下面、`.intro-group` 規則改版時被誤刪、`<ul>` 放進 `<p>`／`<h3>`、`<un>` 拼錯、多餘 `</div>` 讓進度條跑出 `#home_page`；學到三人並排用外層 `display:flex` 加 `gap`、每張卡片 `flex:1` 等寬、卡片內再用 flex 做左圖右字（取代 float；flex 容器內的 `::after` 會變成多餘欄位所以要刪）、`aspect-ratio:1/1` 加 `border-radius:50%` 做圓形、窄螢幕用 `flex-direction:column`
- 排程更新（12/16）：新增階段 E「EJS 版購物車」（老師 12/15 範例，期末評分重點），以根目錄 `期末網站_開發進度排程.md` 為最新標準；下一個做 E-0 備份、E-1 安裝 EJS
- E-1 安裝 EJS（12/16）：卡在不知道固定名稱 `view engine`、`urlencoded`、`res.render` 誤寫成 `res.sendFile`（語法檢查會過，要實際開頁面才發現）、static 的資料夾名誤填成副檔名 `jpg`；學到 `app.set('view engine','ejs')`、表單要 `express.urlencoded` 才拆得開、`res.render('shop')` 會自動找 `views/shop.ejs`、`sendFile` 原封不動送而 `render` 先填資料再送
- E-2 商品陣列與 EJS 畫出商品清單（12/16）：卡在從 seed 複製漏 `id` 且欄位留著 `file`、`<%` 與 `<%=` 搞混、`products`（整張表）／`image`（欄位）／`images`（資料夾）混淆、欄位寫成 `describe`（實際叫 `docs`）、迴圈忘了用 `}) ` 關閉；學到 `<% %>` 做事、`<%= %>` 印出、`<%# %>` 註解、`forEach((p) => {})` 的 `p` 是現在這一樣商品、檢視原始碼找得到商品文字代表是伺服器畫的
- E-3 加入購物車（12/16）：卡在表單網址填成 `p.price`（送出 149 號）又填成 `p.products`、以為要去 `seed-products.js` 加 id、`cart.post`（應為 `cart.push`，錯誤訊息 `is not a function` 先查方法名）、改後端忘了重啟（404）；學到 `<form action method="POST">`、路由 `:id` 與 `req.params.id`（拿到的是文字要 `Number()`）、`res.redirect(303, '/shop')`、`cart.find` 找不到回 `undefined` 所以可接 if、各檔案變數互不相通
- E-4 完成（12/18）：第 3 步「－」（`/minus`：`find` 找那一列、`qty - 1`、`<= 0` 用 `findIndex` ＋ `splice` 移除）與第 4 步垃圾桶（`/remove`：`findIndex` 找不到是 `-1`、找到直接 `splice`）都驗收通過；卡在 `item.push`（欄位名寫成方法名，EJS 不報錯只印空白，網址變 `/cart//minus`）、`index === 404`（把狀態碼 404 誤當 `findIndex` 的 `-1`，會讓 `splice(-1, 1)` 默默刪掉最後一列）；學到 `find`（回那一列、找不到 `undefined`）對 `findIndex`（回第幾格、找不到 `-1`）、位置號碼從 0 數且由加入順序決定、`splice(位置, 刪幾個)`、`!item` 與 `return` 提早結束、「資料（`splice` 改記憶體）」與「畫面（redirect 後 EJS 重畫）」是兩件事。以下為 12/17 前兩步紀錄：第 1、2 步完成（`/shop` 整理出 `cartItems`，`shop.ejs` 用 `cartItems.forEach` 畫購物車，每樣顯示名字、價格、數量）；卡在 `cartItems: products`、`cartItems: c.cartItems`（`c` 出了 forEach 就不存在）、沒存檔與沒重啟、數量欄位寫成 `item.quantity`（實際叫 `qty`，EJS 欄位寫錯不報錯只印空白）；下次從第 3 步「－」按鈕開始，接著垃圾桶。筆記：`筆記/2026-12-17_首頁自我介紹與EJS購物車_給Notion.md`，交接：`筆記/交接_給下一個對話_2026-12-17.md`
- E-5 合計金額與空購物車提示（12/19）：卡在 `reduce` 裡用了迴圈外不存在的 `p`、`<%=` 少打 `=`、`res.render` 的名字寫成 `price` 對不上樣板的 `total`、用 `cartItems.item`／`cartItems.0` 判斷空購物車（應為 `cartItems.length === 0`）、`forEach` 結尾放到 `</div>` 前面（最後的判斷與排版由 Claude 依使用者要求代改並加註解）；學到 `reduce` 把每列累加成一個值、`res.render` 冒號左邊是樣板用的名字、`<% if %> / else` 寫法、`<!-- -->` 會送到瀏覽器而 `<%# %>` 不會
- E-6 入口連結與 API 表（12/19）：卡在 `/api/products` 的說明把「哪個頁面」填成 API 網址、以為改用 EJS 的 `shop.ejs` 還在呼叫它（其實只有管理後台用）；學到 API 表要跟 `index.js` 實際的路由一致（沒頁面在用但路由還在就保留並註明），`/shop` 由 EJS 在伺服器填資料、管理後台由前端呼叫 API
- E-7 驗收與 XSS 對照（12/19）：卡在以為 `<%=` 的位置要自己打 `&lt`（那是 EJS 跳脫後的輸出結果）、`&lt` 沒刪乾淨造成 500、改完沒存檔；學到 `<%= %>` 會把 `<` `>` 轉成 `&lt;` `&gt;`，標籤只當文字顯示，可防 XSS；功能 10 項與 375px 驗收通過
- E-8 舊資料庫商品功能去留（12/19）：決定保留後台並讓 `/shop` 改讀資料庫（`database/data.db`），在 admin 統一改價、刪除；卡在樣板寫成 `p.:id`、改圖片那行時刪掉 `</div>`、改後端忘了重啟、SQL 佔位符寫成 `:id`（應為 `?`）、`forEach` 裡用 `break`（應為 `return`）；學到 `.all()` 拿全部列、`.get()` 拿一列、函式內同名變數會遮蔽外層、商品被刪掉時要跳過購物車那一列、`seed-products.js` 只是建檔腳本
- E-9 筆記、README、講稿（12/19）：更新 README（ejs、4 筆商品、`/shop` 說明）與講稿（商品改放資料庫），講稿只留根目錄一份；口頭練習兩題，第 2 題「按下按鈕後的流程」原本不會，看過流程表後能講出 POST → 確認商品 → cart → 轉回 `/shop` → EJS 重畫。階段 E 完成
- 4-8 首頁時鐘與問候（12/19）：無大卡關；學到 `new Date()` 拿現在時間、`toLocaleString("zh-TW")` 轉成中文格式、`getHours()` 只拿小時（13:30 是 13）、`setInterval` 要等一秒才第一次執行所以先呼叫一次、`if / else if` 由上往下判斷；問候分早安／午安（12～13 點）／下午好（14～17 點）／晚安。4-2 照片牆先跳過，4-3 燈箱一起延後
- T-1 顯示清單（12/22）：卡在屬性名稱拼錯（`done` 寫成 `don`，不報錯但刪除線不出現）、`res.render` 第二個參數 `{ ____ }` 留空、`views/todo.ejs` 建了卻是空檔；學到 `res.render("todo", { todos })` 的 key 要等於樣板裡的變數名、`<% %>` 執行不輸出與 `<%= %>` 輸出的差別、三元運算子套刪除線、`index.js` 改完要重啟
- T-2 新增（12/23）：卡在 POST 路由一開始沒寫（按新增會 `Cannot POST /todo`）、分不清 `render` 的樣板檔名 `todo` 與資料變數 `todos`、不懂 `req.body.task` 為何等於表單 `name="task"`；學到 `req` 是收到的請求、`res` 是要回的回應、`express.urlencoded` 把表單拆成 `req.body` 物件且 key 來自 `name` 屬性、`(x || "").trim()` 防 undefined 與全空白、`return redirect` 擋空白、`nextid++` 先用再加、POST 後 `redirect(303)` 避免 F5 重送；新增、F5 不重複、空白擋下三項驗收通過
- T-3 切換完成與刪除（12/23）：卡在切換寫成 `!item.id`（應為 `!item.done`）、刪除的 `findIndex` 判斷寫成 `index === id`（應為 `-1`，否則找不到時 `splice(-1, 1)` 會刪掉最後一筆）、分不清網址 `toggle` 只是配對用的名字、`find` 與 `findIndex` 的回傳差異；學到 `req.params.id` 是字串要 `Number()`、`:id` 決定對哪一筆、路由裡的程式碼才決定做什麼、`find` 找不到是 `undefined`、`findIndex` 找不到是 `-1`、`splice(位置, 1)`；切換、刪除、id 不重複、兩分頁邊界測試通過
- T-4 放進頁籤（12/23）：卡在 `iframe` 的 `src` 誤填成頁籤 id `/tab7`（應為路由網址 `/todo`）；學到頁籤 id（`data-tab`／`id`）與伺服器路由網址是兩回事、用 `iframe` 讓表單送出只重新載入框內而不離開首頁、要開 `localhost:3000` 才找得到 `/todo`；點頁籤、新增切換刪除後仍停在頁籤、Console 無紅字驗收通過
- T-5 深色模式、手機版、文件（12/24）：卡在 `localStorage.getItem("body")`（主站存的 key 是 `theme`）、以為淺色是 `light` class（其實只有 `dark`，`"light"` 只是存的字串）、`class` 拼成 `clsas`、在外層寫 `#tab7 input` 選不到 iframe 裡的元素、整理 CSS 時刪掉 `.todo-item`／`.todo-task`、README 加路由時蓋掉 `GET /shop` 那一列、`<p>` 裡放 `<ul>`；學到 `storage` 事件只通知其他文件、iframe 是獨立文件（選擇器與媒體查詢都看框自己）、`min-width: 0` 加 `overflow-wrap: anywhere` 解決 flex 長字串爆版、`flex-shrink: 0` 保住按鈕；深淺色同步、375px、Console、完整操作驗收通過。階段 T 完成，筆記已輸出到 `筆記/2026-12-24_階段T待辦清單EJS_給Notion.md`；下一個是把「購物頁面」改成 iframe 頁籤
- 購物頁面改頁籤＋購物車商品小圖（12/24，使用者追加）：卡在 `data-tab` 重複用 `tab6`（按鈕開到實驗室）、兩個頁籤 id 對調後 `#tab7 iframe` 的樣式只套到原本那個（另一個 iframe 變成預設 300×150 小框）、導覽列文字加長讓固定高度的 header 把按鈕擠成兩行、`<img>` 貼到商品清單迴圈（那裡沒有 `item`，EJS 報錯整頁 500）；學到 iframe 裡的 `<a href="/">` 會在框內再載入首頁（套娃，要 `target="_top"` 或刪除）、`data-tab` 與區塊 `id` 必須一對一、iframe 樣式用 id 選擇器所以每個頁籤要各自套、迴圈變數（`p`／`item`）只在自己的迴圈內有效、購物車圖片網址只需要商品 `id` 所以後端不用改、元素沒加 CSS 時依 HTML 寫的順序由上往下排。購物頁籤為 `#tab8`、待辦為 `#tab7`；功能驗收通過。筆記：`筆記/2026-12-24_購物頁面改頁籤與購物車小圖_給Notion.md`
- 7-1 README（12/24）：由使用者要求 Claude 直接改；補「購物車 /shop」頁籤與小圖說明、「網站內容」表加「購物頁面」列並把「資管實務專題+聯成電腦」改成「留言板」、「功能與技術對照」加 `iframe` 一列；API 表核對 `index.js` 路由本來就一致；「啟動方式」待 1-8 老師回覆繳交格式後再調整
- 7-2 總檢查（12/24）：首頁各頁籤與 `/shop`、`/todo`、`/admin` 的 Console 都沒有紅字（只有既有的 `favicon.ico 404`）、375px 通過、圖片檔名與 `images/` 逐一核對全部對得上；看到 `script.js` 第 1、9、24 行有除錯用 `console.log`（`有載入js`、`hello 您好`、`tab1`…），不影響功能，選做是否移除；學到 Console 紅字要分清「真的錯誤」與「已知無害的 favicon 404」、`/shop`、`/todo`、`/admin` 是獨立頁面要各自檢查
- 下一步：1-8 問老師繳交格式、首頁內容（學習目標 Lorem ipsum、三張相同大頭貼）、7-3～7-6（乾淨資料夾重裝驗證、打包、口頭練習、繳交，截止 2027/1/12）

## 提醒
- 每步完成後做一次 git commit
