# 2026-12-09 今日進度：API 表、函式計算器、事件三種寫法、切換 A/B

<callout icon="💡" color="blue_bg">
	**一句話總結**：今天把網站的「API 清單表格」補完整，並在新的「實驗室」頁籤做出兩個小實驗：**會算數的計算器**，和**三種把按鈕接上功能的寫法對照**。
	這份筆記寫給「剛開始學網頁」的人，也是我自己日後複習用。
</callout>

<table_of_contents/>

---

## 一、今天完成了什麼

| 編號 | 項目 | 狀態 | 一句話說明 |
|---|---|---|---|
| 1-5 | 刪除失敗訊息 | ✅ | 刪除失敗時，依照伺服器回的狀態碼顯示不同提示 |
| 1-6 | 商品後台驗收 | ✅ | 測改價、防呆、刪除、購物車，並修正「登入過期時改價沒反應」 |
| 1-7 | API 表補完整 | ✅ | 每個後端網址都寫進表格：方法、網址、做什麼、要不要密碼 |
| 2-1 | 函式計算器 | ✅ | 輸入兩個數字按「相加」，並對照「有沒有轉型」的差別 |
| 2-2 | 事件三種寫法 | ✅ | 同一個功能，用三種不同寫法綁在按鈕上 |
| 2-3 | 切換 A/B（純 JS 對照 jQuery） | ✅ | 一個「切換」鈕讓內容在 A、B 之間換，用純 JS 和 jQuery 各做一份對照 |

### 今天改到哪些檔案、各改了什麼

| 項目 | 檔案 | 改了什麼 |
|---|---|---|
| 1-5 | `js/admin.js` | 刪除留言、刪除商品失敗時，依狀態碼（401、404、其他）顯示不同訊息；修正拼錯的 id 與 class |
| 1-6 | `js/admin.js` | `updatePrice` 遇到 401 時顯示「請重新登入」，不再因為 `JSON.parse` 失敗而沒反應 |
| 1-7 | `index.html` | 「Node.js+Express」頁籤的 API 表，新增 4 列，並刪掉多餘的 `<tr>` |
| 2-1 | `index.html` | 實驗室頁籤（`#tab6`）新增「函式計算器」卡片 |
| 2-1 | `js/script.js` | 新增 `addNumbers` 函式和「相加」按鈕的點擊事件（含空白提醒） |
| 2-1 | `css/style.css` | 新增 `.lab-card` 卡片樣式；手機版 media query 讓輸入框、+、按鈕直排 |
| 2-2 | `index.html` | 實驗室新增「事件三種寫法」卡片，含三顆按鈕和三個空的程式碼框 |
| 2-2 | `js/script.js` | 三種綁定寫法，以及把程式碼文字塞進三個框 |
| 2-2 | `css/style.css` | 新增 `pre code { display: block; overflow-x: auto; }`，刪掉 `pre` 的 `overflow-x`，修正複製鈕跟著捲動 |
| 2-3 | `index.html` | 實驗室新增「切換 A/B」卡片，上面純 JS、下面 jQuery |
| 2-3 | `css/style.css` | 新增 `.ab-box`、`.ab-b`、`.show-b` 相關規則，決定 A、B 誰顯示 |
| 2-3 | `js/script.js` | 純 JS 版與 jQuery 版的切換事件 |
| 其他 | `index.html` | 頁籤名稱改成「前端網頁開發--display」、「資管實務專題--留言板」 |

<callout icon="🧭" color="gray_bg">
	**怎麼讀這份筆記**：每個項目依序寫「做了什麼」、「改在哪些檔案、改了什麼」、「程式碼」、「需要知道的觀念」、「我踩到的坑」。點開灰色的小三角（toggle）可以看細節和程式碼。最後一章有**今天最重要的注意事項整理**。
</callout>

---

## 二、1-7　API 表：後端有哪些「窗口」

<callout icon="🍽️" color="yellow_bg">
	把後端想成**餐廳的櫃台**，每個 API 網址是一個**窗口**：有的窗口「點餐」（取得資料），有的「退餐」（刪除），有的「改餐點」（修改）。API 表就是**窗口一覽表**，告訴別人每個窗口辦什麼事、需不需要出示證件（密碼）。
</callout>

