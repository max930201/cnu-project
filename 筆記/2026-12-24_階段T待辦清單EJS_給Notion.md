# 2026-12-24 階段 T：待辦清單（EJS ＋ Express 路由）

<callout icon="💡" color="blue_bg">
	**一句話總結**：在首頁新增一個「待辦清單」頁籤。清單**由伺服器用 EJS 畫出來**，可以**新增、切換完成（刪除線）、刪除**。每個按鈕都是一個 `<form method="POST">`，伺服器處理完用 `redirect(303)` 轉回清單，所以按 F5 不會重複新增。頁籤裡用 `iframe` 載入 `/todo`，操作後不會跳離首頁。
	這份筆記寫給「剛開始學網頁」的人，也是我自己日後複習用。
</callout>

<table_of_contents/>

---

## 一、這個階段做了什麼

<callout icon="📝" color="yellow_bg">
	**生活例子**：像餐廳的**點菜單**。客人（瀏覽器）把「我要加一道菜」「這道菜劃掉」「這道菜取消」寫在小紙條（表單）交給櫃台（Express）。櫃台照紙條改帳本（`todos` 陣列），改完請客人**回座位看最新的菜單**（`redirect` 轉回 `/todo`），服務生（EJS）用最新的帳本重新印一份菜單給客人。
</callout>

| 使用者操作 | 畫面變化 |
|---|---|
| 開 `localhost:3000/todo` 或點首頁「待辦清單」頁籤 | 顯示預設三筆待辦 |
| 填事項＋姓名，按「新增」 | 清單多一筆；按 F5 不會再多一筆 |
| 事項或姓名空白（含只打空格） | 不新增 |
| 按某一筆的「切換」 | 該筆事項出現或拿掉刪除線 |
| 按某一筆的「刪除」 | 該筆消失 |
| 外層切深色／淺色 | 框內即時跟著變 |
| 手機寬度（400px 以下） | 事項、姓名、新增按鈕各占一排 |
| 重啟伺服器 | 資料回到預設三筆（存在記憶體） |

**五個小任務**

| 任務 | 做什麼 |
|---|---|
| T-1 | 顯示清單：`todos` 陣列、`GET /todo`、`views/todo.ejs` |
| T-2 | 新增：表單＋`POST /todo` |
| T-3 | 切換完成與刪除：`POST /todo/:id/toggle`、`POST /todo/:id/delete` |
| T-4 | 放進頁籤：導覽列按鈕、`#tab7`、`iframe` |
| T-5 | 深色模式同步、版面、手機版、API 表與 README |

---

## 二、改在哪些檔案、改了什麼

| 檔案 | 改了什麼 | 目的 |
|---|---|---|
| `index.js` | 新增 `todos`、`nextid`，以及 4 條路由（`GET /todo`、`POST /todo`、`POST /todo/:id/toggle`、`POST /todo/:id/delete`） | 伺服器端的資料與邏輯 |
| `views/todo.ejs`（**新檔**） | 待辦頁面樣板：新增表單、`forEach` 畫清單、兩顆按鈕、主題同步的 `<script>` | 伺服器把資料填進這份樣板再送出 |
| `index.html` | 導覽列加按鈕 `data-tab="tab7"`；新增 `#tab7` 放 `iframe`；「Node.js＋Express」頁籤的 API 表加 4 列、加一段「切換的旅程」說明 | 放進頁籤＋文件 |
| `css/style.css` | `#tab7 iframe`、`.todo-*` 一組樣式、`@media (max-width: 400px)` | 版面、手機版 |
| `README.md` | API 表加 4 列、頁面清單、檔案結構、新增「待辦清單 `/todo`」章節 | 文件 |

**沒動的**：`express.urlencoded` 和 `app.set('view engine', 'ejs')` 在階段 E 已經設好，這階段直接使用。

```
資料   ：index.js 的 todos 陣列（記憶體）
讀取   ：GET /todo       → res.render("todo", { todos })
新增   ：POST /todo       → todos.push → redirect
切換   ：POST /todo/:id/toggle → find → done 反轉 → redirect
刪除   ：POST /todo/:id/delete → findIndex → splice → redirect
外殼   ：index.html 的 #tab7 用 iframe 載入 /todo
```

---

## 三、先搞懂原理（整個階段最重要的部分）

### 3-1　誰在畫畫面？伺服器，不是瀏覽器

之前做的留言板是「瀏覽器自己畫」：頁面先載入，再用 `fetch`／`XMLHttpRequest` 跟後端要資料，用 jQuery 把資料塞進畫面。

待辦清單反過來，是**伺服器先把 HTML 畫好**，整份送給瀏覽器，瀏覽器只負責顯示。這叫「伺服器端渲染」，工具是 **EJS 樣板**。

| | 留言板（前端渲染） | 待辦清單（EJS 伺服器渲染） |
|---|---|---|
| 誰把資料放進 HTML | 瀏覽器的 JS（jQuery） | 伺服器的 EJS |
| 瀏覽器拿到的 | 空的框架＋要資料的程式 | 已經填好資料的完整 HTML |
| 怎麼證明 | 檢視原始碼看不到留言 | **檢視原始碼就看得到每一筆待辦** |

