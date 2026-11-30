# 進度儀表（#7）與 CSS 實驗室（#2）學習筆記

> 日期：2026/11/24 ～ 11/30
> 涵蓋：第一批 #7 首頁進度儀表、第二批 #2 CSS 實驗室（display 實驗）
> 位置：`index.html`（首頁、tab3）、`js/script.js`（約 624 行起）、`css/style.css`（約 348 行起、366 行起）

---

## 目錄

1. [#7 進度儀表](#一7-進度儀表)
2. [#2 CSS 實驗室](#二2-css-實驗室display)
3. [這次踩過的坑總表](#三這次踩過的坑總表)
4. [觀念小抄](#四觀念小抄)
5. [目前進度與下一步](#五目前進度與下一步)

---

## 一、#7 進度儀表

### 1-1 目標

首頁放兩條進度條（資管、前端），顯示「已上 N 堂」，寬度由 JS 依 `已完成 ÷ 總數` 算出，載入時從 0 慢慢長出來。

### 1-2 HTML：數字放在 `data-*`，不要寫死在 JS

```html
<div class="bar02-father">
    <div class="bar02-child" data-whole="18" data-completed="11">
        <span>嘉藥---資管實務專題</span>
        <span class="bar02-text"></span>
        <div class="outer">
            <div class="inner"></div>
        </div>
    </div>
    <!-- 第二條：結構照抄，改名稱和數字 -->
</div>
```

重點：
- 兩條結構一樣 → 用 **class**，不能用 id（id 同一頁不能重複）
- 數字存在 `data-whole`、`data-completed`，之後要換成後端資料只要改來源
- `.outer` 是灰色外框（代表 100%），`.inner` 是填色條（寬度由 JS 決定）

### 1-3 CSS

```css
.outer{
    background-color: gray;
    height: 20px;
    border-radius: 10px;
}
.inner{
    background-color: burlywood;
    height: 20px;
    border-radius: 10px;
    width: 0%;                         /* 起始 0，JS 再改 */
    transition: width 1s ease-out;     /* 寬度改變時用 1 秒慢慢變 */
}
.bar02-text{
    display: inline-block;             /* 重點：見坑 4 */
    border: outset;
    margin-left: 15px;
    padding: 5px;
}
```

### 1-4 JS：`.each()` 一條一條處理

```js
$(".bar02-child").each(function () {
  let completed = $(this).data("completed");   // 讀 data-completed
  let whole = $(this).data("whole");           // 讀 data-whole
  let percent = completed / whole * 100;       // 百分比
  let item = $(this);                          // 先存起來（見坑 6）
  setTimeout(function () {
    item.find(".inner").css("width", percent + "%");
  }, 150);
  $(this).find(".bar02-text").text("已上" + completed + "堂");
});
```

| 語法 | 意思 |
|---|---|
| `.each(function(){})` | 對選到的每個元素各跑一次函式 |
| `$(this)` | 這一輪處理到的那個元素 |
| `.data("名字")` | 讀 `data-名字`（不用加 `data-`，數字讀出來就是數字） |
| `.find(".inner")` | 只在 `$(this)` **裡面**找，兩條才不會互相影響 |
| `completed / whole * 100` | 算百分比，**要乘 100** 才能接 `%` |

### 1-5 為什麼要 `setTimeout` 才有動畫

`transition` 需要「**前後兩個值**」。瀏覽器流程：

1. 讀 HTML、CSS，**畫出第一個畫面**（`.inner` 是 `width: 0%`）
2. JS 把寬度改成 61%
3. 有變化 → transition 才動

JS 若在載入時**馬上**執行，瀏覽器第一次看到的就是 61%，沒有「變化」→ 沒動畫。
解法：用 `setTimeout` 延後 150 ms 再改寬度，讓 0% 先被畫出來。

---

## 二、#2 CSS 實驗室（display）

### 2-1 目標

在 tab3 放一個下拉選單，選 `block / flex / inline-block / none`，示範區的方塊即時改變，同時顯示：

1. 產生的 CSS 文字（`#demo-lab { display: flex; }`）
2. 該屬性的特性說明（清單 + 比較表格）

### 2-2 HTML 結構

```html
<div id="tab3" class="tab-content">
    <div class="css-lab">
        <select id="options">
            <option value="block">block</option>
            <option value="flex">flex</option>
            <option value="inline-block">inline-block</option>
            <option value="none">none</option>
        </select>
        <div id="demo-lab">
            <div class="excss">選手1號</div>
            <div class="excss">選手2號</div>
            <div class="excss">選手3號</div>
        </div>
        <pre><code id="css-code"></code></pre>
        <p id="introduce-lab"></p>
    </div>
</div>
```

- `option` 的 `value` 直接寫成 CSS 值，JS 讀 `.val()` 就能直接套用
- 顯示 CSS 文字和說明區要放在 `#demo-lab` **外面**，不然選 `none` 時連它們一起消失

### 2-3 JS 完整流程

```js
$("#options").on("change", function () {
  let value = $(this).val();                    // 讀選到的值
  $("#demo-lab").css("display", value);         // 外層容器跟著改

  if (value === "flex") {                       // 方塊：flex 時改成 block
    $(".excss").css("display", "block");
  } else {
    $(".excss").css("display", value);
  }

  $("#css-code").text(`#demo-lab { display: ${value}; }`);   // 樣板字串

  switch (value) {                              // 依選項換說明
    case "block":        /* $("#introduce-lab").html(`...`); */ break;
    case "flex":         /* ... */ break;
    case "inline-block": /* ... */ break;
    case "none":         /* ... */ break;
  }
});
$("#options").trigger("change");                // 載入時主動觸發一次
```

### 2-4 用到的新語法

| 語法 | 重點 |
|---|---|
| `.on("change", fn)` | 下拉選單用 `change`，不是 `click` |
| `.val()` | 讀**表單**的值（`.text()` 讀文字、`.data()` 讀 data-*） |
| `` `...${變數}...` `` | 樣板字串：反引號包住，`${}` 放變數，可換行 |
| `switch (變數) { case "值": ...; break; }` | `case` 後面是**字串要加引號**；每個 case 要 `break;` |
| `.trigger("change")` | 用程式主動觸發事件；**要放在 `.on()` 綁定之後、函式外面** |
| `===` | 嚴格比較（三個等號）；`=` 是賦值，不是比較 |

### 2-5 四種 display 的差別（說明區內容）

| | block | flex | inline-block | none |
|---|---|---|---|---|
| 排列 | 垂直，獨佔一行 | 水平（外層管子元素） | 水平，像文字一樣排 | 消失 |
| 空間不夠 | — | 預設縮小、不換行 | **整個方塊換行** | — |
| 寬高 | 有效 | 有效 | 有效 | 無意義 |
| 水平對齊 | 子元素 `margin: auto`（要有 width） | 容器 `justify-content` | 容器 `text-align` | — |
| 垂直對齊 | 容器 `align-content`（要有高度，新版瀏覽器） | 容器 `align-items` | 子元素 `vertical-align` | — |

重點：**對齊屬性寫在誰身上，三種都不一樣**。`vertical-align` 只相對「同一行」的其他元素，同行方塊一樣高就看不出效果。

### 2-6 三種「隱藏」方法比較（比較表格）

| | display: none | visibility: hidden | opacity: 0 |
|---|---|---|---|
| 看得見嗎 | ❌ | ❌ | ❌ |
| 佔位置嗎 | ❌ | ✅ | ✅ |
| 能被點擊嗎 | ❌ | ❌ | ✅ |
| 子元素能單獨再顯示嗎 | ❌ | ✅（子元素設 `visibility: visible`） | ❌ |
| 螢幕閱讀器讀得到嗎 | ❌ | ❌ | ✅ |
| JS 量得到寬高嗎 | ❌（量到 0） | ✅ | ✅ |

> 我自己的網站也在用：頁籤切換，沒被選到的 `.tab-content` 就是 `display: none`。
> jQuery 的 `.hide()`、`.show()`、`.toggle()`、`fadeOut()` 結束時，本質上也是在改 `display`。

### 2-7 表格框線 CSS

```css
#introduce-lab table, #introduce-lab th, #introduce-lab td{
    border: 2px solid black;     /* 三個選擇器都要寫，格子的線是格子自己的 */
}
#introduce-lab table{
    border-collapse: collapse;   /* 相鄰的雙線合併成一條 */
}
#introduce-lab th{
    padding: 5px;
    background-color: grey;
    color: white;
}
```

---

## 三、這次踩過的坑總表

| # | 症狀 | 原因 | 解法 |
|---|---|---|---|
| 1 | 填色條不見 | CSS 規則 `}` 後面多一個 `;`（`};`），下一條規則被吃掉 | `}` 後面不加分號 |
| 2 | `.css("border","outset","margin-left",…)` 只有 border 有效 | `.css()` 一次只吃一組「屬性, 值」 | 改用 `.css({…})` 物件，或寫進 CSS |
| 3 | `.addClass(".inner-text")` 沒反應 | `addClass` 參數**不加點**；且 CSS 根本沒有那個 class | `addClass("inner-text")`，或乾脆刪掉 |
| 4 | 字的框壓到下面的長條 | `<span>` 是 inline，padding/border 不會撐高行高 | 改 `display: inline-block` |
| 5 | 進度條沒有動畫，直接是滿的 | JS 在第一次繪製前就把寬度設好，沒有「變化」 | `setTimeout` 延後設寬度 |
| 6 | `setTimeout` 裡 `$(this)` 找不到東西 | 新的 function 裡 `this` 不再是原本那個元素 | 先 `let item = $(this)`，裡面改用 `item` |
| 7 | 一個 `const`/`let` 漏寫，變成隱性全域變數 | 少寫 `let` | 一律 `let` 宣告 |
| 8 | 選項改了完全沒反應 | `id="demo"` 在 HTML 裡**重複**（第 109 行已有一個） | id 全頁唯一；改名 `demo-lab`，**HTML、CSS、JS 三處一起改** |
| 9 | `$("options")` 找不到 | 選擇器少了 `#` | id 用 `#`、class 用 `.` |
| 10 | `.value` 讀到 `undefined` | `.value` 是原生 DOM 的寫法，jQuery 物件要用方法 | `.val()` |
| 11 | `.tigger` 報 `is not a function` | 方法名拼錯 | `.trigger` |
| 12 | `switch (value = block)` 報錯 | 括號裡不能放賦值或不存在的變數 | `switch (value)` |
| 13 | `case(flex):` 選到 flex 才報錯 | `case` 後面是字串卻沒加引號 → 被當成變數 | `case "flex":` |
| 14 | 說明區文字重複、顯示成上一個 | `case` 少了 `break;`，掉進下一個 case | 每個 case 結尾 `break;` |
| 15 | switch 寫在函式外面，讀不到 `value` | `let` 變數只活在宣告它的函式裡 | 把 switch 移進 `change` 函式內 |
| 16 | 載入時說明區是空的 | `change` 只在「選項改變」時觸發 | 綁定後面加 `.trigger("change")` |
| 17 | 巢狀清單縮排、距離亂掉 | `<ol>` 直接放在 `<ul>` 底下 / `</li>` 太早關 | `<ol>` 放在父層 `<li>` **裡面**，標籤後開先關 |
| 18 | `<code>` 的背景整行都有 | `<pre>` 是 block，背景撐滿整行 | 一行短程式碼用 `<code>`，多行才 `<pre><code>` |
| 19 | `&nbsp;` 區域有黑底 | 空白放在 `<code>` 裡面，被 code 的背景染黑 | 空白放在兩個 `<code>` **之間** |
| 20 | `style` 寫成 `style:'color:red'` / `padding-left= 4px` | 屬性名後用 `=`，CSS 屬性後用 `:`，兩個弄反 | `style='color: red;'` |
| 21 | 選 inline-block，方塊還是往下疊 | `display` 設在外層，方塊自己是 `display: flex`（block 等級） | 讓 `.excss` 也吃到同一個 display |
| 22 | 選 flex，方塊文字貼左邊 | 方塊也變 flex 容器，`text-align` 對它沒用 | `if (value === "flex")` 時方塊改 `block` |
| 23 | 表格標題列的框線是白的 | `border: 2px solid` 沒寫顏色，用文字顏色（th 是白字） | 明確寫顏色：`2px solid black` |
| 24 | `border-collapse: 2px` 無效 | 它的值是關鍵字，不是數字 | `border-collapse: collapse` |
| 25 | 表格格子的 `margin` 沒作用 | 表格格子的 margin 會被忽略 | 用 `padding` |

