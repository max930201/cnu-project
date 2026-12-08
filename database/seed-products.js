const fs = require("fs")
const path = require("path")
const db = require("./db")

// 商品清單：以後要新增商品，在這裡多加一行
const products = [
  { name: "樂事原味洋芋片", docs: "最好吃的口味(85g)", price: 45, file: "pic01.jpg" },
  { name: "卡拉姆久", docs: "適合不敢吃很辣的人", price: 149, file: "pic03.jpg" },
  { name: "德扶巧克力", docs: "平價巧克力", price: 44, file: "pic04.jpg" },
  { name: "原萃日式綠茶", docs: "好喝的日式綠茶", price: 27, file: "pic02.jpg" }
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