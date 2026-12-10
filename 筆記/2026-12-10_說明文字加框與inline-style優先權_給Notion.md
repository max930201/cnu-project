# 2026-12-10 2-6 補充：說明文字加邊框，與 inline style 蓋掉 CSS 的坑

<callout icon="💡" color="blue_bg">
	**一句話總結**：想讓「`||` 與 `??`」卡片下面那行說明文字有**邊框**、框內**不要太擠**。結果在 CSS 寫的 `padding` 和邊框顏色完全沒效果，原因是 HTML 的標籤上有一段 **inline `style`**，**優先權比 CSS 檔高**，把 CSS 蓋掉了。
	這份筆記寫給「剛開始學網頁」的人，也是我自己日後複習用。
</callout>

<table_of_contents/>

---

## 一、這個功能做了什麼

<callout icon="🖼️" color="yellow_bg">
	**生活例子**：像便利貼外面畫一個框。框跟字之間要留一點空白，字才不會貼著框。這個空白就是 `padding`（內距）。
</callout>

| 項目 | 之前 | 之後 |
|---|---|---|
| 說明文字 | 黑色粗框、框內只有 2px，文字貼著邊 | 淺色細框、左右各 16px、上下各 8px，不擠 |
| 還沒按按鈕時 | 空的框也會顯示 | 完全看不到框 |
| 深色模式 | 黑框看不見 | 用 CSS 變數，兩種模式都看得見 |

---

## 二、改在哪些檔案、改了什麼

| 檔案 | 改了什麼 | 目的 |
|---|---|---|
| `index.html` | 把 `<p id="logic-note">` 上的整段 `style="..."` **刪掉** | 讓 CSS 檔的規則能生效 |
| `css/style.css` | 新增 `#logic-note` 規則和 `#logic-note:empty` 規則 | 加邊框、留內距、空的時候隱藏 |
| `js/script.js` | **沒改** | `.text()` 照舊把說明塞進去 |

```
HTML ：只留 id，不寫任何樣式
CSS  ：所有外觀都寫在這裡
JS   ：只負責塞文字
```

---

## 三、完整程式碼

<details>
<summary>index.html：修改前後</summary>

**修改前（有問題）：**
```html
<p id="logic-note" style="display:inline-block;font-style: italic; padding: 2px; border: 2px solid black;"></p>
```

**修改後：**
```html
<p id="logic-note"></p>
```

**白話說明：**
- 樣式全部搬去 `style.css`，HTML 只留 `id`
- 這樣之後要改外觀，只要找 CSS 一個地方
</details>

<details>
<summary>css/style.css：新增的兩條規則</summary>

```css
#logic-note {
    display: inline-block;
    font-style: italic;
    border: 1px solid var(--card-border);
    padding: 8px 16px;
    border-radius: 6px;
}

#logic-note:empty {
    display: none;
}
```

**逐行白話：**
- `#logic-note`：選到 `id="logic-note"` 那個 `<p>`
- `display: inline-block`：框只貼著文字的寬度，不會撐滿整行
- `font-style: italic`：斜體
- `border: 1px solid var(--card-border)`：1px 實線邊框，顏色用專案本來就有的變數 `--card-border`，`:root` 和 `.dark` 都已經定義，所以深色模式也看得到
- `padding: 8px 16px`：框和文字之間的距離。**第一個數字是上下，第二個是左右**
- `border-radius: 6px`：四個角微圓
- `#logic-note:empty`：**當元素裡面什麼都沒有時**
- `display: none`：整個藏起來，所以還沒按按鈕時不會有一個空框
</details>

---

## 四、需要知道的觀念

### 1. inline `style` 的優先權比 CSS 檔高

同一個元素被多條規則設定同一個屬性時，瀏覽器依優先權決定誰贏：

| 寫法 | 優先權 |
|---|---|
| `<p style="...">`（inline） | **最高** |
| `#id { }` | 高 |
| `.class { }` | 中 |
| `p { }`（標籤） | 低 |

