# 2026-12-16～17 首頁自我介紹（4-1）與 EJS 購物車（E-0～E-4 第 2 步）

<callout icon="💡" color="blue_bg">
	**一句話總結**：首頁做了**三人並排的自我介紹**（flex），然後開始期末評分重點：把 `/shop` 購物車改成**由伺服器用 EJS 畫出來**。目前商品看得到、按 Add to cart 伺服器記得住、右邊 CART 也能列出買了什麼和數量；還沒做的是「－」和垃圾桶按鈕。
	這份筆記寫給「剛開始學網頁」的人，也是我自己日後複習用。觀念的部分特別寫得詳細，可以慢慢看。
</callout>

<table_of_contents/>

---

## 〇、今天的進度總表

| 編號 | 項目 | 狀態 | commit |
|---|---|---|---|
| 4-1 | 首頁自我介紹三人並排 | ✅ 完成 | `ebeaa2a` |
| E-0 | 開工前備份 | ✅ 完成 | `71d4de8` |
| E-1 | 安裝 EJS，最小頁面跑起來 | ✅ 完成 | `cc62658` |
| E-2 | 用 EJS 畫出四樣商品 | ✅ 完成 | `bbd71f5` |
| E-3 | 按 Add to cart 加入購物車 | ✅ 完成 | `250c42b` |
| E-4 | 購物車顯示、減少、移除 | 🔶 做到第 2 步（資料整理好，也畫在右邊 CART 了），還沒做「－」與垃圾桶 | 第 1 步 `1befb14`，第 2 步還沒 commit |

---

## 一、4-1 首頁自我介紹（三人並排）

### ① 這個功能做了什麼

首頁有三張介紹卡片左右並排、一樣寬。每張卡片**左半是圓形大頭貼、右半是名字和學習目標**。手機寬度時三張改成上下排。

### ② 改在哪些檔案

| 檔案 | 做什麼 |
|---|---|
| `index.html` | 三張卡片的結構 |
| `css/style.css` | 並排、左圖右字、圓形、手機版 |
| `images/pic12.jpg` | 大頭貼（另外兩人先用同一張代替） |

### ③ 每個檔案改了什麼

- `index.html`：在 `#home_page` 裡加 `.intro-group`，裡面放三個 `.intro`，每個 `.intro` 裡是「`<img>` ＋ `.intro-text`」。
- `css/style.css`：新增 `.intro-group`、`.intro`、`.intro-avatar`、`.intro-text`，並在 `@media (max-width: 780px)` 裡加一條直排規則。

### ④ 完整程式碼

**HTML（三張結構相同，這裡列一張）**

```html
<div class="intro-group">
    <div class="intro">
        <img src="images/pic12.jpg" alt="大頭貼" class="intro-avatar">
        <div class="intro-text">
            <h2>李瑞勳</h2>
            <p>學習目標:……</p>
        </div>
    </div>
    <!-- 第二張 .intro -->
    <!-- 第三張 .intro -->
</div>
```

**CSS**

```css
.intro-group {
    display: flex;          /* 三張卡片左右排 */
    gap: 20px;              /* 卡片之間的間距 */
}

.intro {
    display: flex;          /* 卡片裡面：圖和字左右排 */
    gap: 15px;
    flex: 1;                /* 三張平分寬度 */
    min-width: 0;           /* 不讓長文字把欄位撐開 */
}

.intro-avatar {
    flex: 1;                /* 圖佔一半 */
    width: 0;               /* 不要用圖片原始大小撐開 */
    aspect-ratio: 1 / 1;    /* 寬高一樣 = 正方形 */
    border-radius: 50%;     /* 正方形 + 50% = 圓形 */
    object-fit: cover;      /* 裁切填滿，不壓扁 */
}

.intro-text {
    flex: 1;                /* 字佔一半 */
    min-width: 0;
}

@media (max-width: 780px) {
    .intro-group {
        flex-direction: column;   /* 手機：三張改上下排 */
    }
}
```

### ⑤ 需要知道的觀念

**flex 有兩層**

```
.intro-group（flex）
┌──────────────┬──────────────┬──────────────┐
│ .intro(flex) │ .intro(flex) │ .intro(flex) │
│ ┌────┬────┐  │ ┌────┬────┐  │ ┌────┬────┐  │
│ │ 圖 │ 字 │  │ │ 圖 │ 字 │  │ │ 圖 │ 字 │  │
│ └────┴────┘  │ └────┴────┘  │ └────┴────┘  │
└──────────────┴──────────────┴──────────────┘
```