> 你可以在 `/todo` 按右鍵「檢視網頁原始碼」，會看到三個 `<li>`，而且每個按鈕的網址都不同（`/todo/1/toggle`、`/todo/2/toggle`⋯）。這就是伺服器把 `<%= item.id %>` 換成真實數字之後的結果。

### 3-2　EJS 的三個標記

| 標記 | 意思 | 這次用在哪 |
|---|---|---|
| `<% 程式碼 %>` | **執行** JS，不輸出任何東西 | `forEach` 的開頭與結尾 |
| `<%= 變數 %>` | **輸出**變數的值，並把 `<` `>` 轉成純文字（防 XSS） | `item.task`、`item.name`、`item.id` |
| `<%# 註解 %>` | 註解，不輸出 | 這次沒用到 |

最容易錯的是 `forEach` 的開頭與結尾要成對：

```html
<% todos.forEach(function(item){ %>      ← 開頭：執行，不輸出
   ...每一筆要畫的內容...
<% }) %>                                  ← 結尾：要記得補
```

### 3-3　`res.render("todo", { todos:todos })` 兩個參數各是什麼

```js
res.render("todo", { todos:todos })
//         ↑ 參數1        ↑ 參數2
```

| | 是什麼 | 說明 |
|---|---|---|
| 參數 1 `"todo"` | **樣板檔名** | 去 `views/` 找 `todo.ejs`，不用寫 `.ejs`（因為設了 `view engine`） |
| 參數 2 `{ todos:todos }` | **要送給樣板的資料** | 物件，格式 `{ 樣板裡的名字 : index.js 的變數 }` |

- 左邊的 `todos` 是 key，是 `todo.ejs` 裡 `todos.forEach(...)` 用的名字。
- 右邊的 `todos` 是 value，是 `index.js` 裡 `let todos = [...]` 那個陣列。
- 兩邊同名時可以簡寫成 `{ todos }`。
- 檔名 `todo` 和變數 `todos` 只差一個 `s`，**完全沒有關係**。檔名改成 `mylist.ejs` 也能跑，只要 `render("mylist", ...)` 跟著改。

### 3-4　`req`、`res`、`req.body` 是什麼

```js
app.post("/todo", function (req, res) { ... })
```

`req` 與 `res` 是 Express 呼叫你的函式時**自動填進來的兩個參數**，名字是慣例，不是關鍵字。

| 名字 | 全名 | 意思 | 白話 |
|---|---|---|---|
| `req` | request | 瀏覽器這次**送來的整份請求** | 收到的包裹 |
| `res` | response | 你要**回給瀏覽器**的東西 | 要寄出的包裹 |

`req` 這個包裹裡有好幾格：

| 格子 | 放什麼 |
|---|---|
| `req.body` | 表單送來的內容（POST） |
| `req.params` | 網址裡的 `:id` |
| `req.headers` | 瀏覽器附帶的資訊（做密碼檢查時用過 `req.headers.authorization`） |

**`req.body.task` 為什麼就是表單的 `name="task"`？**

1. 使用者按「新增」，瀏覽器把每個**有 `name` 屬性**的欄位，組成「名字=值」，用 `&` 串起來送出：

   ```
   task=洗碗&username=Max
   ```

2. 第 8 行的 `app.use(express.urlencoded({ extended: false }))` 這個**中介軟體**，在你的路由執行之前，先把這串文字拆開，整理成物件放進 `req.body`：

   ```js
   req.body = { task: "洗碗", username: "Max" }
   ```

3. 所以 `req.body.task` 就是「從 `req.body` 這個物件，拿 key 叫 `task` 的值」。

> **HTML 的 `name` 屬性，就是 `req.body` 裡的 key。** 寫 `name="task"` 就用 `req.body.task` 拿；沒有 `name` 的欄位根本不會被送出。
> 驗證方法：在路由開頭加 `console.log(req.body)`，送出表單看終端機印什麼。

### 3-5　`(req.body.task || "").trim()` 這一行做了三件事

| 步驟 | 作用 |
|---|---|
| `req.body.task` | 取出表單的 `task` |
| `\|\| ""` | 如果拿到 `undefined`（欄位名錯、沒經過 `urlencoded`），換成空字串，避免下一步報錯 |
| `.trim()` | 去掉前後空白 |

| 使用者輸入 | 取到 | `\|\| ""` 後 | `.trim()` 後 |
|---|---|---|---|
| ` 洗碗 `（前後有空格） | `" 洗碗 "` | `" 洗碗 "` | `"洗碗"` |
| 什麼都沒填 | `""` | `""` | `""` |
| 只打空格 | `"   "` | `"   "` | `""` ← 靠 `.trim()` 才擋得掉 |

結果只會是「去掉前後空白的文字」或「空字串」。空字串在 `if` 裡算 false，加 `!` 反轉就是 true，所以 `if (!task || !name)` 能擋掉空白。

### 3-6　路由配對：網址上的字只是名字，做事的是函式

