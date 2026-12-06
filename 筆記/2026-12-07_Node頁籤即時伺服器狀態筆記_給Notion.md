# 2026-12-07 製作筆記：Node.js+Express 頁籤——「後端正在運作」的即時證明（B7 第 4 步）

<callout icon="💡" color="blue_bg">
	**一句話總結**：在「Node.js+Express」頁籤的標題下方，放了一條**每秒自動更新**的狀態列，顯示「伺服器已運行 ○ 分 ○ 秒，Node v24.19.0」。伺服器正常時是**綠底**，伺服器被關掉時變成**紅底**，寫著「伺服器狀態：暫時無法取得」。

	這樣看網站的人不用相信我說「有後端」，直接看這條數字在跳，就知道後端真的在跑。
</callout>

<table_of_contents/>

---

## 一、為什麼要做這個

前面幾步用文字和表格說明了後端做什麼，但那些都是「靜態說明」，看不出後端是不是真的活著。這一步補上**活的證據**。

| 問題 | 這一步怎麼解決 |
|---|---|
| 說明文字看不出後端有沒有在跑 | 狀態列每秒跳動，數字會增加 |
| 伺服器掛了，使用者不知道 | 狀態列變紅，直接告知 |
| 首頁已經有一條同樣的狀態列 | **重用**同一個函式，不用重寫 |

<callout icon="🧭" color="yellow_bg">
	**名詞小提醒**
	- **id**：HTML 元素的「身分證字號」，整個頁面**不能重複**。
	- **class**：HTML 元素的「分類標籤」，很多元素可以共用同一個。
	- **選擇器**：jQuery 用來「找元素」的寫法，`#名字` 找 id，`.名字` 找 class。
	- **`/api/time`**：後端開的服務窗口，回答「伺服器已經開了幾秒、用的 Node 版本」。
</callout>

---

## 二、做了什麼（總覽）

| # | 項目 | 標籤 | 狀態 |
|---|---|---|---|
| 1 | 在新頁籤放一個專用的狀態元素（4-A） | 🎨 前端 | ✅ |
| 2 | 讓同一個函式同時更新兩個地方（4-B） | ⚙️ JS | ✅ |
| 3 | 伺服器離線時改變顏色（4-C） | ⚙️ JS　🎨 樣式 | ✅ |

---

## 三、項目 1：放一個新元素（4-A）　`🎨 前端`

<callout icon="🎯" color="blue_bg">
	**目的**：在新頁籤準備一個「放狀態文字的位置」。
</callout>

<details>
<summary>📖 這在做什麼</summary>

	```html
	<!-- 首頁原本就有的 -->
	<p id="server-status" class="server-status"></p>

	<!-- 新頁籤新加的 -->
	<p id="tab5-server-status" class="server-status"></p>
	```

	重點：
	- 新元素的 **id 不能和首頁一樣**，所以取名 `tab5-server-status`。
	- 兩個元素都有 `class="server-status"`，**樣式共用**，不用寫兩份 CSS。
	- 標籤裡面先留空，文字之後由 JS 填進去。
</details>

---

## 四、項目 2：讓一個函式更新兩個地方（4-B）　`⚙️ JS`

<callout icon="🎯" color="blue_bg">
	**目的**：不要把整個函式複製一份，只要讓原本的函式「同時改兩個元素」。
</callout>

<details>
<summary>📖 這在做什麼</summary>

	jQuery 的選擇器可以用**逗號**一次選多個元素：

	```js
	$("#server-status, #tab5-server-status").text("...");
	```

	這一行會同時改兩個地方的文字。函式裡有 **3 個地方**會寫入文字，3 處都要改：

	| 位置 | 時機 |
	|---|---|
	| `onload` 的 `if` | 後端回覆成功 |
	| `onload` 的 `else` | 後端有回覆，但狀態碼不是 200 |
	| `onerror` | 連不上伺服器（例如伺服器被關掉） |
</details>

<details>
<summary>🕳️ 我踩的坑</summary>

	**坑 1：選擇器少了 `#`**

	我一開始寫成：

	```js
	$("#server-status, tab5-server-status")   // ❌ 第二段少了 #
	```

	jQuery 會把沒有 `#` 的 `tab5-server-status` 當成**標籤名稱**，去找 `<tab5-server-status>` 這種標籤。頁面上沒有，所以什麼都沒找到。

	最麻煩的是：**這不會報錯**，Console 乾乾淨淨，只是新頁籤的狀態列永遠是空的。

	> 記住：用逗號分開的每一段，都是一個獨立的選擇器，**每一段都要自己帶 `#`**。
