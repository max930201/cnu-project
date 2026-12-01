const path = require("path")
const express = require("express");
const app = express(); 
app.use(express.static(path.join(__dirname,"public")))
app.listen(3000,function(){
    console.log("開始執行express");
})