- 外層 flex：決定「三張卡片怎麼排」
- 內層 flex：決定「一張卡片裡，圖和字怎麼排」
- flex 只管得到**直接子元素**，所以卡片一定要放在 `.intro-group` 的**裡面**

**float 和 flex 差在哪**

| | 效果 | 適合 |
|---|---|---|
| `float: left` | 文字**繞著**圖走，字比圖高就**掉到圖片下面** | 文章配圖 |
| `display: flex` | 圖一欄、字一欄，字永遠待在自己那欄 | 左圖右字的卡片 |

**`justify-content: space-between` 不等於三等份**：它只是把剩下的空白分到中間，盒子多寬還是看內容。要一樣寬用 `flex: 1`。

### ⑥ 我踩到的坑

- `<ul>` 拼成 `<un>`。
- 把 `<ul>` 放進 `<p>`、後來又放進 `<h3>`。清單不該放在這兩種標籤裡。
- `<div class="intro-group"></div>` 一開就關，三張卡片都跑到外面，flex 沒效果。
- 改版時把 `.intro-group` 的 CSS 規則一起刪掉了，卡片就變回上下排。
- 多一個 `</div>`，讓進度條跑到 `#home_page` 外面。

---

## 二、先搞懂：EJS 是什麼、為什麼要改

<callout icon="🎯" color="yellow_bg">
	**整個階段 E 只有一個核心問題：商品是「誰」畫到畫面上的？**
	舊版是**瀏覽器**畫的，新版是**伺服器**畫的。
</callout>

### 用餐廳比喻

- **舊版（瀏覽器畫）**：餐廳送來一個空盤子和一張食譜，你要自己回廚房拿菜、自己擺盤。
- **新版（EJS，伺服器畫）**：廚房把菜擺好才端出來，你拿到就是完成品。

### 兩條流程並排看

```
舊版
① 瀏覽器：我要 /shop
② 伺服器：給你一份「沒有商品」的 HTML
③ 瀏覽器：跑 script.js，再去問 /api/products
④ 伺服器：給你商品資料（JSON）
⑤ 瀏覽器：用 JS 把商品一張張畫上去

新版（EJS）
① 瀏覽器：我要 /shop
② 伺服器：拿樣板 shop.ejs ＋ 商品陣列 products，先填好
③ 伺服器：給你一份「商品已經在裡面」的 HTML
④ 瀏覽器：直接顯示，結束
```

### EJS 就是「可以挖洞的 HTML」

```
你寫的樣板        <div class="title"><%= p.name %></div>
                                     └──── 洞 ────┘
伺服器填完        <div class="title">卡拉姆久</div>

瀏覽器收到的      <div class="title">卡拉姆久</div>   ← 完全看不出用過 EJS
```

### 怎麼證明是伺服器畫的？（老師可能會問）

開 `/shop` → 右鍵「檢視網頁原始碼」→ `Ctrl+F` 搜尋 `卡拉姆久`。

| | 找得到嗎 | 因為 |
|---|---|---|
| 舊版 | 找不到 | 送來時還沒有商品，是 JS 事後補的 |
| EJS 版 | **找得到** | 送出來之前就填好了 |

原始碼裡搜尋 `<%` 則是 0 筆，因為洞在伺服器就填完了。

---

## 三、E-1 安裝 EJS，讓最小頁面跑起來

### ① 這個功能做了什麼

讓 `/shop` 不再直接送出舊的 HTML 檔，改成用 `views/shop.ejs` 這個樣板來回應。

### ② 改在哪些檔案

| 檔案 | 做什麼 |
|---|---|
| `package.json`、`package-lock.json` | `npm install ejs` 自動寫入（版本 7.0.2，跟老師一樣） |
| `index.js` | 設定 EJS、讀表單、開放圖片、改路由 |
| `views/shop.ejs` | 新增的樣板檔 |

### ③ 每個檔案改了什麼

1. 終端機：`npm install ejs`
2. `index.js` 加三行設定，`/shop` 的 `res.sendFile` 換成 `res.render`
3. 根目錄新增 `views` 資料夾，裡面新增 `shop.ejs`，先放一行標題測試

### ④ 完整程式碼