```js
app.post("/todo/:id/toggle", function (req, res) { ... })
app.post("/todo/:id/delete", function (req, res) { ... })
```

<callout icon="🔑" color="green_bg">
	**`toggle` 不是 JS 或 Express 的關鍵字**，它只是網址裡的一個名字，用來告訴 Express「這個請求要交給哪一支路由」。
	真正做事的是**路由函式裡面的程式碼**（`item.done = !item.done`），不是網址上的字。
</callout>

流程是：

```
按鈕 → 送到網址 → Express 用「方法＋網址」配對路由 → 執行那支路由的程式碼
```

證明：把 `index.js` 的 `/todo/:id/toggle` 和 `todo.ejs` 的 `action` **兩邊同時**改成 `flip`，功能完全一樣，因為網址 `/todo/2/flip` 一樣配對得到那支函式，函式內容沒變。只改一邊就會出現 `Cannot POST /todo/2/toggle`。

**為什麼需要這個名字？** 同一筆待辦有兩個動作，都是 POST，都帶同一個 id。如果只有 `/todo/2`，伺服器分不出是要切換還是刪除，所以在網址最後加動作名稱，讓兩支路由能分開寫。

**兩個東西分工不同：**

| 部分 | 決定什麼 |
|---|---|
| `<%= item.id %>`（網址中間） | **對哪一筆**做 |
| `toggle` / `delete`（網址最後，配對到的路由） | **做什麼** |

### 3-7　`:id` 與為什麼要 `Number()`

```js
const id = Number(req.params.id)
```

- 網址 `/todo/2/toggle` 配對到 `/todo/:id/toggle`，Express 把冒號後面的 `id` 變成 `req.params.id`。
- 但**網址裡拿到的永遠是字串** `"2"`，陣列裡的 `id` 是數字 `2`。
- `===` 是嚴格比較，`"2" === 2` 是 `false`，所以要先用 `Number()` 轉型。沒轉的話 `find` 永遠找不到。

### 3-8　`find` 與 `findIndex`

兩個的「條件寫法」一模一樣，差在回傳什麼：

```js
todos.find(function (t) { return t.id === id })
todos.findIndex(function (t) { return t.id === id })
```

| | 回傳 | 找不到時 | 這次用在 |
|---|---|---|---|
| `find` | **那一筆資料本身** | `undefined` | 切換（要改它的 `done`） |
| `findIndex` | **那一筆的位置**（從 0 開始） | **`-1`** | 刪除（`splice` 需要位置） |

`t` 代表「正在檢查的那一筆」，函式會從第一筆開始一筆一筆檢查，`return` 為 true 就停下來。

**`-1` 一定要擋：**

```js
if (index === -1) {
    return res.status(404).send("找不到")
}
todos.splice(index, 1)
```

如果沒擋，找不到時 `index` 是 `-1`，`todos.splice(-1, 1)` 的 `-1` 是「**倒數第一個**」，會**把陣列最後一筆刪掉**，刪到別人的資料。
`splice(位置, 1)`：第一個參數是從哪裡開始刪，第二個參數是刪幾筆。

### 3-9　`nextid++`：先用，再加

```js
todos.push({ id: nextid++, ... })
```

`nextid++` 是「先拿目前的值當這筆的 id，再把 `nextid` 加 1」。`nextid` 是 4 時，這筆 id 是 4，用完變 5。刪除不會讓 `nextid` 減少，所以**刪掉後再新增，id 不會跟舊的重複**。

### 3-10　為什麼處理完要 `redirect(303)`，而不是直接 `render`

```js
res.redirect(303, "/todo")
```

這是網頁開發很常見的 **POST → Redirect → GET** 模式：

```
1. 瀏覽器 POST /todo      （新增）
2. 伺服器改完資料，回 303 要瀏覽器去 /todo
3. 瀏覽器自動用 GET 載入 /todo
4. 伺服器 render 最新清單
```

- 如果第 2 步直接 `render`，瀏覽器停在「POST 的結果頁」，按 F5 會**重送 POST**，重複新增。
- 轉址之後，停在 GET 頁，F5 只是重新載入，不會重複新增。
- `303` 的意思是「See Other」，明確告訴瀏覽器「改用 GET 去看另一個網址」。

### 3-11　為什麼每個按鈕都要一個 `<form>`

`<button>` 本身不會送出請求，**表單才會**。每顆按鈕要送到的網址不同（不同的 id、不同的動作），所以每顆各包一個小表單：

```html
<form action="/todo/<%= item.id %>/toggle" method="POST" style="display:inline">
  <button type="submit">切換</button>
</form>
```

`style="display:inline"` 是因為 `<form>` 預設獨占一整行，改成 inline 才能和別的東西並排。

### 3-12　為什麼放進頁籤要用 `iframe`

`/todo` 是伺服器產生的**另一份獨立 HTML**，不是主站裡的一個 `<div>`。

- 如果用連結或直接載入，表單一送出，整個瀏覽器會跳去 `/todo`，離開首頁。
- 放進 `iframe`，表單送出、轉址、重新載入**都只發生在框內**，外層頁籤完全不動。

