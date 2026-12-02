const path=require("path");
const { DatabaseSync } = require("node:sqlite")
const db = new DatabaseSync(path.join(__dirname, "data.db"))

module.exports = db