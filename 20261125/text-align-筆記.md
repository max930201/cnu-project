# CSS 水平置中筆記：`text-align` 與 block / flex / grid

## 1. 基本用法

要讓文字水平置中，在**包住文字的父層容器**加上：

```css
.container {
  text-align: center;
}
```

重點：
- `text-align` 寫在**容器**上，不是寫在文字本身。
- 它會讓容器內的文字、`<span>`、`<a>`、圖片等行內（inline）內容水平置中。
- 它是**會繼承**的屬性，寫在外層，裡面的子元素文字也會置中。

---

## 2. 為什麼 grid、flex 也能用 `text-align: center`？

`text-align` 管的是「**行內內容在每一行裡的對齊**」，跟容器用哪種 `display` 無關。

- grid / flex 容器裡的項目（item）本身是一個區塊，項目裡面的文字仍然是一行一行排。
- 因為 `text-align` 會被繼承，寫在容器上，item 裡的文字就會置中。

| display | `text-align: center` 有用嗎？ | 說明 |
|---|---|---|
| block | 有用 | 最典型的情況，容器內的文字、行內元素會置中 |
| flex | 有用 | 靠繼承，flex item 裡的**文字**會置中，但 item **本身**的位置不受影響 |
| grid | 有用 | 靠繼承，grid item 裡的**文字**會置中，但 item **本身**在格子裡的位置不受影響 |

---

## 3. 關鍵觀念：文字置中 ≠ 盒子置中

- `text-align: center`：只管「**文字**在自己那個盒子裡」置中。
- 如果盒子本身很窄、貼在容器左邊，盒子裡的字雖然置中，盒子還是在左邊。

要讓**盒子本身**置中，要用其他屬性：

| 容器類型 | 水平置中盒子 | 垂直置中盒子 |
|---|---|---|
| flex | `justify-content: center;` | `align-items: center;` |
| grid | `justify-items: center;` | `align-items: center;` |
| grid（兩者一起） | `place-items: center;` | （同左） |
| block | `margin: 0 auto;`（要先設 `width`） | — |

範例：

```css
/* flex：盒子水平 + 垂直置中 */
.box-flex {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* grid：盒子水平 + 垂直置中 */
.box-grid {
  display: grid;
  place-items: center;
}

/* block：盒子水平置中 */
.box-block {
  width: 300px;
  margin: 0 auto;
}
```

---

## 4. 常見的坑

1. `text-align` 對 **block 元素本身**沒用。寬度小於父層的 `div` 要置中，要用 `margin: 0 auto;` 並先設定 `width`。
2. flex 容器只加 `text-align: center`，**不會**讓 flex item 移動位置，要用 `justify-content`。
3. CSS 規則的 `}` 後面不要多寫 `;`，否則下一條規則的選擇器會被解析壞掉，整條規則失效。

---

## 5. 自己練習

1. 做一個 `display: flex` 的容器，裡面放三個 `div`，只加 `text-align: center`，觀察：文字有沒有置中？`div` 有沒有移動？
2. 再加上 `justify-content: center`，比較兩者差別。
3. 把 `display` 換成 `grid`，用 `justify-items: center` 重做一次。

預期結果：`text-align` 只動「字」，`justify-content` / `justify-items` 才動「盒子」。