```html
<div id="tab7" class="tab-content">
    <iframe src="/todo" title="待辦清單"></iframe>
</div>
```

**頁籤 id 與路由網址是兩回事：**

| 名字 | 是什麼 | 用在哪 |
|---|---|---|
| `tab7` | `index.html` 裡的 id | `data-tab="tab7"`、`id="tab7"`，給頁籤切換用 |
| `/todo` | 伺服器的路由網址 | `iframe` 的 `src` |

**iframe 裡是另一份獨立文件：** 外層的 CSS 選擇器、JS 都**穿不進去**。例如在外層寫 `#tab7 input { ... }` 是選不到框內輸入框的，因為框內根本沒有 `#tab7`，框內的元素要用框內有的 class（例如 `.todo-page input`）去選。

### 3-13　深色模式怎麼同步到 iframe

主站是這樣記主題的（`js/script.js`）：

```js
if (localStorage.getItem("theme") === "dark") { $("body").addClass("dark"); }
...
$("body").toggleClass("dark");
localStorage.setItem("theme", $("body").hasClass("dark") ? "dark" : "light");
```

- **畫面上只有一個 class：`dark`**。有 `dark` 是深色，沒有就是淺色。CSS 裡只有 `.dark`，**沒有 `.light`**。
- `"light"` 只是存進 `localStorage` 的**字串**（key 是 `theme`），不是 class。

框內要做兩件事：

| 要做的事 | 怎麼做 |
|---|---|
| 載入時套用目前主題 | 讀 `localStorage` 的 `theme`，是 `"dark"` 就加 `dark` class |
| 外層切換時跟著變 | 監聽 `window` 的 `storage` 事件，事件來了再套用一次 |

`storage` 事件的特性：**同網域的「其他」文件**改了 `localStorage` 就會收到通知，改動的那一頁自己不會收到。外層和框內是兩份文件，所以框內收得到，這就是同步的橋樑。

框內還要 `<link rel="stylesheet" href="/css/style.css">` 引入主站 CSS，因為 `.dark` 的顏色變數（`--bg-color` 等）定義在那裡。

`addEventListener("storage", applyTheme)` 裡的 `applyTheme` **不加括號**：加了括號會當場執行並把回傳值交出去，事件發生時就沒有函式可呼叫。

### 3-14　資料存在哪裡？

```js
let todos = [ ... ]   // 在 index.js 裡，是 Node 程式的變數
```

| | 留言板 | 待辦清單 |
|---|---|---|
| 存在哪 | 資料庫（`node:sqlite`，寫進檔案） | **伺服器記憶體**（變數） |
| 重啟伺服器後 | 資料還在 | **回到預設三筆** |
| 誰看得到 | 所有人，持久保存 | 所有訪客共用同一份 |

這跟階段 E 的購物車（`let cart = []`）是同一種做法。

---

## 四、逐個任務：做什麼、改哪裡、完整程式碼、坑

### T-1　顯示清單

**做了什麼**：宣告資料、寫 `GET /todo` 路由、建立 `views/todo.ejs`，用 `forEach` 把三筆待辦畫出來，完成的加刪除線。

**改在哪些檔案**：`index.js`、`views/todo.ejs`（新檔）

<details>
<summary>index.js：資料與讀取路由</summary>

```js
let todos = [
    { id: 1, task: "刷牙", name: "Max", done: true },
    { id: 2, task: "洗臉", name: "Mina", done: false },
    { id: 3, task: "吃早餐", name: "Phyllies", done: true }
]
let nextid = 4

app.get("/todo", function (req, res) {
    res.render("todo", { todos: todos })
})
```
</details>

<details>
<summary>views/todo.ejs：最初版本（只有顯示）</summary>

```html
<ul>
  <% todos.forEach(function(item){ %>
    <li style="<%= item.done ? 'text-decoration: line-through' : '' %>">
      <%= item.task %> － <%= item.name %>
    </li>
  <% }) %>
</ul>
```
</details>

**需要知道的觀念**：見 3-1、3-2、3-3。刪除線用三元運算子：`條件 ? 真的值 : 假的值`，`done` 為 true 就套用 `text-decoration: line-through`。`done` 是布林值，**不要加引號**。

**我踩到的坑**

| 坑 | 發生什麼 | 怎麼避免 |
|---|---|---|
| `done` 寫成 `don` | **不報錯**，只是 `item.done` 變 `undefined`，刪除線不出現 | 屬性名稱打錯 JS 不會提醒；存檔前用編輯器搜尋 |
| `res.render("todo", { ____ })` 留空 | 填空沒填，伺服器報錯 | 範本裡的空格要全部填完 |
| `views/todo.ejs` 建了卻是**空檔** | 開 `/todo` 一片空白，不報錯，容易以為壞了 | 建檔後先貼進內容再測 |
| 改了 `index.js` 沒重啟 | 看到的還是舊的 | 後端改動要 `Ctrl+C` 停掉再重新啟動 |

---

### T-2　新增