```js
// 告訴 Express：我的樣板引擎是 EJS
app.set('view engine', 'ejs')

// 告訴 Express：<form> 送來的資料要這樣拆
app.use(express.urlencoded({ extended: false }))

// 開放商品照片的資料夾，瀏覽器才拿得到
app.use("/shop/images", express.static(path.join(__dirname, "20261125", "images")))

// 有人開 /shop 就用 views/shop.ejs 這個樣板回應（這是 E-1 當時的版本）
app.get("/shop", function (req, res) {
    res.render('shop', { products: [] })
})
```

### ⑤ 需要知道的觀念

**四句話記完 E-1**

1. `npm install ejs`：把工具**買回來**
2. `app.set('view engine', 'ejs')`：告訴 Express **用這個工具**
3. `express.urlencoded`：讓它**看得懂表單**
4. `res.render(...)`：**用樣板回應**

**`app.set('view engine', 'ejs')`**
像手機設定頁的「預設瀏覽器：Chrome」，這裡是「預設樣板引擎：ejs」。`view engine` 是固定名稱，全小寫、中間一個空格。`view` = 畫面，`engine` = 引擎。

**為什麼要兩個「拆包員」**

| 資料從哪來 | 送來長什麼樣 | 誰負責拆 |
|---|---|---|
| JS（XHR）送的，例如留言板 | `{"name":"Max"}` | `express.json()` |
| HTML `<form>` 送的 | `name=Max` | `express.urlencoded()` |

`url` = 網址，`encoded` = 編碼過的。表單的包法跟網址 `?q=apple&lang=zh` 一樣，所以叫這個名字。

**`sendFile` 和 `render` 的差別**

| | 做什麼 | 比喻 |
|---|---|---|
| `res.sendFile(檔案)` | 檔案原封不動送出去 | 影印一張傳單給你 |
| `res.render(樣板, 資料)` | 先把資料填進樣板再送 | 把你的名字填進邀請函再給你 |

**`res.render('shop')` 怎麼找到檔案**

```
res.render('shop')
            ↓
  views  /  shop  .ejs
    ↑        ↑      ↑
  固定去    你給的  view engine
 這個資料夾  名字   決定副檔名
```

**`express.static` 是開門**
Express 預設所有資料夾都上鎖。

```
app.use( "/shop/images" , ... "20261125", "images" )
              ↑                    ↑
         瀏覽器打的網址       電腦裡真正的資料夾
```

開門只代表**可以拿**，頁面上要出現圖片，樣板裡還是要寫 `<img>`。

### ⑥ 我踩到的坑

- 把 `res.render` 寫成 `res.sendFile`。**語法檢查會過**，因為字沒拼錯，只是用錯工具，要實際開頁面才會發現。
- `express.static` 的資料夾名填成 `jpg`。`jpg` 是副檔名，資料夾叫 `images`。
- 開了圖片資料夾後以為壞掉，因為頁面沒有圖。其實是樣板裡還沒寫 `<img>`。

---

## 四、E-2 用 EJS 畫出四樣商品

### ① 這個功能做了什麼

在 `index.js` 放四樣商品的資料，傳給樣板，樣板用迴圈畫出四張商品卡，外觀沿用 11/25 做的購物車版面。

### ② 改在哪些檔案

| 檔案 | 做什麼 |
|---|---|
| `index.js` | 商品陣列、把陣列傳給樣板 |
| `views/shop.ejs` | 搬入舊版 HTML、用 `forEach` 畫商品卡 |

`20261125/` 裡的舊檔案**沒有動**，留著當備份。

### ③ 每個檔案改了什麼

1. `index.js` 新增 `const products = [...]`
2. `res.render` 的 `products: []` 換成 `products: products`
3. 把 `20261125/index.html` 整份貼進 `shop.ejs`，刪掉 `<script src="/shop/js/script.js">`
4. 原本的 `<template>` 換成 `forEach` 迴圈，放在 `.list` **裡面**

### ④ 完整程式碼

**`index.js`：商品資料**

```js
const products = [
    { id: 1, name: "樂事原味洋芋片", docs: "最好吃的口味(85g)", price: 45, image: "pic01.jpg" },
    { id: 2, name: "卡拉姆久", docs: "適合不敢吃很辣的人", price: 149, image: "pic03.jpg" },
    { id: 3, name: "德扶巧克力", docs: "平價巧克力", price: 44, image: "pic04.jpg" },
    { id: 4, name: "原萃日式綠茶", docs: "好喝的日式綠茶", price: 27, image: "pic02.jpg" }
]
```

