const path = require("path")
const express = require("express");
const app = express();
const db = require("./db.js")
app.use(express.json())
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
app.get("/api/messages", function (req, res) {
    const messages = db.prepare(`SELECT * FROM messages ORDER BY id DESC LIMIT 50 `).all()
    res.json({ messages: messages })
})
app.delete("/api/messages/:id", function (req, res) {
    const id = Number(req.params.id)
    const result = db.prepare(`DELETE FROM messages WHERE id = ?`).run(id)
    if (result.changes === 0) {
        return res.status(404).json({ error: "找不到這則留言" })
    }
    res.json({ message: "已刪除" })
})
app.listen(3000, function () {
    console.log("開始執行express")
})
