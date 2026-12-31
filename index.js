const path = require("path")
const express = require("express");
const app = express();
const db = require("./database/db.js")
app.use(express.json())
/*shop (ejs測試)*/
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false }))
let cart = []
 
function checkAuth(req, res, next) {
    const password = process.env.ADMIN_PASSWORD;
    if (!password) {
        return res.status(500).send("伺服器尚未設定管理密碼");
    }
    const correct = "Basic " + Buffer.from("admin:" + password).toString("base64");
    if (req.headers.authorization === correct) {   // 和上面的correct變數比對
        return next();                          // 放行
    }
    res.set("WWW-Authenticate", 'Basic realm="admin"');
    res.status(401).send("需要帳號密碼");
}
app.post("/api/messages", function (req, res) {
    const body = req.body || {} //如果前端送來的內容是空的，req.body會當作空物件
    const name = body.name
    if (typeof name !== "string" || name.trim().length < 1 || name.trim().length > 20) {
        return res.status(400).json({ error: "姓名格式不正確，名稱要1~20字" })
    }
    const content = body.content
    if (typeof content !== "string" || content.trim().length < 1 || content.trim().length > 100) {
        return res.status(400).json({ error: "內容格式不正確，內容要1~100字" })
    }
    const result = db.prepare(`INSERT INTO messages (name, content) VALUES (?, ?)`).run(name.trim(), content.trim())
    res.status(201).json({ id: result.lastInsertRowid })
})
app.use("/css", express.static(path.join(__dirname, "css")))
app.use("/js", express.static(path.join(__dirname, "js")))
app.use("/images", express.static(path.join(__dirname, "images")))
app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname, "index.html"))
})
app.get("/admin", checkAuth, function (req, res) {
    res.sendFile(path.join(__dirname, "admin.html"))
})
app.get("/api/messages", function (req, res) {
    const messages = db.prepare(`SELECT * FROM messages ORDER BY id DESC LIMIT 50 `).all()
    res.json({ messages: messages })
})
/*刪除留言*/
// 開一條 DELETE 路由；:id 是空位，網址 /api/messages/3 的 3 會填進這裡
app.delete("/api/messages/:id", checkAuth, function (req, res) {
    // 從網址取出 id（拿到的是文字），用 Number() 轉成數字
    const id = Number(req.params.id)
    // 刪除 id 符合的那一筆；? 是佔位符，run(id) 才把值填進去（防 SQL 注入）
    const result = db.prepare(`DELETE FROM messages WHERE id = ?`).run(id)
    // result.changes 是被刪掉的筆數；0 代表沒有這個 id
    if (result.changes === 0) {
        // 回狀態碼 404（找不到）和錯誤訊息；return 讓函式到此結束
        return res.status(404).json({ error: "找不到這則留言" })
    }
    // 走到這裡代表刪除成功，回成功訊息（狀態碼預設 200）
    res.json({ message: "已刪除" })
})
app.get("/api/admin/messages", checkAuth, function (req, res) {
    const messages = db.prepare(`SELECT * FROM messages ORDER BY id DESC `).all()
    res.json({ messages: messages })
})
app.get("/api/time", function (req, res) {
    res.json({
        uptime: process.uptime(),
        nodeVersion: process.version
    })
})
/*首頁課程進度條*/
app.get("/api/progress", function (req, res) {
    const classes = [
        { name: "嘉藥---資管實務專題", whole: 18, completed: 16 },
        { name: "聯成---前端網頁開發", whole: 16, completed: 11 }
    ]
    res.json({ courses: classes })
})