**`views/shop.ejs`：商品區（表單是 E-3 加上去的）**

```ejs
<div class="list">
    <% products.forEach((p)=> { %>
        <div class="item">
            <div class="img">
                <img src="/shop/images/<%= p.image %>" width="600px">
            </div>
            <div class="content">
                <div class="title"><%= p.name %></div>
                <div class="docs"><%= p.docs %></div>
                <div class="price">$<%= p.price %></div>
                <form action="/shop/cart/<%= p.id %>/add" method="POST">
                    <button class="add">Add to cart</button>
                </form>
            </div>
        </div>
    <% }) %>
</div>
```

### ⑤ 需要知道的觀念

**陣列和物件就是一張 Excel 表**

| id | name | docs | price | image |
|---|---|---|---|---|
| 1 | 樂事原味洋芋片 | 最好吃的口味(85g) | 45 | pic01.jpg |
| 2 | 卡拉姆久 | 適合不敢吃很辣的人 | 149 | pic03.jpg |

整張表是**陣列** `[ ]`，每一列是一個**物件** `{ }`，欄位名稱是鍵，格子裡的字是值。

**EJS 三種括號**（口訣：有等號就會印）

| 寫法 | 意思 | 會出現在畫面上嗎 |
|---|---|---|
| `<% %>` | **做事**：跑迴圈、if 判斷 | 不會 |
| `<%= %>` | **印出來** | 會 |
| `<%# %>` | **寫給自己看的註解** | 不會，也不會送到瀏覽器 |

HTML 的 `<!-- -->` 畫面上也看不到，但它**會送到瀏覽器**，檢視原始碼讀得到。

**`forEach` 裡的 `p` 是誰？**
`p` 就是「現在輪到的那一樣商品」，名字是自己取的（product 的縮寫）。`.` 可以念成「**的**」，`p.name` 就是「這樣商品**的**名字」。

| 第幾圈 | `p.name` | `p.price` | `p.image` |
|---|---|---|---|
| 1 | 樂事原味洋芋片 | 45 | pic01.jpg |
| 2 | 卡拉姆久 | 149 | pic03.jpg |
| 3 | 德扶巧克力 | 44 | pic04.jpg |
| 4 | 原萃日式綠茶 | 27 | pic02.jpg |

**三個長很像的字**

| 名字 | 是什麼 | 在哪 |
|---|---|---|
| `products` | **整張表**，四樣商品的陣列 | `index.js` |
| `image` | **一格**，某樣商品的照片檔名 | 物件裡的欄位 |
| `images` | **資料夾**，放照片的地方 | `20261125/images/` |

```
/shop/images/     <%= p.image %>
 └ 去這個資料夾拿    └ 拿這一樣商品的那張照片
    （固定的字）        （每一圈都不一樣）
```

**為什麼要刪掉舊的 `<script>`？**
舊的 `script.js` 工作是「去要商品、畫到頁面上」。現在這件事由 EJS 做，留著就變成兩個人搶著畫同一塊。

### ⑥ 我踩到的坑

- 從 `seed-products.js` 複製資料，第 3、4 筆**少了 `id`**，欄位名字也還是 `file`（我的叫 `image`）。
- `<%= %>` 少打等號變成 `<% %>`，檔名就沒印出來，圖片全部不見。
- 欄位寫成 `p.images`、`p.products`，正確是 `p.image`。
- 「說明」寫成 `p.describe`。意思對，但欄位名字要跟 `index.js` 取的**一模一樣**，我的叫 `docs`。
- 迴圈開了沒關，要記得最後的 `<% }) %>`。

---

## 五、特別收錄：兩個檔案都有 `products`，程式怎麼知道我在叫哪一個？

<callout icon="🏠" color="purple_bg">
	**答案：每個 `.js` 檔案是自己一個房間，變數預設不會跑到別的檔案去。**
</callout>

### 1. 房間比喻

你們班有一個「小明」，隔壁班也有一個「小明」。你在自己班上喊小明，回頭的一定是你們班那位。

```
┌─ index.js ────────────┐     ┌─ seed-products.js ────┐
│ const products = [...]│     │ const products = [...]│
│                       │     │                       │
│ 這裡寫 products        │     │ 這裡寫 products        │
│ → 拿到左邊這份         │     │ → 拿到右邊這份         │
└───────────────────────┘     └───────────────────────┘
          互相看不到，所以不會衝突
```