### 完成後的表格（今天新增的 4 列）

| 方法 | 網址 | 做什麼 | 要密碼嗎 |
|---|---|---|---|
| GET | `/api/products` | 取得所有商品的編號、名稱、說明、價格 | 不需要 |
| GET | `/api/products/:id/image` | 回傳商品圖片，找不到回 404 | 不需要 |
| DELETE | `/api/products/:id` | 依照 id 刪除商品，找不到回 404 | 需要 |
| PATCH | `/api/products/:id` | 依照 id 修改價格；價格不是 0 以上的整數回 400，找不到回 404 | 需要 |
| GET | `/shop` | 回傳購物車網頁 | 不需要 |

### 四個要分清楚的小觀念

<callout icon="🔤" color="blue_bg">
	**1. 方法為什麼是大寫？**
	HTTP 的方法名稱規定是大寫：`GET`、`POST`、`PATCH`、`DELETE`。
	程式裡的 `app.get(...)` 是小寫，因為那是 **Express 的函式名稱**，JavaScript 的函式習慣用小寫。兩個是不同的東西，表格裡寫大寫。
</callout>

<callout icon="🔤" color="blue_bg">
	**2. 方法要看哪裡？**
	看 `app.` 後面那個字。`app.get` 就是 GET，`app.delete` 就是 DELETE。
	不要和 `res.send(...)` 搞混，`send` 是「把東西回傳」，不是方法。
</callout>

<callout icon="🔤" color="blue_bg">
	**3. 網址開頭有 `/api` 和沒有的差別**
	- `/api/...`：回傳**資料**（JSON、圖片），給 JavaScript 程式拿去用
	- 沒有 `/api`：回傳**整個網頁**，給人在瀏覽器打開，例如 `/`、`/shop`、`/admin`

	所以購物車網頁是 `/shop`，不是 `/api/shop`。
</callout>

<callout icon="🔤" color="blue_bg">
	**4. 兩個都叫 `index.html` 的檔案**
	| 網址 | 實際送出的檔案 | 是什麼 |
	|---|---|---|
	| `/` | `index.html` | 我的首頁 |
	| `/shop` | `20261125/index.html` | 購物車頁 |

	檔名一樣，但資料夾不同，是兩個不同的檔案。
</callout>

### 我踩到的坑

<details>
<summary>點開看：HTML 表格多了一組 `<tr>`</summary>

表格的一列應該是：

```html
<tr>
    <td>...</td>
</tr>
```

但原本多寫了一組 `<tr>` 和 `</tr>`，變成 `<tr><tr>...</tr></tr>`。瀏覽器會自動容錯，**畫面看起來沒問題**，但 HTML 結構其實是錯的。

**學到**：畫面看起來正常，不代表程式碼沒有錯，標籤要「一個開頭配一個結尾」。
</details>

<details>
<summary>點開看：把「方法」填成 `send`、把 `/shop` 說成回到首頁</summary>

- 方法填成 `send`：那是 `res.send(...)`，是回應不是方法
- 說 `/shop` 是「回到首頁」：實際是回傳 `20261125/index.html`，那是購物車頁

**學到**：表格要和程式碼 `index.js` **一一對得上**，不能憑感覺寫。
</details>

---

## 三、2-1　函式計算器

<callout icon="🧮" color="yellow_bg">
	**做了什麼**：兩個輸入框和一個「相加」按鈕。輸入 2 和 3，按下去會顯示兩行：
	- 有轉型：`5`（數字 + 數字）
	- 沒轉型：`23`（字串 + 字串）
</callout>

### 重點觀念：輸入框拿到的一定是「字串」

網頁的輸入框，你打的 `2` 其實是**文字的 2**，不是**數字的 2**。

| 寫法 | 結果 | 原因 |
|---|---|---|
| `"2" + "3"` | `"23"` | 文字相加是**接在一起** |
| `Number("2") + Number("3")` | `5` | 先轉成數字，才會真的相加 |

<callout icon="⚠️" color="red_bg">
	**初學最常踩的錯**：忘記轉型，結果 2 + 3 = 23。
</callout>

### 完整程式碼

<details>
<summary>HTML：兩個輸入框、一個按鈕、兩個顯示結果的位置</summary>

