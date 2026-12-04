# 留言板製作筆記（資管實務專題）

<callout icon="💡" color="blue_bg">
	**一句話總結**：我在自己的網站加了一個「留言板」。訪客可以輸入名字和留言，按下送出後，留言會被**永久存進資料庫**，重新整理頁面或關掉伺服器再開，留言都還在。
	這份筆記寫給「完全沒學過程式的人」也看得懂，同時是我自己日後複習用。
</callout>

<table_of_contents/>

---

## 一、先用生活例子看懂：留言板是怎麼運作的

<callout icon="🍽️" color="yellow_bg">
	把留言板想成**一間餐廳**：
	- **前端（網頁）** ＝ 點餐單和服務生。客人（訪客）在上面填資料、看結果。
	- **後端（伺服器）** ＝ 櫃台和廚房。收到點餐單後，檢查內容有沒有問題，再決定要不要接單。
	- **資料庫** ＝ 倉庫和帳本。所有留言都記在裡面，關店再開，帳本還在。
</callout>

```
訪客的瀏覽器（前端）
   │  ① 按下「送出留言」，把資料寄出去
   ▼
Express 伺服器（後端）  ← 檢查資料有沒有問題
   │  ② 沒問題，就寫進去
   ▼
SQLite 資料庫（data.db 檔案）  ← 真正存留言的地方
```

**為什麼要分三層？**
訪客只能碰到最上面那層。資料庫在伺服器後面，沒有人能直接打開它，所以比較安全。

---

## 二、留言板有哪些功能

| 功能 | 白話說明 |
|---|---|
| 輸入名字與留言 | 名字最多 20 字，留言最多 100 字 |
| 即時字數計算 | 打字的同時，旁邊的 `5/20` 會跟著變 |
| 送出留言 | 按鈕送出，頁面不會重新整理 |
| 留言列表 | 最新的留言排在最上面，最多顯示 50 則 |
| 三種畫面 | 成功、失敗、還沒有留言，各有不同提示文字 |
| 防止重複送出 | 送出的那一瞬間按鈕會變灰，不能連點 |
| 時間轉換 | 資料庫存世界標準時間，畫面自動轉成台灣時間 |
| 防止惡意攻擊 | 就算有人輸入奇怪的程式碼，也只會當成文字顯示 |

---

## 三、技術與檔案一覽

| 檔案 | 負責什麼 |
|---|---|
| `db.js` | 連接資料庫、建立「留言」這張表 |
| `index.js` | 伺服器：負責網址路由、檢查資料、存入資料庫 |
| `index.html` | 留言板的畫面結構（表單、列表） |
| `js/script.js` | 留言板的互動：字數、送出、載入列表 |
| `data.db` | 資料庫檔案（自動產生，不放進 git） |

使用技術：Node.js、Express、SQLite（`node:sqlite`）、jQuery、XMLHttpRequest。

---

## 四、一步一步怎麼架設

<callout icon="🧭" color="gray_bg">
	整體順序：**先做後端和資料庫（步驟 9）→ 再做網頁畫面（步驟 10）**。
	原因：畫面要送資料給後端，後端不存在的話，畫面做好也沒東西可以測。
</callout>

### 步驟 9：後端 API 與資料庫

<details>
<summary>9-1　安裝資料庫套件（中途改用內建的 node:sqlite）</summary>

	**原本計畫**：執行 `npm install sqlite3` 安裝資料庫套件。
	
	**實際遇到**：我的電腦是 Windows ARM64，這個套件沒有現成的檔案可以用，又沒有 C++ 編譯工具，結果載入時報錯 `Could not locate the bindings file`。
	
	**最後做法**：改用 **Node.js 內建**的 `node:sqlite`，完全不用安裝任何東西。同時執行 `npm uninstall sqlite3` 把裝不起來的套件移除。
	
	**重點觀念**：SQL 的語法、驗證邏輯都不變，換掉的只是「怎麼呼叫資料庫」。
</details>