**做了什麼**：樣板加一個新增表單，`POST /todo` 路由取值、擋空白、`push` 進陣列、轉址回清單。

**改在哪些檔案**：`views/todo.ejs`（加表單）、`index.js`（加 `POST /todo`）

<details>
<summary>views/todo.ejs：新增表單</summary>

```html
<form class="todo-add" action="/todo" method="POST">
    <input type="text" name="task" placeholder="事項">
    <input type="text" name="username" placeholder="姓名">
    <button type="submit">新增</button>
</form>
```
</details>

<details>
<summary>index.js：POST /todo</summary>

```js
app.post("/todo", function (req, res) {
    const task = (req.body.task || "").trim()
    const name = (req.body.username || "").trim()
    if (!task || !name) {
        return res.redirect(303, "/todo")
    }
    todos.push({ id: nextid++, task: task, name: name, done: false })
    res.redirect(303, "/todo")
})
```
</details>

**逐行白話**

| 這一行 | 在做什麼 |
|---|---|
| `app.post("/todo", ...)` | 表單用 POST 送到 `/todo` 時執行。網址和 GET 那支相同，但**方法不同，所以是兩支路由** |
| `const task = (req.body.task \|\| "").trim()` | 取表單 `name="task"`，沒拿到當空字串，去前後空白（3-4、3-5） |
| `const name = (req.body.username \|\| "").trim()` | 取表單 `name="username"`，存成變數 `name`。**表單叫 `username`、陣列的 key 叫 `name`，要自己對起來** |
| `if (!task \|\| !name)` | 事項或姓名只要有一個是空的 |
| `return res.redirect(303, "/todo")` | 不新增，轉回清單。**`return` 不能省**，否則會繼續往下 `push`，還會再送第二次回應而出錯 |
| `todos.push({ id: nextid++, ... })` | 新增一筆；`nextid++` 先用再加（3-9）；`done` 預設 `false` |
| `res.redirect(303, "/todo")` | 轉回清單，避免 F5 重複新增（3-10） |

**我踩到的坑**

| 坑 | 發生什麼 | 怎麼避免 |
|---|---|---|
| 只寫表單，沒寫 `app.post("/todo")` | 按新增出現 `Cannot POST /todo` | 表單的 `action`＋`method` 要有對應的路由 |
| 分不清 `render` 的 `"todo"` 和 `todos` | 以為檔名和變數有關 | 見 3-3，兩者沒有關係 |
| 不懂 `req.body.task` 為何對得上 `name="task"` | 不知道 key 從哪來 | 見 3-4，`console.log(req.body)` 驗證 |
| 把「取到的值」當成「欄位名稱」 | 以為結果是 `task` | 結果是**使用者輸入的內容** |

---

### T-3　切換完成與刪除

**做了什麼**：兩支路由、每筆旁加兩顆按鈕。

**改在哪些檔案**：`index.js`、`views/todo.ejs`

<details>
<summary>index.js：切換與刪除（含註解）</summary>

```js
app.post("/todo/:id/toggle", function (req, res) {
    const id = Number(req.params.id)
    const item = todos.find(function (t) { return t.id === id })
    if (item) {
        item.done = !item.done
    }
    res.redirect(303, "/todo")
})

app.post("/todo/:id/delete", function (req, res) {
    const id = Number(req.params.id)
    const index = todos.findIndex(function (t) { return t.id === id })
    if (index === -1) {
        return res.status(404).send("找不到")
    }
    todos.splice(index, 1)
    res.redirect(303, "/todo")
})
```
</details>

<details>
<summary>views/todo.ejs：每一筆（含兩顆按鈕，最終版）</summary>

```html
<li class="todo-item">
    <span class="todo-task" style="<%= item.done ? 'text-decoration: line-through' : '' %>"><%= item.task %></span>
    <span class="todo-name"><%= item.name %></span>
    <form action="/todo/<%= item.id %>/toggle" method="POST" style="display:inline">
        <button type="submit">切換</button>
    </form>
    <form action="/todo/<%= item.id %>/delete" method="POST" style="display:inline">
        <button type="submit">刪除</button>
    </form>
</li>
```
</details>

**逐行白話**

| 這一行 | 在做什麼 |
|---|---|
| `Number(req.params.id)` | 網址 `:id` 拿到字串，轉數字才能和陣列的 id 用 `===` 比（3-7） |
| `todos.find(...)` | 找出 id 相同的那**一筆本身**，找不到是 `undefined`（3-8） |
| `if (item)` | 有找到才處理，避免對 `undefined` 操作而報錯 |
| `item.done = !item.done` | 反轉：`true` 變 `false`，`false` 變 `true` |
| `todos.findIndex(...)` | 找那一筆**在陣列的位置**，找不到是 `-1` |
| `if (index === -1)` ＋ `return` | 沒找到就回 404 並結束，避免 `splice(-1, 1)` 刪到最後一筆（3-8） |
| `todos.splice(index, 1)` | 從位置 `index` 開始刪 1 筆 |
| `action="/todo/<%= item.id %>/toggle"` | 每一筆的網址帶自己的 id（3-6、3-11） |

