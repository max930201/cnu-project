const path=require("path");
const { DatabaseSync } = require("node:sqlite")
const db = new DatabaseSync(path.join(__dirname, "data.db"))
db.exec(`CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
)`)
db.exec(`CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  docs TEXT,
  price INTEGER NOT NULL,
  image BLOB,
  image_type TEXT
)`)
module.exports = db