```html
<div class="lab-card">
    <h2>函式計算器</h2>
    <input type="number" id="calc-a" placeholder="第一個數字">
    <span class="calc-plus">+</span>
    <input type="number" id="calc-b" placeholder="第二個數字">
    <button type="button" id="calc-add">相加</button>

    <p>有用 Number() 轉型：<span id="change"></span></p>
    <p>沒有轉型：<span id="unchange"></span></p>
</div>
```
</details>

<details>
<summary>JavaScript：按下按鈕後做的事（含「沒填就跳提醒」）</summary>

```js
function addNumbers(a, b) {
  return a + b;
}

$("#calc-add").on("click", function () {
  const a = $("#calc-a").val();
  const b = $("#calc-b").val();
  if (a === '' || b === '') {
    alert("請輸入數字");
    return;
  }
  $("#change").text(addNumbers(Number(a), Number(b)) + "  (數字+數字)");
  $("#unchange").text(addNumbers(a, b) + "  (字串+字串)");
});
```

**逐行白話解釋：**

| 程式 | 白話 |
|---|---|
| `function addNumbers(a, b) { return a + b }` | 做一個「相加機」，丟兩個東西進去，吐出它們相加的結果 |
| `$("#calc-add").on("click", ...)` | 按下「相加」按鈕時，執行裡面的動作 |
| `$("#calc-a").val()` | 讀出第一個輸入框裡的內容 |
| `if (a === '' \|\| b === '')` | 如果第一格**或**第二格是空的 |
| `alert("請輸入數字")` | 跳出提醒視窗 |
| `return` | 提早結束，後面的計算不要做了 |
| `Number(a)` | 把文字 `"2"` 變成數字 `2` |
</details>

### 重點注意事項

<callout icon="⚠️" color="red_bg">
	**`Number("")`（空白）會變成 `0`，不會報錯！**
	如果沒有先檢查，使用者什麼都沒填就按「相加」，程式會把空白當成 0 去算，得到 `0`，使用者還以為算對了。
	所以要先判斷 `a === ''`，是空的就用 `alert` 擋下來，再用 `return` 結束函式。
</callout>

<callout icon="⚠️" color="red_bg">
	**jQuery 讀輸入框要用 `.val()`，不是 `.text()`**
	`.text()` 讀的是標籤**中間夾的文字**，例如 `<p>你好</p>` 的「你好」。
	`<input>` 沒有中間，它的內容存在 `value` 裡，所以要用 `.val()`。用 `.text()` 讀到的永遠是空字串。
</callout>

<callout icon="⚠️" color="red_bg">
	**`.val()` 和 `.value` 是同一件事的兩種寫法**
	| 寫法 | 用在哪 | 要不要括號 |
	|---|---|---|
	| `$("#calc-a").val()` | jQuery | 要，它是**方法** |
	| `document.getElementById("calc-a").value` | 原生 JavaScript | 不要，它是**屬性** |

	`$(...)` 拿到的是 jQuery 物件，沒有 `value` 屬性，寫 `.value` 會得到 `undefined`。
</callout>

<callout icon="⚠️" color="red_bg">
	**`Number` 是 JavaScript 內建的，不是 jQuery 的**
	所以前面不用加 `$`，直接寫 `Number(a)`。第一個字母要**大寫**。寫成 `num` 會出現 `num is not defined`（沒有這個東西）。
</callout>

### 手機版排版：窄螢幕時「相加」掉到下面

<details>
<summary>點開看：用 media query 讓輸入框、+、按鈕直排</summary>

**觀念**：`input` 和 `button` 預設是 **inline**，會一個接一個排在同一行。改成 **block** 就會各佔一整行。只在窄螢幕這樣做，要用 **media query**：

```css
@media (max-width: 780px) {
    .lab-card input {
        display: block;
        margin: 8px 0;
        width: 100%;
        box-sizing: border-box;
    }
    #calc-add {
        display: block;
        margin-top: 8px;
    }
    .calc-plus {
        display: block;
        text-align: center;
    }
}
```

窄螢幕的順序就變成：

```
[ 第一個數字 ]
      +
[ 第二個數字 ]
[ 相加 ]
```

