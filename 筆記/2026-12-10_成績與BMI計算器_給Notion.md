# 2026-12-10 實驗室 2-5：成績判斷與 BMI 計算器

<callout icon="💡" color="blue_bg">
	**一句話總結**：在「實驗室」頁籤新增**兩張並排的卡片**：**成績判斷**（輸入分數，顯示及格或不及格）和 **BMI 計算**（輸入身高體重，顯示 BMI 與分類），用來練習 `if / else if / else` 和**三元運算式**。
	這份筆記寫給「剛開始學網頁」的人，也是我自己日後複習用。
</callout>

<table_of_contents/>

---

## 一、這個功能做了什麼

<callout icon="🧮" color="yellow_bg">
	**生活例子**：像學校網站上「輸入成績看有沒有過」和「健康檢查表算 BMI」的小工具。你填數字、按按鈕，程式幫你**判斷**，再把結果寫在畫面上。
</callout>

### 成績判斷卡片

| 輸入 | 顯示 |
|---|---|
| `59` | 不及格 |
| `60` | 及格 |
| `100` | 及格 |
| `0` | 不及格（0 是合法分數） |
| `-5` 或 `101` | 跳出提醒「請輸入0~100的分數」，結果不變 |
| 空白 | 跳出提醒「請輸入分數」 |

### BMI 計算卡片

| 輸入（身高公分／體重公斤） | 顯示 |
|---|---|
| `170`／`65` | BMI：22.5（正常） |
| `170`／`50` | BMI：17.3（過輕） |
| `170`／`75` | BMI：26.0（過重） |
| `170`／`90` | BMI：31.1（肥胖） |
| 任何一格空白 | 跳出提醒「請輸入身高和體重」 |
| 身高或體重是 0 以下 | 跳出提醒「身高和體重必須大於 0」 |

**BMI 分類標準：**

| BMI | 分類 |
|---|---|
| 小於 18.5 | 過輕 |
| 18.5 以上、小於 24 | 正常 |
| 24 以上、小於 27 | 過重 |
| 27 以上 | 肥胖 |

**排版**：視窗寬的時候，兩張卡片**左右並排**；視窗窄（手機）的時候，變成**上下排**。

---

## 二、改在哪些檔案、改了什麼

| 檔案 | 改了什麼 | 目的 |
|---|---|---|
| `index.html` | 在實驗室頁籤（`#tab6`）新增一個 `lab-row`，裡面放兩張 `lab-card`（成績判斷、BMI 計算） | 放輸入框、按鈕、顯示結果的位置 |
| `js/script.js` | 新增兩段按鈕事件：成績判斷、BMI 計算 | 讀輸入、防呆、判斷、把結果寫到畫面 |
| `css/style.css` | 新增 `.lab-row`、`.lab-row .lab-card` 兩條規則，並在手機版 `@media` 裡加一條 `.lab-row` | 寬螢幕並排、窄螢幕直排 |

三個檔案的分工：

```
HTML ：兩張卡片的骨架（輸入框、按鈕、空的結果位置）
JS   ：按下按鈕後，讀值 → 檢查 → 判斷 → 顯示結果
CSS  ：兩張卡片並排，手機變直排
```

---

## 三、完整程式碼

<details>
<summary>index.html：新增的兩張卡片</summary>

```html
<div class="lab-row">
    <div class="lab-card">
        <h2>成績判斷</h2>
        <input type="number" id="score-input" placeholder="請輸入分數">
        <button type="button" id="score-btn">判斷</button>
        <p id="score-result"></p>
    </div>
    <div class="lab-card">
        <h2>BMI 計算</h2>
        <input type="number" id="bmi-height" placeholder="身高(公分)">
        <input type="number" id="bmi-weight" placeholder="體重(公斤)">
        <button type="button" id="bmi-btn">計算</button>
        <p id="bmi-result"></p>
    </div>
</div>
```

**白話說明：**
- `lab-row`：外層容器，專門讓兩張卡片排成一列
- `lab-card`：每張卡片本身的外觀（2-1 就寫好的，這次直接沿用）
- 每個 `id` 都不同，JS 才找得到
- `<p id="score-result">`、`<p id="bmi-result">` 一開始是空的，JS 才會把結果放進去
</details>