**驗收**：切換有效、刪除後該筆消失、刪除後再新增 id 不重複。**邊界測試**：開兩個分頁，一頁先刪某筆，另一頁（還顯示那筆）再按刪除，應顯示「找不到」，且別的資料不會被誤刪。

**我踩到的坑**

| 坑 | 發生什麼 | 怎麼避免 |
|---|---|---|
| 切換寫成 `item.done = !item.id` | 要反轉的是 `done`，寫成 `id`。`!item.id` 永遠是 `false`，每筆按了都變 `false`，切不回來 | 等號左邊和右邊要是**同一個欄位** |
| 刪除判斷寫成 `index === id` | 位置和編號是兩個不相干的數字。**找不到時 `-1 === id` 不成立，會往下 `splice(-1, 1)`，刪掉最後一筆** | `findIndex` 找不到是 `-1`，要跟 `-1` 比 |
| 以為 `toggle` 是關鍵字 | 不懂為什麼換字也能跑 | 見 3-6 |
| 分不清 `find` 和 `findIndex` | 回傳值不同，判斷方式也不同 | 見 3-8 |

---

### T-4　放進頁籤

**做了什麼**：導覽列加按鈕，新增頁籤內容區，用 `iframe` 載入 `/todo`。

**改在哪些檔案**：`index.html`、`css/style.css`

<details>
<summary>index.html：按鈕與區塊</summary>

```html
<!-- 導覽列 -->
<button class="tab-btn" data-tab="tab7">待辦清單</button>

<!-- 頁籤內容（放在其他 tab-content 旁邊，不是裡面） -->
<div id="tab7" class="tab-content">
    <iframe src="/todo" title="待辦清單"></iframe>
</div>
```
</details>

<details>
<summary>css/style.css：iframe 大小</summary>

```css
#tab7 iframe {
    width: 100%;
    height: 500px;
    border: none;
}
```
</details>

**需要知道的觀念**：見 3-12。`data-tab="tab7"` 要和 `id="tab7"` 一致，頁籤切換才找得到。**必須開 `http://localhost:3000`**，直接雙擊 HTML 檔會連不到 `/todo`。

**我踩到的坑**

| 坑 | 發生什麼 | 怎麼避免 |
|---|---|---|
| `iframe` 的 `src` 填成 `/tab7` | 框內顯示 `Cannot GET /tab7`，因為伺服器沒這條路由 | 頁籤 id 和路由網址是兩回事，`src` 要填路由 `/todo` |

---

### T-5　深色模式、版面、手機版、文件

**做了什麼**：框內同步深淺色、整理版面（置中、長文字換行）、窄螢幕時輸入框直排、補 API 表與 README。

**改在哪些檔案**：`views/todo.ejs`、`css/style.css`、`index.html`、`README.md`

<details>
<summary>views/todo.ejs：最終完整版</summary>

```html
<!DOCTYPE html>
<html lang="zh-Hant">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>待辦清單</title>
    <link rel="stylesheet" href="/css/style.css">
</head>

<body class="todo-page">
    <h1>待辦清單</h1><br>
    <form class="todo-add" action="/todo" method="POST">
        <input type="text" name="task" placeholder="事項">
        <input type="text" name="username" placeholder="姓名">
        <button type="submit">新增</button>
    </form>
    <ul>
        <% todos.forEach(function(item){ %>
            <li class="todo-item">
                <span class="todo-task" style="<%= item.done ? 'text-decoration: line-through' : '' %>"><%= item.task %></span>
                <span class="todo-name"><%= item.name %></span>
                <form action="/todo/<%= item.id %>/toggle" method="POST" style="display:inline">
                    <button type="submit">切換</button>
                </form>
                <form action="/todo/<%= item.id %>/delete" method="POST" style="display:inline">
                    <button type="submit">刪除</button>
                </form>
            </li>
        <% }) %>
    </ul>
    <script>
        function applyTheme() {
            if (localStorage.getItem("theme") === "dark") {
                document.body.classList.add("dark")
            } else {
                document.body.classList.remove("dark")
            }
        }
        applyTheme()                                    // 載入時先套用一次
        window.addEventListener("storage", applyTheme)  // 外層切換時再套用
    </script>
</body>

</html>
```
</details>

<details>
<summary>css/style.css：待辦清單的全部樣式</summary>

