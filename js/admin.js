console.log("admin.js 有載入");
function loadMessages() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "/api/admin/messages");
    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            renderMessages(data.messages);
        } else {
            $("#admin-status").text("載入失敗");
        }
    };
    xhr.send();
}

function renderMessages(messages) {
    $("#admin-list").empty();
    for (let i = 0; i < messages.length; i++) {
        const m = messages[i];
        const item = $("<div>").addClass("msg-item");
        const title = $("<strong>").text(m.id + "　" + m.name);
        const content = $("<p>").text(m.content);
        const btn = $("<button>").text('刪除留言');          // ① 按鈕上要顯示的字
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
            $("#admin-status").text("");      // ① 成功時清掉舊訊息（空字串）
            loadMessages();
        } else {                                // ② 否則
            $("#admin-status").text("刪除失敗，找不到這則留言");      // ③ 刪除失敗要顯示的字
        }
    };
    xhr.onerror = function () {                    // ④ 連不上時的事件
        $("#admin-status").text("連不到伺服器");          // ⑤ 要顯示的字
    };  
                                
     xhr.send();                                   // ⑤ 真正送出
}
loadMessages();