所以這兩份是**完全不同的東西**：

| 檔案 | 這份 `products` 用來做什麼 | 改它，`/shop` 會變嗎 |
|---|---|---|
| `index.js` | EJS 購物車顯示的商品 | **會** |
| `database/seed-products.js` | 把商品灌進資料庫的工具 | **不會** |

### 2. 想用別的檔案的東西怎麼辦？用 `require` 拿

```js
const db = require("./database/db.js")
```

意思是「走到 `db.js` 那個房間，把它交出來的東西拿回來，在我這裡叫它 `db`」。
我的 `index.js` 從來沒有 `require` 過 `seed-products.js`，所以它根本不知道那份 `products` 存在。

### 3. 那 `shop.ejs` 沒有 require，它的 `products` 哪來的？用 `res.render` 遞

```js
res.render('shop', { products: products, cartItems: cartItems })
```

`{ }` 就像一個便當盒，把要給樣板的東西裝進去遞過去。**樣板只看得到便當盒裡的東西。**

### 4. 冒號左邊和右邊

```
{   apple   :   products   }
      ↑            ↑
   樣板裡        index.js 裡
   叫它這個      實際要給的那一份
```

如果這樣寫，樣板裡就要寫 `apple.forEach(...)`，寫 `products.forEach(...)` 會說找不到。
平常寫 `products: products` 只是因為**兩邊剛好取同一個名字**，比較好記。

### 5. 連「同一個檔案裡」也有小房間

```js
const cartItems = []              // 建在外面，整段都看得到
cart.forEach((c) => {
    // c 在這裡出生
    cartItems.push({ id: c.id })  // 裡面看得到外面的 cartItems
})                                // c 到這裡消失
// 這一行再寫 c → ReferenceError: c is not defined
```

規則：**裡面看得到外面，外面看不到裡面。**

### 6. 以後搞不清楚時，問自己兩句

1. **這個檔案裡有宣告它嗎？** 有 → 就是這一份。
2. 沒有的話，**它是怎麼進來的？** `require` 拿的，或 `res.render` 遞的。兩個都不是 → 那你根本拿不到它。

### 7. 之後回來看，可以試著回答

- 我把 `seed-products.js` 裡洋芋片改成 999 元，`/shop` 會顯示多少？（答：還是 45）
- `res.render('shop', { food: products })`，樣板裡迴圈第一個字要寫什麼？（答：`food`）

---

## 六、E-3 按 Add to cart 加入購物車

### ① 這個功能做了什麼

按商品卡的 Add to cart，瀏覽器把「我要買幾號」寄給伺服器，伺服器記進購物車陣列。同一樣買兩次是**數量加 1**，不會變成兩列。

### ② 改在哪些檔案

| 檔案 | 做什麼 |
|---|---|
| `views/shop.ejs` | 按鈕外面包 `<form>` |
| `index.js` | 新增 `let cart = []`、新增一條 POST 路由 |

### ③ 每個檔案改了什麼

1. 按鈕包成表單，`action` 帶商品編號，`method` 用 POST
2. 寫 `app.post` 接住這張表單
3. 準備空的購物車 `let cart = []`
4. 路由裡「先找找看，有就加 1，沒有就新增」，最後送客人回 `/shop`

### ④ 完整程式碼

**`views/shop.ejs`**

```ejs
<form action="/shop/cart/<%= p.id %>/add" method="POST">
    <button class="add">Add to cart</button>
</form>
```

**`index.js`**

```js
let cart = []

app.post("/shop/cart/:id/add", function (req, res) {
    // 1. 客人要買幾號？從網址拿出來是文字 "2"，轉成數字 2
    const id = Number(req.params.id)

    // 2. 翻購物車，找找看這一號買過了沒。找不到會拿到 undefined
    const item = cart.find((c) => c.id === id)

    // 3. 有就改它，沒有就新增
    if (item) {
        item.qty = item.qty + 1
    } else {
        cart.push({ id: id, qty: 1 })
    }

    // 4. 印在終端機給自己檢查
    console.log(cart)

    // 5. 做完了，叫瀏覽器改用 GET 去開購物車頁
    res.redirect(303, '/shop')
})
```

### ⑤ 需要知道的觀念

#### 觀念 1：`<form>` 是一張訂單

