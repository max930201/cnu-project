# 2026-12-10 實驗室 2-4：Email 格式檢查

<callout icon="💡" color="blue_bg">
	**一句話總結**：在「實驗室」頁籤做一個 Email 輸入框，使用者**邊打字**，下面就**即時**顯示提示：沒有 `@` 顯示紅字「格式不正確」，有 `@` 顯示綠字「格式正確」。
	這份筆記寫給「剛開始學網頁」的人，也是我自己日後複習用。
</callout>

<table_of_contents/>

---

## 一、這個功能做了什麼

<callout icon="✉️" color="yellow_bg">
	**生活例子**：像填表單時，旁邊有一位**警衛**邊看你打字邊提醒你：「欸，Email 好像少了 @」。你不用按送出，馬上就知道哪裡有問題。
</callout>

| 使用者做的事 | 畫面的反應 |
|---|---|
| 輸入框是空的 | 沒有任何提示 |
| 打 `abc` | 紅字「格式不正確」 |
| 打成 `abc@` | 綠字「格式正確」 |
| 把字全部刪掉 | 提示消失 |
| 只打幾個空格 | 提示消失（空格不算內容） |
| 切換深色模式 | 紅字、綠字依然看得清楚 |

**為什麼要做**：示範「送出之前，先在前端檢查」，使用者馬上知道哪裡錯，不用等送到伺服器才被退回。

---

## 二、改在哪些檔案、改了什麼

| 檔案 | 改了什麼 | 目的 |
|---|---|---|
| `index.html` | 在實驗室頁籤（`#tab6`）新增一張 `lab-card`，裡面有一個輸入框和一個空的 `<p>` | 放輸入框，和顯示提示文字的位置 |
| `css/style.css` | 在 `:root` 和 `.dark` 各新增 2 個顏色變數；最下面新增 `#email-hint.success`、`#email-hint.error` 兩條規則 | 決定綠字、紅字的顏色，深色模式也能看清楚 |
| `js/script.js` | 新增一段 `#email-input` 的 `input` 事件 | 每打一個字就檢查，並更換提示文字與 class |

三個檔案的分工：

```
HTML ：放輸入框和空的提示位置
CSS  ：決定「成功」和「失敗」各是什麼顏色
JS   ：判斷有沒有 @，再決定顯示哪一種提示
```

---

## 三、完整程式碼

<details>
<summary>index.html：新增的卡片</summary>

```html
<div class="lab-card">
    <h2>Email 格式檢查</h2>
    <input type="text" id="email-input" placeholder="請輸入 Email">
    <p id="email-hint"></p>
</div>
```

**白話說明：**
- `type="text"`：**故意不用** `type="email"`（原因看第四章）
- `id="email-input"`：JS 用它找到輸入框
- `<p id="email-hint"></p>`：一開始是空的，JS 會把提示文字放進去
</details>

<details>
<summary>css/style.css：新增的顏色變數與規則</summary>

在 `:root`（淺色模式）裡新增：

```css
--hint-ok: green;
--hint-bad: red;
```

在 `.dark`（深色模式）裡新增：

```css
--hint-ok: rgb(8, 191, 8);
--hint-bad: rgb(250, 71, 71);
```

在檔案最下面新增（不要放進 `@media` 裡面）：

```css
#email-hint.success {
    color: var(--hint-ok);
}
#email-hint.error {
    color: var(--hint-bad);
}
```

**白話說明：**

| 規則 | 意思 |
|---|---|
| `--hint-ok` | 「成功」要用的顏色。淺色模式用 `green`，深色模式換成比較亮的綠 |
| `--hint-bad` | 「失敗」要用的顏色。淺色模式用 `red`，深色模式換成比較亮的紅 |
| `#email-hint.success` | `id` 是 `email-hint` **而且**有 `success` 這個 class 的元素，字變成成功色 |
| `#email-hint.error` | 同理，有 `error` 這個 class 時，字變成失敗色 |
| `var(--hint-ok)` | 去拿變數的值。目前是淺色還是深色模式，會自動拿到對應的那一個 |
</details>

<details>
<summary>js/script.js：新增的程式</summary>