**三個小重點：**
- 要讓 `+` 居中，必須把 `+` 用 `<span class="calc-plus">` 包起來，**單獨一個文字沒辦法設定樣式**
- 規則要寫在 `@media { }` 的大括號**裡面**，寫在外面的話，寬螢幕也會變成直排
- `box-sizing: border-box` 讓邊框和內距算在 `width: 100%` 裡面，不然輸入框會比卡片寬一點、超出右邊
</details>

### 我踩到的坑

<details>
<summary>點開看：2-1 踩到的所有坑</summary>

| 坑 | 原因 |
|---|---|
| `type="numner"` | 拼錯字。瀏覽器遇到不認識的 type 不會報錯，會當成普通文字框，結果一格可以輸入英文，另一格不行 |
| 用 `.text()` 讀輸入框 | 要用 `.val()` |
| 把 `Number` 寫成 `num` | 沒有 `num` 這個東西 |
| 內嵌 `style="display:block"` | 直接寫在標籤上的樣式不分螢幕寬度，寬螢幕也換行了。要放進 media query |
| 單獨寫 `+` | 沒包 `<span>`，設定不了樣式 |
</details>

---

## 四、2-2　事件三種寫法對照

<callout icon="🔌" color="yellow_bg">
	**做了什麼**：三顆按鈕，按下去都做**同一件事**（在下面顯示「我是用某某寫法綁定的」），但「把功能接到按鈕上」的寫法各不同。每一種寫法的程式碼，也直接顯示在按鈕下面給人看。
</callout>

### 三種寫法一覽

| | 寫在哪 | 長相 |
|---|---|---|
| 寫法一 | HTML 標籤裡 | `<button onclick="showByAttr()">` |
| 寫法二 | JavaScript，用元素的**屬性** | `btn.onclick = function () {...}` |
| 寫法三 | JavaScript，用元素的**方法** | `btn.addEventListener("click", function () {...})` |

### 完整程式碼

<details>
<summary>HTML</summary>

```html
<div class="lab-card">
    <h2>事件三種寫法</h2>
    <button type="button" onclick="showByAttr()">寫法一</button>
    <button type="button" id="btn-onclick">寫法二</button>
    <button type="button" id="btn-listener">寫法三</button>
    <p id="event-result"></p>
    <p>寫法一的程式碼：</p>
    <pre><code id="event_code01"></code></pre>
    <p>寫法二的程式碼：</p>
    <pre><code id="event_code02"></code></pre>
    <p>寫法三的程式碼：</p>
    <pre><code id="event_code03"></code></pre>
</div>
```
</details>

<details>
<summary>JavaScript</summary>

```js
// 寫法一：HTML 的 onclick="showByAttr()" 會來找這個函式
function showByAttr() {
  $("#event-result").text("我是用 HTML onclick 屬性 寫法綁定的");
}

// 寫法二：元素的 onclick 屬性
document.getElementById("btn-onclick").onclick = function () {
  $("#event-result").text("我是用 element.onclick 寫法綁定的");
};

// 寫法三：addEventListener 方法
document.getElementById("btn-listener").addEventListener("click", function () {
  $("#event-result").text("我是用 addEventListener 寫法綁定的");
});
```
</details>

### 今天最重要的觀念

<callout icon="🔥" color="red_bg">
	**`.onclick =` 會覆蓋前值**
	`onclick` 是元素身上的一個**屬性**，一個屬性只能存**一個**值，像一格欄位：

	```js
	btn.onclick = 函式A;   // 欄位裡放 A
	btn.onclick = 函式B;   // 把 A 丟掉，換成 B
	```

	所以**同一顆按鈕再賦值一次 `.onclick`，前一次綁的功能就被蓋掉了**。
</callout>

<callout icon="✅" color="green_bg">
	**`addEventListener` 不會覆蓋，可以綁很多個，全部都會執行**
	| | 同一顆按鈕綁兩次 |
	|---|---|
	| `.onclick =` | 後面的**蓋掉**前面的 |
	| `addEventListener` | **兩個都保留**，一起執行 |

	這就是為什麼大部分情況都建議用 `addEventListener`：多人合作或程式很長的時候，不會不小心把別人綁的功能蓋掉。jQuery 的 `.on("click", ...)` 也屬於這一類，不會覆蓋。
</callout>

<details>
<summary>我自己做的實驗（可以在自己的網頁上重做一次）</summary>