| 屬性 | 問題 | 答案 |
|---|---|---|
| `action` | **寄去哪裡**？ | `/shop/cart/2/add` |
| `method` | **怎麼寄**？ | `POST` |

- `GET`：「**給我看**」。打網址開頁面就是 GET。
- `POST`：「**幫我做一件事**」。加入購物車會改變伺服器上的東西，用這個。

#### 觀念 2：網址裡要放 `id`，不是價格

去麥當勞點餐你說「我要 **2 號餐**」，不會說「我要 **149 元餐**」。價格會重複、也會漲價，**認東西要用編號**。

#### 觀念 3：`:id` 是網址裡的洞

```
路由寫的：  /shop/cart/ :id /add     ← :id 是一個洞，來什麼都收
客人送的：  /shop/cart/  2  /add     ← 2 掉進洞裡
拿出來：    req.params.id            ← "2"
```

四樣商品只要寫一條路由。
`req` = request，客人寄來的東西。`res` = response，我要回給客人的東西。

#### 觀念 4：`const id = Number(req.params.id)`

從最裡面往外讀，一路代換：

```js
const id = Number(req.params.id)
const id = Number("2")              // 從網址拿出來，是文字
const id = 2                        // Number() 轉完，是數字
```

為什麼一定要轉？因為 `===` 很嚴格，**值要一樣，型別也要一樣**：

| 比較 | 結果 | 後果 |
|---|---|---|
| `2 === 2` | `true` | 找到了，數量加 1 ✅ |
| `2 === "2"` | `false` | 以為沒買過，每按一次都新增一列 ❌ |

跟 2-1 函式計算器 `"2" + "3"` 變成 `23` 是同一件事：**從網址或輸入框拿到的，永遠是文字。**

#### 觀念 5：`const item = cart.find((c) => c.id === id)`

一句話：**翻購物車，找出「編號跟客人買的一樣」的那一列，存成 `item`。**

```
const item  =  cart  .find(  (c) =>  c.id === id  )
    ④           ①      ②      ③         ③
```

1. `cart`：去購物車裡
2. `.find`：找一列
3. `(c) => c.id === id`：找的條件
4. `const item =`：找到的那一列取名叫 `item`

兩個 `id` 不是同一個：
- `c.id` 是購物車裡**那一列**的編號，每翻一列就換一個
- `id` 是**客人這次按的**編號，從頭到尾不變

實際跑一次，客人按綠茶（`id` 是 4）：

```js
cart = [ { id: 2, qty: 2 },     // 卡拉姆久
         { id: 4, qty: 1 } ]    // 綠茶
```

| 翻到 | `c.id` | `c.id === 4`？ | 結果 |
|---|---|---|---|
| 第 1 列 | 2 | 不是 | 翻下一列 |
| 第 2 列 | 4 | **是** | 停下來，`item` 就是這一列 |

如果客人按洋芋片（1 號），整本翻完都沒有，`item` 就是 `undefined`，會走 `else`。

`forEach` 和 `find` 的差別：
- `forEach`：**每一列都做一次**
- `find`：**找到第一列符合的就停**

#### 觀念 6：`cart.push({ id: id, qty: 1 })`

一句話：**在購物車最後面新增一列，內容是「這個編號、數量 1」。**

```
cart   .push(   { id: id, qty: 1 }   )
 ①       ②              ③
```

`id: id` 兩個字一樣、意思不一樣：
- **左邊的 `id`** 是格子的標籤
- **右邊的 `id`** 是變數，前面算出來的那個數字

```js
cart.push({ id: id, qty: 1 })
cart.push({ id: 3,  qty: 1 })   // 客人按巧克力時，代換完長這樣
```

`qty` 是 quantity（數量）。寫死 1，因為會走到這行代表以前沒買過。

#### 觀念 7：`if (item)` 為什麼可以這樣寫

`if` 會把「**有東西**」當成 `true`，把 `undefined` 當成 `false`。所以 `if (item)` 念成「**如果有找到**」。
`item` 指的就是 `cart` 裡的那一列，所以改 `item.qty`，`cart` 裡面也跟著變。

#### 觀念 8：`res.redirect(303, '/shop')`

```
按按鈕
  ↓
POST /shop/cart/2/add     「幫我加一個卡拉姆久」
  ↓
伺服器記好，回 303         「做完了，你改用 GET 去看 /shop」
  ↓
GET /shop                 瀏覽器自己去開
  ↓
EJS 重畫頁面
```