<details>
<summary>js/script.js：成績判斷</summary>

```js
// 成績判斷
$("#score-btn").on("click", function () {
  const score = $("#score-input").val();
  if (score === "") {
    alert("請輸入分數");
    return;
  }
  if (Number(score) < 0 || Number(score) > 100) {
    alert("請輸入0~100的分數");
    return;
  }
  const result = Number(score) >= 60 ? "及格" : "不及格";
  $("#score-result").text(result);
});
```

**逐行白話解釋：**

| 程式 | 白話 |
|---|---|
| `$("#score-btn").on("click", function () {...})` | 按下「判斷」按鈕時，執行裡面的事 |
| `const score = $("#score-input").val()` | 讀出輸入框裡的字（是字串） |
| `if (score === "")` | 如果什麼都沒填 |
| `alert("請輸入分數"); return;` | 跳出提醒，並提早結束，後面不用做了 |
| `Number(score) < 0 \|\| Number(score) > 100` | 轉成數字後，小於 0**或**大於 100 |
| `Number(score) >= 60 ? "及格" : "不及格"` | 三元運算式：60 分以上（含 60）是「及格」，否則是「不及格」 |
| `$("#score-result").text(result)` | 把結果寫到畫面上 |
</details>

<details>
<summary>js/script.js：BMI 計算</summary>

```js
// BMI 計算
$("#bmi-btn").on("click", function () {
  const height = $("#bmi-height").val();
  const weight = $("#bmi-weight").val();

  if (height === "" || weight === "") {
    alert("請輸入身高和體重");
    return;
  }
  if (Number(height) <= 0 || Number(weight) <= 0) {
    alert("身高和體重必須大於 0");
    return;
  }

  const meter = Number(height) / 100;
  const bmi = Number(weight) / (meter * meter);

  let type;
  if (bmi < 18.5) {
    type = "過輕";
  } else if (bmi < 24) {
    type = "正常";
  } else if (bmi < 27) {
    type = "過重";
  } else {
    type = "肥胖";
  }

  $("#bmi-result").text("BMI：" + bmi.toFixed(1) + "（" + type + "）");
});
```

**逐行白話解釋：**

| 程式 | 白話 |
|---|---|
| `Number(height) <= 0 \|\| Number(weight) <= 0` | 身高或體重是 0 或負數，就擋下來 |
| `const meter = Number(height) / 100` | 輸入的是公分，除以 100 換成**公尺** |
| `const bmi = Number(weight) / (meter * meter)` | BMI 公式：體重 ÷ 身高（公尺）的平方 |
| `let type;` | 先準備一個空的變數，等一下決定要放哪一種分類 |
| `if / else if / else` | 由上往下檢查，**第一個成立的就執行，後面全部跳過** |
| `bmi.toFixed(1)` | 四捨五入到小數一位，回傳字串 |
| `"BMI：" + ... + "（" + type + "）"` | 把文字和變數用 `+` 接起來 |
</details>

<details>
<summary>css/style.css：兩張卡片並排</summary>

在檔案最下面（不要放進 `@media` 裡面）新增：

```css
.lab-row {
    display: flex;
    gap: 16px;
}
.lab-row .lab-card {
    flex: 1;
}
```

在手機版的 `@media (max-width: 780px) { ... }` **裡面**新增：

```css
    .lab-row {
        flex-direction: column;
        gap: 0;
    }
```

**白話說明：**

| 規則 | 意思 |
|---|---|
| `display: flex` | 讓裡面的卡片**排成一列** |
| `gap: 16px` | 卡片之間空 16px |
| `.lab-row .lab-card` | `lab-row` **裡面的** `lab-card`（中間有空格，是父子關係） |
| `flex: 1` | 兩張卡片**平分**一行的寬度 |
| `flex-direction: column` | 窄螢幕改成**直排** |
| `gap: 0` | 直排時不需要額外間距，因為卡片本身已有上下 `margin: 16px` |
</details>

---