**實驗 1：證明 `.onclick` 會覆蓋**

打開網頁，按 F12 → Console，貼上這行按 Enter：

```js
document.getElementById("btn-onclick").onclick = function () { $("#event-result").text("被蓋掉了"); };
```

再按「寫法二」，顯示的是「被蓋掉了」，原本的「我是用 element.onclick 寫法綁定的」不見了。

**實驗 2：證明 `addEventListener` 不會覆蓋**

在 Console 貼上這行，再按「寫法三」：

```js
document.getElementById("btn-listener").addEventListener("click", function () { console.log("我也被執行了"); });
```

下面原本的文字還在，Console 也多了一行「我也被執行了」，兩個都執行了。
</details>

<callout icon="⚠️" color="red_bg">
	**`onclick` 和 `addEventListener` 只有「原生 DOM 元素」才有**
	所以這裡用 `document.getElementById(...)`，不是 `$("#...")`。
	`$(...)` 拿到的是 jQuery 物件，它沒有這兩個，要用 jQuery 自己的 `.on()`。
</callout>

### 在網頁上「展示程式碼」的做法

<callout icon="🖥️" color="blue_bg">
	網站展示程式碼是兩部分配合：
	1. **HTML 放空的容器**：`<pre><code id="event_code01"></code></pre>`
	2. **JavaScript 用 `.text()` 把程式碼文字塞進去**

	用 `.text()` 的好處：像 `<button>` 這種尖括號，會**原樣顯示成文字**，不會被瀏覽器當成真的按鈕，也不用特別跳脫成 `&lt;`。
</callout>

<details>
<summary>點開看：塞入程式碼文字的 JavaScript</summary>

```js
$("#event_code01").text(`<button type="button" onclick="showByAttr()">寫法一</button>`);

$("#event_code02").text(`document.getElementById("btn-onclick").onclick = function () {
  $("#event-result").text("我是用 element.onclick 寫法綁定的");
};`);

$("#event_code03").text(`document.getElementById("btn-listener").addEventListener("click", function () {
  $("#event-result").text("我是用 addEventListener 寫法綁定的");
});`);
```

外面是**反引號** `` ` ``（鍵盤左上角、數字 1 的左邊），不是單引號，因為內容有換行。
</details>

### 我發現的既有 bug：複製按鈕跟著程式碼一起捲走

<callout icon="🐞" color="orange_bg">
	**現象**：手機寬度（375px）下，程式碼太長要左右滑動時，右上角的「複製」按鈕也**跟著一起被捲走**。
</callout>

**原因：**

| 位置 | 規則 |
|---|---|
| `pre { overflow-x: auto; }` | `pre` 自己會左右捲動 |
| `.copy-btn { position: absolute; }` | 複製按鈕是放在 `pre` **裡面**的 |

按鈕在一個會捲動的盒子裡面，就像盒子內容的一部分，所以跟著一起捲走。

**解法：讓「捲動」發生在 `pre` 裡面的 `code`，`pre` 本身不動：**

```
pre（不動，按鈕釘在這）
 └─ code（在這裡捲動）
```

```css
/* 刪掉 pre 裡面的 overflow-x: auto; 再加上： */
pre code {
    display: block;
    overflow-x: auto;
}
```

<callout icon="💡" color="blue_bg">
	`code` 預設是 inline，inline 元素不能設定捲動，所以要先改成 `display: block`。
	這條規則是全站的 `pre`，不只實驗室，所以改完要檢查其他頁籤的程式碼框是不是還正常。
</callout>

---

## 五、2-3　切換 A/B：純 JavaScript 對照 jQuery

<callout icon="🔀" color="yellow_bg">
	**做了什麼**：實驗室頁籤新增第三張卡片。卡片裡**上下**各有一個「切換」按鈕和一個內容區：
	- 上面是**純 JavaScript** 版
	- 下面是 **jQuery** 版

	按「切換」，內容在「內容 A」和「內容 B」之間換。兩份做的事完全一樣，只是寫法不同，用來對照看出兩種寫法的差別。兩份互不影響，按上面的不會動到下面。
</callout>

### 改在哪些檔案、改了什麼

| 檔案 | 改了什麼 | 目的 |
|---|---|---|
| `index.html` | 在 `#tab6` 新增一張 `lab-card`，裡面有兩個 `ab-col`（純 JS、jQuery），各有一顆按鈕和一個 `ab-box` 區塊 | 放按鈕和 A、B 兩段內容 |
| `css/style.css` | 新增 4 條規則：`.ab-box`、`.ab-box .ab-b`、`.ab-box.show-b .ab-a`、`.ab-box.show-b .ab-b` | 決定平常和按下切換後，誰看得見、誰藏起來 |
| `js/script.js` | 新增兩段事件：一段純 JS、一段 jQuery | 按下按鈕時，開關區塊的 `show-b` class |