---

## 四、觀念小抄

### 4-1 id 與 class

- **id**：全頁唯一。重複不會報錯，但 `$("#xxx")` 只會抓到**第一個** → 症狀是「程式沒錯卻沒反應」
- **class**：可重複，多個元素共用
- 改 id 名稱，**HTML、CSS、JS 三個地方要一起改**；改之前先全專案搜尋（Ctrl + Shift + F）

### 4-2 jQuery 讀值方法

| 要讀什麼 | 用什麼 |
|---|---|
| 文字內容 | `.text()` |
| `data-*` 屬性 | `.data("名字")` |
| 表單（input、select）的值 | `.val()` |
| 寫入樣式 | `.css("屬性", 值)` 或 `.css({屬性: 值})` |

### 4-3 `this` 與 `function` 的範圍

- 事件函式、`.each()` 函式裡的 `$(this)` = 觸發的那個元素
- **新的 `function(){}` 會有自己的 `this`**（例如 `setTimeout` 裡），要用前先存成變數
- `let` 宣告的變數只活在宣告它的 `{ }` 裡

### 4-4 事件綁定順序

`.trigger()` 要在 `.on()` **之後**，不然事件還沒綁上去，等於對空氣喊話；也不要放在事件函式裡面（會無限遞迴）。

### 4-5 HTML 巢狀規則

