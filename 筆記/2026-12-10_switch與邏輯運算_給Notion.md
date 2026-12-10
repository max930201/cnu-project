# 2026-12-10 實驗室 2-6：switch 星期幾與 `||`／`??` 的差別

<callout icon="💡" color="blue_bg">
	**一句話總結**：在「實驗室」頁籤最下面新增**兩張並排的卡片**：**星期幾**（輸入 1～7，用 `switch` 顯示星期幾）和 **`||` 與 `??` 的差別**（兩顆按鈕，分別顯示 `0 || 100` 得 `100`、`0 ?? 100` 得 `0`）。
	重點觀念：**什麼時候 `0` 是有效值**。這是口頭報告的亮點。
	這份筆記寫給「剛開始學網頁」的人，也是我自己日後複習用。
</callout>

<table_of_contents/>

---

## 一、這個功能做了什麼

<callout icon="📅" color="yellow_bg">
	**生活例子**：`switch` 像電梯的樓層按鈕，按 1 到 1 樓、按 2 到 2 樓，每個數字對應一個固定結果。`||` 與 `??` 像「如果沒帶雨傘就借一把」，差別在於**帶了一把「空傘」（值是 0）算不算沒帶**。
</callout>

### 星期幾卡片（`switch`）

| 輸入 | 顯示 |
|---|---|
| `1` | 星期一 |
| `7` | 星期日 |
| `0`、`8` | 查無 |
| `3.5` | 查無（不是整數，沒有任何一個 `case` 符合） |
| 空白 | 查無（`Number("")` 是 `0`） |

### `||` 與 `??` 卡片

| 按鈕 | 結果 | 下面一行說明 |
|---|---|---|
| `0 \|\| 100` | 100 | `\|\|` 把 0、空字串、false 都當成「沒有值」 |
| `0 ?? 100` | 0 | `??` 只有左邊是 null／undefined 才換成右邊 |

**排版**：沿用 2-5 的 `lab-row`，寬螢幕並排、窄螢幕直排，所以**這次不用寫新的 CSS**。

---

## 二、改在哪些檔案、改了什麼

| 檔案 | 改了什麼 | 目的 |
|---|---|---|
| `index.html` | 在 `#tab6` 最下面新增一個 `lab-row`，放兩張 `lab-card`；結果下面多一個 `<p id="logic-note">` | 放輸入框、按鈕、顯示結果的位置 |
| `js/script.js` | 新增三段事件：`#day-btn`（switch）、`#or-btn`、`#nullish-btn` | 讀輸入、判斷、把結果寫到畫面 |
| `css/style.css` | **沒改** | 直接沿用 2-5 的 `.lab-row` 與手機版規則 |

```
HTML ：兩張卡片的骨架（輸入框、按鈕、空的結果位置）
JS   ：按下按鈕後，switch 比對或執行 ||／??，把結果寫到畫面
CSS  ：沿用 2-5，不用改
```

---

## 三、完整程式碼

<details>
<summary>index.html：新增的兩張卡片</summary>

```html
<div class="lab-row">
    <div class="lab-card">
        <h2>星期幾（switch）</h2>
        <input type="number" id="day-input" placeholder="輸入 1～7">
        <button type="button" id="day-btn">查詢</button>
        <p id="day-result"></p>
    </div>
    <div class="lab-card">
        <h2>|| 與 ?? 的差別</h2>
        <div style="display: flex; margin: 10px;">
            <button type="button" id="or-btn" style="margin: 10px;">0 || 100</button>
            <button type="button" id="nullish-btn" style="margin: 10px;">0 ?? 100</button>
        </div>
        <p id="logic-result"></p>
        <p id="logic-note"></p>
    </div>
</div>
```

**白話說明：**
- `lab-row`、`lab-card`：2-5 就寫好的外觀，這次直接沿用
- 兩個 `<p>` 一個放結果、一個放說明，所以會**自動分成兩行**
- 每個 `id` 都不同，JS 才找得到
</details>

<details>
<summary>js/script.js：switch 星期幾</summary>

```js
// 2-6 switch：星期幾
$("#day-btn").on("click", function () {
    let day = Number($("#day-input").val());
    let text;

    switch (day) {
        case 1:
            text = "星期一";
            break;
        case 2:
            text = "星期二";
            break;
        case 3:
            text = "星期三";
            break;
        case 4:
            text = "星期四";
            break;
        case 5:
            text = "星期五";
            break;
        case 6:
            text = "星期六";
            break;
        case 7:
            text = "星期日";
            break;
        default:
            text = "查無";
    }

    $("#day-result").text(text);
});
```

**逐行白話：**
- `Number(...)`：輸入框拿到的是**字串**，要轉成數字，`switch` 才比得對
- `let text;`：先準備一個空的變數，等 `switch` 決定要放什麼
- `switch (day)`：拿 `day` 去跟下面每個 `case` 比
- `case 1:`：如果 `day` 剛好等於 `1`，就執行底下的程式
- `break;`：做完就跳出 `switch`，不然會繼續往下跑
- `default:`：以上都不符合時才走這裡（像 `if` 最後的 `else`）
- 最後一個 `default` 後面不用 `break`，因為它已經是最後一個了
</details>

