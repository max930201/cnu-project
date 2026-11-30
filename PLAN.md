# 期末網站功能擴充計畫（給 Claude Code 使用）

> 專案：李瑞勳 115-1 資管實務專題 — 期末網站（個人學習作品集）
> 技術：純 HTML / CSS / jQuery 4.0.0（`js/jquery-4.0.0.min.js`），用 Live Server（`127.0.0.1:5500`）預覽
> 檔案：`index.html`、`css/style.css`、`js/script.js`、`images/`
> 語言：回覆與程式碼註解一律使用**繁體中文**

---

## 0. 給 Claude Code 的工作規則

1. **一次只做一個階段（見第 5 節）**，做完讓使用者確認再進下一階段。
2. 使用者是學生，正在學前端。**只用他已學過的技巧**（見第 6 節），程式碼要簡單、好讀，加繁體中文註解說明「這行在做什麼」。
3. 沿用現有格式：每個範例是一張 `.btn_hover` 卡片（標題 → html → css → js → 成果）。
4. 不要大幅重構現有程式碼，也不要刪除使用者的既有內容。要刪或改動既有內容前先問。
5. 每個階段做完要自我檢查：開啟頁面確認 console 無錯誤、每個新按鈕都實際點過。
6. 頁面載入時 `script.js` 會跳 `prompt()` 問姓名，測試時請先輸入名字。
7. 第 7 節的「待確認事項」尚未有答案，**不要自行假設**，需要時請問使用者。

---

## 1. 現況結構（2026-11-23 讀取原始碼）

```
header（目前不會跟著捲動）：logo(#home) + 4 個頁籤按鈕(.tab-btn，data-tab="tab1~tab4")
├─ #tab1  期中練習：7 個日期 accordion（9/22、9/29、10/06、10/13、10/20、10/27、11/3）
│          每個 accordion 內是 .dom01（grid）→ 多張 .btn_hover 卡片
├─ #tab2  git、github：教學清單(ul.ulcss > ol) + 狀態表格 + 截圖(.git-add-code)
├─ #tab3  只有一行 placeholder「這裡是頁籤 3 的內容」
└─ #tab4  只有一行 placeholder「這裡是頁籤 4 的內容」
#backToTop：全頁共用的返回頂部按鈕
#tab1 開頭：#openModal 說明燈箱、#showmessage 迎賓標題（由 prompt 取得姓名）
```

### 現有卡片的標準格式（新增範例請照這個）

```html
<div class="btn_hover">
    <p class="code_title">範例標題</p>
    <p class="type">html</p>
    <pre><code id="html_contentNN" class="content"></code></pre>
    <p class="type">css</p>
    <pre><code id="css_contentNN" class="content"></code></pre>
    <p class="type">js</p>
    <pre><code id="js_contentNN" class="content"></code></pre>
    <p class="type">成果⬇️⬇️</p>
    <!-- 這裡放真正會運作的成果 -->
</div>
```

`script.js` 目前用 `$('#html_contentNN').text(\`...\`)` 把程式碼字串填進 `<code>`，下面再寫一份真正執行的程式碼。

### 已使用的 ID / 編號（新增時避免衝突）

- `html_content` ~ `html_content16`（及對應的 `css_content`、`js_content`）；**下一個可用編號：17**
- 按鈕：`btn1`、`btn08` ~ `btn13`、`btncc`、`myBtn`、`myBtn02`、`openModal`、`openModal11`、`openModal12`
- 燈箱：`myModal`、`myModal03`、`myModal04`
- 頁籤內容：`tab1`~`tab4`、`tab10`~`tab40`
- 其他：`userInput`、`charCount`、`news`、`showmessage`、`currentTime`

---

## 2. 讀程式碼發現的問題

1. **全域 CSS 沒限定範圍**：`li`（25px、Iansui 字型）、`a`（凸起邊框 + 波浪底線）、`code`（黑底白字 20px）、`table / th / td`（burlywood / peru 底色）、`pre` 都套用到整站。新頁籤的清單、連結、表格會被誤套，**新增功能前要先把這些限定在 `#tab2` 或 `.ulcss` 底下**。
2. **範例要寫兩份**（顯示用字串 + 真正執行），容易不同步。例如 10/20 的 accordion 卡片，顯示的程式碼用 `.accordion-title`，實際用的是 `accordion-title02`。
3. **`index.html` 第 380 行附近**：有一個多餘的 `</li>` 夾在 `<table>` 裡面；整份 git 教學包在不需要的 `<form>` 裡。
4. **迎賓輸入只擋空字串**：`while (username === "")`，輸入純空白會通過。可用 `trim()` 補強（11/08 筆記教過），並注意 `null`（按取消）要先排除再呼叫 `trim()`。
5. **`script.js` 最底下有一行被註解掉的複製按鈕**：`//$('pre').append('<button class="copy-btn">複製程式碼</button>')`，表示使用者原本就想做。
6. **10/13「隱藏文章」範例（`#news`）內容是特定候選人的選舉新聞**，期末作品要交出去，建議換成中性文字（待使用者確認，見第 7 節）。
7. 頁籤 3、4 的標題還是「頁籤 3」「頁籤 4」。

