const path = require("path")
const express = require("express");
const app = express();
const db = require("./database/db.js")
app.use(express.json())
/*shop (ejs測試)*/
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false }))
const products = [
    { id: 1, name: "樂事原味洋芋片", docs: "最好吃的口味(85g)", price: 45, image: "pic01.jpg" },
    { id: 2, name: "卡拉姆久", docs: "適合不敢吃很辣的人", price:149, image: "pic03.jpg" },
    { id: 3, name: "德扶巧克力", docs: "平價巧克力", price: 44, image: "pic04.jpg" },
    { id: 4, name: "原萃日式綠茶", docs: "好喝的日式綠茶", price: 27, image: "pic02.jpg" }
]
function checkAuth(req, res, next) {
    const password = process.env.ADMIN_PASSWORD;    
    if (!password) {
        return res.status(500).send("伺服器尚未設定管理密碼");
    }
    const correct = "Basic " + Buffer.from("admin:" + password).toString("base64");   
    if (req.headers.authorization === correct ){   // 和上面的correct變數比對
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
app.get("/api/progress", function (req, res) {
    const classes = [
        { name: "嘉藥---資管實務專題", whole: 18, completed: 12 },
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
    const id = Number(req.params.id)
    const price = req.body.price
    if (!Number.isInteger(price) || price < 0) {
        return res.status(400).json({ error: "價格必須是 0 以上的整數" })
    }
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
        res.render('shop', { products: products })
})
app.listen(3000, function () {
    console.log("開始執行express")
})
