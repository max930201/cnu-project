# position：fixed 與 sticky 的差別

> 來源：期末網站階段 0 第 1 步（讓 header 固定在頂端）
> 相關課程：09/28 position

## 一句話分辨

- **fixed**：一開始就固定在瀏覽器畫面的某個位置，**不佔原本的位置**。
- **sticky**：平常照原本的位置排，捲動到 `top` 設定的位置才「黏住」，**原本的位置會保留**。

## 對照表

| | `position: fixed` | `position: sticky` |
|---|---|---|
| 對照的基準 | 永遠以瀏覽器畫面（視窗）為準 | 平常照原本的位置排，捲到 `top` 設定的值才黏住 |
| 原本的位置 | **不保留**：元素像被拿起來浮在上面，下面的內容會補上來 | **保留**：原本的空間還在，不會被其他內容補上 |
| 一定要搭配 | `top / bottom / left / right` 決定放在畫面哪裡 | 至少要有 `top`（或 bottom 等），只寫 `sticky` 沒效果 |
| 網站裡的例子 | `#backToTop` 返回頂部按鈕：一直在右下角 | `header`：一開始在頁面最上面，捲動後黏在頂端 |

## 網站裡的程式碼

```css
/* sticky：header 捲動到頂端時黏住 */
header{
    position: sticky;
    top: 0px;        /* 黏在離畫面頂端 0px 的地方 */
    z-index: 999;    /* 疊在最上層，避免被下面的卡片、<pre> 蓋過去 */
}

/* fixed：返回頂部按鈕永遠在畫面右下角 */
#backToTop {
    position: fixed;
    bottom: 20px;    /* 離畫面底部 20px */
    right: 20px;     /* 離畫面右邊 20px */
}
```

## 小實驗（自己驗證）

1. 把 `header` 的 `position: sticky;` 暫時改成 `position: fixed;`，存檔。
2. 看頁籤 1 最上面：「這個頁面有什麼?」按鈕被 header **蓋住**了。
   - 原因：fixed 不佔位置，下面的內容往上補，跑到 header 底下。
3. 改回 `sticky`，按鈕又出現了，因為 sticky 保留了 header 原本的位置。

## 補充：z-index

- 數字越大，元素疊得越上面。
- 只對有設定 `position`（不是 `static`）的元素有效。