---

## 3. 放置原則

| 頁籤 | 角色 | 規則 |
|---|---|---|
| 頁籤1 期中練習 | 資管實務專題（jQuery）依日期紀錄 | 維持不動；老師之後教的新 jQuery 內容，接在最後加新的日期 accordion |
| 頁籤2 git、github | git 教學 | 只做強化（目錄、名詞解釋、影片、複製按鈕） |
| 頁籤3 → 改名「前端練習」 | fronted 前端課程（HTML/CSS/JS 基礎） | 依課程順序分 5 個 accordion，沿用頁籤1 的 accordion + 卡片格式 |
| 頁籤4 → 改名「學習歷程」 | 把兩門課串起來的作品集門面 | 照片牆、燈箱、時間軸、自我介紹 |

**頁籤3 的 5 個 accordion（依課程順序）**

1. HTML 與表單（09/20、11/08）
2. CSS 版面（09/28）
3. CSS 選擇器（10/09）
4. JS 判斷與字串（10/20、11/08）
5. JS 函式與事件（11/18）

---

## 4. 功能規格

> 「來源」是使用者 Notion 筆記的日期，寫程式時請對照該單元學到的觀念，不要超出範圍。

### 階段 0 用：打底

| 項目 | 規格 |
|---|---|
| header 固定 | `header { position: sticky; top: 0; z-index: 100; }`（來源：09/28 position） |
| 頁籤改名 | `data-tab="tab3"` 的按鈕改「前端練習」，`tab4` 改「學習歷程」 |
| 限定全域樣式 | 把 `li`、`a`、`code`、`table`、`th`、`td`、`blockquote` 的規則限定在 `#tab2` 底下，確認頁籤1 的外觀沒變、頁籤2 外觀不變 |
| 修 HTML | 移除 `<table>` 內多餘的 `</li>`；評估是否移除包住 git 教學的 `<form>`（改動前先確認畫面不變） |
| `showCode()` 函式 | 用帶參數的函式取代重複的字串，例如 `showCode("16", html, css, js)` 一次填入 html/css/js 三個 `<code>`（來源：11/18 帶參數函式）。**先只用在新增的範例，不改舊的** |
| 迎賓補強 | `trim()` 防純空白；`null` 先排除再 `trim()`（來源：11/08 prompt + while） |

### 階段 1：頁籤4 學習歷程

| 功能 | 規格 | 來源 / 技巧 |
|---|---|---|
| 照片牆 | `display: grid; grid-template-columns: repeat(3, 1fr); gap`；圖片 `object-fit: cover`、圓角、`box-shadow`；`:hover` 放大 | 09/28、11/18 grid/flex、CSS 陰影 |
| 燈箱 | 點照片開啟大圖，沿用 10/27 的 `.modal` 寫法並加「上一張 / 下一張」，點遮罩或 × 關閉 | 10/27 jQuery 燈箱 |
| 學習時間軸 | 依日期（9/15 → 11/18）每週一句「學到什麼、卡在哪」，列表 `<ul>`；可搭配 `<dl><dt><dd>` | 09/13 列表、09/28 dl |
| 自我介紹 | 大頭貼 `float: left` 文繞圖，父層 `overflow: hidden` 防高度塌陷 | 09/26、09/28 float |

照片放進專案 `images/`（現有 `pic01`~`pic10`，新圖請接續編號）。**照片來源待確認（第 7 節）。**

### 階段 2：頁籤3 ⑤ JS 函式與事件（11/18）