### 完整程式碼

<details>
<summary>index.html：新增的卡片</summary>

```html
<div class="lab-card">
    <h2>切換 A/B：純 JS 與 jQuery 對照</h2>
    <div class="ab-wrap">
        <div class="ab-col">
            <h3>純 JavaScript</h3>
            <button type="button" id="ab-btn-js">切換</button>
            <div id="ab-box-js" class="ab-box">
                <span class="ab-a">內容 A</span>
                <span class="ab-b">內容 B</span>
            </div>
        </div>
        <div class="ab-col">
            <h3>jQuery</h3>
            <button type="button" id="jquery-ab-btn-js">切換</button>
            <div id="jquery-ab-box-js" class="ab-box">
                <span class="ab-a">內容 A</span>
                <span class="ab-b">內容 B</span>
            </div>
        </div>
    </div>
</div>
```

**白話說明：**
- 兩份的 `class` 一樣（`ab-box`、`ab-a`、`ab-b`），所以共用同一份 CSS
- 兩份的 `id` **一定要不同**，因為 `id` 在整頁只能有一個
- A 和 B 兩段文字**一開始就都放在 HTML 裡**，由 CSS 決定誰看得見
</details>

<details>
<summary>css/style.css：新增的規則</summary>

```css
.ab-box {
    padding: 8px;
    border: 1px dashed var(--card-border);
    margin-bottom: 16px;
}
.ab-box .ab-b {
    display: none;
}
.ab-box.show-b .ab-a {
    display: none;
}
.ab-box.show-b .ab-b {
    display: inline;
}
```

**白話說明：**

| 狀態 | 內容 A | 內容 B |
|---|---|---|
| 平常（沒有 `show-b`） | 看得見 | `none` 藏起來 |
| 加上 `show-b` 之後 | `none` 藏起來 | `inline` 看得見 |

- 邊框顏色用 `var(--card-border)`，是現有的 CSS 變數，深色模式會自動換色
</details>

<details>
<summary>js/script.js：新增的程式（純 JS 與 jQuery）</summary>

```js
// 純 JS 版：切換 A/B
document.getElementById("ab-btn-js").addEventListener("click", function () {
  document.getElementById("ab-box-js").classList.toggle("show-b");
});

// jQuery 版：切換 A/B
$("#jquery-ab-btn-js").on("click", function () {
  $("#jquery-ab-box-js").toggleClass("show-b");
});
```

**逐行白話解釋：**

| 程式 | 白話 |
|---|---|
| `document.getElementById("ab-btn-js")` | 找到純 JS 那顆按鈕 |
| `.addEventListener("click", function () {...})` | 當它被按下，就執行大括號裡的事（2-2 的「寫法三」） |
| `document.getElementById("ab-box-js").classList.toggle("show-b")` | 找到區塊，把 `show-b` 這個 class「開關」一次 |
| `$("#jquery-ab-btn-js").on("click", ...)` | jQuery 的寫法：找按鈕，按下時執行 |
| `$("#jquery-ab-box-js").toggleClass("show-b")` | jQuery 的寫法：找區塊，開關 `show-b` |
</details>

### 需要知道的觀念

<callout icon="🔁" color="blue_bg">
	**原生 JavaScript 和 jQuery 的對照表**（今天最重要的收穫）
	| 要做的事 | 純 JavaScript | jQuery |
	|---|---|---|
	| 找元素 | `document.getElementById("id")` | `$("#id")` |
	| 綁定點擊 | `.addEventListener("click", ...)` | `.on("click", ...)` |
	| 開關 class | `.classList.toggle("show-b")` | `.toggleClass("show-b")` |

	jQuery 是把原生寫法**包得比較短**，兩種做的是同一件事。網站大多用 jQuery，但看得懂原生寫法，才知道 jQuery 底下在做什麼。