```js
// Email 格式檢查
$("#email-input").on("input", function () {
  const email = $(this).val().trim();
  const hint = $("#email-hint");

  if (email === "") {
    hint.text("").removeClass("success error");
    return;
  }

  if (email.includes("@")) {
    hint.text("格式正確").removeClass("error").addClass("success");
  } else {
    hint.text("格式不正確").removeClass("success").addClass("error");
  }
});
```

**逐行白話解釋：**

| 程式 | 白話 |
|---|---|
| `$("#email-input").on("input", function () {...})` | 輸入框的內容**只要有變動**（打字、刪除、貼上），就執行大括號裡的事 |
| `$(this)` | 「現在正在被打字的這個輸入框」 |
| `.val()` | 讀出輸入框裡的字（輸入框要用 `.val()`，不是 `.text()`） |
| `.trim()` | 去掉前後的空白，所以只打空格會被當成什麼都沒打 |
| `const hint = $("#email-hint")` | 先把提示那個 `<p>` 找出來存起來，後面要用兩次 |
| `if (email === "")` | 如果什麼都沒打 |
| `hint.text("").removeClass("success error")` | 清掉提示文字，也拿掉兩種顏色 class |
| `return` | 提早結束，不用往下判斷了 |
| `email.includes("@")` | 這串字**包含** `@` 嗎？回答 `true`（有）或 `false`（沒有） |
| `.text("格式正確")` | 把提示文字換成「格式正確」 |
| `.removeClass("error").addClass("success")` | 先拿掉紅色的 class，再加上綠色的 class |
</details>

---

## 四、需要知道的觀念

<callout icon="⌨️" color="blue_bg">
	**事件：`input`、`click`、`change` 差在哪**
	| 事件 | 什麼時候觸發 | 適合做什麼 |
	|---|---|---|
	| `input` | 內容**每變動一次**就觸發（打字、刪除、貼上） | **即時**提示，這次用它 |
	| `change` | 內容改完、**離開輸入框**才觸發 | 填完一格才檢查 |
	| `click` | 用滑鼠**點一下**輸入框的那一瞬間 | 和「打字」無關，這次**不適合** |

	要邊打字邊檢查，就用 `input`。
</callout>

<callout icon="✂️" color="blue_bg">
	**`trim()`：去掉前後空白**
	```js
	"  abc  ".trim()   // 變成 "abc"
	"     ".trim()     // 變成 ""（只有空格，變成空字串）
	```
	使用者很容易不小心多打空格，不處理的話，只打空格也會被當成「有輸入內容」。
</callout>

<callout icon="🔍" color="blue_bg">
	**`includes()`：這串字有沒有包含某段文字**
	```js
	"abc@gmail.com".includes("@")   // true
	"abc".includes("@")             // false
	```
	回傳的是 `true` 或 `false`，所以可以直接放在 `if (...)` 裡面當條件。
</callout>

<callout icon="👆" color="blue_bg">
	**`$(this)`：觸發事件的那個元素**
	在 `.on("input", function () {...})` 裡，`this` 指的是「被打字的輸入框」。用 `$(this)` 就不用再寫一次 `$("#email-input")`，程式比較短，改 id 的時候也不會漏改。
</callout>

<callout icon="🔄" color="blue_bg">
	**先 `removeClass` 再 `addClass`**
	```js
	hint.removeClass("error").addClass("success");
	```
	如果只 `addClass("success")`，元素可能同時有 `success` 和 `error`，兩個顏色互相打架。所以要把另一個**先拿掉**，才能保證一次只有一種狀態。
</callout>

<callout icon="🎨" color="blue_bg">
	**顏色用 CSS 變數，而且淺色、深色兩邊都要定義**
	如果直接把 `color: red` 寫死，深色背景上的暗紅會看不清楚。改用變數：
	- `:root` 放淺色模式要用的顏色
	- `.dark` 放深色模式要用的顏色（要換成比較亮的）
	- 規則裡寫 `color: var(--hint-bad)`，切換主題時，顏色會自動換
</callout>

<callout icon="🧩" color="blue_bg">
	**分工：JS 只換 class，CSS 決定顏色**
	JavaScript 沒有直接寫 `color: red`，只負責加上 `success` 或 `error`。顏色寫在 CSS，想換顏色只要改 CSS，不用動 JS（和 2-3 的做法一樣）。