<details>
<summary>9-2　db.js：連線並建立 messages 資料表</summary>

	新增 `db.js`，內容如下：
	
	```js
	const path=require("path");
	const { DatabaseSync } = require("node:sqlite")
	const db = new DatabaseSync(path.join(__dirname, "data.db"))
	db.exec(`CREATE TABLE IF NOT EXISTS messages (
	  id INTEGER PRIMARY KEY AUTOINCREMENT,
	  name TEXT NOT NULL,
	  content TEXT NOT NULL,
	  created_at TEXT DEFAULT CURRENT_TIMESTAMP
	)`)
	module.exports = db
	```
	
	| 這一行 | 在做什麼 |
	|---|---|
	| `require("node:sqlite")` | 把內建的資料庫工具拿進來用 |
	| `new DatabaseSync(路徑)` | 打開（沒有就自動建立）`data.db` 檔案 |
	| `path.join(__dirname, ...)` | 不管在哪裡執行，都找到同一個檔案 |
	| `CREATE TABLE IF NOT EXISTS` | 如果表不存在才建立，所以重啟伺服器也不會出錯 |
	| `id ... AUTOINCREMENT` | 編號，每多一筆自動加 1 |
	| `NOT NULL` | 這格不能留空 |
	| `DEFAULT CURRENT_TIMESTAMP` | 沒填的話，自動填入現在的時間（世界標準時間） |
	| `module.exports = db` | 把資料庫「交出去」，讓 index.js 可以使用 |
	
	**為什麼要獨立成一個檔案？** 讓 `index.js` 不要太長，也方便出問題時找原因。
</details>

<details>
<summary>9-3　GET：讀取留言列表</summary>

	在 `index.js` 加上：
	
	```js
	app.get("/api/messages", function(req, res){
	    const messages = db.prepare(`SELECT * FROM messages ORDER BY id DESC LIMIT 50 `).all()
	    res.json({messages:messages})
	})
	```
	
	| 這一行 | 在做什麼 |
	|---|---|
	| `app.get("/api/messages", ...)` | 有人用 GET 方式（像打開網頁）到這個網址，就執行這個函式 |
	| `SELECT * FROM messages` | 從留言表把所有欄位拿出來 |
	| `ORDER BY id DESC` | 編號由大到小排，所以最新的在最前面 |
	| `LIMIT 50` | 最多 50 筆 |
	| `.all()` | 取回所有符合的資料，結果是一個清單（陣列） |
	| `res.json({ messages: messages })` | 把結果用 JSON 格式回傳，外面多包一層 `{ messages: ... }` |
	
	**驗證**：瀏覽器開 `localhost:3000/api/messages`，空的時候看到 `{"messages":[]}`。
</details>

<details>
<summary>9-4　讓伺服器看得懂 JSON（express.json）</summary>

	在 `index.js` 所有路由**之前**加上：
	
	```js
	app.use(express.json())
	```
	
	- **用途**：前端送來的資料是 JSON 文字，Express 預設看不懂。這行是「翻譯員」，翻完放進 `req.body`，之後就能用 `req.body.name` 取值。
	- **位置很重要**：必須放在路由前面。放在後面的話，路由先執行，翻譯員來不及處理，`req.body` 會是空的。
</details>

<callout icon="⭐" color="red_bg">
	## ⭐ 重點區塊：步驟 4-3　把留言寫進資料庫（POST）
	這是整個留言板**最核心、最需要理解**的一段。包含：檢查資料、防止 SQL 注入、寫入資料庫、回傳 201。
</callout>

#### 完整程式碼（index.js 的 POST 路由）

```js
app.post("/api/messages", function(req, res){
    const body = req.body || {}
    const name = body.name
    if (typeof name !== "string" || name.trim().length < 1 || name.trim().length > 20){
        return res.status(400).json({error: "姓名格式不正確，名稱要1~20字"})
    }
    const content = body.content
    if (typeof content !== "string" || content.trim().length < 1 || content.trim().length > 100){
        return res.status(400).json({error: "內容格式不正確，內容要1~100字"})
    }
    const result = db.prepare(`INSERT INTO messages (name, content) VALUES (?, ?)`).run(name.trim(), content.trim())
    res.status(201).json({ id: result.lastInsertRowid })
})
```

#### 逐段解釋：這一段在做什麼

**第 1 段：取出前端送來的資料**

```js
const body = req.body || {}
const name = body.name
```