## 四、需要知道的觀念

<callout icon="❓" color="blue_bg">
	**三元運算式：把 `if … else` 縮成一行**
	```js
	條件 ? 成立時的值 : 不成立時的值
	```
	| 長寫法 | 三元運算式 |
	|---|---|
	| `let r;`<br>`if (score >= 60) { r = "及格"; }`<br>`else { r = "不及格"; }` | `const r = score >= 60 ? "及格" : "不及格";` |

	適合「**兩選一**」的簡單情況。超過兩種結果（像 BMI 有四種），就改用 `if / else if / else`，比較看得懂。
</callout>

<callout icon="🪜" color="blue_bg">
	**`if / else if / else`：由上往下檢查，成立就停**
	```js
	if (條件一) { ... }
	else if (條件二) { ... }
	else { ... }
	```
	第一個成立的就執行，**後面全部跳過**。所以能走到第二個 `else if`，就代表第一個條件已經**不成立**。
</callout>

<callout icon="🐍" color="blue_bg">
	**JavaScript 是 `else if`（分開兩個字），不是 `elif`**
	| 語言 | 「否則如果」 |
	|---|---|
	| JavaScript | `else if` |
	| Python | `elif` |

	在 JavaScript 寫 `elif` 會出現語法錯誤。
</callout>

<callout icon="🔢" color="blue_bg">
	**`toFixed(1)`：固定小數位數**
	```js
	22.4913.toFixed(1)   // "22.5"（四捨五入到小數一位）
	22.4913.toFixed(2)   // "22.49"
	22.4913.toFixed(0)   // "22"
	```
	`toFixed` 的 **F 要大寫**，寫成 `tofixed` 會出現 `is not a function`。注意它回傳的是**字串**，不是數字。
</callout>

<callout icon="📏" color="blue_bg">
	**BMI 公式與單位換算**
	```
	BMI = 體重（公斤） ÷ 身高（公尺）的平方
	```
	輸入框填的是**公分**，所以要先 `/ 100` 換成公尺。例：170 公分 = 1.7 公尺，65 ÷ (1.7 × 1.7) = 22.49…，顯示 `22.5`。
</callout>

<callout icon="🛡️" color="blue_bg">
	**防呆：先擋掉不合理的輸入，再計算**
	| 要擋的 | 原因 |
	|---|---|
	| 空白 | `Number("")` 會變成 `0`，成績會被當成 0 分判「不及格」，使用者還以為是真的 |
	| 範圍外的分數 | `-5`、`500` 沒意義 |
	| 身高或體重是 0 以下 | 身高是 0 時，除以 0 會得到 `Infinity`（無限大） |

	每一個檢查都配 `return`，函式提早結束，後面的計算就不會執行。
</callout>

<callout icon="📦" color="blue_bg">
	**`let` 和 `const`：什麼時候用哪個**
	| | 意思 | 這次用在 |
	|---|---|---|
	| `const` | 宣告時就決定值，之後**不能改** | `bmi`、`meter` 這種算出來就不變的值 |
	| `let` | 先宣告，之後才決定值，**可以再改** | `let type;`，要看 `if / else if` 走哪一條才放值進去 |
</callout>

<callout icon="🧱" color="blue_bg">
	**CSS：用 flex 並排，手機版用 media query 改回直排**
	- `display: flex` 讓子元素橫向排成一列，`flex: 1` 讓它們平分寬度
	- 手機版規則一定要寫在 `@media { }` 的大括號**裡面**，寫在外面的話，寬螢幕也會被改成直排
</callout>

---

## 五、我踩到的坑

<details>
<summary>點開看：2-5 踩到的所有坑</summary>

