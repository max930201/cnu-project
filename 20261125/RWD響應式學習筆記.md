# 📱 響應式網頁(RWD)學習筆記

> 💡 **一句話總結**:響應式 = 讓同一份 HTML,在不同螢幕寬度下自動換成合適的版面。

**標籤**:`CSS` `RWD` `Grid` `@media` `DevTools` `20261125`

**重要性圖例**:🔴 必學核心 ｜ 🟡 常見地雷 ｜ 🟢 加分技巧

---

## 🎯 學習成果總覽

| 步驟 | 內容 | 重要性 | 標籤 |
|---|---|---|---|
| 1 | 圖片彈性縮放 `max-width: 100%` | 🔴 必學 | `CSS` `圖片` |
| 2 | `@media` 把三欄改成一欄 | 🔴 必學 | `@media` `Grid` |
| 3 | `box-sizing: border-box` 避免撐破 | 🔴 必學 | `盒模型` |
| 4 | `minmax(0, 1fr)` 解決欄位被撐寬 | 🟡 地雷 | `Grid` |
| 5 | 移除 `overflow: hidden` 讓頁面可捲動 | 🟡 地雷 | `overflow` |
| 6 | 堆疊後調整圓角 | 🟢 加分 | `border-radius` |
| 7 | 用 DevTools 驗證多種寬度 | 🔴 必學 | `DevTools` |

---

## 🔴 核心觀念

### 1. 響應式的三個要件

- ✅ **viewport meta**:`<meta name="viewport" content="width=device-width, initial-scale=1.0">`(放在 `<head>`)
- ✅ **彈性寬度**:少用固定 px,多用 `%`、`max-width`、`auto`、`fr`
- ✅ **媒體查詢**:`@media` 在特定寬度套用另一組 CSS

### 2. 圖片彈性縮放

```css
img {
    max-width: 100%;
    height: auto;
}
```

> 📌 意思:圖片最大不超過外層容器的寬度,高度依比例自動調整。
> HTML 裡的 `width="600px"` 要拿掉,避免和 CSS 打架。

### 3. `@media` 的寫法與位置

```css
@media (max-width: 768px) {
    .container {
        grid-template-columns: minmax(0, 1fr);
    }
}
```

> 📌 **兩個重點**
> 1. 放在 **style.css 最底部**:CSS 後面的規則會蓋掉前面的。
> 2. 只寫「要改的那一行」,不用整段複製,沒寫的屬性會維持原樣。

### 4. `box-sizing: border-box`

```css
.container {
    box-sizing: border-box;
}
```

> 📌 預設是 `content-box`:padding 和 border 會**額外加在寬度外面**,所以 `max-width: 100%` 加上 `padding: 20px` 會超出螢幕。
> 改成 `border-box` 後,padding 和 border 都算進寬度裡。

---

## 🟡 我踩過的地雷

### ⚠️ 地雷 1:規則寫在 `@media` 的大括號外面

```css
/* ❌ 錯誤 */
@media (max-width: 768px) {
}
.container { ... }   /* 已經在 @media 外面,任何螢幕都會生效 */
```

- **症狀**:大於 768px 的版面也跑掉。
- **原因**:`}` 之後就已經不屬於 `@media` 了。
- **解法**:規則要寫在 `@media { }` **裡面**。

### ⚠️ 地雷 2:`1fr` 不是真的「最多填滿一行」

- **症狀**:堆疊後,內容撐破外框,右側圓角和 cart 被切掉。
- **原因**:`1fr` 其實等於 `minmax(auto, 1fr)`,欄位**不能縮得比最寬的內容還小**。
- **解法**:改成 `minmax(0, 1fr)`,讓欄位最小值可以是 0。
- **嫌疑犯**:`.form { width: max-content }` 不會跟著螢幕縮。

### ⚠️ 地雷 3:`body { overflow: hidden }`

- **症狀**:手機版內容變長,但滾輪滾不下去。
- **原因**:`overflow: hidden` 會把超出視窗的內容切掉,而且不能捲動。
- **解法**:刪掉,或只擋橫向 `overflow-x: hidden`。

### ⚠️ 地雷 4:堆疊後右下角出現土黃色缺口

- **症狀**:`.cart` 右下角看到 body 的背景色。
- **原因**:`.cart` 原本是 `border-radius: 0 30px 30px 0`(右上也是圓的)。堆疊後它的右上角夾在中間內容下方,圓角的空隙透出了後面的背景色。
- **解法**:在 `@media` 裡重寫圓角,讓圓角只留在外框的四個角。

```css
@media (max-width: 768px) {
    .container .menu { border-radius: 30px 30px 0 0; }
    .container .cart { border-radius: 0 0 30px 30px; }
}
```

> 📌 `border-radius` 四個值的順序:**左上 → 右上 → 右下 → 左下**(順時針)。

---

## 🟢 加分技巧

### 用 DevTools 裝置模式測試

1. `F12` 開啟 DevTools
2. `Ctrl + Shift + M` 切換裝置模式
3. 上方的寬度可以直接輸入數字,或用拖拉慢慢調整

**我測試過的寬度**

| 寬度 | 結果 |
|---|---|
| 375px | ✅ 正常(手機) |
| 600px | ✅ 正常 |
| 769px | ✅ 剛過斷點,三欄沒被擠壞 |
| 900px | ✅ 正常 |
| 1100px | ✅ 左右留白對稱 |
| 1400px | ✅ 容器置中 |

> 📌 **要特別測「剛好在斷點上下」的寬度**(如 768 / 769),新手最常漏掉。

### 找問題的方法:檢查元素

右鍵 → 檢查,把滑鼠移到元素上,看**藍色高亮範圍有沒有超出外框**,就能找到是誰撐破版面。

### 為什麼左右各留 8px?

- 瀏覽器預設 `body` 有 `margin: 8px`
- 視窗比 1200px 窄時,`margin: 50px auto 0` 的左右 `auto` 沒有剩餘空間可分,變成 0
- 視窗比 1200px 寬時,`auto` 才會平分剩餘空間,容器才會置中

---

## 📝 選做挑戰(待完成)

- [ ] 在 769~1000px 時,右邊 `cart` 欄只放一個字卻佔 200px,太浪費
  - 方向 A:把斷點從 768px 調大
  - 方向 B:再加一個 `@media (max-width: 1000px)`,縮小或隱藏 cart 欄

---

## ✅ 自我檢查清單

- [x] 我知道 viewport meta 的作用
- [x] 我會用 `max-width: 100%` 讓圖片彈性縮放
- [x] 我知道為什麼要用 `border-box`
- [x] 我會把規則寫在 `@media` 的大括號裡
- [x] 我知道 `1fr` 和 `minmax(0, 1fr)` 的差別
- [x] 我知道堆疊後圓角要重新設定
- [x] 我會用 DevTools 裝置模式檢查多種寬度
- [ ] 我能自己設計中間寬度的第二個斷點