- `req.body`：前端送來的內容。
- `|| {}`：意思是「如果沒有東西，就當作空的」。
- **不這樣做會怎樣**：有人送出完全空白的請求時，程式會直接當掉（500 錯誤），而不是禮貌地回覆「資料不對」。

**第 2 段：檢查名字（第一道關卡）**

```js
if (typeof name !== "string" || name.trim().length < 1 || name.trim().length > 20){
    return res.status(400).json({error: "..."})
}
```

| 零件 | 白話 | 不這樣做會怎樣 |
|---|---|---|
| `typeof name !== "string"` | 不是文字就不合格（例如有人送數字） | 後面的 `.trim()` 遇到數字會當掉 |
| `name.trim().length < 1` | 去掉前後空白後，一個字都沒有就不合格 | 全空白的名字會被當成合格 |
| `name.trim().length > 20` | 超過 20 字不合格 | 有人可以送很長的內容塞爆資料庫 |
| `res.status(400)` | 告訴前端「你送的資料有問題」 | 沒設的話預設是 200（成功），前端會誤以為留言成功 |
| `return` | **立刻結束這個函式** | 不寫的話，回了 400 還會繼續往下，**不合格的資料照樣寫進資料庫** |

**特別注意順序**：一定要「先檢查是不是文字」，再檢查長度。程式碼是從左到右判斷的，左邊成立就不會看右邊。順序反了，數字會讓 `.trim()` 當掉。

**第 3 段：檢查內容（第二道關卡）**

和名字完全一樣，只是上限改成 100 字。分開兩個 `if` 是為了讓錯誤訊息能精準告訴使用者「是哪個欄位錯」。

**第 4 段：寫入資料庫（最重要）**

```js
const result = db.prepare(`INSERT INTO messages (name, content) VALUES (?, ?)`).run(name.trim(), content.trim())
```

| 零件 | 白話 | 不這樣做會怎樣 |
|---|---|---|
| `const result =` | 把執行結果存起來，下一行要用 | 下一行拿不到新留言的編號 |
| `db.prepare(...)` | 先把 SQL 指令「準備好」，像是先印好一張有空格的表單 | 沒有這步無法執行 |
| `INSERT INTO messages (name, content)` | 在留言表新增一列，要填「名字」和「內容」兩格 | 欄位名寫錯，資料庫報錯 |
| `VALUES (?, ?)` | 兩個 `?` 是**空格**，值之後才填 | 見下方「SQL 注入」 |
| `.run(name.trim(), content.trim())` | 現在執行：第一個 `?` 填名字，第二個填內容 | 順序顛倒的話名字和內容會存反 |

<callout icon="🛡️" color="orange_bg">
	**什麼是 SQL 注入？為什麼要用 `?`**
	如果把使用者輸入的文字**直接接在 SQL 指令中間**，有人把名字輸入成一段惡意指令，資料庫會把它當成命令來執行，最糟的情況整張表都被刪掉。
	用 `?` 的做法是：**指令和資料分開送**。資料庫只會把使用者輸入當成「資料」，不管輸入什麼奇怪的內容，都只是存成一般文字。
	這是後端安全最基本的一件事。
</callout>

**第 5 段：回覆前端**

```js
res.status(201).json({ id: result.lastInsertRowid })
```

- `201`：意思是「已建立」，比一般的 200 更精準地表示「新增成功」。
- `result.lastInsertRowid`：剛新增的那則留言被分到的編號。這是 `.run()` 執行完自動提供的。

#### 這一塊的驗證方法

1. 用指令送出一筆合格的資料，應該回傳 `id: 1`。
2. 瀏覽器開 `/api/messages`，看得到剛才那筆。
3. 送出空白名字，應該回傳 400，而且列表**筆數沒有增加**（證明 `return` 有擋住）。
4. 關掉伺服器再重新啟動，留言**還在**（證明真的存進檔案）。

---

### 步驟 10：留言板網頁畫面