所以 HTML 標籤上只要有 `style="padding: 2px"`，CSS 檔寫 `padding: 8px 16px` 就會**被無聲蓋掉，也不會報錯**。

<callout icon="🔍" color="green_bg">
	**怎麼抓出這種問題**：CSS 明明寫了卻沒效果時，先到 `index.html` 搜尋那個元素的 `id`，看標籤上有沒有 `style="..."`。也可以在瀏覽器按 F12，看 Styles 面板，被蓋掉的規則會被畫上刪除線。
</callout>

### 2. `padding` 和 `margin` 的差別

| 屬性 | 位置 | 說明 |
|---|---|---|
| `padding` | **邊框裡面** | 框和文字的距離，「不要太擠」要調這個 |
| `margin` | 邊框外面 | 這個框和別的東西的距離 |

### 3. `padding` 的簡寫

| 寫法 | 意思 |
|---|---|
| `padding: 8px` | 四邊都 8px |
| `padding: 8px 16px` | 上下 8px、左右 16px |
| `padding: 1px 2px 3px 4px` | 上、右、下、左（順時針） |

### 4. `:empty` 偽類

`:empty` 選到「裡面完全沒有東西」的元素。JS 還沒用 `.text()` 塞字之前，`<p></p>` 就是空的，剛好用來隱藏空框。

### 5. `<span style: padding 3px;>` 為什麼沒用

這是我當時試的寫法，三個地方都錯：

| 錯在哪 | 錯誤寫法 | 正確寫法 |
|---|---|---|
| `style` 後面不能有冒號 | `style:` | `style=` |
| 屬性值要用引號包起來 | `style: ... ;` | `style="..."` |
| CSS 屬性和值之間要冒號 | `padding 3px;` | `padding: 3px;` |

另外 `<span>` 的上下 `padding` 不會推開上下的行，效果有限。

---

## 五、我踩到的坑

<details>
<summary>點開看：這次踩到的所有坑</summary>

| # | 坑 | 原因 | 解法 |
|---|---|---|---|
| 1 | CSS 寫了 `padding`，畫面沒變化，Ctrl+F5 也一樣 | HTML 標籤上有 inline `style`，優先權比 CSS 檔高 | 把 inline `style` 整段刪掉，搬到 CSS 檔 |
| 2 | 邊框是黑色粗框，不是我寫的淺色 | 同上，`border: 2px solid black` 在 inline 裡 | 同上 |
| 3 | 空的框還是會顯示 | inline 寫了 `display:inline-block`，蓋掉 `:empty` 的 `display:none` | 搬進 CSS 之後 `:empty` 才生效 |
| 4 | `<span style: padding 3px;>` 沒效果 | `style=` 寫成冒號、少引號、少冒號 | 見上面第五點 |
| 5 | 以為是快取 | 其實是優先權問題 | 先查有沒有 inline `style`，再考慮快取 |

</details>

---

## 六、注意事項總整理

- **樣式一律寫在 CSS 檔，HTML 標籤上盡量不要寫 `style="..."`**
- CSS 寫了沒效果，先查 HTML 標籤上有沒有 inline `style`
- `padding` 管框裡面，`margin` 管框外面
- 顏色用 CSS 變數，`:root` 和 `.dark` 都要有，深色模式才看得見
- 空的元素想隱藏，用 `:empty`
- 改 CSS 後要 Ctrl+F5

---

## 七、驗收清單

<details>
<summary>說明文字加框（已通過）</summary>

- [x] 還沒按任何按鈕：看不到框
- [x] 按 `0 || 100`：說明文字有框，文字左右不貼邊
- [x] 按 `0 ?? 100`：說明換成 `??` 的，框跟著變
- [x] 深色模式：邊框看得見
- [x] 窄螢幕（375px）：框沒有超出卡片
- [x] Console 沒有自己程式產生的紅字
</details>

---

## 八、接下來

- 驗收通過後 commit，然後做 **2-7**（請看 `筆記/期末網站_開發進度排程.md`）
- **1-8　問老師繳交格式**：最晚 **1/5** 前問到
- 繳交日期：**2027/1/12**