</callout>

<callout icon="🎚️" color="blue_bg">
	**`toggle` 是「開關」**
	有這個 class 就**拿掉**，沒有就**加上**。按第一次加上、按第二次拿掉，所以內容會 A、B、A、B 輪流出現。
</callout>

<callout icon="🧩" color="blue_bg">
	**分工：JS 只開關 class，CSS 決定長相**
	JavaScript 沒有直接去改「誰顯示、誰隱藏」，只負責加上或拿掉 `show-b`。真正的顯示隱藏寫在 CSS。好處是：想改外觀（例如換成淡入效果）只要改 CSS，不用動 JS。
</callout>

<callout icon="🔗" color="blue_bg">
	**CSS 選擇器：有沒有空格差很多**
	| 寫法 | 意思 |
	|---|---|
	| `.ab-box.show-b` | **同一個元素**同時有 `ab-box` 和 `show-b` 兩個 class（中間沒有空格） |
	| `.ab-box .ab-b` | `ab-box` **裡面的** `ab-b`（中間有空格，是父子關係） |
	| `.ab-box.show-b .ab-b` | 同時有 `ab-box` 和 `show-b` 的元素，**裡面的** `ab-b` |
</callout>

<callout icon="📐" color="blue_bg">
	**排成「上下」還是「左右」，是 CSS 決定的**
	`<div>` 是 block 元素，**預設就是上下排**，所以不用寫任何 CSS 就會是純 JS 在上、jQuery 在下。要排成左右，才需要另外加 `display: flex`。
</callout>

<callout icon="🆔" color="blue_bg">
	**`id` 不能重複，`class` 可以重複**
	兩份的 `id` 要不同（`ab-box-js`、`jquery-ab-box-js`），JS 才找得到各自的那一個。`class` 相同沒關係，這樣兩份可以共用同一份 CSS。
</callout>

### 我踩到的坑

<details>
<summary>點開看：2-3 踩到的所有坑</summary>

| # | 坑 | 原因與解法 |
|---|---|---|
| 1 | CSS：加上 `show-b` 後，A **沒有**消失，變成 A、B 同時出現 | `.ab-box.show-b .ab-a` 寫成 `display: inline`，A 這時候要被藏起來，應該是 `none` |
| 2 | 改完又出問題：A、B **都不見** | 改 A 那條的時候，連隔壁 `.ab-box.show-b .ab-b` 也一起改成 `none`，B 這時候要被看到，應該是 `inline`。**改到隔壁那條**是我常犯的錯 |
| 3 | 純 JS 寫成 `classList.toggleClass(...)` | `toggleClass` 是 jQuery 的名字，原生 `classList` 沒有這個方法，按下去 Console 會出現 `classList.toggleClass is not a function`。原生要寫 `classList.toggle(...)`，沒有 `Class` |
| 4 | 搞不清楚 jQuery 版的 `id` | 右邊的 `id` 是 `jquery-ab-btn-js`、`jquery-ab-box-js`，結尾也是 `js`，很容易和純 JS 那份搞混。要逐字對照 HTML 抄 |

**學到：**
- 兩條相似的規則要一次檢查一條，改完再看隔壁有沒有被牽連
- 原生和 jQuery 的方法名稱很像，但不一樣，混用會直接報錯
- 驗收時除了按按鈕，還要打開 F12 看 Console 有沒有紅字
</details>

---

## 六、今天的「注意事項」總整理

<callout icon="📌" color="red_bg">
	**最重要的一條：`.onclick =` 會覆蓋前值**
	同一個元素對 `onclick` 賦值兩次，第二次會蓋掉第一次。想綁多個功能，要用 `addEventListener`（或 jQuery 的 `.on()`）。
</callout>

