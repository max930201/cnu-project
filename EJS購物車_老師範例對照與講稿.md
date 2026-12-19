# EJS 購物車：老師範例對照與口頭講稿

> 摘要：老師 12/15 教的是「用 EJS 樣板在後端畫網頁」，範例是待辦清單（`20261215/node_todo_sample`）。`/shop` 購物車直接改成 EJS 版，照同樣流程做：商品放在資料庫（`database/data.db`），購物車放在 `index.js` 的陣列 `cart`。

資料來源：`20261215/node_todo_sample/app/index.js`、`views/index.ejs`、`index02.ejs`、`app/package.json`、`20261215.docx` 講義截圖；商品清單來自 `database/seed-products.js`。

---

## 一、老師範例的流程（先弄懂這個）

一次按鈕點擊會經過 5 步：

```
1. 瀏覽器：GET /1                → 2. 後端：res.render('index', { todos })
3. EJS 把 todos 用 forEach 畫成 <li>，整頁 HTML 回給瀏覽器
4. 使用者按「新增」：<form method="POST" action="/todos"> 送出
5. 後端改 todos 陣列 → res.redirect(303, '/1') → 瀏覽器重新 GET /1，回到第 1 步
```

| 老師範例的程式 | 意思 |
|---|---|
| `app.set('view engine', 'ejs')` | 告訴 Express：`res.render` 要用 EJS，樣板放在 `views/` 資料夾 |
| `app.use(express.urlencoded({ extended: false }))` | 讓後端讀得到表單送來的資料（`req.body.todoTask`） |
| `res.render('index', { todos })` | 把 `todos` 傳進 `views/index.ejs` 畫出網頁 |
| `<% ... %>` | 執行 JavaScript，**不輸出**（例如 `forEach`、`if`） |
| `<%= ... %>` | 輸出值，**會把 `<`、`>` 轉成文字**（防 XSS） |
| `<form action="/todos/<%= todo.id %>/delete" method="POST">` | 每筆資料一個表單，編號寫進網址 |
| `req.params.id` | 取出網址裡的 `:id` |
| `res.redirect(303, '/1')` | 處理完叫瀏覽器回到清單頁，重新整理不會重複送出 |

---

## 二、對照：待辦 → 購物車

| 老師（待辦） | `/shop`（購物車） |
|---|---|
| `let todos = [ ... ]` | 商品：`db.prepare(...).all()`；購物車：`let cart = []` |
| `GET /1` | `GET /shop` |
| `POST /todos` | `POST /shop/cart/:id/add` |
| `POST /todos/:id/toggle` | `POST /shop/cart/:id/minus` |
| `POST /todos/:id/delete` | `POST /shop/cart/:id/remove` |
| `views/index.ejs` | `views/shop.ejs` |

### 骨架（自己填空，卡住兩次再要完整答案）
> 這是開工前的練習骨架，商品後來改放資料庫，以 `index.js` 實際程式為準。
index.js 新增（放在 `app.listen` 之前，並刪掉舊的 `app.get("/shop", ...sendFile...)`）：

```js
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false }))
app.use("/shop/images", express.static(path.join(__dirname, "20261125", "images")))

const products = [
    { id: 1, name: "樂事原味洋芋片", docs: "最好吃的口味(85g)", price: 45, image: "pic01.jpg" },
    // 2, 3, 4 照 database/seed-products.js 自己補
]
let cart = []   // 例：{ id: 3, qty: 2 }

app.get('/shop', function (req, res) {
    // 1. 把 cart 每一筆配上對應商品的 name、price，做成 cartItems
    // 2. 用 reduce 算 total
    res.render('shop', { products, cartItems, total })
})

app.post('/shop/cart/:id/add', function (req, res) {
    const id = Number(req.params.id)
    // 3. cart.find 找看看有沒有；有就 qty + 1，沒有就 cart.push
    res.redirect(303, '/shop')
})
// 4. minus：qty - 1，<= 0 用 splice 移除
// 5. remove：findIndex 找不到回 404，找到 splice
```

shop.ejs 重點：

```ejs
<% products.forEach((p) => { %>
  <div class="item">
    <img src="/shop/images/<%= p.image %>">
    <div class="title"><%= p.name %></div>
    <div class="price">$<%= p.price %></div>
    <form action="/shop/cart/<%= p.id %>/add" method="POST">
      <button type="submit">Add to cart</button>
    </form>
  </div>
<% }) %>
```

---

## 三、改版前後（口頭報告可用）

| 項目 | 改版前（前端 JS 版） | 改版後（EJS 版） |
|---|---|---|
| 誰畫商品清單 | 瀏覽器：JS 向 `/api/products` 要 JSON，再複製 `<template>` | 後端：EJS 用 `forEach` 直接產生 HTML |
| 檢視原始碼 | 商品文字不在裡面 | 商品文字在裡面 |
| 按「加入購物車」 | JS 複製 DOM，不換頁 | 表單 POST 給後端，導回後整頁重畫 |
| 購物車存在哪 | 網頁 DOM，重新整理就消失 | 伺服器記憶體 `cart`，重新整理還在，重啟伺服器清空 |
| 商品資料來源 | 資料庫（瀏覽器呼叫 API） | 資料庫（`/shop` 路由直接查，再交給 EJS） |
---

## 四、老師可能會問

**Q：EJS 是什麼？**
A：一種樣板語言，在 HTML 裡夾 JavaScript，後端把資料傳進去，產生完整網頁再回給瀏覽器。

**Q：`<%= %>` 和 `<% %>` 有什麼不同？**
A：`<% %>` 只執行程式（例如 `forEach`、`if`），不輸出；`<%= %>` 把值輸出到網頁，而且會把 `<` 轉成文字，防止資料被當成 HTML 或程式執行。

**Q：為什麼處理完要 `redirect(303)`？**
A：避免使用者按重新整理時重複送出表單；303 叫瀏覽器改用 GET 回到頁面。

**Q：購物車為什麼放陣列，不放資料庫？**
A：照老師範例的做法，簡單好懂。缺點是重啟伺服器就清空，而且所有訪客共用同一個購物車；真正的網站會用 session 或資料庫分開記每個使用者。資料庫的部分我在留言板示範（SQLite）。

**Q：商品為什麼放資料庫，購物車卻放陣列？**
A：商品要能在後台改價和刪除，重啟伺服器後也要保留，所以放資料庫。購物車照老師的 Express 範例放陣列就好。
---

## 五、卡關檢查表（每次驗收前看一次）

- 改了 index.js 沒有重啟（存檔 → Ctrl+C → `npm start`）
- `views/` 資料夾名稱要剛好是 `views`，檔案是 `shop.ejs`，`res.render('shop')` 不加副檔名
- 沒加 `urlencoded`，`req.body` 會是 `undefined`
- `<form>` 少寫 `method="POST"`，按下去會變成 GET，後端沒有這條路由回 404
- 商品圖片 404：確認有加 `app.use("/shop/images", ...)`，且資料夾名稱沒打錯
- 變數名稱大小寫（例如 `cartItems`、`cartitems`）
- `res.render` 傳進去的名字要和樣板裡用的名字一樣
- `<%` 和 `%>` 要成對；`forEach` 的 `<% }) %>` 不能漏
