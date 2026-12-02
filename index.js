const path = require("path")
const express = require("express");
const app = express(); 
const db=require("./db.js")
app.use("/css", express.static(path.join(__dirname, "css")))
app.use("/js", express.static(path.join(__dirname, "js")))
app.use("/images", express.static(path.join(__dirname, "images")))
app.get("/",function(req,res){
    res.sendFile(path.join(__dirname,"index.html"))
})
app.listen(3000,function(){
    console.log("開始執行express");
})
