# 補強：「加入購物車」先檢查商品編號存不存在（2026-12-18）

> 這份是 Notion 筆記，接在 `2026-12-18_E-4購物車減少與移除_給Notion.md` 之後。這是選做的補強，不在排程裡。

---

## 一、一句話說明

在 `app.post("/shop/cart/:id/add")` 的開頭，先確認「這個商品編號真的存在於 `products`」，不存在就回 404 並結束，不要往購物車裡加。

---

## 二、為什麼要改（修改的用意）

### 原本的流程

```
收到 POST /shop/cart/:id/add
  → 把網址的 id 轉成數字
  → 在購物車 cart 裡找這個 id
  → 有就數量加 1、沒有就 cart.push({ id, qty: 1 })
  → redirect 回 /shop
```

這個流程**從頭到尾沒有檢查「這個 id 是不是真的商品」**。它只看購物車，不看商品總表 `products`。

### 為什麼這是問題

網頁上的按鈕只會送出 1～4 號商品的網址，所以正常使用不會出事。但 `POST` 路由是公開的網址，任何人都可以不透過按鈕，自己送請求：

- 用瀏覽器 Console 的 `fetch('/shop/cart/999/add', { method: 'POST' })`
- 用 curl 或其他工具
- 亂改表單裡的網址

後端不能假設「送來的資料一定是我們的按鈕送的」。這是寫後端最基本的原則：**前端送來的東西都不可信，後端要自己檢查**。

---

## 三、預防的狀況（會出什麼事）

### 狀況：有人送 `/shop/cart/999/add`

商品 999 不存在，但沒有檢查的版本會：

1. 照樣執行 `cart.push({ id: 999, qty: 1 })`，把一筆不存在的商品放進購物車。
2. `redirect` 回 `/shop`，`/shop` 路由開始整理 `cartItems`：

```js
cart.forEach((c) => {
    const p = products.find((x) => x.id === c.id)   // 找 id 999，找不到 → p 是 undefined
    cartItems.push({ id: c.id, name: p.name, ... }) // undefined.name → 出錯
})
```

3. `undefined.name` 會讓伺服器丟出錯誤，`/shop` 回傳 **500**，整頁壞掉。
4. 更糟的是：`cart` 是存在記憶體裡的，那筆壞資料一直都在，之後**每一個人**開 `/shop` 都是壞的，直到伺服器重啟才恢復。

也就是說，一個惡作劇請求就能讓所有人的購物頁癱瘓。這是一個小型的「服務被打壞」問題。

### 補強之後

商品 999 不存在 → 回 404 → 函式結束 → 不會碰 `cart`。`/shop` 完全不受影響。

---

## 四、達成的目的

| 目的 | 說明 |
|---|---|
| 擋掉不存在的商品編號 | 只有 `products` 裡真的有的 id 才能進購物車 |
| 保護 `/shop` 不被弄壞 | 壞資料根本進不了 `cart`，`p.name` 不會碰到 `undefined` |
| 三個路由一致 | `/minus`、`/remove` 本來就有找不到回 404，現在 `/add` 也一樣 |
| 學會後端要自己驗證 | 這是重要的觀念，期末報告可以當作「有考慮安全」的說明 |

---

## 五、改了什麼

**檔案：`index.js`，只改 `app.post("/shop/cart/:id/add")` 一個路由。**

位置：`const id = Number(req.params.id)` 的下面、`const item = cart.find(...)` 的上面，新增：

```js
const product = products.find((p) => p.id === id)

if (!product) {
    return res.status(404).send("沒有這個商品")
}
```

### 修改後的完整路由

```js
app.post("/shop/cart/:id/add", function (req, res) {
    const id = Number(req.params.id)

    // 先確認商品總表 products 裡真的有這個 id
    const product = products.find((p) => p.id === id)

    if (!product) {
        return res.status(404).send("沒有這個商品")
    }

    // 再看購物車裡有沒有買過
    const item = cart.find((c) => c.id === id)

    if (item) {
        item.qty = item.qty + 1
    } else {
        cart.push({ id: id, qty: 1 })
    }

    res.redirect(303, '/shop')
})
```

