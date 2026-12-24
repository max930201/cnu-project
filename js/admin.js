console.log("admin.js 有載入");
if (localStorage.getItem("theme") === ("dark")) {   // ① 讀取的方法  ② 深色時存的值
    $("body").addClass("dark");                    // ③ jQuery 加 class
}
function loadMessages(okText) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "/api/admin/messages");
    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            renderMessages(data.messages);
            $("#admin-status").text(okText || "連線成功 " + xhr.status).removeClass("error").addClass("success");
        } else {
            $("#admin-status").text("載入失敗 " + xhr.status).removeClass("success").addClass("error");
        }
    };
    xhr.onerror = function () {                    // ④ 連不上時的事件
        $("#admin-status").text("連不到伺服器 ").removeClass("success").addClass("error");
    };          // ⑤ 要顯示的字

    xhr.send();
};

function renderMessages(messages) {
    $("#admin-list").empty();
    for (let i = 0; i < messages.length; i++) {
        const m = messages[i];
        const item = $("<div>").addClass("msg-item");
        const title = $("<strong>").text(m.id + "　" + m.name);
        const content = $("<p>").text(m.content);
        const btn = $("<button>").text('刪除留言').addClass("delete-btn");   // 加 class 的方法         // ① 按鈕上要顯示的字
        btn.on('click', function () {                       // ② 觸發按鈕的事件
            if (confirm("確定要刪除這則留言嗎？")) {        // ③ 跳出確認框的函式(confirm)
                deleteMessage(m.id);                     // ④ m 是目前這一則留言，這則留言的 id就是m.id
            }
        });
        item.append(title, content, btn);
        $("#admin-list").append(item);
    }
}

function deleteMessage(id) {
    const xhr = new XMLHttpRequest();
    xhr.open('DELETE', "/api/messages/" + id);   // ① 方法  ② 要刪哪一則 
    xhr.onload = function () {
        if (xhr.status === 200) {
            loadMessages("已刪除");
        } else if(xhr.status === 401){                                
            $("#admin-status").text("請重新登入").removeClass("success").addClass("error")
        }  else if(xhr.status === 404){                                
            $("#admin-status").text("找不到這筆資料").removeClass("success").addClass("error")
        }  else{                              
            $("#admin-status").text("刪除失敗" + xhr.status).removeClass("success").addClass("error")
        }  // ③ 刪除失敗要顯示的字
    };

    xhr.onerror = function () {                    // ④ 連不上時的事件
        $("#admin-status").text("連不到伺服器").removeClass("success").addClass("error");
        // ⑤ 要顯示的字 
    };
    xhr.send();                                   // ⑤ 真正送出
};
loadMessages();
function loadProducts() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "/api/products");
    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            renderProducts(data.products);
        } else {
            $("#admin-status").text("商品載入失敗 " + xhr.status).removeClass("success").addClass("error");
        }
    };
    xhr.send();
}

function renderProducts(products) {
    $("#product-list").empty();
    for (let i = 0; i < products.length; i++) {
        const p = products[i];
        const item = $("<div>").addClass("msg-item");
        const title = $("<strong>").text(p.id + "　" + p.name);
        const price = $("<p>").text("價格：$" + p.price);
        const btn = $("<button>").text("刪除商品").addClass("delete-btn");
        btn.on("click", function () {
            if (confirm("確定要刪除「" + p.name + "」嗎？")) {
                deleteProduct(p.id);
            }
        });
        const input = $("<input>").attr("type", "number").attr("min", 0).val(p.price);
        const saveBtn = $("<button>").text("儲存價格");
        saveBtn.on("click", function () {
            if (input.val() === "") {
                alert("請輸入價格");
                return;
            }
            updatePrice(p.id, Number(input.val()));
        });
        item.append(title, price, input, saveBtn, btn);
        $("#product-list").append(item);
    }
}
function deleteProduct(id) {
    const xhr = new XMLHttpRequest();
    xhr.open("DELETE", "/api/products/" + id);
    xhr.onload = function () {
        if (xhr.status === 200) {
            loadProducts();
            $("#admin-status").text("已刪除").removeClass("error").addClass("success");
        } else if(xhr.status === 401){
            $("#admin-status").text("請重新登入 " + xhr.status).removeClass("success").addClass("error");
        }else if(xhr.status === 404){
            $("#admin-status").text("找不到這筆資料" + xhr.status).removeClass("success").addClass("error");
        }else{
            $("#admin-status").text("刪除失敗" + xhr.status).removeClass("success").addClass("error");
        }
    };
    xhr.onerror = function () {
        $("#admin-status").text("連不到伺服器").removeClass("success").addClass("error");
    };
    xhr.send();
}
function updatePrice(id, price) {
    const xhr = new XMLHttpRequest();
    xhr.open("PATCH", "/api/products/" + id);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onload = function () {
        if (xhr.status === 200) {
            $("#admin-status").text("價格已更新").removeClass("error").addClass("success");
            loadProducts();
        } else if (xhr.status === 401) {
             $("#admin-status").text("請重新登入").removeClass("success").addClass("error");
            loadProducts();
        }
        else {
            const err = JSON.parse(xhr.responseText);
            $("#admin-status").text(err.error).removeClass("success").addClass("error");
        }
    };
    xhr.onerror = function () {
        $("#admin-status").text("連不到伺服器").removeClass("success").addClass("error");
    };                      //欄位名稱:欄位的值     1.{price:price}先變成物件
    xhr.send(JSON.stringify({ price: price }));  //2.用JSON.stringify()將括號裡的物件轉成JSON文字
                                                 //3.xhr.send將這段文字送到伺服器
                                                 //4.express的checkAuth檢查有沒有權限
                                                 //5.express.json()拆開文字，還原成物件並放進req.body
                                                 //index.js:104續
}
loadProducts();