</callout>

<callout icon="🧪" color="blue_bg">
	**為什麼 `type` 用 `text`，不用 `email`**
	| `type` | 瀏覽器會怎樣 |
	|---|---|
	| `email` | 瀏覽器**自己**會檢查格式（例如送出表單時會擋），手機還會換成有 `@` 的專用鍵盤 |
	| `text` | 瀏覽器什麼都不管，**檢查全由我們寫的程式負責** |

	這個任務是要練習「自己寫檢查」，如果用 `email`，瀏覽器先幫忙擋了，就看不出自己寫的程式有沒有作用。
</callout>

<callout icon="⚠️" color="red_bg">
	**這個檢查只是「提醒」，不是真的安全**
	- `abc@` 沒有網域，其實不是正確的 Email，但我們的程式會顯示綠字
	- 使用者也可以直接略過網頁，自己對伺服器送資料
	- 所以**前端檢查是為了讓使用者方便**，真正的檢查一定要在**後端再做一次**（留言板的後端驗證名字 1～20 字，就是這個道理）
</callout>

---

## 五、我踩到的坑

<details>
<summary>點開看：2-4 踩到的所有坑</summary>

| # | 坑 | 原因與解法 |
|---|---|---|
| 1 | `type="email"` | 任務要自己寫檢查，要改成 `type="text"`。用 `email` 的話瀏覽器會先檢查一部分，看不出自己寫的程式有沒有作用 |
| 2 | 事件寫成 `click` | `click` 是「點一下」輸入框，打字時不會觸發，所以提示根本不會更新。要換成每打一字就觸發的 `input` |
| 3 | 把 `includes` 寫成 `contain` | JavaScript 沒有 `contain` 這個方法，Console 會出現 `email.contain is not a function`。正確是 `includes`，字尾有 `s`，字首是 `in` |

**學到：**
- 事件的名字不能憑感覺猜，要先想清楚「我要的是哪個時機」
- 方法名稱差一兩個字母就會報錯，看到 `is not a function` 就先檢查**拼字**
- 語法檢查（`node --check`）抓不到上面這兩種錯，因為語法本身沒錯，只是名字不存在或事件不對，一定要實際打開網頁測
</details>

---

## 六、注意事項總整理

| # | 注意事項 | 一句話 |
|---|---|---|
| 1 | 即時提示用 `input` 事件 | `click` 是點一下、`change` 要離開輸入框才觸發 |
| 2 | 輸入框要用 `.val()` | `.text()` 讀不到輸入框的內容 |
| 3 | 先 `trim()` 再判斷 | 不然只打空格也會被當成有內容 |
| 4 | 判斷包含用 `includes` | 不是 `contain`，也不是 `include` |
| 5 | 換狀態前先拿掉另一個 class | `removeClass` 再 `addClass`，避免紅綠打架 |
| 6 | 顏色用 CSS 變數 | `:root` 和 `.dark` 兩邊都要定義 |
| 7 | 前端檢查不等於安全 | 後端一定要再檢查一次 |
| 8 | `is not a function` 先看拼字 | 這類錯誤語法檢查抓不到，要實際測 |
| 9 | 改完 JS／CSS 要 Ctrl+F5 | 不然看到的是舊的快取 |

---

## 七、驗收清單（我是這樣確認有做對的）

<details>
<summary>2-4 Email 格式檢查</summary>

- [x] 輸入框空白：沒有任何提示
- [x] 打 `abc`：紅字「格式不正確」
- [x] 打成 `abc@`：綠字「格式正確」
- [x] 全部刪掉：提示消失
- [x] 只打幾個空格：提示消失
- [x] 深色模式：紅字、綠字都看得清楚
- [x] Console 沒有紅字
</details>

---

## 八、接下來

- **2-5　成績／BMI 計算器**：兩張並排卡片，用 `Number()` 轉型，並學 `if` 和**三元運算式**
- **1-8　問老師繳交格式**：後端、`node_modules`、資料庫、`.env` 要不要交，最晚 **1/5** 前問到
- 繳交日期：**2027/1/12**