app.get("/api/products", function (req, res) {
    const rows = db.prepare("SELECT id, name, docs, price FROM products").all()
    res.json({ products: rows })
})
app.get("/api/products/:id/image", function (req, res) {
    const id = Number(req.params.id)
    const row = db.prepare("SELECT image, image_type FROM products WHERE id = ?").get(id)
    if (!row) {
        return res.status(404).json({ error: "找不到商品" })
    }
    res.type(row.image_type)
    res.send(row.image)
})
app.delete("/api/products/:id", checkAuth, function (req, res) {
    const id = Number(req.params.id)
    const result = db.prepare("DELETE FROM products WHERE id = ?").run(id)
    if (result.changes === 0) {
        return res.status(404).json({ error: "找不到這個商品" })
    }
    res.json({ message: "已刪除" })
})
app.patch("/api/products/:id", checkAuth, function (req, res) {
    const id = Number(req.params.id) //將網址id轉成數字
    const price = req.body.price //從req.body拿price
    if (!Number.isInteger(price) || price < 0) { //檢查價格是不是 0 以上的整數
        return res.status(400).json({ error: "價格必須是 0 以上的整數" })
    }                        //這邊真的改資料庫
    const result = db.prepare("UPDATE products SET price = ? WHERE id = ?").run(price, id) 
    if (result.changes === 0) {
        return res.status(404).json({ error: "找不到這個商品" })
    }
    res.json({ message: "已更新" })
})
app.use("/shop/css", express.static(path.join(__dirname, "20261125", "css")))
app.use("/shop/js", express.static(path.join(__dirname, "20261125", "js")))
app.use("/shop/images", express.static(path.join(__dirname, "20261125", "images")))/*允許瀏覽器拿圖片 */
app.get("/shop", function (req, res) {
    const products = db.prepare("SELECT id, name, docs, price FROM products").all()
    const cartItems = []
    cart.forEach((c) => {
        const p = products.find((x) => x.id === c.id)
        if (!p) 
            return;
        cartItems.push({ id: c.id, name: p.name, price: p.price, qty: c.qty })
    })
    const total = cartItems.reduce((sum, item) => sum +  item.price * item.qty, 0)
    console.log("合計", total)
                         /*左邊(key):給ejs的，所以一定要跟ejs那頁的名稱一樣。右邊(value):可以跟ejs的不一樣*/
    res.render('shop', { products: products, cartItems: cartItems, total:total }) 
})
// 【加入購物車】有人按 Add to cart 的時候，跑這一整段
// app.post：只收用 POST 寄來的請求（表單寫的 method="POST"）
// :id：網址裡挖的洞，按卡拉姆久是 /shop/cart/2/add，洞裡就是 2 => 商品放在資料庫(database/data.db)的 products 資料表
app.post("/shop/cart/:id/add", function (req, res) {

    // req.params.id 會把<form action="/shop/cart/<%= p.id %>/add" method="POST"><%= p.id %>裡的值拿出來，但拿到的是文字 "2"
    // Number() 把它轉成數字 2，因為帳本裡存的是數字，而 "2"(數字) === 2(數值) 是 false,===值以及型別都要一樣才行
    const id = Number(req.params.id)
    const product = db.prepare("SELECT id FROM products WHERE id = ?").get(id)
    if (!product) {
        return res.status(404).send("沒有這個商品")
    }

    // 找找看這一個id的商品買過了沒
    // c 代表現在翻到的那一列
    // c.id === id：c這一列的編號，等於客人這次買的編號嗎？
    // 找到 → item 是那一列；找不到 → item 是 undefined
    const item = cart.find((c) => c.id === id)

    //  依照item的結果，走兩條路其中一條
    // if 會把購物車裡有當成 true，把 undefined 當成 false
    if (item) {
        // 買過了：不新增，把那一列原本的數量加 1
        item.qty = item.qty + 1
    } else {
        // 若item是undefined代表沒買過=>用 push 在購物車最後面新增一列，數量從 1 開始
        // id: id → 左邊是欄位名稱，右邊是Number(req.params.id)算出來的id
        cart.push({ id: id, qty: 1 })
    }

    console.log(cart)



    // redirect:不直接給你頁面，改去開另一個網址
    // '/shop':改開購物車頁
    // 303:是「POST 完了，改用 GET 去看購物車頁」
    // 流程：按按鈕 -> POST /shop/cart/2/add ->收到 303 -> 瀏覽器自己 GET /shop -> EJS 重畫頁面
    // 這樣網址會停在 /shop，客人按 F5 只是重看頁面，不會重送訂單，多買一個
    res.redirect(303, '/shop')
})
// 有人按購物車裡的「－」按鈕的時候，跑這一段code
// 按洋芋片的「－」是 POST /shop/cart/1/minus，洞 :id 裡就是 1
app.post("/shop/cart/:id/minus", function (req, res) {
    // 網址裡拿到的是字串 "1"，用 Number() 轉成數字 1，後面 === 比對才會成功
    const id = Number(req.params.id)

    // 在 cart 裡找這個編號那一列，找到 → item有增加過；找不到 → item 是 undefined(還未增加)
    const item = cart.find((c) => c.id === id)

    // !item：! 是「相反」，undefined 是 false，加 ! 變成 true，意思是「沒找到」
    // 購物車裡根本沒有這個商品（例如有人手動亂打網址），回 404 表示找不到該商品
    // return：回應送出後結束整段程式
    if (!item) {
        return res.status(404).send("購物車裡沒有這個商品")
    }

    // 找到了：把那一列的數量減 1
    item.qty = item.qty - 1

    // 減完如果是 0（或小於0），原本在購物車的商品就要刪掉
    if (item.qty <= 0) {
        // findIndex：跟 find 很像，但回傳的是「第幾格」(使用者加入購物車的順序決定是第幾格)（從 0 開始數），
        // 例：cart 是 [洋芋片, 綠茶]，找綠茶的 id，index 就是 1
        const index = cart.findIndex((c) => c.id === id)
        // splice(從第幾格開始, 刪幾個)：從第 index 格開始，刪掉 1 個，也就是把這一列拿掉
        // 例：splice(1, 1) 之後，cart 只剩 [洋芋片]
        cart.splice(index, 1)/*刪資料的是這一行，但只改記憶體的資料*/
    }

    // 用 303 叫瀏覽器改用 GET 去開 /shop，EJS 依據最新記憶體裡的cart 重畫
    res.redirect(303, '/shop')
})
app.post("/shop/cart/:id/remove", function (req, res) {
    const id = Number(req.params.id)
    const index = cart.findIndex((c) => c.id === id)
    /*找不到商品就回傳-1(這是js規定的)*/
    if (index === -1) {
        return res.status(404).send("購物車裡沒有這個商品")
    }

    cart.splice(index, 1)

    res.redirect(303, '/shop')
})