---

## 六、需要知道的觀念

### 1. 兩個陣列各管一件事

| 陣列 | 放什麼 | 這次用來做什麼 |
|---|---|---|
| `products` | 商店有賣的商品總表（寫死的） | 檢查「這個商品存在嗎」 |
| `cart` | 客人買了什麼（會變動） | 檢查「這個商品買過了嗎」 |

兩個 `find` 問的是不同的問題，順序也有意義：**先問商品存不存在，再問購物車有沒有**。

### 2. 為什麼變數叫 `product` 而不是 `item`

- `product`：商品總表裡的那一格（有名字、價格）。
- `item`：購物車裡的那一列（只有 id 和數量）。

取不同名字是為了避免搞混。程式裡 `product` 其實只用來判斷存不存在，後面沒有再用到它的欄位，這是正常的。

### 3. `find` 找不到是 `undefined`，用 `!` 判斷

| 方法 | 找不到 | 判斷寫法 |
|---|---|---|
| `find` | `undefined` | `if (!product)` |
| `findIndex` | `-1` | `if (index === -1)` |

這裡用 `find`，所以寫 `!product`。

### 4. `return` 讓函式提早結束

`return res.status(404).send(...)` 送出回應後就結束，後面的 `cart.push` 不會執行。少了 `return`，會變成「回了 404 還繼續往下加進購物車」。

### 5. 提早檢查（先擋壞資料）

這種寫法叫「提早返回」：把不合格的情況先處理掉、結束，剩下的程式就只需要處理正常情況，不用層層 `if` 包起來，程式也比較好讀。

---

## 七、我踩到的坑

| 坑 | 發生什麼 | 怎麼發現／解決 |
|---|---|---|
| 從別的路由抄來沒改乾淨 | 寫成 `if (index === -1)`，但這個路由沒有 `index` 這個變數（只有 `product`） | 語法檢查（`node --check`）過了，但**執行時**每次按 Add to cart 都會出現 `ReferenceError: index is not defined`，連正常商品都加不進去。改成 `if (!product)` |
| `find` 與 `findIndex` 的判斷寫法混用 | 垃圾桶用 `findIndex` 所以寫 `-1`，這裡用 `find` 要寫 `!product` | 先看清楚自己用的是哪個方法、找不到時回傳什麼 |
| 縮排跑掉 | 貼上之後 `return` 和 `}` 貼在最左邊 | 選取整段，按 `Shift + Alt + F` 自動排版。不影響執行，只影響閱讀 |
| 沒補檢查時的壞資料會留著 | 測試時有一筆 999 進了記憶體，之後 `/shop` 回傳 500 | 壞資料存在記憶體裡，重啟 `npm start` 就清掉；補上檢查後，這種壞資料根本進不去 |

重點教訓：**語法檢查通過不代表程式對**。`index` 這種變數名稱錯誤，只有真的跑到那一行才會出錯，所以改完後端一定要實際操作一次。

---

## 八、驗收清單

存檔、`Ctrl+C`、`npm start` 之後：

- [ ] F5 開 `/shop`，洋芋片按兩下，右邊顯示 `x 2`（正常商品沒被弄壞）
- [ ] F12 Console 貼下面這行，印出 `404`

```js
fetch('/shop/cart/999/add', { method: 'POST' }).then(r => console.log(r.status))
```

- [ ] 再 F5，`/shop` 照常顯示，購物車裡沒有商品 999
- [ ] 「－」與垃圾桶按鈕仍正常
- [ ] Console 沒有紅字（`favicon.ico 404` 是既有狀況）

---

## 九、接下來

- E-5：合計金額（`reduce`）與「購物車是空的」（`if`）。
- E-6：API 表與入口連結。
- E-7：驗收＋XSS 對照。
- E-8：決定舊資料庫功能去留。
- E-9：筆記／README／講稿。