- 每個請求都**一定要回應**，不回的話瀏覽器會一直轉圈等
- 導走之後網址停在 `/shop`，按 F5 只是重看頁面，**不會重送訂單、多買一個**

#### 口訣

> **先找找看，有就改它，沒有就新增。**

### ⑥ 我踩到的坑

- 表單網址填成 `p.price`，結果送出 `/shop/cart/149/add`，變成買「149 號商品」。
- 改成 `p.products` 也不對。`products` 是整張表，`p` 已經是其中一列，要的是 `p.id`。
- 以為要去 `seed-products.js` 加 `id`。其實 `id` 在 `index.js` 早就有了（見第五節）。
- 寫成 `cart.post`，跑出 `TypeError: cart.post is not a function`。`app.post` 是伺服器收信，陣列新增一筆是 `cart.push`。**看到 `xxx.yyy is not a function`，先檢查 `yyy` 這個字。**
- 路由寫對了但是 404，因為**改了 `index.js` 沒重啟**。

---

## 七、E-4 購物車顯示（做到第 2 步）

### ① 這個功能做了什麼

購物車裡只記了編號和數量，直接顯示客人會看到「2 號 × 3」。所以：

- **第 1 步**：先拿編號去商品表查名字和價格，整理成 `cartItems`，傳給樣板（用「購物車有 N 種商品」測試資料有沒有送到）。
- **第 2 步**：把測試文字換掉，用 `forEach` 把 `cartItems` 畫在右邊 CART，每樣商品顯示名字、價格、數量。

### ② 改在哪些檔案

| 檔案 | 做什麼 |
|---|---|
| `index.js` | `/shop` 路由整理出 `cartItems` 並傳給樣板 |
| `views/shop.ejs` | 第 1 步：CART 底下加一行測試文字；第 2 步：換成 `forEach` 畫出每一樣 |

### ③ 每個檔案改了什麼

- `app.get("/shop")` 裡面新增：建空陣列 → 購物車每一列去查商品 → 拼成完整的一列 → 傳出去
- `shop.ejs` 的 `.cart`：第 1 步先加 `cartItems.length` 測試，第 2 步整行換成 `cartItems.forEach` 迴圈

### ④ 完整程式碼

**`index.js`**

```js
app.get("/shop", function (req, res) {
    const cartItems = []                                        // 準備一張空白的新表
    cart.forEach((c) => {                                       // 購物車每一列做一次
        const p = products.find((x) => x.id === c.id)           // 拿編號去商品表查
        cartItems.push({ id: c.id, name: p.name, price: p.price, qty: c.qty })  // 拼成完整一列
    })
    res.render('shop', { products: products, cartItems: cartItems })  // 兩份一起遞給樣板
})
```

**`views/shop.ejs`：第 1 步的測試版（第 2 步已經換掉）**

```ejs
<p>購物車有 <%= cartItems.length %> 種商品</p>
```

**`views/shop.ejs`：第 2 步，把購物車畫出來**

```ejs
<div class="cart">
    <div class="name">CART</div>
    <% cartItems.forEach((item)=> { %>
        <div class="cart-item">
            <div><%= item.name %></div>
            <div>$<%= item.price %> x <%= item.qty %></div>
        </div>
    <% }) %>
</div>
```

畫面（按了洋芋片兩下、綠茶一下）：

```
CART
樂事原味洋芋片
$45 x 2
原萃日式綠茶
$27 x 1
```

### ⑤ 需要知道的觀念

**兩份資料拼成一份**

```
cart 裡有     { id: 2,                              qty: 3 }
                  │ 拿 2 去 products 查               │
                  ↓                                  ↓
cartItems     { id: 2, name: "卡拉姆久", price: 149, qty: 3 }
                        └── 從 products 來 ──┘   └ 從 cart 來
```

沒有新招：`forEach` 每列做一次、`find` 找一列、`push` 新增一列，全部都學過。

**什麼時候加點、什麼時候不加**
- 要**某一列身上的格子** → 加點：`c.qty`、`p.name`
- 要**整個陣列本身** → 不加點：`products`、`cartItems`

**畫購物車和畫商品是同一招**