<details>
<summary>10-1　index.html：放表單與列表</summary>

	把原本 `#tab4` 的佔位文字換成：
	
	```html
	<div id="tab4" class="tab-content">
	    <h2>留言板</h2>
	    <form id="message-form">
	        <div>
	            <label for="msg-name">名稱</label>
	            <input type="text" id="msg-name" maxlength="20">
	            <span id="name-count">0/20</span>
	        </div>
	        <div>
	            <label for="msg-content">內容</label>
	            <textarea id="msg-content" rows="4" maxlength="100"></textarea>
	            <span id="content-count">0/100</span>
	        </div>
	        <button type="submit" id="msg-submit">送出留言</button>
	        <p id="msg-status"></p>
	    </form>
	    <h3>留言列表</h3>
	    <div id="msg-list"></div>
	</div>
	```
	
	- 每個元素都取了 `id`，之後 JavaScript 就是靠 `id` 找到它們。
	- `maxlength` 讓瀏覽器擋住超過字數的輸入，是**第一道防線**；後端的檢查是**最後一道防線**，兩個都要有。
</details>

<details>
<summary>10-2　即時字數計算（input 事件）</summary>

	```js
	$("#msg-name").on("input", function(){
	  const word_count = $("#msg-name").val().length;
	  $("#name-count").text(word_count + "/20");
	});
	```
	
	- `input` 事件：輸入框的內容只要有變（打字、貼上、刪除）就會觸發。
	- `.val()`：讀取輸入框的內容；`.length`：算字數；`.text()`：寫進旁邊的小字。
	- 內容欄位寫法相同，上限改 100。
</details>

<details>
<summary>10-3　載入留言列表（XMLHttpRequest ＋ 迴圈）</summary>

	```js
	function loadMessages(){
	  const xhr = new XMLHttpRequest();
	  xhr.open("GET", "/api/messages");
	  xhr.onload = function(){
	    if (xhr.status === 200){
	      const data = JSON.parse(xhr.responseText);
	      renderMessages(data.messages);
	    } else {
	      $("#msg-list").text("留言載入失敗");
	    }
	  };
	  xhr.onerror = function(){
	    $("#msg-list").text("無法連線到伺服器");
	  };
	  xhr.send();
	}
	```
	
	把它想成**寄信**：
	1. `new XMLHttpRequest()`：準備一個信封。
	2. `xhr.open("GET", 網址)`：寫上收件地址。
	3. `xhr.onload = ...`：設定「回信來了要做什麼」。
	4. `xhr.send()`：寄出。
	
	回信是**之後才會到**，所以處理回信的程式要寫在 `onload` 裡面。
	
	```js
	function renderMessages(messages){
	  $("#msg-list").empty();
	  if (messages.length === 0) {
	    $("#msg-list").text("目前還沒有留言");
	    return;
	  }
	  for (let i = 0; i < messages.length; i++) {
	    const m = messages[i];
	    const item = $("<div>").addClass("msg-item");
	    const title = $("<strong>").text(m.name);
	    const content = $("<p>").text(m.content);
	    const date = new Date(m.created_at.replace(" ", "T") + "Z");
	    const time = $("<small>").text(date.toLocaleString("zh-TW"));
	    item.append(title, content, time);
	    $("#msg-list").append(item);
	  }
	}
	```
	
	- `for` 迴圈：留言有好幾筆，用迴圈「一筆一筆做同一件事」。
	- `.empty()`：先清空再畫，否則每次重新載入會讓舊留言重複出現。
	- 全部用 `.text()`，這是防止網頁攻擊的關鍵（見下方）。
</details>