</details>

---

## 五、項目 3：離線時變色（4-C）　`⚙️ JS　🎨 樣式`

<callout icon="🎯" color="blue_bg">
	**目的**：伺服器掛掉時，使用者要能「一眼看出來」，不是只有文字不一樣。
</callout>

<details>
<summary>📖 這在做什麼</summary>

	做法是「**用 class 當開關**」：JS 只負責貼上或撕掉標籤，顏色由 CSS 決定。

	```css
	.server-status.online  { background-color: rgb(8, 204, 8); }  /* 綠 */
	.server-status.offline { background-color: red; }             /* 紅 */
	```

	```js
	// 成功：貼上 online，撕掉 offline
	.addClass("online").removeClass("offline");

	// 失敗：貼上 offline，撕掉 online
	.addClass("offline").removeClass("online");
	```

	好處：JS 不用知道「紅色是什麼顏色」，之後想換顏色，只要改 CSS，不用動 JS。這和留言板的 `.success`／`.error` 是同一個做法。
</details>

<details>
<summary>🕳️ 我踩的坑</summary>

	**坑 2：只貼不撕**

	失敗那兩處我一開始只寫了 `.addClass("offline")`，沒有 `.removeClass("online")`。元素會**同時**有 `online` 和 `offline`。兩條 CSS 規則的優先順序一樣時，**寫在後面的贏**，所以剛好看起來是紅色，但這是靠運氣，不是靠正確的寫法。

	> 記住：切換狀態時，**貼上新的、撕掉舊的，要成對寫**。

	**坑 3：多打了一個大括號**

	`onerror` 函式結尾多了一個 `}`，造成語法錯誤。這個錯誤很嚴重：**整個 script.js 都會停止運作**，不只是狀態列，連其他所有 JS 功能（留言、進度條、頁籤）都會壞掉。

	用 `node --check js/script.js` 可以在不開瀏覽器的情況下抓到這種錯誤。

	**坑 4：同一個屬性寫兩次**

	CSS 裡 `background-color` 寫了兩行，上面那行（用主題變數）被下面那行（寫死綠色）蓋掉，變數等於白寫。瀏覽器不會提醒，只是上面那行沒有作用。
</details>

---

## 六、完整流程（一秒鐘發生什麼事）

<details>
<summary>📖 展開看流程</summary>

	1. 網頁載入時呼叫一次 `loadServerStatus()`，之後用 `setInterval` **每 1000 毫秒**再呼叫一次。
	2. 函式向後端要 `/api/time`。
	3. 後端回 `{ uptime: 秒數, nodeVersion: "v24.19.0" }`。
	4. 前端把秒數換算成「○ 分 ○ 秒」。
	5. 同時改兩個元素的文字，並貼上 `online`（綠底）。
	6. 如果連不上，改成「暫時無法取得」並貼上 `offline`（紅底）。

	**為什麼每秒都「重新問伺服器」，而不是問一次後自己往上加？**
	因為自己加的話，伺服器掛了數字還會繼續跳，變成假的證明。每秒重新問，伺服器一死就立刻能發現。
</details>

---

## 七、驗收清單

- [x] 首頁與 Node.js+Express 頁籤的狀態列都是綠底，每秒更新
- [x] 停掉伺服器（Ctrl+C）後，兩處都變紅底，文字是「暫時無法取得」
- [x] 重新 `npm start` 後，兩處都變回綠底
- [x] 深色模式下文字看得清楚
- [x] Console 沒有紅字（伺服器停掉時的連線失敗訊息除外）

---

## 八、這一步學到的重點

<callout icon="✅" color="green_bg">
	1. **id 全頁唯一**；想讓兩個元素共用樣式，就用同一個 **class**。
	2. jQuery 用逗號選多個元素，**每一段都要有自己的 `#` 或 `.`**。
	3. 錯誤不一定有紅字：選擇器選不到東西，只會「默默沒反應」。
	4. 切換狀態要「**貼新的、撕舊的**」成對寫。
	5. 括號多一個，整個 JS 檔都會壞，改完先用 `node --check` 檢查。
	6. 用 class 當開關，把「什麼時候變色」（JS）和「變成什麼色」（CSS）分開。
</callout>

---

## 九、B7 全部完成

<callout icon="🎉" color="green_bg">
	B7「Node.js+Express 頁籤」四步驟全部完成：
	1. 骨架（按鈕＋空內容區）
	2. 前後端分工表＋一則留言的旅程
	3. API 清單表
	4. **即時伺服器狀態（本篇）**
</callout>