| | 商品區（E-2） | 購物車區（E-4 第 2 步） |
|---|---|---|
| 跑哪個陣列 | `products` | `cartItems` |
| 現在這一列叫 | `p` | `item` |
| 印什麼 | 照片、名字、價格 | 名字、價格、數量 |

**為什麼按 3 下卻只有 2 種？**
按洋芋片、洋芋片、綠茶，購物車是 `[ { id: 1, qty: 2 }, { id: 4, qty: 1 } ]`，所以是 **2 種**商品。洋芋片那兩下被 E-3 的「有就加 1」合併成數量 2。

**EJS 的欄位名字寫錯，不會報錯，只會印出空白**
`<%= item.quantity %>` 找不到這個欄位，畫面上就是 `$45 x `，後面空空的，Console 和終端機都沒有紅字。看到「該有的東西是空的」，就回頭對欄位名字。

**欄位名字是你自己取的，英文全名不一定對**
`quantity` 是數量的完整英文，但我在整理資料時（`index.js`）取的名字是 `qty`。程式不會幫你翻譯，要跟自己取的**一模一樣**。

**資料流整條走一遍**

```
cart（只記編號和數量）
   ↓ /shop 路由：forEach + find + push
cartItems（完整的一列：編號、名字、價格、數量）
   ↓ res.render 遞給樣板
shop.ejs：cartItems.forEach 印出來
   ↓ 伺服器填完洞
瀏覽器收到普通的 HTML

### ⑥ 我踩到的坑

- `cartItems: products`：名字對了但內容給錯，等於什麼都沒買購物車就有四樣。
- `cartItems: c.cartItems`：跑出 `ReferenceError: c is not defined`。`c` 只活在 `forEach` 的大括號裡面，而且 `cartItems` 是獨立的陣列，直接叫名字就好。
- 樣板改了、`index.js` 沒重啟，變成「新樣板配舊程式」，跑出 `cartItems is not defined`。
- 改完以為好了，但檔案**沒存檔**。VS Code 分頁上有白色圓點 ● 就是還沒存。
- 第 2 步：數量那格寫成 `item.quantity`，應該是 `item.qty`。畫面只是少了數字，沒有任何錯誤訊息。

---

## 八、注意事項總整理

### 改完要做什麼

| 改了什麼 | 要做什麼 |
|---|---|
| `index.js` | 存檔 → `Ctrl+C` → `npm start` → F5 |
| `views/*.ejs` | 存檔 → F5（不用重啟） |
| `css`、前端 `js` | 存檔 → `Ctrl+F5` |

### 錯誤訊息翻譯

| 看到 | 意思 | 先檢查 |
|---|---|---|
| `Cannot POST /xxx` | 信寄到了，但沒人收 | 有沒有寫那條 `app.post`、有沒有重啟 |
| `Cannot GET /xxx` | 沒有這個網址或檔案 | 路由、`express.static` 的資料夾名 |
| `xxx.yyy is not a function` | xxx 不會做 yyy 這件事 | `yyy` 這個字是不是填錯 |
| `xxx is not defined` | 這裡不認識 xxx | 拼字、是不是在大括號外面、有沒有重啟 |

### 購物車存在哪裡
`cart` 只存在伺服器的**記憶體**。F5 還在，**重啟伺服器就清空**，這是正常的。

---

## 九、驗收清單（下次可以自己再測一次）

- [ ] 首頁三張介紹卡片並排，縮到手機寬度變上下排
- [ ] `/shop` 看得到四樣商品和四張照片
- [ ] `/shop` 檢視原始碼搜尋「卡拉姆久」找得到
- [ ] 按兩次卡拉姆久，終端機印出 `[ { id: 2, qty: 2 } ]`（剛重啟的狀態下）
- [ ] 按完之後網址停在 `/shop`，沒有錯誤頁
- [ ] 剛重啟時 CART 是空的；按洋芋片兩下、綠茶一下，CART 出現兩樣：洋芋片 `$45 x 2`、綠茶 `$27 x 1`
- [ ] 數量後面不是空白（空白代表欄位名字寫錯）

---

## 十、接下來

1. E-4 第 3 步：「－」按鈕，數量減 1，到 0 移除
2. E-4 第 4 步：垃圾桶按鈕，整筆移除
4. E-5：合計金額與「購物車是空的」提示
5. E-6～E-9：API 表、總驗收、舊功能去留、README 與講稿
6. 別忘了：**1-8 問老師繳交格式**（最晚 1/5），繳交日 **2027/1/12**