<details>
<summary>10-4　送出留言（submit 事件 ＋ POST）</summary>

	```js
	$("#message-form").on("submit", function(e){
	  e.preventDefault();
	  $("#msg-submit").prop("disabled", true).text("送出中...");
	  $("#msg-status").text("");
	  const name = $("#msg-name").val();
	  const content = $("#msg-content").val();
	  const xhr = new XMLHttpRequest();
	  xhr.open("POST", "/api/messages");
	  xhr.setRequestHeader("Content-Type", "application/json");
	  xhr.onload = function(){
	    $("#msg-submit").prop("disabled", false).text("送出留言");
	    if (xhr.status === 201){
	      $("#msg-name").val("");
	      $("#msg-content").val("");
	      $("#name-count").text("0/20");
	      $("#content-count").text("0/100");
	      loadMessages();
	      $("#msg-status").text("留言成功！");
	    } else {
	      const err = JSON.parse(xhr.responseText);
	      $("#msg-status").text(err.error);
	    }
	  };
	  xhr.onerror = function(){
	    $("#msg-submit").prop("disabled", false).text("送出留言");
	    $("#msg-status").text("無法連線到伺服器");
	  };
	  xhr.send(JSON.stringify({ name: name, content: content }));
	});
	```
	
	| 關鍵點 | 為什麼 |
	|---|---|
	| `e.preventDefault()` | 表單預設會讓頁面重新整理，會把送出動作打斷 |
	| 綁 `submit` 而不是 `click` | 這樣在輸入框按 Enter 也能送出 |
	| `setRequestHeader` | 告訴後端「我送的是 JSON」，沒有的話後端讀不到資料 |
	| `JSON.stringify` | 把 JS 物件變成 JSON 文字，才能傳送 |
	| `prop("disabled", true)` | 送出中把按鈕停用，避免連點存兩筆 |
	| 恢復按鈕放在 `onload` 最前面 | 不管成功或失敗，回應回來就要恢復，否則失敗後按鈕會卡死 |
	| 多寫一個 `onerror` | 伺服器掛掉時 `onload` 根本不會執行，要另外處理 |
</details>

<details>
<summary>10-5　三種畫面：成功、失敗、沒有留言</summary>

	| 狀況 | 畫面顯示 | 寫在哪 |
	|---|---|---|
	| 沒有任何留言 | 目前還沒有留言 | `renderMessages` 開頭的判斷 |
	| 送出成功 | 留言成功！ | `onload` 的成功區塊 |
	| 驗證失敗 | 後端回的錯誤訊息 | `onload` 的 else 區塊 |
	| 伺服器沒回應 | 無法連線到伺服器 | `onerror` |
	| 載入失敗 | 留言載入失敗 | `loadMessages` 的 else |
</details>

<details>
<summary>10-6　時間轉換：世界標準時間 → 台灣時間</summary>

	資料庫存的是世界標準時間（UTC），台灣是 UTC＋8，所以畫面要轉換：
	
	```js
	const date = new Date(m.created_at.replace(" ", "T") + "Z");
	const time = $("<small>").text(date.toLocaleString("zh-TW"));
	```
	
	| 寫法 | 結果 |
	|---|---|
	| `new Date("2026-12-02 15:37:03")` ❌ | JS 以為是台灣時間，**沒有轉換**，少了 8 小時 |
	| `new Date("2026-12-02T15:37:03Z")` ✅ | `T` 是日期時間分隔符號、`Z` 代表 UTC，正確轉成台灣 23:37 |
	
	`toLocaleString` 會自動讀取使用者電腦的時區，所以日本的訪客看到 UTC＋9，美國的訪客看到他們自己的時間，後端只需要存一份。
</details>

---

## 五、對我來說是新的技術

| 技術 | 白話說明 | 用在哪 |
|---|---|---|
| **後端（Node.js ＋ Express）** | 在電腦上跑的伺服器程式，負責接收請求並回應 | `index.js` |
| **路由** | 「某個網址 ＋ 某種方法」對應到「某段程式」 | `app.get`、`app.post` |
| **中介軟體 `express.json()`** | 在路由執行前，先把資料處理好的「翻譯員」 | `app.use(express.json())` |
| **資料庫（SQLite）** | 把資料存在檔案裡，關機後不會消失 | `data.db` |
| **SQL 語法** | 跟資料庫溝通的語言：`CREATE TABLE`、`SELECT`、`INSERT` | `db.js`、`index.js` |
| **`?` 佔位符** | 把指令和資料分開送，防止 SQL 注入 | POST 路由 |
| **API** | 前後端約定好的「網址 ＋ 資料格式」 | `/api/messages` |
| **HTTP 狀態碼** | 200 成功、201 已建立、400 資料有問題、404 找不到 | 後端回應 |
| **JSON** | 一種文字格式，用來在前後端之間傳資料 | `JSON.parse`、`JSON.stringify` |
| **XMLHttpRequest** | JS 在不換頁的情況下向伺服器要資料 | `loadMessages`、送出留言 |
| **非同步** | 回應「之後才會來」，要寫在 `onload` 裡等它 | XHR 的 `onload` |
| **迴圈 `for`** | 對清單的每一筆做同一件事 | `renderMessages` |
| **XSS 防護** | 使用者輸入的文字一律用 `.text()` 顯示 | 留言列表 |
| **事件 `input` / `submit`** | 輸入或送出時自動執行的程式 | 字數、送出 |
| **`preventDefault()`** | 阻止瀏覽器的預設行為 | 表單送出 |
| **UTC 時間** | 世界標準時間，要轉成當地時間才顯示 | 時間轉換 |
| **模組（`require` ／ `module.exports`）** | 把程式分成多個檔案，互相借用 | `db.js` ↔ `index.js` |