```css
#tab7 iframe {
    width: 100%;
    height: 500px;
    border: none;
}
.todo-page {
    padding: 15px;
    text-align: center;           /* 標題、新增表單置中 */
}
.todo-page ul {
    max-width: 500px;             /* 限制清單寬度 */
    margin: 0 auto;               /* 左右自動 → 整塊置中 */
    padding: 0;
}
.todo-name {
    color: var(--data-time);      /* 姓名用淡色，跟著深淺色變 */
    max-width: 120px;
    overflow-wrap: anywhere;
}
.todo-item {
    display: flex;                /* 一筆一列：事項、姓名、按鈕並排 */
    align-items: center;
    gap: 10px;
    list-style: none;
    border-bottom: 1px solid var(--card-border);
    padding: 8px 0;
}
.todo-task {
    flex: 1;                      /* 吃掉剩餘空間，姓名和按鈕被推到右邊 */
    text-align: left;
    min-width: 0;                 /* 允許縮到比內容窄 */
    overflow-wrap: anywhere;      /* 沒有空格的長字串也能換行 */
}
.todo-add {
    margin-bottom: 20px;
}
.todo-item form,
.todo-name {
    flex-shrink: 0;               /* 按鈕和姓名不准被壓縮 */
}

@media (max-width: 400px) {
    .todo-add {
        display: flex;
        flex-direction: column;   /* 事項、姓名、新增各占一排 */
        align-items: center;
        gap: 10px;
    }
}
```
</details>

<details>
<summary>index.html：API 表新增的四列</summary>

```html
<tr>
    <td>GET</td>
    <td>/todo</td>
    <td>用 ejs 樣板畫出待辦清單頁面</td>
    <td>不需要</td>
</tr>
<tr>
    <td>POST</td>
    <td>/todo</td>
    <td>新增，事項或姓名空白不新增，成功回 303</td>
    <td>不需要</td>
</tr>
<tr>
    <td>POST</td>
    <td>/todo/:id/toggle</td>
    <td>切換完成，找不到時不處理，成功回 303</td>
    <td>不需要</td>
</tr>
<tr>
    <td>POST</td>
    <td>/todo/:id/delete</td>
    <td>刪除，找不到回 404，成功回 303</td>
    <td>不需要</td>
</tr>
```
</details>

<details>
<summary>index.html：「一次按下切換的旅程」說明</summary>

```html
<h3>一次按下「切換」的旅程</h3>
<ol>
    <li>使用者按下某一筆的「切換」，瀏覽器用 POST 送到 /todo/:id/toggle</li>
    <li>Express 用網址配對到 POST /todo/:id/toggle 這支路由，並把網址裡的 id 放進 req.params.id</li>
    <li>路由先用 Number() 把 id 轉成數字，再用 find 找出那一筆</li>
    <li>找到就把 done 反轉；找不到就不處理</li>
    <li>處理完用 redirect(303) 轉回 /todo</li>
    <li>瀏覽器重新用 GET 載入 /todo，EJS 依照最新的 todos 陣列重畫清單</li>
</ol>
<ul>
    <li>有用 iframe 標籤，讓表單送出只讓框內重新載入，不會跳離首頁，在執行所有操作之後仍停在這個頁籤</li>
    <li>資料是存在伺服器記憶體裡而不是像留言板那樣存在 node:sqlite，重啟伺服器會還原資料</li>
</ul>
```
</details>

**版面的原理**

| 目標 | 用的屬性 | 原因 |
|---|---|---|
| 一筆事項排成一列 | `.todo-item { display: flex }` | flex 讓子元素並排 |
| 事項靠左，姓名與按鈕靠右 | `.todo-task { flex: 1 }` | `flex: 1` 讓它吃掉所有剩餘空間，其他的自然被推到右邊 |
| 整份清單置中 | `max-width` ＋ `margin: 0 auto` | 先限制寬度，「左右自動」才會把它推到中間 |
| 標題、輸入框置中 | `.todo-page { text-align: center }` | 文字與行內元素會被置中 |
| 事項仍靠左 | `.todo-task { text-align: left }` | `text-align` 會被子元素繼承，要自己改回來 |
| 很長的事項不爆版 | `min-width: 0` ＋ `overflow-wrap: anywhere` | 見下一點 |
| 按鈕不被擠成直排 | `flex-shrink: 0` | 讓事項去縮，按鈕保持原樣 |
| 窄螢幕直排 | `@media (max-width: 400px)` ＋ `flex-direction: column` | `column` 讓子元素由上往下排 |

**為什麼長事項會爆版，要 `min-width: 0`？**
flex 子項目的最小寬度預設是 `auto`，等於「內容本身的寬度」。一串沒有空格的 `aaaa…` 是不可斷行的單字，最小寬度就是整串的長度，就算有 `flex: 1` 也不肯縮，結果把姓名和按鈕推出框外、出現水平捲軸。
`min-width: 0` 允許它縮到比內容窄，`overflow-wrap: anywhere` 讓它可以在任意位置斷行。

**媒體查詢看的是 iframe 自己的寬度**，不是整個瀏覽器的寬度。所以 `@media (max-width: 400px)` 判斷的是框的寬度。

**我踩到的坑**