| 功能 | 規格 |
|---|---|
| 函式計算器 | 兩個輸入框 + 「計算」按鈕；`function add(x, y){ return x + y }`；輸入值用 `Number()` 轉型（`.value` 一定是字串）；顯示在 `<p>` |
| Email 格式檢查 | 輸入框，`email.includes("@") ? "email格式正確" : "email格式錯誤"` |
| 事件三種寫法對照 | 三顆按鈕：HTML `onclick="main()"`、`元素.onclick = function(){}`、`addEventListener`；旁邊文字說明差異（第二種只能綁一個函式，再綁會覆蓋） |
| 純 JS 切換 A/B | 先做 `style.display = 'block' / 'none'` 版，再做 `classList.add / remove("active")` 版；與頁籤1 的 jQuery 切換頁籤（10/27）並列對照。初始只顯示 A（CSS 加 `.divb { display: none; }`），flex 左右分欄 + `flex: 1` |

### 階段 3：頁籤3 ④ JS 判斷與字串（10/20、11/08）

| 功能 | 規格 |
|---|---|
| 成績 / BMI 計算器 | `Number()` 轉型；`Math.round / floor / ceil`；三元運算式顯示「及格 / 不及格」（或 BMI 分級） |
| switch 星期查詢 | 輸入 1~7，`Number()` 轉數字，`switch` 顯示星期；`case 6`、`case 7` 共用顯示「週末」；`default` 顯示「請輸入正確的數字」 |
| 字串工具箱 | 一個輸入框 + 多顆按鈕：`trim`、`toUpperCase`、`replaceAll`、`slice`、`indexOf`（找不到是 -1，用 `!== -1` 判斷）；結果即時顯示。可延伸 11/3 的字數計算器概念 |

### 階段 4：頁籤3 ① 表單 + ③ 選擇器

| 功能 | 規格 |
|---|---|
| 註冊 / 問卷表單 | `text / email / number / tel / password / color / date / time`；`<select>` 下拉；radio（要同 `name` 才互斥）與 checkbox；搭配 jQuery 做必填驗證 |
| 單選複選結果 | 按鈕後用 `.checked` + `if / else if` 判斷哪個 radio 被選，用 `textContent` 顯示 |
| 選擇器實驗室 | 後代 `.main p`、相鄰 `h2 + p`、通用同胞 `h2 ~ p`、`:first-child`、`:last-child`、`:nth-child(2)`；用按鈕切換 class 顯示「選中了誰」 |
| 背景圖對照 | `background-size: cover` 與 `contain` 並排；說明 cover 會裁切、contain 可能留白 |

### 階段 5：頁籤3 ② CSS 版面（09/28）

| 功能 | 規格 |
|---|---|
| 文繞圖 | `float: left / right` + `margin`；父層 `overflow: hidden` |
| overflow 三種並排 | 三個 100×100 小框裝同一段長文：`hidden`、`scroll`、`auto`；橫向捲動要加 `white-space: nowrap` |
| display 隱藏比較 | 對同一方塊放三顆按鈕：`display: none`、`visibility: hidden`、`opacity: 0`；說明佔不佔空間、能不能點；可對照頁籤1 的 jQuery `hide` / `fadeOut` |
| flex 左右分欄 | 父層 `display: flex`，子層 `flex: 1` 平分，`min-height` 讓空容器看得到 |

### 階段 6：頁籤2 git 頁強化

| 功能 | 規格 |
|---|---|
| 頁首目錄 | `<a href="#id">` 錨點跳轉到各步驟（目標元素設 `id`，`#` 只放在連結端）；可搭配 jQuery 平滑捲動 `animate({ scrollTop })` |
| 名詞解釋 | `<dl><dt><dd>`：repository、commit、staged、branch 等；可搭配 `slideToggle` |
| iframe 影片 | `<iframe>` 嵌入現有的 YouTube 教學連結（`FKXRiAiQFiY`），不取代原本圖片連結（要取代先問） |
| 複製程式碼按鈕 | 啟用 `script.js` 底部註解的想法：每個 `<pre>` 加按鈕，用 `navigator.clipboard.writeText()`，複製後按鈕文字短暫變「已複製」。頁籤1、3 的程式碼區也要生效 |

### 階段 7：收尾

- 手機版：header 四顆按鈕不爆版、照片牆三欄在小螢幕改一欄（`@media (max-width: 600px)`）
- console 無錯誤、每個按鈕實際點過
- 依使用者決定處理新聞範例
- 確認所有圖片路徑與檔名（含中文檔名、大小寫）正確

---

## 5. 進度規劃

