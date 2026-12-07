const fs = require("fs")
const path = require("path")
const db = require("./db")

const images = fs.readFileSync(path.join(__dirname, "..", "20261125", "images", "pic01.jpg"))
const row = db.prepare("SELECT COUNT(*) AS total FROM products").get()

if (row.total > 0) {
  console.log("已經有商品了，不重複新增")
  process.exit()
}
const insert = db.prepare("INSERT INTO products (name, docs, price, image, image_type) VALUES (?, ?, ?, ?, ?)")

for (let i = 1; i <= 4; i++) {
  insert.run("瑞穗牛奶(家庭號)" + i, "家庭號的瑞穗牛奶", 149, images, "image/jpeg")
}

console.log("新增完成")