<callout icon="🔒" color="green_bg">
	**XSS 是什麼？**
	如果有人在留言裡輸入 `<img src=x onerror=alert(1)>`，用 `.html()` 顯示的話，瀏覽器會把它當成真正的程式碼執行。換成惡意程式，所有看到留言的人都會中招。
	用 `.text()` 的話，這串內容只會當成**一般文字**原樣顯示。
	我實際測試過：這段內容在畫面上只是一行文字，沒有跳出任何視窗。
</callout>

---

## 六、我遇到的困難與解法

<callout icon="📌" color="gray_bg">
	這是這次最有價值的部分：每一個錯誤都附上「為什麼會這樣」和「怎麼解」。
</callout>

### 環境與安裝類

| 困難 | 原因 | 解法 |
|---|---|---|
| 載入 sqlite3 時報 `Could not locate the bindings file` | 我的電腦是 Windows ARM64，沒有現成的底層檔案；也沒有 C++ 編譯工具可以自己編譯 | 改用 Node 內建的 `node:sqlite`，並用 `npm uninstall sqlite3` 清掉 |
| `npm install` 顯示成功，但資料夾裡沒有編譯檔 | npm 12 預設擋掉套件的安裝腳本（安全機制），警告訊息容易被忽略 | 看到 `blocked because they are not covered by allowScripts` 就要注意；需要時用 `npm install-scripts approve 套件名` 核准 |
| 移除套件後 `package.json` 還留著 `allowScripts` | 核准記錄不會自動清掉 | 手動刪掉整段，並注意最後一項後面不能有逗號 |
| 以為 VS Code 右邊一堆紅色標記是錯誤 | 其實是「搜尋」標記，不是程式錯誤 | 關掉搜尋框（Esc）就消失 |

### 寫程式類

| 困難 | 原因 | 解法 |
|---|---|---|
| `require("sqlite3")` 後出現 `sqlite3 is not defined` | `require` 只是載入，**沒有用變數接住** | `const sqlite3 = require("sqlite3")`，要用變數接 |
| 變數用到時才載入，順序反了 | 程式是由上往下執行，用到之前必須先準備好 | 先載入全部套件，再使用 |
| 資料庫檔名寫成 `database.db`，不是約定的 `data.db` | 檔名不一致，`.gitignore` 擋不住，會被傳上 git | 統一用 `data.db`，改完用眼睛確認 |
| 建表 SQL 裡表名還是「表名」 | 把示範用的佔位字當成真正的表名 | 換成 `messages` |
| `content TEXT, NOT NULL` 語法錯誤 | 欄位的型別和限制中間多了逗號 | 逗號只放在「欄位與欄位之間」 |
| 回傳 `{messages:[messages]}` | `messages` 本身就是陣列，又多包一層中括號，變成陣列裡面放陣列 | 去掉中括號：`{messages: messages}` |
| `res.json(req,body)` 當機 | 逗號和句點寫錯 | **逗號分開東西，句點走進東西裡面**：`req.body` |
| 驗證寫成 `typeof content !== "string" \| ...` | 「或」要兩條直線，我只寫了一條 | 用 `\|\|`（兩條直線） |
| 內容剛好 100 字被擋掉 | 寫成 `>= 100`，但規格是 1～100 字都合格 | 改成 `> 100` |
| `content` 宣告了兩次 | 同一層不能用 `const` 重複宣告同名變數 | 只留一次 |
| `res.json` 出現兩次 | 複製貼上殘留 | 只保留一個，放在最後 |
| 設定 CSS 靜態路徑後網頁沒有樣式 | 結束 POST 函式的 `})` 放太後面，把後面的 `app.use("/css", ...)` 包進函式裡，伺服器啟動時根本沒註冊 | 把 `})` 移到 `res.json(...)` 的下一行 |

