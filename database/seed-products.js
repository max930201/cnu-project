const fs = require("fs")
const path = require("path")
const db = require("./db")

// 商品清單：以後要新增商品，在這裡多加一行
const products = [
  { name: "瑞穗牛奶(家庭號)1", docs: "家庭號的瑞穗牛奶", price: 149, file: "pic01.jpg" },
  { name: "瑞穗牛奶(家庭號)2", docs: "家庭號的瑞穗牛奶", price: 149, file: "pic01.jpg" },
  { name: "瑞穗牛奶(家庭號)3", docs: "家庭號的瑞穗牛奶", price: 149, file: "pic01.jpg" },
  { name: "瑞穗牛奶(家庭號)4", docs: "家庭號的瑞穗牛奶", price: 149, file: "pic01.jpg" },
  { name: "原萃日式綠茶", docs: "580毫升 無糖", price: 27, file: "pic02.jpg" }
]

const find = db.prepare("SELECT id FROM products WHERE name = ?")
const insert = db.prepare("INSERT INTO products (name, docs, price, image, image_type) VALUES (?, ?, ?, ?, ?)")

products.forEach(item => {
  if (find.get(item.name)) {
    console.log("已經有了，跳過：" + item.name)
  } else {
    const image = fs.readFileSync(path.join(__dirname, "..", "20261125", "images", item.file))
    insert.run(item.name, item.docs, item.price, image, "image/jpeg")
    console.log("新增：" + item.name)
  }
})