| 階段 | 內容 | 位置 | 預估 |
|---|---|---|---|
| 0 打底 | sticky header、頁籤改名、限定全域 CSS、修 HTML、`showCode()`、迎賓 `trim()` | 全站 | 1 小時 |
| 1 學習歷程 | 照片牆、燈箱（上/下一張）、時間軸、自我介紹 | 頁籤4 | 3 小時 |
| 2 函式與事件 | 函式計算器、Email 檢查、事件三種寫法、純 JS 切換 | 頁籤3 第 5 個 accordion | 2 小時 |
| 3 判斷與字串 | 成績/BMI、switch、字串工具箱 | 頁籤3 第 4 個 accordion | 2 小時 |
| 4 表單與選擇器 | 表單、單選複選、選擇器實驗室、cover/contain | 頁籤3 第 1、3 個 accordion | 2.5 小時 |
| 5 CSS 版面 | float、overflow、display、flex | 頁籤3 第 2 個 accordion | 2 小時 |
| 6 git 頁強化 | 目錄、dl、iframe、複製按鈕 | 頁籤2 | 1.5 小時 |
| 7 收尾 | 手機版、console、內容檢查 | 全站 | 1.5 小時 |

總計約 15.5 小時（粗估）。

**最小可交付版本**：階段 0 + 1 + 7（約 5.5 小時）；再加階段 2（約 7.5 小時）。時間不夠時做到這裡即可交件。

**順序理由**
- 階段 0 先做：後面每一步都依賴它，且先清掉全域樣式，新功能才不會繼承錯的樣式。
- 階段 1 排第二：使用者決定期末網站是「個人學習作品集」，頁籤4 是門面；用的幾乎都是 jQuery，符合老師唯一的硬性要求。
- 階段 2 接著做：11/18 的筆記最新，學習記憶最熱。
- 階段 5 放後面：偏視覺示範、最容易遇到排版 CSS 衝突，要等階段 0 完成後才安全。

---

## 6. 使用者已學過的技巧（可用範圍）

**HTML**：標籤、表格、列表、連結與錨點、圖片、`form / input / select / radio / checkbox`、`iframe`、`div`、`dl / dt / dd`

**CSS**：class / id / 標籤選擇器、選擇器權重、後代 / 相鄰 / 通用同胞選擇器、`:first-child / :last-child / :nth-child`、`:hover`、盒模型與 `box-sizing: border-box`、`margin / padding`、`border`、`border-radius`、`box-shadow / text-shadow`、`float`、`overflow`、`display`（block / inline-block / none / flex / grid）、`position`（static / relative / absolute / fixed / sticky）、`flex` 屬性、背景圖（`repeat / position / size`）、`list-style`、`opacity / visibility`

**JavaScript**：`getElementById / querySelector(All)`、`textContent / innerHTML / style`、`var / let / const`、運算子、模板字串、`prompt / alert`、事件（`onclick`、`addEventListener`）、`Number()`、`Math` 系列、`if / else if / else`、三元運算式、`== / ===`、`switch`、字串方法（`charAt / indexOf / lastIndexOf / trim / toUpperCase / toLowerCase / repeat / startsWith / endsWith / replace / replaceAll / slice / includes`）、邏輯運算子（`&& || ! ??`）、`while / do...while`、函式（具名、參數、回傳值、函式提升、箭頭函式）

**jQuery**：`$()` 選取、`.text() / .html() / .css()`、`.on('click')`、`mouseenter / mouseleave`、`fadeIn / fadeOut`、`toggle`、`slideToggle`、`addClass / removeClass / toggleClass / hasClass`、`.data()`、`.next()`、`.val()`、`.animate({ scrollTop })`、`$(window).on('scroll')`

**尚未學**（不要使用，除非使用者要求）：陣列迴圈（`for / forEach / map`）、物件、`fetch / AJAX`、`localStorage`、`async / await`、框架

---

## 7. 待確認事項（尚未決定，請詢問使用者，不要自行假設）

1. **繳交日期與每天可用時間**：決定要做到哪個階段。
2. **照片來源**：是否使用桌面「期中照片」資料夾？若使用，要複製進專案 `images/`，並避免拍到其他人的臉，或先取得同意。
3. **10/13 的新聞範例（`#news`）**：是否換成中性文字？
4. **是否需要部署**（例如 Netlify）或只交檔案？

---

## 8. 參考資料

- 使用者的 Notion 前端課程筆記：課程管理 → 課程資料庫 → `fronted前端網頁開發`
  - 彙整頁：「前端網頁開發｜七單元筆記整理」（涵蓋 09/13 ~ 11/08）
  - 最新單元：`2026/11/18`（第 8 單元：函式、三元運算式、事件三種寫法、切換 A/B）
- 使用者的 jQuery 課程：嘉藥—資管實務專題；期末網站要求：**必須包含 jQuery 功能**，其餘風格與技術不限。