### 操作與觀念類

| 困難 | 原因 | 解法 |
|---|---|---|
| 測試 POST 得到 `Cannot POST /api/messages` | 改了 `index.js` 但**沒有重啟伺服器**，跑的還是舊版 | **改 `index.js` 後一定要 Ctrl+C 再 `npm start`** |
| 不知道在哪裡測 POST | 瀏覽器網址列只能發 GET | 用 VS Code 另開一個終端機分頁，用 `Invoke-RestMethod` 送出 |
| 驗證語法正確但程式還是壞掉 | `node --check` 只檢查語法，不檢查邏輯 | 要實際執行並測試多種情境 |
| 前端打不到後端 | Go Live 開的網址埠號和後端不同，被瀏覽器的安全機制擋住 | 一律從 `localhost:3000` 開網頁 |
| 時間比實際少 8 小時 | 資料庫存的是世界標準時間 | 轉換時加上 `T` 和 `Z` 再用 `toLocaleString` |

---

## 七、驗收結果

<callout icon="✅" color="green_bg">
	以下全部我親自測試過。
</callout>

- [x] `npm start` 可以啟動
- [x] 網頁的樣式、頁籤都正常
- [x] 瀏覽器輸入 `/index.js`、`/data.db` 都找不到（資料庫與原始碼不外洩）
- [x] `GET /api/messages` 回傳正確的 JSON，最新在前
- [x] `POST` 合格資料回 **201**
- [x] 名字全空白、內容沒給、名字是數字、名字 21 字、內容 101 字，全部回 **400**
- [x] 名字剛好 20 字、內容剛好 100 字，可以通過（邊界值）
- [x] 不合格的資料沒有被存進資料庫
- [x] **關掉伺服器再重開，留言還在**
- [x] 送出 `<img src=x onerror=alert(1)>` 只顯示文字，沒有跳出視窗
- [x] 送出中按鈕變灰，回應後恢復
- [x] 伺服器關閉時送出，會顯示「無法連線到伺服器」，按鈕有恢復
- [x] 時間顯示為台灣時間

---

## 八、名詞小辭典（給沒學過的人）

| 名詞 | 一句話解釋 |
|---|---|
| 前端 | 使用者看得到、摸得到的網頁畫面 |
| 後端 | 在背後處理資料的程式，使用者看不到 |
| 伺服器 | 一直開著、等別人來要資料的程式 |
| 資料庫 | 專門存資料的地方，像電子版帳本 |
| API | 前端和後端約定好的溝通方式 |
| GET | 向伺服器「拿」資料，像打開網頁 |
| POST | 向伺服器「送」資料，像填表單 |
| JSON | 用文字表示資料的格式，前後端都看得懂 |
| 路由 | 網址和處理程式的對應表 |
| 中介軟體 | 資料到達路由之前，先經過的處理步驟 |
| SQL | 跟資料庫說話的語言 |
| 佔位符 `?` | SQL 裡先留空格，之後再安全地填資料 |
| SQL 注入 | 駭客在輸入框塞入資料庫指令的攻擊 |
| XSS | 駭客在輸入框塞入網頁程式碼的攻擊 |
| UTC | 世界標準時間，台灣是 UTC＋8 |
| 非同步 | 不用乖乖等，事情做完會自己通知你 |
| 狀態碼 | 伺服器回的數字，200 成功、400 你的資料有問題、404 找不到 |

---

## 九、之後可以再改進的地方

- 留言板的**樣式**還沒調整（輸入框和標籤沒對齊、留言之間沒有間距、深色模式的細節）。
- 目前沒有「刪除留言」功能。
- 可以加上「留言防洗版」，限制同一個人短時間內不能連續送出。
- 手機版（375px）還沒有完整檢查。