//待辦清單
let todos = [
    { id: 1, task: "刷牙", name: "Max", done: true },
    { id: 2, task: "洗臉", name: "Mina", done: false },
    { id: 3, task: "吃早餐", name: "Phyllies", done: true }
]
let nextid = 4  
/*有人用瀏覽器開/todo這個頁面時執行這個函式*/
app.get("/todo", function (req, res) {
    res.render("todo", { todos:todos }) /*也可簡寫成{todos} */
})        /*樣板檔名(不用加附檔名ejs),傳給模板的資料(index.js的陣列) */
app.post("/todo", function (req, res) {
    const task = (req.body.task || "").trim() /*取出表單name="task"的值*/
    const name = (req.body.username || "").trim()//取出表單叫username的欄位，存成變數name
    if (!task || !name) { //事項或名字是空的就走下面
        return res.redirect(303, "/todo") //資料不完整就不新增，回/todo，不往下執行push
    }

    todos.push({ id: nextid++, task: task, name: name, done: false }) //編號是先用當前的編號，再nextid+1、項目有寫、姓名有寫才走這裡，done預設是false(未完成)
    res.redirect(303, "/todo")//新增完成，回到todo(用redirect可以避免重複新增)
})
app.post("/todo/:id/toggle", function (req, res) { //更改完成狀態時會用到這個函式
    const id = Number(req.params.id) //網址:id拿到的是字串，轉成數字才能跟陣列裡的id用===比對
    const item = todos.find(function (t) { return t.id === id }) //找出id相同的那一筆資料本身，找不到會是undefined
    if (item) { //有找到才處理，避免對undefined操作而出錯
        item.done = !item.done //完成狀態反轉：true變false、false變true
    }
    res.redirect(303, "/todo") //處理完轉回清單頁，重新顯示最新狀態
})
app.post("/todo/:id/delete", function (req, res) { //刪除待辦事項時會用到這個函式
    const id = Number(req.params.id)//網址:id拿到的是字串，轉成數字才能跟陣列裡的id比對
    const index = todos.findIndex(function (t) { return t.id === id })//在陣列裡找網址傳來的id等於在檢查的那個id，回傳它的索引值
    if (index === -1) { //-1是findIndex固定的找不到，因為位置不可能是負的
        return res.status(404).send("找不到") //回404(找不到)並用return結束函式，不往下執行splice
    }
    todos.splice(index, 1) //從位置index開始刪1筆
    res.redirect(303, "/todo") //刪完轉回清單頁
})
app.listen(3000, function () {
    console.log("開始執行express")
})