1. `<ul>`、`<ol>` 的**直接子元素只能是 `<li>`**
2. 子清單放在**父層 `<li>` 裡面**
3. 標籤「後開先關」：`</ol>` 先、`</li>` 後
4. 縮排是檢查工具：每個 `</xxx>` 要跟對應的 `<xxx>` 在同一欄

### 4-6 `border` 沒寫顏色的陷阱

`border: 2px solid;` 沒寫顏色 → 用該元素的**文字顏色**（`currentcolor`）。文字是白色，框線就是白色。**一律把三個值寫滿**。

### 4-7 除錯順序（遇到「沒反應」）

1. **F12 → Console** 看有沒有紅字
   - `xxx is not defined` → 用到沒宣告的變數，或字串忘了加引號
   - `xxx is not a function` → 方法名拼錯，或那個方法不存在
2. **存檔了嗎？Ctrl + F5 強制重新整理**（瀏覽器常用舊的 JS、CSS）
3. 這個 **id 全頁唯一嗎？**
4. 選擇器有沒有 `#`、`.`？
5. F12 → **Elements** 看實際產生的 HTML 長什麼樣子

---

## 五、目前進度與下一步

| 項目 | 狀態 |
|---|---|
| 第一批 #9 程式碼複製鈕 | ✅ |
| 第一批 #12 回頂部＋閱讀進度線 | ✅ |
| 第一批 #7 進度儀表 | ✅ |
| 第二批 #2 CSS 實驗室（display 最小版本） | ✅ |
| 第二批 #1 期中錯題互動測驗 | ⏳ |
| 第二批 #5 git 狀態模擬器 | ⏳ |

### #2 還可以擴充（自選）

- 第二個屬性（`justify-content`、`position`、`box-sizing`…）
- 用 **radio** 選值、用 **數字輸入框 + `Number()`** 調 `gap` 或寬度
- 補 `inline-flex`（外面像 inline-block、裡面像 flex）
- 小修：`td` 加 `padding`、表格「佔位子嗎?」改「佔位置嗎?」

### 進度變動時提醒

專案根目錄的 `已完成內容.md`、`待製作功能.md` 要更新：把 #9、#12、#7、#2 標成完成。