<details>
<summary>js/script.js：|| 與 ?? 的差別</summary>

```js
// 2-6 || 與 ?? 的差別
$("#or-btn").on("click", function () {
    let result = 0 || 100;
    $("#logic-result").text("0 || 100 的結果是 " + result);
    $("#logic-note").text("|| 把 0、空字串、false 都當成「沒有值」");
});

$("#nullish-btn").on("click", function () {
    let result = 0 ?? 100;
    $("#logic-result").text("0 ?? 100 的結果是 " + result);
    $("#logic-note").text("?? 只有左邊是 null／undefined 才換成右邊");
});
```

**逐行白話：**
- `0 || 100`：左邊 `0` 被當成「沒有值」，所以拿右邊的 `100`
- `0 ?? 100`：左邊 `0` 不是 `null`／`undefined`，是有效值，所以保留 `0`
- `#logic-result` 放結果，`#logic-note` 放說明，兩個 `<p>` 讓文字分成兩行
- 兩顆按鈕都會**覆蓋**上一次的說明，不會殘留
</details>

---

## 四、需要知道的觀念

### 1. `switch` 用「嚴格相等」比對

`switch` 比的是 `===`，所以字串 `"1"` **不等於** 數字 `1`。輸入框的值是字串，一定要先 `Number()`。

### 2. 每個 `case` 都要 `break`

漏掉 `break`，程式會**繼續往下執行**下一個 `case`（叫做「穿透」）。

| 有 `break` | 沒有 `break` |
|---|---|
| 符合就做完跳出 | 符合後連下面的 `case` 一起做 |

### 3. `||` 與 `??` 的差別（口頭報告重點）

| 左邊的值 | `左 \|\| 100` | `左 ?? 100` |
|---|---|---|
| `0` | 100 | **0** |
| `""`（空字串） | 100 | **""** |
| `false` | 100 | **false** |
| `null` | 100 | 100 |
| `undefined` | 100 | 100 |
| `5` | 5 | 5 |

<callout icon="🎯" color="green_bg">
	**什麼時候 0 是有效值？** 成績考 0 分、庫存剩 0 件、購物車數量 0。這些 `0` 是**真的資料**，不是「沒填」。這時預設值要用 `??`，用 `||` 會把真的 0 蓋掉。
</callout>

### 4. `.text()` 不會解析 HTML

用 `.text("&nbsp;")` 會**原樣印出** `&nbsp;` 這幾個字。要換行，最簡單的方式是多放一個 `<p>`；要解析 HTML 才用 `.html()`，但內容混入使用者輸入時有風險，不要用。

---

## 五、我踩到的坑

<details>
<summary>點開看：2-6 踩到的所有坑</summary>

| # | 坑 | 原因 | 解法 |
|---|---|---|---|
| 1 | 不知道 `switch` 的「其他情況」怎麼寫 | 想成 `else`、`other` | 正確是 `default:` |
| 2 | 想用 `&nbsp;` 讓畫面有空格，結果畫面上印出 `&nbsp;` 這幾個字 | `.text()` 把內容當純文字 | 改成多放一個 `<p>` 分成兩行 |
| 3 | `"1"` 比不到 `case 1` | 輸入框的值是字串，`switch` 是嚴格相等 | 先用 `Number()` 轉成數字 |
| 4 | 容易漏 `break` | 沒有 `break` 會穿透到下一個 `case` | 每個 `case` 結尾都寫 `break` |

</details>

---

## 六、注意事項總整理

- `switch` 比的是 `===`，字串和數字不同，先 `Number()`
- 每個 `case` 要 `break`，`default` 放最後
- `Number("")` 是 `0`，所以空白輸入會落到「查無」，剛好合理
- `||` 把 `0`、`""`、`false` 都當「沒有值」，`??` 只認 `null`、`undefined`
- 預設值遇到 `0` 是合法資料時，用 `??`
- `.text()` 不解析 HTML；要分行就多放一個元素
- 改 JS 後要 Ctrl+F5

---

## 七、驗收清單

<details>
<summary>2-6 星期幾（已通過）</summary>

- [x] `1` → 星期一
- [x] `7` → 星期日
- [x] `0`、`8` → 查無
- [x] `3.5` → 查無
- [x] 空白 → 查無
- [x] 窄螢幕（375px）和深色模式正常
- [x] Console 沒有自己程式產生的紅字
</details>

<details>
<summary>2-6 || 與 ??（已通過）</summary>

- [x] 按 `0 || 100` → 結果 `100`，下面一行說明
- [x] 按 `0 ?? 100` → 結果 `0`，說明換成 `??` 的
- [x] 說明會跟著切換，不會殘留上一顆的內容
- [x] 兩張卡片寬螢幕並排、窄螢幕直排，按鈕沒擠出卡片
- [x] 深色模式看得清楚
</details>

---

## 八、接下來

- **2-7** 請看 `筆記/期末網站_開發進度排程.md`
- **1-8　問老師繳交格式**：後端、`node_modules`、資料庫、`.env` 要不要交，最晚 **1/5** 前問到
- 繳交日期：**2027/1/12**