| 坑 | 發生什麼 | 怎麼避免 |
|---|---|---|
| `localStorage.getItem("body")` | key 填錯，主站存的是 `theme`，永遠讀到 `null`，框內永遠白底 | 用什麼 key 存，就要用同一個 key 取，去對照主站 `setItem` |
| 以為淺色是切 `light` class | 實際只有 `dark` 一個 class，`"light"` 只是 `localStorage` 的字串 | 看 CSS 有沒有 `.light` 這條規則 |
| `class` 拼成 `clsas` | 瀏覽器不認識，樣式完全沒套到，**不報錯** | 又是字母順序打錯，樣式沒效果先檢查拼字 |
| 兩個 `<span>` 用同一個 class | 之後沒辦法分開調整事項與姓名 | 不同用途用不同 class |
| 在外層寫 `#tab7 input { ... }` 想調框內輸入框 | 選不到。iframe 是獨立文件，外層選擇器穿不進去 | 用框內有的 class，例如給表單加 `.todo-add` |
| `margin-bottom` 寫在姓名的 `<span>` 上 | 行內元素上下 margin 不生效，而且目標元素就錯了 | 要拉開輸入框與清單，是給**新增表單**留底部距離 |
| 整理 CSS 時不小心把 `.todo-item`、`.todo-task` 刪掉 | 清單出現圓點、內容擠在一起 | 改完用瀏覽器確認；刪規則前先想清楚它在管什麼 |
| 刪除線掛在 `<li>` 上 | 連按鈕一起被劃線 | 把 `style` 移到事項的 `<span>` |
| README 加四列時**蓋掉**原本的 `GET /shop` 那一列 | 表格找不到 `/shop` | 新增是「在後面加」，不是改掉現有的 |
| 刪除的說明貼進 GET 列的最後一欄 | 欄位錯位 | 表格欄位是「方法／路徑／說明／密碼」，對齊再貼 |
| `<p>` 裡面放 `<ul>` | HTML 規定 `<p>` 不能包 `<ul>`，瀏覽器會自動把 `<p>` 提前關掉 | 清單直接放，不用外層 `<p>` |
| 寫成 `node:sql` | 這個模組不存在，正確是 `node:sqlite` | 不確定就不寫模組名 |

---

## 五、注意事項總整理

<callout icon="⚠️" color="red_bg">
	1. **後端（`index.js`、`.ejs`）改完要重啟伺服器**；只改 CSS、HTML 重新整理就好。
	2. 要開 `http://localhost:3000`，不要雙擊 HTML 檔，`/todo` 要靠伺服器。
	3. 屬性或 class 名稱打錯 JS／瀏覽器**不會報錯**，只是沒效果（`don`、`clsas`、`addclass`），沒效果先檢查拼字。
	4. `redirect` 前面的 `return` 不能省。
	5. 網址 `:id` 拿到是**字串**，比對前要 `Number()`。
	6. `findIndex` 找不到是 `-1`，一定要擋，否則 `splice(-1, 1)` 會刪掉最後一筆。
	7. 表單欄位要有 `name`，後端 `req.body.xxx` 的 `xxx` 就是它。
	8. 資料存記憶體，**重啟會還原**。
</callout>

**名詞對照**

| 名詞 | 意思 |
|---|---|
| 伺服器端渲染 | 伺服器把資料填進樣板，整份 HTML 送給瀏覽器 |
| EJS | 樣板引擎，在 HTML 裡用 `<% %>`、`<%= %>` 嵌入 JS |
| 路由 | 「方法＋網址」對應一支處理函式 |
| 中介軟體 | 在路由之前先處理請求的程式（如 `urlencoded`） |
| PRG（POST → Redirect → GET） | 處理完 POST 就轉址，避免 F5 重複送出 |
| `req.params` / `req.body` | 網址的 `:id` / 表單的內容 |
| `iframe` | 在頁面裡嵌入另一份獨立的網頁 |
| `localStorage` | 瀏覽器存的小資料，同網域的頁面共用 |

---

## 六、驗收清單

- [ ] 開 `localhost:3000/todo`，看到三筆，「刷牙」「吃早餐」有刪除線
- [ ] 新增一筆，清單多一筆；按 F5 不會重複新增
- [ ] 事項或姓名空白（含只打空格）不會新增
- [ ] 按「切換」，刪除線出現或消失；按「刪除」，該筆消失
- [ ] 刪除後再新增，id 不重複
- [ ] 兩個分頁邊界測試：一邊先刪，另一邊再按刪除，顯示「找不到」，沒有誤刪別筆
- [ ] 首頁點「待辦清單」頁籤，所有操作後仍停在這個頁籤
- [ ] 外層切深色，框內也是深色；停在頁籤時切換主題，框內即時跟著變
- [ ] 新增 60 個 `a` 的長事項，不會出現水平捲軸，按鈕仍是橫排
- [ ] 寬度 400px 以下，事項、姓名、新增各占一排
- [ ] F12 Console 無紅字（外層與框內）
- [ ] 「Node.js＋Express」頁籤 API 表有 4 列、有「切換的旅程」說明
- [ ] README 的 API 表、頁面清單、檔案結構、`/todo` 章節都已補上

---

## 七、接下來

1. **購物頁面改成頁籤**：目前導覽列的「購物頁面」是 `<a href="/shop">`，點了會離開首頁。比照這次用 `iframe` 的做法，改成頁籤。要注意 `/shop` 有自己的樣式、購物車表單，改 `iframe` 後要確認操作後仍停在框內，並處理深色模式與手機版。
2. 其他尚未做的項目照 `期末網站_開發進度排程.md` 的順序。