| # | 坑 | 原因與解法 |
|---|---|---|
| 1 | 不知道「再加一個判斷」要寫 `elif` 還是 `else if` | `elif` 是 Python 的寫法。JavaScript 是 `else if` |
| 2 | 範圍檢查寫成 `Number(score >100)` | 括號位置錯了：先用字串和 100 比較，再把 `true／false` 轉成 `1／0`。**碰巧能用，但不是自己想的意思**。要寫成 `Number(score) > 100` |
| 3 | BMI 分類寫成 `bmi < 24 && bmi > 18.5` | 多寫了下限，反而造成 BUG：BMI **剛好是 18.5 或 24** 的時候，兩個條件都不成立，掉到 `else`，變成「肥胖」。因為走到第二個 `else if`，就代表前面已經不成立，**不用再寫下限**，只留 `bmi < 24` |
| 4 | 想不起 `toFixed` 的名字 | 「固定小數位數」，`to` + `Fixed`，F 要大寫 |
| 5 | 多餘的 `<br>` | 卡片本身已有上下 `margin: 16px`，不用靠 `<br>` 撐間距（不影響功能的小地方） |

**學到：**
- **邊界值**（剛好等於的情況）最容易出錯，驗收時要特別測，例如 BMI 剛好 18.5、24
- 程式「碰巧能用」不代表寫對了，括號、比較符號的位置都要照自己想的意思寫
- `if / else if` 的順序本身就帶有條件，不用重複寫前面已經排除的範圍
- 語法檢查（`node --check`）抓不到邏輯錯誤，必須實際用邊界值測試
</details>

---

## 六、注意事項總整理

| # | 注意事項 | 一句話 |
|---|---|---|
| 1 | JavaScript 是 `else if` | `elif` 是 Python |
| 2 | `if / else if` 由上往下、成立就停 | 後面的條件不用重複寫前面已排除的範圍 |
| 3 | 邊界值要特別測 | 剛好等於 18.5、24、60 的情況最容易出錯 |
| 4 | 空白不是 0，但 `Number("")` 會變 0 | 要先判斷 `=== ""` |
| 5 | 比較要先轉型再比 | `Number(score) > 100`，括號只包 `score` |
| 6 | 輸入的是公分，公式要用公尺 | 先 `/ 100` |
| 7 | `toFixed` 的 F 大寫，回傳字串 | `toFixed(1)` 是小數一位 |
| 8 | 三元運算式只適合兩選一 | 三種以上用 `if / else if` |
| 9 | 並排用 `flex`，手機版寫進 `@media` 的大括號裡面 | 寫在外面，寬螢幕也會直排 |
| 10 | 語法檢查抓不到邏輯錯誤 | 一定要實際用邊界值測 |

---

## 七、驗收清單

<details>
<summary>2-5 成績判斷（已通過）</summary>

- [x] 輸入 `59`：不及格
- [x] 輸入 `60`：及格
- [x] 輸入 `100`：及格
- [x] 輸入 `-5` 和 `101`：跳「請輸入0~100的分數」
- [x] 輸入 `0`：不及格
- [x] 空白：跳「請輸入分數」
- [x] Console 沒有紅字
</details>

<details>
<summary>2-5 BMI 計算與並排（已通過）</summary>

- [x] `170`／`65`：`BMI：22.5（正常）`
- [x] `170`／`50`：`BMI：17.3（過輕）`
- [x] `170`／`75`：`BMI：26.0（過重）`
- [x] `170`／`90`：`BMI：31.1（肥胖）`
- [x] 邊界：`100`／`18.5` 是「正常」、`100`／`24` 是「過重」
- [x] 任何一格空白：跳「請輸入身高和體重」
- [x] 身高 `0`：跳「身高和體重必須大於 0」
- [x] 視窗寬：兩張卡片並排
- [x] 視窗窄（375px）：兩張卡片上下排，不超出畫面
- [x] 深色模式看得清楚
- [x] Console 沒有自己程式產生的紅字

<callout icon="ℹ️" color="gray_bg">
	Console 裡有一行 `favicon.ico 404`，那是瀏覽器自動去找分頁小圖示，網站沒有提供這個檔案。這是**既有的狀況**，和這個功能無關，不影響任何功能。
</callout>
</details>

---

## 八、接下來

- **2-6** 以後的實驗室內容，請看 `筆記/期末網站_開發進度排程.md`
- **1-8　問老師繳交格式**：後端、`node_modules`、資料庫、`.env` 要不要交，最晚 **1/5** 前問到
- 繳交日期：**2027/1/12**