| # | 注意事項 | 一句話 |
|---|---|---|
| 1 | `.onclick =` 會覆蓋前值 | 一個屬性只能存一個值；`addEventListener` 不會 |
| 2 | 輸入框的值是字串 | `"2" + "3"` 是 `"23"`，要先 `Number()` 轉型 |
| 3 | `Number("")` 是 `0` | 空白不會報錯，要先判斷 `=== ''` 擋下來 |
| 4 | 讀 input 用 `.val()` | `.text()` 讀不到輸入框的內容 |
| 5 | jQuery 和原生寫法不同 | `.val()` ↔ `.value`；`.on()` ↔ `onclick`／`addEventListener` |
| 6 | `onclick`／`addEventListener` 只有原生 DOM 才有 | `$(...)` 要用 `.on()` |
| 7 | `Number` 是 JS 內建的 | 大寫 N，不用加 `$` |
| 8 | HTTP 方法大寫、`app.get` 小寫 | 方法看 `app.` 後面那個字 |
| 9 | 網址開頭有 `/api` 是給程式要資料，沒有是給人看網頁 | `/shop` 不是 `/api/shop` |
| 10 | 同名檔案不同資料夾是不同檔案 | `/` 與 `/shop` 各有一個 `index.html` |
| 11 | 展示程式碼用 `.text()` | 尖括號會原樣顯示，不用跳脫 |
| 12 | 內嵌 `style` 不分螢幕寬度 | 手機版的規則要寫進 media query 的大括號裡面 |
| 13 | 會捲動的盒子裡的絕對定位元素會跟著捲 | 讓裡面的 `code` 捲，不要讓 `pre` 捲 |
| 14 | 拼字錯誤不一定報錯 | `type="numner"` 不會出錯，只是變成普通文字框 |
| 15 | 改完 JS／CSS 後要 Ctrl+F5 | 不然看到的是舊的快取 |
| 16 | 原生和 jQuery 的方法名稱很像但不同 | `classList.toggle` ↔ `.toggleClass`，混用會報 `is not a function` |
| 17 | JS 只開關 class，CSS 決定顯示隱藏 | 要改外觀只改 CSS |
| 18 | CSS 選擇器有沒有空格差很多 | `.a.b` 是同一個元素有兩個 class；`.a .b` 是 a 裡面的 b |
| 19 | `id` 不能重複，`class` 可以 | 兩份對照的功能，`id` 要各自取名、`class` 可以共用 |
| 20 | 改一條規則時要檢查隔壁那條 | 一次改一處，改完看有沒有牽連到相似的規則 |

---

## 七、驗收清單（我是這樣確認有做對的）

<details>
<summary>2-1 函式計算器</summary>

- [x] 輸入 2 和 3，按「相加」：上面 `5`、下面 `23`
- [x] 兩格都空白，按「相加」：跳出「請輸入數字」，結果不變
- [x] 只填一格，按「相加」：跳出「請輸入數字」
- [x] 視窗寬：輸入框、+、按鈕在同一行
- [x] 視窗窄（375px）：輸入框撐滿卡片，+ 在正中間，「相加」在最下面
- [x] 留言板的輸入框沒有被改到
- [x] 深色模式看得清楚
- [x] Console 沒有紅字
</details>

<details>
<summary>2-2 事件三種寫法</summary>

- [x] 按三顆按鈕，下方分別顯示對應文字
- [x] 三個框分別顯示對應程式碼，尖括號原樣顯示
- [x] 複製按鈕可以複製完整程式碼
- [x] 375px 下捲動程式碼，複製按鈕不動
- [x] 其他頁籤的程式碼框仍然正常
- [x] 深色模式看得清楚
- [x] Console 沒有紅字
</details>

<details>
<summary>2-3 切換 A/B</summary>

- [x] 平常上下兩塊都只有「內容 A」
- [x] 按純 JavaScript 的「切換」：只有它自己會 A↔B
- [x] 按 jQuery 的「切換」：只有它自己會 A↔B，兩份互不影響
- [x] 視窗縮到 375px，兩份都沒有超出卡片
- [x] 深色模式看得清楚
- [x] Console 沒有紅字
</details>

---

## 八、接下來

- **2-4　Email 格式檢查**：輸入框下方即時提示，沒有 `@` 顯示紅字「格式不正確」，有 `@` 顯示綠字，會用到 `trim()` 和 `includes("@")`
- **2-5　成績／BMI 計算器**：用 `if` 和三元運算式判斷
- **1-8　問老師繳交格式**：後端、`node_modules`、資料庫、`.env` 要不要交，最晚 1/5 前問到
- 繳交日期：**2027/1/12**
